# PiCapes Capes Renderer

Cape renderer on Vercel using Puppeteer and `@sparticuz/chromium`.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpicapes%2Fcape-renderer-vercel&env=PASSWORD&envDescription=Set%20the%20PASSWORD%20environment%20variable%20required%20by%20your%20deployment)

Uses:

* Vercel [Puppeteer](https://vercel.com/templates/next.js/puppeteer-on-vercel) & [@sparticuz/chromium](https://github.com/Sparticuz/chromium)
* [skinview3d](https://github.com/bs-community/skinview3d)

## How to render capes? (Usage Guide)

### Request

Send a `POST` request to your deployment URL with the cape file in `multipart/form-data` under the key `cape` (sending a `GET` request returns `405 Method Not Allowed`). You can also use [this Python script](/example/render.py) as an example to send a request and see how it works.

#### Curl Request example:
Replace `<your deployment url>` with the URL of your Vercel deployment & `<PASSWORD>` with password you've set during setup.

```bash
curl -X POST <your deployment url> \
  -H "x-password: <PASSWORD>" \
  -F "cape=@cape.png" \
  --output out.png

```

The server returns the rendered `1024x1024` image as a **PNG file** (`image/png`).

---

~ by PiCapes - Minecraft Capes for all.
