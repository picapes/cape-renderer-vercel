# PiCapes Capes Renderer

Serverless Minecraft Cape renderer on Vercel using Puppeteer and `@sparticuz/chromium`

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpicapes%2Fcape-renderer-vercel&env=PASSWORD&envDescription=Set%20the%20PASSWORD%20environment%20variable%20required%20by%20your%20deployment)

Uses:

* Vercel [Puppeteer](https://vercel.com/templates/next.js/puppeteer-on-vercel) & [@sparticuz/chromium](https://github.com/Sparticuz/chromium)
* [skinview3d](https://github.com/bs-community/skinview3d)

This acts as a micro-service, for the `/rendercape` command in PiCapes Discord Bot because setting up **puppeter on VPS is annoying.**

## How to render capes? (Usage Guide)

### Request

Send a `POST` request to your deployment URL with the cape file in `multipart/form-data` under the key `cape` , You can also use [this Python script](/example/render.py) as an example to send a request and see how it works.

#### Curl Request example:
Replace `<your deployment url>` with the URL of your Vercel deployment & `<PASSWORD>` with password you've set during setup.

```bash
curl -X POST <your deployment url> \
  -H "password: <PASSWORD>" \
  -F "cape=@cape.png" \
  --output out.png
```

The server returns the rendered `1024x1024` image as a **PNG file** (`image/png`).

### Limitation
Vercel's own 4.5mb request limit, will return error code `413` with [`FUNCTION_PAYLOAD_TOO_LARGE`](https://vercel.com/docs/errors/function_payload_too_large)

**Not an major issue,** capes mostly don't reach 4.5mb size and can be optimized easily.

---

~ by PiCapes - Minecraft Capes for all.
