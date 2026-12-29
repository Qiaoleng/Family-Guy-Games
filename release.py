import os,zipfile,hashlib,json,pathlib,shutil
from pathlib import Path
out=Path('发行_3.0')
manifest=json.loads(Path('检查/发行白名单.json').read_text())
package=out/'水位3.0_离线游戏.zip'
guide=Path('玩法说明.txt')
def checked(k):
    data=Path('水位',k).read_bytes()
    assert hashlib.sha256(data).hexdigest()==manifest[k]
    return data
import subprocess,sys
subprocess.run([sys.executable,'-I','guide.py'],check=True)
booklet=Path('检查/试玩导览.html').read_bytes()
with zipfile.ZipFile(str(package)+'.tmp','w') as z:
    for k in manifest:
        z.writestr('水位/'+k,checked(k),compress_type=zipfile.ZIP_DEFLATED if k.endswith(('.html','.js','.css')) else zipfile.ZIP_STORED)
    z.writestr('水位/玩法说明.txt',guide.read_bytes(),compress_type=zipfile.ZIP_DEFLATED)
    z.writestr('水位/试玩导览.html',booklet,compress_type=zipfile.ZIP_DEFLATED)
shutil.copyfile(guide,out/'玩法说明.txt')
where=Path('校验/解压验收')
with zipfile.ZipFile(str(package)+'.tmp','r') as z:
    assert z.testzip()==None
    assert len(z.namelist())==len(manifest)+2
    assert z.read('水位/试玩导览.html')==booklet and z.read('水位/玩法说明.txt')==guide.read_bytes()
    for k in manifest:
        assert hashlib.sha256(z.read('水位/'+k)).hexdigest()==manifest[k]
    z.extractall(where)
os.replace(str(package)+'.tmp',package)
print('ZIP 解压比对通过',round(package.stat().st_size/1048576,2),'MiB')
