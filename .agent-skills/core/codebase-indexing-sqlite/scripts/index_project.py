#!/usr/bin/env python3
"""Fast local code indexer: SQLite metadata + FTS5 symbols/chunks."""
from __future__ import annotations
import argparse, ast, hashlib, json, os, re, sqlite3, subprocess, sys, time
import fnmatch
from pathlib import Path

EXT_LANG = {'.py':'python','.js':'javascript','.jsx':'javascript','.ts':'typescript','.tsx':'typescript','.dart':'dart',
 '.java':'java','.kt':'kotlin','.go':'go','.rs':'rust','.php':'php','.rb':'ruby','.cs':'csharp',
 '.cpp':'cpp','.cc':'cpp','.c':'c','.h':'c-header','.hpp':'cpp-header','.swift':'swift',
 '.sql':'sql','.html':'html','.htm':'html','.css':'css','.scss':'scss','.vue':'vue','.svelte':'svelte',
 '.sh':'shell','.bash':'shell','.yaml':'yaml','.yml':'yaml','.json':'json','.arb':'json'}
SKIP_DIRS={'.git','.hg','.svn','node_modules','vendor','dist','build','target','coverage','__pycache__','.venv','venv','env','.code-index','.idea','.next','.cache'}
MAX_BYTES=4*1024*1024

def db_init(db: sqlite3.Connection):
    db.executescript('''
    PRAGMA journal_mode=WAL; PRAGMA synchronous=NORMAL; PRAGMA foreign_keys=ON;
    CREATE TABLE IF NOT EXISTS meta(key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS files(id INTEGER PRIMARY KEY, rel_path TEXT UNIQUE NOT NULL, language TEXT NOT NULL,
      size INTEGER NOT NULL, mtime_ns INTEGER NOT NULL, sha256 TEXT NOT NULL, line_count INTEGER NOT NULL, indexed_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS symbols(id INTEGER PRIMARY KEY, file_id INTEGER NOT NULL REFERENCES files(id) ON DELETE CASCADE,
      parent_id INTEGER, kind TEXT NOT NULL, name TEXT NOT NULL, qualname TEXT NOT NULL, signature TEXT, start_line INTEGER,
      end_line INTEGER, doc TEXT, UNIQUE(file_id,qualname,start_line));
    CREATE TABLE IF NOT EXISTS chunks(id INTEGER PRIMARY KEY, file_id INTEGER NOT NULL REFERENCES files(id) ON DELETE CASCADE,
      kind TEXT NOT NULL, name TEXT, start_line INTEGER, end_line INTEGER, content TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS refs(id INTEGER PRIMARY KEY, file_id INTEGER NOT NULL REFERENCES files(id) ON DELETE CASCADE,
      target TEXT NOT NULL, kind TEXT, line INTEGER);
    CREATE VIRTUAL TABLE IF NOT EXISTS symbols_fts USING fts5(name, qualname, signature, doc, path, kind, content='');
    CREATE VIRTUAL TABLE IF NOT EXISTS chunks_fts USING fts5(name, path, content, content='');
    CREATE INDEX IF NOT EXISTS idx_symbols_file ON symbols(file_id);
    CREATE INDEX IF NOT EXISTS idx_chunks_file ON chunks(file_id);
    CREATE INDEX IF NOT EXISTS idx_refs_target ON refs(target);
    ''')

def sha256(data: bytes): return hashlib.sha256(data).hexdigest()
def line_no(src, offset): return src.count('\n', 0, offset)+1

