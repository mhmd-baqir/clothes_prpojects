#!/usr/bin/env python3
"""Token-efficient code index lookup over SQLite FTS5."""
from __future__ import annotations
import argparse, json, sqlite3

def main():
    ap=argparse.ArgumentParser(); ap.add_argument('query'); ap.add_argument('--db',default='.code-index/index.sqlite3'); ap.add_argument('--limit',type=int,default=20); ap.add_argument('--kind'); ap.add_argument('--json',action='store_true'); ap.add_argument('--context',type=int,default=0); args=ap.parse_args()
    db=sqlite3.connect(args.db); db.row_factory=sqlite3.Row
    # FTS5 query: quote tokens as a phrase only when punctuation would make syntax invalid.
    q=args.query.replace('"',' ').strip(); match=' '.join(t+'*' for t in q.split() if t)
    rows=[]
    sql='''SELECT s.id,s.kind,s.name,s.qualname,s.signature,s.start_line,s.end_line,s.doc,f.rel_path,
      bm25(symbols_fts,5,3,2,1,1,1) score FROM symbols_fts JOIN symbols s ON s.id=symbols_fts.rowid JOIN files f ON f.id=s.file_id WHERE symbols_fts MATCH ?'''
    par=[match]
    if args.kind: sql+=' AND s.kind=?'; par.append(args.kind)
    sql+=' ORDER BY score LIMIT ?'; par.append(args.limit)
    for r in db.execute(sql,par): rows.append({'type':'symbol','path':r['rel_path'],'kind':r['kind'],'name':r['name'],'qualname':r['qualname'],'signature':r['signature'],'line_start':r['start_line'],'line_end':r['end_line'],'doc':r['doc'] or ''})
    if len(rows)<args.limit:
        n=args.limit-len(rows); cr=db.execute('''SELECT c.kind,c.name,c.start_line,c.end_line,f.rel_path,substr(c.content,1,800) content FROM chunks_fts JOIN chunks c ON c.id=chunks_fts.rowid JOIN files f ON f.id=c.file_id WHERE chunks_fts MATCH ? ORDER BY bm25(chunks_fts) LIMIT ?''',(match,n))
        for r in cr: rows.append({'type':'chunk','path':r['rel_path'],'kind':r['kind'],'name':r['name'],'line_start':r['start_line'],'line_end':r['end_line'],'preview':r['content']})
    if args.json: print(json.dumps(rows,ensure_ascii=False,indent=2))
    else:
        for i,r in enumerate(rows,1): print(f"{i}. {r['kind']} {r.get('qualname') or r.get('name')} — {r['path']}:{r['line_start']}-{r['line_end']}")
        if not rows: print('No indexed matches.')
if __name__=='__main__': main()
