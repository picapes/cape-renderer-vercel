// Copyright (c) 2026 PiCapes
// All rights reserved.

import path from "node:path";
import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";

const BUNDLE = path.join(process.cwd(), "public", "skinview3d.bundle.js");
const USAGE = "PiCapes Cape Renderer (Vercel)\nUsage: https://github.com/picapes/cape-renderer-vercel";

export function GET() {
    return new Response(USAGE, { status: 405 });
}

export async function POST(request) {
    let browser;

    try {
        const form = await request.formData().catch(() => null);
        const cape = form?.get("cape");

        if (!cape || typeof cape === "string") {
            return new Response("Missing 'cape' file", { status: 400 });
        }

        const base64 = Buffer.from(await cape.arrayBuffer()).toString("base64");
        const capeDataUrl = `data:${cape.type || "image/png"};base64,${base64}`;

        browser = await puppeteer.launch({
            args: chromium.args,
            executablePath: await chromium.executablePath(),
            headless: "shell"
        });

        const page = await browser.newPage();
        await page.addScriptTag({ path: BUNDLE });

        const dataUrl = await page.evaluate(async (capeDataUrl) => {
            const canvas = document.createElement("canvas");

            const viewer = new skinview3d.SkinViewer({
                canvas,
                width: 1024,
                height: 1024,
                pixelRatio: 1,
                preserveDrawingBuffer: true
            });

            viewer.fov = 35;
            viewer.zoom = 0.5;
            viewer.camera.rotation.set(-3.025, -0.5, -3.05);
            viewer.camera.position.set(-20, 10, -30);
            viewer.playerObject.position.x += -1.5;
            viewer.playerObject.position.y += 0.98;

            await viewer.loadCape(capeDataUrl);
            viewer.render();

            return canvas.toDataURL("image/png");
        }, capeDataUrl);

        return new Response(Buffer.from(dataUrl.split(",")[1], "base64"), {
            headers: { "Content-Type": "image/png" }
        });

    } catch (err) {
        console.error(err);
        return new Response("Render failed", { status: 500 });

    } finally {
        await browser?.close();
    }
}
