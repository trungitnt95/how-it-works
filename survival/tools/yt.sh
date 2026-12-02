#!/bin/sh
# Usage: yt.sh ID [ID...]  -> prints OK/BAD + title for each YouTube video id
for id in "$@"; do r=$(curl -s -m 10 "https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=$id&format=json"); case "$r" in \{*) echo "OK $id $(echo "$r" | python3 -c 'import json,sys;d=json.load(sys.stdin);print(d["title"],"|",d["author_name"])')";; *) echo "BAD $id";; esac; done
