import subprocess
import re
from pathlib import Path

files = sorted(Path('/home/user/sat/public/questions').glob('*.jpg'))
print('total files:', len(files))

leaked = []
for f in files:
    proc = subprocess.run(['tesseract', str(f), '-', '--psm', '6'], capture_output=True, text=True)
    text = proc.stdout
    if re.search(r'Correct\s*Answer', text, re.I) or re.search(r'\bRationale\b', text, re.I):
        leaked.append(f.name)

print('leaked:', len(leaked))
for name in leaked:
    print(' ', name)
