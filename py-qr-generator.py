import os
from urllib.parse import quote

try:
    import qrcode
except ImportError:
    raise SystemExit('Please install qrcode: python -m pip install qrcode[pil]')

base_url = os.environ.get('BASE_URL', 'http://localhost:8080/index.html')
output_name = os.environ.get('OUTPUT', 'qrcodes/menu-qr.png')

os.makedirs(os.path.dirname(output_name), exist_ok=True)
qr = qrcode.QRCode(box_size=10, border=2)
qr.add_data(base_url)
qr.make(fit=True)
img = qr.make_image(fill_color='black', back_color='white')
img.save(output_name)
print(f'Written {output_name} -> {base_url}')
print('Use the same QR on every table.')
