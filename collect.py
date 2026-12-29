"""收集试玩导览实际展示的画面。已附截图时无须重新采集。"""
from pathlib import Path
import re, shutil
p=Path("导览图")
p.mkdir(exist_ok=True)
items=set(re.findall(r"'((?:scan(?:desk|phone|plus)|v3-(?:e2e|pairs)|rr1)-[A-Za-z0-9_-]+)'",Path('guide.py').read_text()))
for name in sorted(items):
    src=Path('校验',name+'.jpg')
    if not src.is_file(): raise FileNotFoundError(src)
    shutil.copyfile(src,p/src.name)
print(len(items),'张导览实机截图')
