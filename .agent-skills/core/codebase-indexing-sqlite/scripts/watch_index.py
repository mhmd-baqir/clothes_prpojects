#!/usr/bin/env python3
"""Cross-platform polling watcher for automatic incremental SQLite indexing."""
from __future__ import annotations
import argparse, os, signal, subprocess, sys, time
from pathlib import Path

from index_project import iter_files

def snapshot(root: Path):
    result={}
    for p in iter_files(root):
        try:
            st=p.stat(); result[p.relative_to(root).as_posix()]=(st.st_size,st.st_mtime_ns)
        except OSError:
            pass
    return result

def run_index(root, script, paths=None):
    cmd=[sys.executable,str(script),'--root',str(root),'--json']
    if paths: cmd += ['--paths',*paths]
    else: cmd += ['--force']
    try:
        out=subprocess.run(cmd,text=True,capture_output=True,check=True)
        print(out.stdout.strip(),flush=True)
    except subprocess.CalledProcessError as e:
        print(e.stderr.strip() or str(e),file=sys.stderr,flush=True)

def main():
    ap=argparse.ArgumentParser(description='Automatically refresh the project SQLite code index.')
    ap.add_argument('--root',default='.')
    ap.add_argument('--interval',type=float,default=1.5,help='Polling interval in seconds (default: 1.5)')
    ap.add_argument('--once',action='store_true')
    ap.add_argument('--indexer',default=str(Path(__file__).with_name('index_project.py')))
    args=ap.parse_args(); root=Path(args.root).resolve(); script=Path(args.indexer).resolve()
    running=True
    def stop(*_):
        nonlocal running; running=False
    signal.signal(signal.SIGINT,stop); signal.signal(signal.SIGTERM,stop)
    previous=snapshot(root); run_index(root,script)
    if args.once: return
    print(f'watching {root} every {args.interval:g}s; press Ctrl+C to stop',flush=True)
    while running:
        time.sleep(max(0.25,args.interval))
        current=snapshot(root)
        changed=sorted([p for p,v in current.items() if previous.get(p)!=v])
        deleted=sorted(set(previous)-set(current))
        if changed:
            run_index(root,script,changed)
        if deleted:
            # A full scan is required to remove deleted entries from SQLite.
            run_index(root,script)
        previous=current
    print('watcher stopped',flush=True)
if __name__=='__main__': main()
