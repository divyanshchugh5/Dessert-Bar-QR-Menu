# QR Menu — Dessert Bar by Bassant

This is a minimal static menu and QR code generator. The QR images point to the menu page with a `table` query parameter (e.g. `?table=T1`).

Setup

1. Install dependencies:

```bash
cd "qr-menu"
npm install
```

2. Edit the `BASE_URL` in `qr-generator.js` or pass a public/local URL with `--baseUrl=`.

Generate the single universal QR code:

```bash
# from qr-menu folder
npm run generate:qrcodes -- --baseUrl=http://localhost:8080/index.html
```

For a public host, use the public full URL:

```bash
npm run generate:qrcodes -- --baseUrl=https://your-site.com/index.html
```

Output will be written to `qrcodes/menu-qr.png`.

If Node/npm is not installed, use the Python fallback:

```powershell
cd "qr-menu"
python -m pip install --user qrcode[pil]
python py-qr-generator.py
```

To use a custom URL:

```powershell
$env:BASE_URL = "http://localhost:8080/index.html"
python py-qr-generator.py
```

Deploying publicly

Option 1: Netlify (fastest)
1. Go to https://app.netlify.com/
2. Create a free account.
3. Drag the entire `qr-menu` folder onto the deploy area.
4. Wait for the site to publish.
5. Copy the published URL, for example `https://dessert-bar-by-bassant.netlify.app`.

Option 2: GitHub Pages
1. Create a GitHub repo and push the `qr-menu` folder contents.
2. In the repo settings, enable GitHub Pages and set the source to the `main` branch and root folder.
3. GitHub will publish the site at `https://<your-username>.github.io/<repo-name>/`.

Option 3: Vercel
1. Go to https://vercel.com/ and sign in.
2. Import the repo containing `qr-menu`.
3. Deploy as a static site.
4. Use the published URL.

Generate the QR for the live site

Once your page is live, update the QR generator URL and run either Node or Python.

Example with Node:
```powershell
cd "c:\Users\CPA_b\OneDrive\Desktop\Ice Cream Parlour By Bassant\qr-menu"
npm install
npm run generate:qrcodes -- --baseUrl=https://your-live-url/index.html
```

Example with Python:
```powershell
cd "c:\Users\CPA_b\OneDrive\Desktop\Ice Cream Parlour By Bassant\qr-menu"
python -m pip install --user qrcode[pil]
$env:BASE_URL = "https://your-live-url/index.html"
python py-qr-generator.py
```

The QR image will be written to `qrcodes/menu-qr.png`. Print that one QR and paste it on every table.
