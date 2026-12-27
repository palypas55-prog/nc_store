// حقيقي: GEMINI_API_KEY=.. GOOGLE_VISION_API_KEY=.. node test_gl.mjs site/_worker.js photo1.jpg photo2.jpg
import fs from "fs";
const [, , worker, ...imgs] = process.argv, s = fs.readFileSync(worker, "utf8");
const code = s.slice(s.indexOf("async function gPost"), s.indexOf("async function savePhoto"));
const run = new Function("safe", code + "return geminiWeb")((v, n) => String(v || "").slice(0, n));
for (const f of imgs) { const t = Date.now(); console.log(f, JSON.stringify(await run(process.env, fs.readFileSync(f).toString("base64"), /png$/i.test(f) ? "image/png" : "image/jpeg"), null, 1), (Date.now() - t) / 1000 + "s"); }
