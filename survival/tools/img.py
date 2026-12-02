#!/usr/bin/env python3
"""Usage: img.py search "query"        -> list Commons file titles
          img.py get key "File:Title.jpg" -> print JS entry SURV_IMAGES[key]=... (verified license/author/thumb)"""
import sys, json, urllib.parse, re, subprocess
UA={'User-Agent':'how-it-works-edu/1.0'}
def api(p):
    p.update(format='json')
    return json.loads(subprocess.check_output(['curl','-s','-m','20','-A',UA['User-Agent'],'https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(p)]))
if sys.argv[1]=='search':
    r=api(dict(action='query',list='search',srnamespace=6,srsearch=sys.argv[2],srlimit=15))
    for s in r['query']['search']: print(s['title'])
else:
    key,title=sys.argv[2],sys.argv[3]
    r=api(dict(action='query',titles=title,prop='imageinfo',iiprop='url|extmetadata',iiurlwidth=960))
    pg=next(iter(r['query']['pages'].values()))
    if 'imageinfo' not in pg: sys.exit('NOT FOUND '+title)
    ii=pg['imageinfo'][0]; m=ii['extmetadata']
    clean=lambda s: re.sub(r'<[^>]+>','',s or '').strip()[:80]
    e=dict(url=ii.get('thumburl') or ii['url'],title=title[5:].rsplit('.',1)[0].replace('_',' '),
           author=clean(m.get('Artist',{}).get('value')) or 'Unknown',license=clean(m.get('LicenseShortName',{}).get('value')),
           page=ii['descriptionurl'])
    print(f'window.SURV_IMAGES[{json.dumps(key)}] = {json.dumps(e,ensure_ascii=False)};')