def python_symbols(src):
    out=[]
    try: tree=ast.parse(src)
    except SyntaxError: return out
    def walk(body, parents=()):
        for n in body:
            if isinstance(n,(ast.FunctionDef,ast.AsyncFunctionDef,ast.ClassDef)):
                kind='class' if isinstance(n,ast.ClassDef) else 'function'
                q='.'.join((*parents,n.name)); sig=n.name
                if kind=='function':
                    args=[]
                    for a in getattr(n.args,'posonlyargs',[]): args.append(a.arg)
                    for a in n.args.args: args.append(a.arg)
                    if n.args.vararg: args.append('*'+n.args.vararg.arg)
                    sig=f"{n.name}({', '.join(args)})"
                out.append((kind,n.name,q,sig,n.lineno,getattr(n,'end_lineno',n.lineno),ast.get_docstring(n) or ''))
                walk(n.body,(*parents,n.name))
            elif isinstance(n,(ast.Assign,ast.AnnAssign)) and getattr(n,'lineno',None):
                names=[]
                if isinstance(n,ast.Assign):
                    for t in n.targets:
                        if isinstance(t,ast.Name): names.append(t.id)
                elif isinstance(n.target,ast.Name): names.append(n.target.id)
                for name in names: out.append(('constant',name,'.'.join((*parents,name)),name,n.lineno,getattr(n,'end_lineno',n.lineno),''))
    walk(tree.body); return out

def generic_symbols(src, lang):
    out=[]
    pats=[('flutter_widget',re.compile(r'^\s*class\s+([A-Za-z_$][\w$]*)\s+extends\s+(?:StatelessWidget|StatefulWidget|InheritedWidget|HookWidget|ConsumerWidget)')),
          ('flutter_state',re.compile(r'^\s*class\s+([A-Za-z_$][\w$]*)\s+extends\s+State<')),
          ('flutter_provider',re.compile(r'^\s*(?:class|final|const)\s+([A-Za-z_$][\w$]*(?:Provider|Bloc|Cubit|Notifier))\b')),
          ('flutter_build',re.compile(r'^\s*(?:Widget|Future<Widget>|dynamic)\s+build\s*\(')),
          ('flutter_route',re.compile(r'\b(?:GoRoute|MaterialPageRoute|CupertinoPageRoute|PageRouteBuilder)\s*\(')),
          ('class',re.compile(r'^\s*(?:export\s+)?(?:default\s+)?class\s+([A-Za-z_$][\w$]*)')),
          ('function',re.compile(r'^\s*(?:export\s+)?(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)')),
          ('function',re.compile(r'^\s*(?:def|func|fn|async\s+def)\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)')),
          ('method',re.compile(r'^\s*(?:public|private|protected|static|async|override|virtual|\s)+\s*([A-Za-z_$][\w$]*)\s*\(([^)]*)\)\s*[{:]')),
          ('component',re.compile(r'^\s*(?:export\s+default\s+)?(?:const|let|var)\s+([A-Z][A-Za-z0-9_$]*)\s*=\s*(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>')),
          ('route',re.compile(r'\b(?:app|router)\.(get|post|put|patch|delete|use)\s*\(\s*["\']([^"\']+)')),
          ('selector',re.compile(r'^\s*([.#][A-Za-z_][\w-]*)\s*[{]'))]
    lines=src.splitlines()
    for i,line in enumerate(lines,1):
        for kind,p in pats:
            m=p.search(line)
            if m:
                if kind=='route': name=m.group(2)
                elif kind=='flutter_build': name='build'
                elif kind=='flutter_route': name=m.group(0).strip().split('(')[0]
                else: name=m.group(1)
                sig=line.strip()[:240]
                out.append((kind,name,name,sig,i,i,'')); break
    return out

def parse_symbols(src, lang): return python_symbols(src) if lang=='python' else generic_symbols(src,lang)

def refs(src, lang):
    out=[]
    patterns=[('import',r'\b(?:import|from|require\s*\()\s*["\']?([A-Za-z0-9_./@-]+)'),('include',r'\b(?:include|include_once|require)\s*[\( ]\s*["\']([^"\']+)'),('url',r'\b(?:fetch|axios\.(?:get|post)|href=|src=)\s*[\(=: ]\s*["\']([^"\']+)')]
    for kind,pat in patterns:
        for m in re.finditer(pat,src,re.I): out.append((m.group(1),kind,line_no(src,m.start())))
    return out

def load_policy(root):
    """Load project allowlists without scanning configuration secrets."""
    p = root / '.code-index-policy.json'
    return json.loads(p.read_text(encoding='utf-8-sig')) if p.exists() else {}

