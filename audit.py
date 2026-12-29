from pathlib import Path
from hashlib import sha256
import json,zipfile,re,base64
from collections import Counter
out=Path('发行_3.0')
def load(key):return Path('校验',key+'.log').read_text()
def payload(key):return json.loads(Path('校验',key+'.json').read_text())
def digest(path):return sha256(path.read_bytes()).hexdigest()
manifest=json.loads(Path('检查/发行白名单.json').read_text())
game=out/'水位3.0.html'
zipfile_path=out/'水位3.0_离线游戏.zip'
with zipfile.ZipFile(zipfile_path) as z:
    assert z.testzip() is None
    assert set(z.namelist())=={'水位/'+name for name in [*manifest.keys(),'玩法说明.txt','试玩导览.html']}
    for key,h in manifest.items():
        assert digest(Path('水位',key))==h and digest(Path('校验/解压验收/水位',key))==h
        assert sha256(z.read('水位/'+key)).hexdigest()==h
    for name in z.namelist():
        assert not re.search(r'/refs/|\.receipt(?:$|/)|任务|副号|原照|\.mov$|xcx_target|校验|launch\.json',name)
    assert z.read('水位/试玩导览.html')==Path('检查/试玩导览.html').read_bytes()
assert len(manifest)==573
assert all(Path('校验',key+'.status').read_text()=='pass' for key in
           list('ABCDEFGH')+['Adesk','Bphone','Anews','Bnews']+['test-'+k for k in 'social recaps e2e promises ties busy branch search follow pairs papers'.split()])
single=game.read_text()
for path in ['水位/av','水位/a','水位/s']:
    assert 'src="'+path not in single
assert not re.search(r'(?:https?://|file:///|<script src=|href="[^"]+\.css|[/]Users/|\.receipt\b(?!-))',single)
embedded=set()
for m in re.finditer(r'id="bin-([a-z_0-9./]+)">([^<>]+)</script>',single):
    k=m.group(1)
    assert k in manifest and k not in embedded
    assert sha256(base64.b64decode(m.group(2),validate=True)).hexdigest()==manifest[k]
    embedded.add(k)
assert embedded=={k for k in manifest if k.startswith(('av/','a/','s/'))}
for key in 'CD':
    j=payload(key)
    assert j['choices']==[665,665] and j['chapters']==[181,181]
    assert j['group']==659 and j['lines']==3043 and j['gallery']==124
    assert j['ui']['checked']==665 and j['ui']['browserForks']==222
    assert all(not j['ui'][k] for k in ['menuKeys','intents','missing','bad'])
    assert all(not j[k] for k in ['errors','missing','scenesNotVisited','coverageChoices','unusedArt'])
devices=[]
for name in ['desktop','mobile']:
    q=payload('tour-'+name)
    paths=q['report']
    assert not q['errors'] and len({p['ending'] for p in paths})==40
    assert all(p['storage'] and not p['ms'] for p in paths)
    r=q['result']
    assert not r['locked'] and not r['badges'] and not r['missing']
    assert r['known']==124 and r['shots']==181 and len(r['unlocked'])==12
    devices.append((name,len(paths),sum(p['len'] for p in paths)))
    print('实机',devices[-1])
stats=payload('F')
assert len(stats['total'])==2 and not stats['errors'] and not stats['external']
for row in stats['total']:
    assert row['count']==527 and row['avatars']==12 and len(row['sounds'])==10 and not row['bad'] and not row['outside']
assert stats['sequence'][0]==stats['sequence'][1]==stats['sequence'][2]
for mode in 'AB':
    wx=payload(mode+'wx')
    assert len(wx['report'])>=101 and not wx['errors']
    news=payload(mode+'news')
    assert len(news['meals'])==3 and news['typed']==11 and not news['errors']
    assert news['stress']['stable'] and news['stress']['doors']==10 and news['stress']['events']==116
ui=payload('E-layout')
assert not ui['errors'] and len(ui['report'])==7 and not any(ui['report'].values())
for key in ['G','H']:
    assert load(key).count('played 水位')==2 and load(key).count('"bad":[],"wide":0')==4
assert 'progressive history and exact quote pass' in load('test-recaps')
assert 'physical gestures, silence, mahjong, photos, heat "pass"' in load('test-e2e')
assert '3/3 + ink' in load('test-social')
checks=[]
for n in (game,zipfile_path,out/'试玩导览.html',out/'玩法说明.txt'):
    checks.append(digest(n)+'  '+n.name)
(out/'SHA256SUMS.txt').write_text('\n'.join(checks)+'\n')
print('通过。',len(manifest),'个游戏文件，2 种离线入口，29 张导览截图。')
print(*checks,sep='\n')
