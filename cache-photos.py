"""Optional: download Pexels assets to this project, then enable offline photos.
Run from any directory: python3 cache-photos.py. Standard library only.
"""
from pathlib import Path
from urllib.request import Request, urlopen
import re
root = Path(__file__).resolve().parent
file = root / 'js' / 'data.js'
s = file.read_text(encoding='utf-8')
photos = re.findall(r'(\w+)\s*:\s*(\d+)', re.search(r'const photos=\{(.*?)\};', s, re.S).group(1))
out = root / 'assets' / 'photos'
out.mkdir(exist_ok=True)
for name, ident in photos:
    path = out / (name + '.jpg')
    url = f'https://images.pexels.com/photos/{ident}/pexels-photo-{ident}.jpeg?auto=compress&cs=tinysrgb&w=1400'
    with urlopen(Request(url, headers={'User-Agent':'Mozilla/5.0'}), timeout=30) as response:
        data = response.read(12_000_001)
    if len(data) > 12_000_000 or not data.startswith(b'\xff\xd8'):
        raise ValueError(f'Unexpected image response: {name}')
    path.write_bytes(data)
    print(name, len(data))
file.write_text(s.replace('localPhotos:false', 'localPhotos:true'), encoding='utf-8')
print('Local photos enabled.')