def allowed_file(root, p, policy):
    try:
        rel = p.resolve().relative_to(root.resolve()).as_posix()
    except ValueError:
        return False
    if p.is_symlink() or not p.is_file() or p.stat().st_size > MAX_BYTES:
        return False
    if p.suffix.lower() not in EXT_LANG or any(x in SKIP_DIRS for x in p.parts):
        return False
    name = p.name.lower()
    if name.startswith('.env') or p.suffix.lower() in {'.key','.pem','.p12','.jks','.keystore'}:
        return False
    if any(fnmatch.fnmatch(rel, g) or fnmatch.fnmatch('/'+rel, g)
           for g in policy.get('exclude_globs', [])):
        return False
    roots = policy.get('include_roots', [])
    files = policy.get('include_files', [])
    return not (roots or files) or rel in files or any(
        rel == d.rstrip('/') or rel.startswith(d.rstrip('/')+'/') for d in roots)

def iter_files(root, paths=None):
    policy = load_policy(root)
    if paths:
        for p in paths:
            q=(root/p).resolve() if not Path(p).is_absolute() else Path(p).resolve()
            if allowed_file(root, q, policy): yield q
        return
    roots = [root/d for d in policy.get('include_roots', [])] or [root]
    seen = set()
    for directory in roots:
        for base,dirs,files in os.walk(directory, followlinks=False):
            dirs[:]=[d for d in dirs if d not in SKIP_DIRS and not d.startswith('.')
                     and not (Path(base)/d).is_symlink()]
            for f in files:
                p=Path(base)/f
                if allowed_file(root,p,policy) and p not in seen:
                    seen.add(p); yield p
    for f in policy.get('include_files', []):
        p = root/f
        if allowed_file(root,p,policy) and p not in seen:
            seen.add(p); yield p

def git_changed(root):
    try:
        out=subprocess.check_output(['git','-C',str(root),'status','--porcelain=v1','-z'],text=True,stderr=subprocess.DEVNULL)
        vals=[]
        for item in out.split('\0'):
            if len(item)>3: vals.append(item[3:])
        return vals
    except Exception: return []

def index_one(db,root,p,force=False):
    rel=p.resolve().relative_to(root.resolve()).as_posix(); raw=p.read_bytes(); st=p.stat(); digest=sha256(raw)
    old=db.execute('SELECT id,size,mtime_ns,sha256 FROM files WHERE rel_path=?',(rel,)).fetchone()
    if old and not force and old[1]==len(raw) and old[2]==st.st_mtime_ns and old[3]==digest: return 'unchanged'
    try: src=raw.decode('utf-8')
    except UnicodeDecodeError: src=raw.decode('utf-8','replace')
    lang=EXT_LANG[p.suffix.lower()]; now=time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime())
    db.execute('INSERT INTO files(rel_path,language,size,mtime_ns,sha256,line_count,indexed_at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(rel_path) DO UPDATE SET language=excluded.language,size=excluded.size,mtime_ns=excluded.mtime_ns,sha256=excluded.sha256,line_count=excluded.line_count,indexed_at=excluded.indexed_at',(rel,lang,len(raw),st.st_mtime_ns,digest,src.count('\n')+1,now))
    fid=db.execute('SELECT id FROM files WHERE rel_path=?',(rel,)).fetchone()[0]
    db.execute('DELETE FROM symbols WHERE file_id=?',(fid,)); db.execute('DELETE FROM chunks WHERE file_id=?',(fid,)); db.execute('DELETE FROM refs WHERE file_id=?',(fid,))
    for kind,name,q,sig,a,b,doc in parse_symbols(src,lang): db.execute('INSERT OR IGNORE INTO symbols(file_id,kind,name,qualname,signature,start_line,end_line,doc) VALUES(?,?,?,?,?,?,?,?)',(fid,kind,name,q,sig,a,b,doc))
    db.execute('INSERT INTO chunks(file_id,kind,name,start_line,end_line,content) VALUES(?,?,?,?,?,?)',(fid,'file',p.name,1,src.count('\n')+1,src[:20000]))
    for s in db.execute('SELECT kind,name,start_line,end_line FROM symbols WHERE file_id=?',(fid,)).fetchall():
        a=s[2] or 1; b=s[3] or a; lines=src.splitlines(); content='\n'.join(lines[max(0,a-1):min(len(lines),b+40)])
        db.execute('INSERT INTO chunks(file_id,kind,name,start_line,end_line,content) VALUES(?,?,?,?,?,?)',(fid,s[0],s[1],a,b,content[:20000]))
    for target,kind,line in refs(src,lang): db.execute('INSERT INTO refs(file_id,target,kind,line) VALUES(?,?,?,?)',(fid,target,kind,line))
    return 'updated'

