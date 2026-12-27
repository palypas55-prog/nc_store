// اختبار حقيقي: Cloudflare Workers AI + KV عبر REST. التشغيل (Node 18+):
// CF_ACCOUNT_ID=.. CF_API_TOKEN=.. CF_KV_ID=.. node test_real.mjs _worker.js photo.jpg
import fs from "fs";
const [, , worker, img] = process.argv, { CF_ACCOUNT_ID: acc, CF_API_TOKEN: tok, CF_KV_ID: ns } = process.env;
if (!acc || !tok || !ns || !img) throw new Error("ينقص CF_ACCOUNT_ID / CF_API_TOKEN / CF_KV_ID أو مسار الملفات");
const base = `https://api.cloudflare.com/client/v4/accounts/${acc}`, auth = { Authorization: "Bearer " + tok };
async function cf(path, init = {}) {
  const r = await fetch(base + path, { ...init, headers: { ...auth, ...init.headers } });
  if (!r.ok) throw new Error(r.status + " " + (await r.text()).slice(0, 300));
  return r;
}
// KV: مفتاح مؤقت فقط، لا يلمس بيانات المتجر
const k = `/storage/kv/namespaces/${ns}/values/test%3Aprobe`;
await cf(k + "?expiration_ttl=60", { method: "PUT", body: "ok" });
console.log("KV:", await (await cf(k)).text());
await cf(k, { method: "DELETE" });
const env = { AI: { run: async (model, body) => {
  const j = await (await cf("/ai/run/" + model, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })).json();
  console.log("--- رد خام:", JSON.stringify(j.result).slice(0, 900));
  return j.result;
} } };
const s = fs.readFileSync(worker, "utf8"), cut = (a, b) => s.slice(s.indexOf(a), s.indexOf(b));
const code = cut("const clean =", "const ipOf") + cut("const VISION_MODEL", "const today") + cut("const aiText", "async function aiCall")
  + cut("const VISION_MAX", "async function lensVision") + cut("const partKey", "const getPart") + cut("const refKey", "async function savePhoto");
const { call, parse, verify, v3, save } = new Function(code + "return{call:aiVisionCall,parse:visionResult,verify:verifyVision,v3:visual3,save:saveRef}")();
const data = fs.readFileSync(img).toString("base64"), mime = /png$/i.test(img) ? "image/png" : "image/jpeg";
const first = parse(await call(env, data, mime));
console.log("الأولي:", first);
console.log("النهائي:", await verify(env, data, mime, first));
// Visual Search: مراجع بصيغة "Tecno Spark 8 Pro=ref.jpg" بعد صورة الفحص
const mem = {}; env.DB = { get: async k => mem[k] || null, put: async (k, v) => { mem[k] = v; } };
for (const arg of process.argv.slice(4)) { const [name, file] = arg.split("="), [brand, ...m] = name.split(" ");
  console.log(name, await m.length && await save(env, { brand, model: m.join(" "), image: fs.readFileSync(file).toString("base64"), mimeType: "image/jpeg" })); }
const t0 = Date.now(), r3 = await v3(env, data, mime);
console.log("V3:", JSON.stringify({ ...r3, candidates: r3.candidates.map(c => ({ ...c, img: !!c.img })) }, null, 1), (Date.now() - t0) / 1000 + "s");