def rebuild_fts(db):
    db.execute("INSERT INTO symbols_fts(symbols_fts) VALUES('delete-all')"); db.execute("INSERT INTO chunks_fts(chunks_fts) VALUES('delete-all')")
    for r in db.execute('SELECT s.id,s.name,s.qualname,s.signature,s.doc,f.rel_path,s.kind FROM symbols s JOIN files f ON f.id=s.file_id'):
        db.execute('INSERT INTO symbols_fts(rowid,name,qualname,signature,doc,path,kind) VALUES(?,?,?,?,?,?,?)',(r[0],r[1],r[2],r[3] or '',r[4] or '',r[5],r[6]))
    for r in db.execute('SELECT c.id,c.name,f.rel_path,c.content FROM chunks c JOIN files f ON f.id=c.file_id'):
        db.execute('INSERT INTO chunks_fts(rowid,name,path,content) VALUES(?,?,?,?)',(r[0],r[1] or '',r[2],r[3]))

def main():
    ap=argparse.ArgumentParser(); ap.add_argument('--root',default='.'); ap.add_argument('--db',default=None); ap.add_argument('--changed',action='store_true'); ap.add_argument('--force',action='store_true'); ap.add_argument('--paths',nargs='*'); ap.add_argument('--json',action='store_true'); args=ap.parse_args()
    root=Path(args.root).resolve(); dbpath=Path(args.db).resolve() if args.db else root/'.code-index'/'index.sqlite3'; dbpath.parent.mkdir(parents=True,exist_ok=True)
    db=sqlite3.connect(dbpath, timeout=60); db_init(db)
    paths=args.paths
    if args.changed: paths=git_changed(root)
    present=set(); stats={'updated':0,'unchanged':0,'deleted':0,'symbols':0,'files':0}
    with db:
        for p in iter_files(root,paths):
            rel=p.resolve().relative_to(root).as_posix(); present.add(rel); status=index_one(db,root,p,args.force); stats[status]+=1
        if paths:
            for raw in paths:
                rel=Path(raw).as_posix()
                if not (root/rel).exists() and db.execute('SELECT 1 FROM files WHERE rel_path=?',(rel,)).fetchone():
                    db.execute('DELETE FROM files WHERE rel_path=?',(rel,)); stats['deleted']+=1
        if not paths:
            for (rel,) in db.execute('SELECT rel_path FROM files').fetchall():
                if rel not in present: db.execute('DELETE FROM files WHERE rel_path=?',(rel,)); stats['deleted']+=1
        rebuild_fts(db); db.execute("INSERT INTO meta(key,value) VALUES('root',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value",(str(root),)); db.execute("INSERT INTO meta(key,value) VALUES('last_indexed',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value",(time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime()),))
        stats['files']=db.execute('SELECT count(*) FROM files').fetchone()[0]; stats['symbols']=db.execute('SELECT count(*) FROM symbols').fetchone()[0]
    print(json.dumps({'db':str(dbpath),'root':str(root),**stats},ensure_ascii=False) if args.json else f"indexed={stats['updated']} unchanged={stats['unchanged']} deleted={stats['deleted']} files={stats['files']} symbols={stats['symbols']} db={dbpath}")
if __name__=='__main__': main()
