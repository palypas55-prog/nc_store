// Cloudflare Pages (advanced mode) — NC_store
// المنتجات والأسعار تُحفظ في KV ويديرها المدير من داخل المتجر. الأسعار لا تُرسل إلا لمن سجّل الدخول.
const NAMES = ["بطارية آيفون XMAX", "بطارية آيفون 12 / 12PRO", "شاشة آيفون 12PRO (HD+)", "شاشة آيفون 13PRO (HD+)", "بخاخ 530", "عصارة سيليكون E8000 كبير", "عصارة سيليكون E8000 صغير", "بطارية آيفون 14PRO MAX (SUPER)", "بطارية آيفون XG (SUPER)", "بطارية آيفون 15PRO (SAMURAI)", "بطارية آيفون 12PRO MAX (SAMURAI)", "بطارية آيفون 13PRO (SAMURAI)", "بطارية آيفون 15PRO MAX (SAMURAI)", "بطارية آيفون 6G (SAMURAI)", "بطارية آيفون 6S (SAMURAI)", "بطارية آيفون XG (SAMURAI)", "بطارية آيفون XS (SAMURAI)", "فلات شحن آيفون 11G (SEC)", "فلات شحن آيفون 12PRO MAX (SEC)", "فلات شحن آيفون 13G (SEC)", "فلات شحن آيفون 13PRO MAX (SEC)", "فلات شحن آيفون", "فلات شحن آيفون 15PRO MAX (SEC)", "فلات شحن آيفون 14PRO MAX (SEC)", "فلات شحن آيفون 16PRO MAX (SEC)", "فلات شحن آيفون 7P (SEC)", "فلات شحن آيفون 8P (SEC)", "فلات شحن آيفون X (SEC)", "فلات شحن آيفون XR (SEC)", "فلات شحن آيفون XS (SEC)", "شاشة سامسونج A025 / A037 / A035 / A042 / A04E", "شاشة سامسونج A04 / A04S", "شاشة سامسونج A05 وكالة", "شاشة سامسونج A05S", "شاشة سامسونج A06 وكالة", "شاشة سامسونج A10 وكالة", "شاشة سامسونج A10S", "شاشة سامسونج A12 / A022 / A127 / M12 / A04S", "شاشة سامسونج A13 / A13S / A23 4G / M36 / M23", "شاشة سامسونج A145 P 4G وكالة", "شاشة سامسونج A145 F 5G وكالة", "شاشة سامسونج A15 W/F INC", "شاشة سامسونج A16 4G W/F INC", "شاشة سامسونج A20S وكالة", "شاشة سامسونج A21S وكالة", "شاشة سامسونج A30 / A50 INC", "شاشة سامسونج A30S W/F INC", "شاشة سامسونج A31 W/F INC", "شاشة سامسونج A51 W/F INC", "شاشة هواوي Y9 PRIME 2019 (H-FIX)", "شاشة هونر Y9S (H-FIX)", "شاشة انفنكس SMART 10 / SMART 10 PLUS / SPARK", "شاشة انفنكس HOT 30 / NOTE 30 / SPARK 10 PRO", "شاشة هواوي Y9 PRIME 2019 (GOLD)", "شاشة هونر Y9S (GOLD)", "شاشة انفنكس HOT 30 PLAY / ITEL P40 PLUS", "شاشة انفنكس NOTE 30 PRO / CAMON 20", "شاشة انفنكس NOTE 40 PRO / NOTE 40 PRO PLUS (1)", "شاشة انفنكس NOTE 40 PRO / NOTE 40 PRO PLUS (2)", "شاشة انفنكس SMART 7 / SMART 7 PLUS", "شاشة انفنكس SMART 8 / SMART 8 HD / SPARK", "شاشة انفنكس SMART 9 / SMART 9 HD / HOT 50", "شاشة آيفون 11G (HD+)", "شاشة آيفون 11G ORG", "شاشة آيفون 11PRO AMOLED", "شاشة آيفون 11PRO MAX AMOLED", "شاشة آيفون 11PRO MAX INC", "شاشة آيفون 12PRO MAX (HD+)", "شاشة آيفون 13G AMOLED", "شاشة آيفون 13PRO MAX OLED SOFT", "شاشة آيفون 13PRO MAX (HD+)", "شاشة آيفون 13G (HD+ SZONE)", "شاشة آيفون 15PRO MAX SOFT OLED", "شاشة آيفون 15PRO MAX (HD+)", "شاشة آيفون 16PRO MAX SOFT OLED", "شاشة آيفون 16PRO MAX (HD+) SZ", "شاشة آيفون 7P (FULL HD)", "شاشة آيفون 8P (FULL HD)", "شاشة آيفون XG INC", "شاشة آيفون XS AMOLED", "شاشة آيفون XMAX AMOLED", "شاشة آيفون XMAX (HD) SZ", "شاشة آيفون 14PRO MAX SOFT OLED", "شاشة انفنكس HOT 30 PLAY / ITEL P40 PLUS (2)", "شاشة انفنكس NOTE 10 / NOTE 11S / NOTE 11P", "شاشة آيفون 14PRO MAX INC S-ZONE", "شاشة آيفون XR INC S-ZONE", "شاشة آيفون XS INC S-ZONE", "فلات سماعة آيفون 11G", "فلات سماعة آيفون 11PRO MAX", "فلات سماعة آيفون 12PRO MAX", "فلات سماعة آيفون 13PRO MAX", "فلات سنسر آيفون 14PRO MAX", "فلات سنسر آيفون 15PRO MAX", "فلات سماعة آيفون 8P", "فلات سماعة آيفون XG", "فلات سماعة آيفون XR", "فلات سماعة آيفون XS", "شاشة سامسونج A11", "شاشة آيفون 12PRO MAX SOFT OLED", "شاصي آيفون 14PRO MAX تصنيع", "بطارية آيفون 8P Z", "بطارية آيفون 13PRO MAX Z", "بطارية آيفون 13G Z", "بطارية آيفون 13PRO Z", "شاشة LCD آيباد 10 / 10.2 / 8 / 9 Z", "شاشة LCD هواوي باد X9 / X8 PRO 11.5 Z", "شاشة LCD هواوي باد X8 10.1 Z", "غطاء خلفي آيفون 15PRO MAX Z", "غطاء خلفي آيفون 11G Z", "غطاء خلفي آيفون 12PRO Z", "غطاء خلفي آيفون 12PRO MAX Z", "شاشة LCD هواوي X8A / 90 LITE / X50I Z", "شاشة LCD هواوي X6A / X5 PLUS Z", "شاشة LCD هواوي 50 LITE 4G Z", "شاشة LCD هواوي 8X / Y8S Z", "شاشة LCD هواوي X7A Z", "بطارية آيفون 11PRO MAX", "شاشة انفنكس HOT 50PRO / SPARK 30 PRO / IT", "شاشة آيباد 7 / 8 / 9 وكالة", "بطارية آيفون 11G", "شاشة آيفون 12 / 12PRO ITRUCOLOR HD", "فلات سماعة آيفون 12 / 12PRO", "بطارية آيفون XMAX MONSTER", "تاتش آيباد 7 أسود ORG", "تاج آيباد 7 أسود وكالة", "بطارية سامسونج S22 ULTRA HICAP", "بطارية سامسونج S23 ULTRA HICAP", "جرس آيفون 12PRO MAX", "شاشة هونر X5 2023 وكالة", "شاشة هونر X5B وكالة", "شاشة هونر X5C / X5 PLUS وكالة", "شاشة هونر X5D وكالة", "شاشة هونر X6 2022 وكالة", "شاشة هونر X6B وكالة", "شاشة هونر X6C وكالة", "شاشة هونر X6D وكالة", "شاشة هونر X7 2022 وكالة", "شاشة هونر X7A وكالة", "شاشة هونر X7B وكالة", "شاشة هونر X7C وكالة", "شاشة هونر X7D وكالة", "شاشة هونر X8 2022 RUBBER+HD وكالة", "شاشة هونر X8A 2023 +HD وكالة", "شاشة انفنكس HOT 50PRO INC / SPARK 30 PRO", "شاشة انفنكس HOT 11S / CAMON 19 NEO / CA", "شاشة آيفون 11G (FULL HD) HCG", "شاشة هونر Y9 2019 NEW BRAND", "شاشة آيفون 12 / 12PRO KIN POTA", "شاشة آيفون 13G KIN POTA", "شاشة هونر X9 2022 (FULL HD) KIN BOOTA", "شاشة ريلمي C71 وكالة", "جرس آيفون XG ORG", "غطاء خلفي آيفون 13PRO Z", "غطاء خلفي آيفون 13PRO MAX Z", "غطاء خلفي آيفون 14PRO MAX Z", "تاج آيباد Z 10", "شاشة LCD آيفون 11PRO Z", "شاشة LCD ريلمي 8I / 9I / OPPO A96 Z", "شاشة LCD ريلمي G65 / 12X 5G Z", "شاشة LCD ريلمي C55 / C67 / 11 5G Z", "شاشة LCD ريلمي C21 2021 / C20 / C11 2021 / NARZO 50I", "شاشة LCD سامسونج A325F / A32 4G W/F Z", "شاشة LCD انفنكس NOTE 7 / HOT 9 Z", "شاشة LCD انفنكس HOT 10L / SPARK 7 Z", "شاشة LCD انفنكس HOT 8 Z", "شاشة LCD انفنكس SMART 6 Z", "شاشة LCD انفنكس HOT 10 Z", "شاشة LCD انفنكس SMART 6 HD / HOT 12 Z"];
const PRICES = [14000, 15000, 22000, 25000, 5000, 5000, 4000, 19000, 17000, 23000, 22000, 19000, 24000, 9000, 9000, 15000, 15000, 10000, 18000, 13000, 18000, 22000, 18000, 22000, 18000, 6000, 6000, 7000, 7000, 7000, 13000, 13000, 14000, 14000, 14000, 13000, 13000, 12000, 13000, 13000, 13000, 16000, 16000, 14000, 15000, 15000, 15000, 15000, 16000, 14000, 14000, 14000, 14000, 18000, 18000, 14000, 15000, 45000, 18000, 13000, 13000, 14000, 19000, 30000, 39000, 47000, 22000, 23000, 50000, 66000, 30000, 23000, 68000, 34000, 135000, 55000, 16000, 16000, 18000, 36000, 48000, 22000, 70000, 16000, 17000, 28000, 18000, 20000, 9000, 10000, 10000, 8000, 15000, 8000, 8000, 9000, 8000, 9000, 13000, 67000, 33000, 6000, 15000, 12000, 15000, 70000, 50000, 35000, 18000, 5000, 8000, 8000, 14000, 13000, 15000, 12000, 18000, 21000, 19000, 70000, 15000, 22000, 10000, 16000, 18000, 18000, 22000, 22000, 10000, 13000, 14000, 15000, 15000, 14000, 14000, 15000, 16000, 14000, 14000, 15000, 15000, 15000, 15000, 15000, 16000, 15000, 26000, 15000, 22000, 22000, 19000, 15000, 8000, 10000, 10000, 10000, 15000, 22000, 13000, 13000, 13000, 12000, 32000, 12000, 12000, 10000, 12000, 12000, 12000];
const CATS = ["bi", "bi", "si", "si", "tl", "tl", "tl", "bi", "bi", "bi", "bi", "bi", "bi", "bi", "bi", "bi", "bi", "fl", "fl", "fl", "fl", "fl", "fl", "fl", "fl", "fl", "fl", "fl", "fl", "fl", "ss", "ss", "ss", "ss", "ss", "ss", "ss", "ss", "ss", "ss", "ss", "ss", "ss", "ss", "ss", "ss", "ss", "ss", "ss", "sh", "sh", "sn", "sn", "sh", "sh", "sn", "sn", "sn", "sn", "sn", "sn", "sn", "si", "si", "si", "si", "si", "si", "si", "si", "si", "si", "si", "si", "si", "si", "si", "si", "si", "si", "si", "si", "si", "sn", "sn", "si", "si", "si", "fs", "fs", "fs", "fs", "fs", "fs", "fs", "fs", "fs", "fs", "ss", "si", "ch", "bi", "bi", "bi", "bi", "ip", "ip", "ip", "bc", "bc", "bc", "bc", "sh", "sh", "sh", "sh", "sh", "bi", "sn", "ip", "bi", "si", "fs", "bi", "ip", "ip", "bs", "bs", "fs", "sh", "sh", "sh", "sh", "sh", "sh", "sh", "sh", "sh", "sh", "sh", "sh", "sh", "sh", "sh", "sn", "sn", "si", "sh", "si", "si", "sh", "so", "fs", "bc", "bc", "bc", "ip", "si", "so", "so", "so", "so", "ss", "sn", "sn", "sn", "sn", "sn", "sn"];
const CATKEYS = ["si","bi","fl","fs","ip","ss","sh","sn","so","bs","bc","ch","tl"];
const SEED = NAMES.map((n, i) => ({ id: i, n, c: CATS[i], p: PRICES[i], h: 0 }));
const SPLITS = {"شاشة سامسونج A025 / A037 / A035 / A042 / A04E": ["شاشة سامسونج A025", "شاشة سامسونج A037", "شاشة سامسونج A035", "شاشة سامسونج A042", "شاشة سامسونج A04E"], "شاشة سامسونج A04 / A04S": ["شاشة سامسونج A04", "شاشة سامسونج A04S"], "شاشة سامسونج A12 / A022 / A127 / M12 / A04S": ["شاشة سامسونج A12", "شاشة سامسونج A022", "شاشة سامسونج A127", "شاشة سامسونج M12"], "شاشة سامسونج A13 / A13S / A23 4G / M36 / M23": ["شاشة سامسونج A13", "شاشة سامسونج A13S", "شاشة سامسونج A23 4G", "شاشة سامسونج M36", "شاشة سامسونج M23"], "شاشة سامسونج A30 / A50 INC": ["شاشة سامسونج A30 INC", "شاشة سامسونج A50 INC"], "شاشة LCD سامسونج A325F / A32 4G W/F Z": ["شاشة LCD سامسونج A325F W/F Z", "شاشة LCD سامسونج A32 4G W/F Z"], "شاشة انفنكس SMART 10 / SMART 10 PLUS / SPARK": ["شاشة انفنكس SMART 10", "شاشة انفنكس SMART 10 PLUS", "شاشة انفنكس SPARK"], "شاشة انفنكس HOT 30 / NOTE 30 / SPARK 10 PRO": ["شاشة انفنكس HOT 30", "شاشة انفنكس NOTE 30", "شاشة انفنكس SPARK 10 PRO"], "شاشة انفنكس HOT 30 PLAY / ITEL P40 PLUS": ["شاشة انفنكس HOT 30 PLAY", "شاشة انفنكس ITEL P40 PLUS"], "شاشة انفنكس NOTE 30 PRO / CAMON 20": ["شاشة انفنكس NOTE 30 PRO", "شاشة انفنكس CAMON 20"], "شاشة انفنكس NOTE 40 PRO / NOTE 40 PRO PLUS (1)": ["شاشة انفنكس NOTE 40 PRO (1)", "شاشة انفنكس NOTE 40 PRO PLUS (1)"], "شاشة انفنكس NOTE 40 PRO / NOTE 40 PRO PLUS (2)": ["شاشة انفنكس NOTE 40 PRO (2)", "شاشة انفنكس NOTE 40 PRO PLUS (2)"], "شاشة انفنكس SMART 7 / SMART 7 PLUS": ["شاشة انفنكس SMART 7", "شاشة انفنكس SMART 7 PLUS"], "شاشة انفنكس SMART 8 / SMART 8 HD / SPARK": ["شاشة انفنكس SMART 8", "شاشة انفنكس SMART 8 HD", "شاشة انفنكس SPARK"], "شاشة انفنكس SMART 9 / SMART 9 HD / HOT 50": ["شاشة انفنكس SMART 9", "شاشة انفنكس SMART 9 HD", "شاشة انفنكس HOT 50"], "شاشة انفنكس HOT 30 PLAY / ITEL P40 PLUS (2)": ["شاشة انفنكس HOT 30 PLAY (2)", "شاشة انفنكس ITEL P40 PLUS (2)"], "شاشة انفنكس NOTE 10 / NOTE 11S / NOTE 11P": ["شاشة انفنكس NOTE 10", "شاشة انفنكس NOTE 11S", "شاشة انفنكس NOTE 11P"], "شاشة انفنكس HOT 50PRO / SPARK 30 PRO / IT": ["شاشة انفنكس HOT 50PRO", "شاشة انفنكس SPARK 30 PRO"], "شاشة انفنكس HOT 50PRO INC / SPARK 30 PRO": ["شاشة انفنكس HOT 50PRO INC", "شاشة انفنكس SPARK 30 PRO"], "شاشة انفنكس HOT 11S / CAMON 19 NEO / CA": ["شاشة انفنكس HOT 11S", "شاشة انفنكس CAMON 19 NEO"], "شاشة LCD انفنكس NOTE 7 / HOT 9 Z": ["شاشة LCD انفنكس NOTE 7 Z", "شاشة LCD انفنكس HOT 9 Z"], "شاشة LCD انفنكس HOT 10L / SPARK 7 Z": ["شاشة LCD انفنكس HOT 10L Z", "شاشة LCD انفنكس SPARK 7 Z"], "شاشة LCD انفنكس SMART 6 HD / HOT 12 Z": ["شاشة LCD انفنكس SMART 6 HD Z", "شاشة LCD انفنكس HOT 12 Z"], "شاشة LCD هواوي X8A / 90 LITE / X50I Z": ["شاشة LCD هواوي X8A Z", "شاشة LCD هواوي 90 LITE Z", "شاشة LCD هواوي X50I Z"], "شاشة LCD هواوي X6A / X5 PLUS Z": ["شاشة LCD هواوي X6A Z", "شاشة LCD هواوي X5 PLUS Z"], "شاشة LCD هواوي 8X / Y8S Z": ["شاشة LCD هواوي 8X Z", "شاشة LCD هواوي Y8S Z"], "شاشة هونر X5C / X5 PLUS وكالة": ["شاشة هونر X5C وكالة", "شاشة هونر X5 PLUS وكالة"], "شاشة LCD هواوي باد X9 / X8 PRO 11.5 Z": ["شاشة LCD هواوي باد X9 Z", "شاشة LCD هواوي باد X8 PRO 11.5 Z"]};
const ADMIN_PHONE = "07822025579";

const enc = new TextEncoder();
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
const rnd = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const fmt = n => Number(n || 0).toLocaleString("en-US") + " د.ع";
const clean = (v, n) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, n);
const normPhone = x => { let n = String(x ?? "").replace(/\D/g, ""); if (n.startsWith("964")) n = "0" + n.slice(3); else if (n.length === 10 && n[0] === "7") n = "0" + n; return n; };
function parseLL(u) {
  let s = String(u || ""); try { s = decodeURIComponent(s); } catch (e) {}
  const m = s.match(/@(-?\d{1,3}\.\d+),(-?\d{1,3}\.\d+)/) || s.match(/[?&](?:q|ll|query|destination|center)=(-?\d{1,3}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/i) || s.match(/!3d(-?\d{1,3}\.\d+)!4d(-?\d{1,3}\.\d+)/) || s.match(/\/(-?\d{1,3}\.\d{3,}),(-?\d{1,3}\.\d{3,})/);
  if (!m) return null;
  const a = +m[1], b = +m[2];
  return Math.abs(a) <= 90 && Math.abs(b) <= 180 ? [a, b] : null;
}
async function resolveLL(u) {
  let ll = parseLL(u); if (ll) return ll;
  try {
    let cur = u;
    for (let i = 0; i < 4; i++) {
      const h = new URL(cur).hostname;
      if (!/(^|\.)(goo\.gl|google\.com|g\.co)$/.test(h)) break;
      const r = await fetch(cur, { redirect: "manual", headers: { "User-Agent": "Mozilla/5.0" } });
      const loc = r.headers.get("Location"); if (!loc) break;
      cur = new URL(loc, cur).href; ll = parseLL(cur); if (ll) return ll;
    }
  } catch (e) {}
  return null;
}
const IMG_RE = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
const okImg = (s, max) => typeof s === "string" && s.length <= max && IMG_RE.test(s);
function imgResp(d, cache) {
  const m = String(d || "").match(/^data:(image\/[a-z]+);base64,(.*)$/);
  if (!m) return json({ error: "لا توجد صورة" }, 404);
  const bin = Uint8Array.from(atob(m[2]), c => c.charCodeAt(0));
  return new Response(bin, { headers: { "Content-Type": m[1], "Cache-Control": cache } });
}
async function listAll(env, prefix) {
  const out = []; let cursor;
  for (let i = 0; i < 6; i++) {
    const r = await env.DB.list({ prefix, cursor });
    out.push(...r.keys.map(k => k.name));
    if (r.list_complete || !r.cursor) break; cursor = r.cursor;
  }
  return out;
}
const adminPin = env => String(env.ADMIN_PIN || "20033");

async function hashPin(pin, salt) {
  const key = await crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(salt), iterations: 100000, hash: "SHA-256" }, key, 256);
  return hex(bits);
}
async function tg(env, text) {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return false;
  try {
    const r = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text })
    });
    return r.ok;
  } catch (e) { return false; }
}
async function wa(env, text) {
  if (!env.CALLMEBOT_APIKEY) return false;
  try {
    const ph = String(env.CALLMEBOT_PHONE || "+9647813133347");
    const r = await fetch("https://api.callmebot.com/whatsapp.php?phone=" + encodeURIComponent(ph) + "&apikey=" + encodeURIComponent(env.CALLMEBOT_APIKEY) + "&text=" + encodeURIComponent(text));
    return r.ok;
  } catch (e) { return false; }
}
const bg = (ctx, p) => { if (ctx && ctx.waitUntil) ctx.waitUntil(p); else p.catch(() => {}); };
const notify = async (env, text) => { const r = await Promise.all([tg(env, text), wa(env, text)]); return r[0] || r[1]; };
async function getCatalog(env) {
  const raw = await env.DB.get("catalog");
  if (raw) {
    const c = JSON.parse(raw);
    if (c.mig !== 4) {
      const out = [];
      for (const it of c.items) {
        const ns = SPLITS[it.n];
        if (!ns) { out.push(it); continue; }
        ns.forEach((n, i) => out.push(i === 0 ? { ...it, n } : { ...it, id: c.next++, n }));
      }
      c.items = out; c.mig = 4;
      await env.DB.put("catalog", JSON.stringify(c));
    }
    return c;
  }
  const c = { items: SEED, next: SEED.length, mig: 4 };
  await env.DB.put("catalog", JSON.stringify(c));
  return c;
}
const saveCatalog = (env, c) => env.DB.put("catalog", JSON.stringify(c));
const pricesMap = (items, all) => { const m = {}; for (const x of items) if (all || !x.h) m[x.id] = x.p; return m; };
async function newSession(env, phone) {
  const token = rnd(32);
  await env.DB.put("s:" + token, phone, { expirationTtl: 60 * 60 * 24 * 30 });
  if (phone !== ADMIN_PHONE) await touchSeen(env, phone, true);
  return token;
}
const profile = u => ({ nm: u.name, ph: u.phone, ct: u.city || "", ar: u.area || "", loc: u.loc || "", lm: u.lm || "" });
const LS_GAP = 10 * 60 * 1000;
async function touchSeen(env, phone, force) {
  try {
    const now = Date.now(), old = Number(await env.DB.get("ls:" + phone)) || 0;
    if (force || now - old > LS_GAP) await env.DB.put("ls:" + phone, String(now));
  } catch (e) {}
}
async function auth(request, env, tokOverride) {
  const h = request.headers.get("Authorization") || "";
  const tok = tokOverride || (h.startsWith("Bearer ") ? h.slice(7) : "");
  if (!/^[0-9a-f]{64}$/.test(tok)) return null;
  const phone = await env.DB.get("s:" + tok);
  if (!phone) return null;
  const raw = await env.DB.get("u:" + phone);
  if (!raw) return null;
  const user = JSON.parse(raw);
  if (phone !== ADMIN_PHONE && user.status && user.status !== "approved") return null;
  return { phone, user, admin: phone === ADMIN_PHONE };
}
const pendingCount = async env => (await env.DB.list({ prefix: "p:" })).keys.length;
const newOrdersCount = async env => (await env.DB.list({ prefix: "n:" })).keys.length;
const getCoupons = async env => JSON.parse((await env.DB.get("coupons")) || "[]");
const normCode = v => String(v ?? "").replace(/\s/g, "").toUpperCase().slice(0, 20);
const supportCount = async env => (await env.DB.list({ prefix: "tn:" })).keys.length;
async function getTicket(env, phone) {
  const r = await env.DB.get("t:" + phone);
  return r ? JSON.parse(r) : null;
}
async function session(env, user, phone) {
  const cat = await getCatalog(env);
  const admin = phone === ADMIN_PHONE;
  return { token: await newSession(env, phone), profile: profile(user), prices: pricesMap(cat.items, admin), admin, pending: admin ? await pendingCount(env) : 0, orders: admin ? await newOrdersCount(env) : 0, support: admin ? await supportCount(env) : 0 };
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    const route = url.pathname.slice(5);
    if (route === "health") return json({ ok: true, db: !!env.DB, telegram: !!(env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID), whatsapp: !!env.CALLMEBOT_APIKEY });
    if (!env.DB) return json({ error: "الخادم غير مهيّأ: قاعدة البيانات DB غير مربوطة" }, 500);
    try {
      if (request.method === "GET") {
        if (route === "catalog") {
          const cat = await getCatalog(env);
          return json({ items: cat.items.filter(x => !x.h).map(x => ({ id: x.id, n: x.n, c: x.c, m: x.m || 0 })), ann: (await env.DB.get("ann")) || "" });
        }
        if (route.startsWith("img/")) {
          const id = parseInt(route.slice(4), 10);
          if (!(id >= 0)) return json({ error: "غير موجود" }, 404);
          return imgResp(await env.DB.get("pi:" + id), "public, max-age=31536000");
        }
        const a = await auth(request, env);
        if (route === "me") {
          if (!a) return json({ error: "انتهت الجلسة" }, 401);
          if (!a.admin) await touchSeen(env, a.phone);
          const cat = await getCatalog(env);
          return json({ profile: profile(a.user), prices: pricesMap(cat.items, a.admin), admin: a.admin, pending: a.admin ? await pendingCount(env) : 0, orders: a.admin ? await newOrdersCount(env) : 0, support: a.admin ? await supportCount(env) : 0 });
        }
        if (route === "myorders") {
          if (!a) return json({ error: "انتهت الجلسة" }, 401);
          const keys = (await listAll(env, "o:")).slice(-300).reverse();
          const all = await Promise.all(keys.map(async k => { const r = await env.DB.get(k); return r ? { k, ...JSON.parse(r) } : null; }));
          const orders = all.filter(o => o && o.phone === a.phone).slice(0, 30).map(o => ({ k: o.k, no: o.no, at: o.at, st: o.st, total: o.total, coupon: o.coupon, discount: o.discount, items: o.items, rate: o.rate || null }));
          return json({ orders });
        }
        if (route === "support") {
          if (!a) return json({ error: "انتهت الجلسة" }, 401);
          return json({ ticket: await getTicket(env, a.phone) });
        }
        if (route === "admin/support") {
          if (!a || !a.admin) return json({ error: "غير مصرّح" }, 403);
          const keys = await listAll(env, "t:");
          const list = (await Promise.all(keys.map(k => getTicket(env, k.slice(2))))).filter(Boolean);
          const unread = new Set((await listAll(env, "tn:")).map(k => k.slice(3)));
          list.forEach(t => { t.unread = unread.has(t.phone); });
          list.sort((x, y) => (y.unread - x.unread) || (y.at - x.at));
          return json({ list });
        }
        if (route === "admin/coupons") {
          if (!a || !a.admin) return json({ error: "غير مصرّح" }, 403);
          return json({ coupons: await getCoupons(env) });
        }
        if (route === "admin/list") {
          if (!a || !a.admin) return json({ error: "غير مصرّح" }, 403);
          return json({ items: (await getCatalog(env)).items });
        }
        if (route.startsWith("admin/shop/")) {
          const ad = await auth(request, env, url.searchParams.get("t") || "");
          if (!ad || !ad.admin) return json({ error: "غير مصرّح" }, 403);
          return imgResp(await env.DB.get("si:" + normPhone(route.slice(11))), "private, max-age=3600");
        }
        if (route === "admin/users") {
          if (!a || !a.admin) return json({ error: "غير مصرّح" }, 403);
          const names = (await listAll(env, "u:")).filter(k => k !== "u:" + ADMIN_PHONE);
          const users = (await Promise.all(names.map(k => env.DB.get(k)))).filter(Boolean).map(r => JSON.parse(r));
          let budget = 6;
          for (const u of users) {
            if (budget > 0 && u.lat === undefined && !u.llx && /^https?:\/\//.test(u.loc || "")) {
              budget--;
              const ll = await resolveLL(u.loc);
              if (ll) { u.lat = ll[0]; u.lng = ll[1]; } else u.llx = 1;
              await env.DB.put("u:" + u.phone, JSON.stringify(u));
            }
          }
          const invites = await Promise.all((await listAll(env, "i:")).map(async k => ({ phone: k.slice(2), name: (await env.DB.get(k)) || "" })));
          const lsv = await Promise.all(users.map(u => env.DB.get("ls:" + u.phone)));
          users.forEach((u, i) => { u._ls = Number(lsv[i]) || 0; });
          users.sort((x, y) => (y.created || 0) - (x.created || 0));
          return json({
            users: users.map(u => ({ ls: u._ls || 0, phone: u.phone, name: u.name, sname: u.sname || "", city: u.city || "", area: u.area || "", loc: u.loc || "", lm: u.lm || "", lat: u.lat ?? null, lng: u.lng ?? null, created: u.created || 0, status: u.status || "approved", shop: !!u.shop })),
            invites
          });
        }
        if (route === "admin/orders") {
          if (!a || !a.admin) return json({ error: "غير مصرّح" }, 403);
          const keys = await listAll(env, "o:");
          const last = keys.slice(-150).reverse();
          const orders = (await Promise.all(last.map(async k => { const r = await env.DB.get(k); return r ? { k, ...JSON.parse(r) } : null; }))).filter(Boolean);
          return json({ orders, total: keys.length, news: await newOrdersCount(env) });
        }
        if (route === "admin/searches") {
          if (!a || !a.admin) return json({ error: "غير مصرّح" }, 403);
          const keys = await listAll(env, "q:");
          const list = (await Promise.all(keys.map(async k => { const r = await env.DB.get(k); try { return r ? { k, ...JSON.parse(r) } : null; } catch (e) { return null; } }))).filter(Boolean);
          return json({ list });
        }
        return json({ error: "غير موجود" }, 404);
      }
      if (request.method !== "POST") return json({ error: "غير مسموح" }, 405);
      const b = await request.json().catch(() => ({}));

      if (route === "register") {
        const name = clean(b.name, 60), sname = clean(b.sname, 60), phone = normPhone(b.phone), pin = String(b.pin ?? "");
        const city = clean(b.city, 40), area = clean(b.area, 60), loc = clean(b.loc, 300), lm = clean(b.lm, 120);
        if (name.length < 2) return json({ error: "اكتب اسمك الكامل" }, 400);
        if (sname.length < 2) return json({ error: "اكتب اسم المحل" }, 400);
        if (!/^07\d{9}$/.test(phone)) return json({ error: "رقم الهاتف غير صحيح" }, 400);
        if (phone === ADMIN_PHONE) return json({ error: "هذا الرقم محجوز، استخدم تبويب «دخول»" }, 409);
        if (!/^[A-Za-z0-9]{4,12}$/.test(pin)) return json({ error: "الرمز السري من 4 إلى 12 حرفاً أو رقماً (إنجليزي)" }, 400);
        if (!city) return json({ error: "اختر المحافظة" }, 400);
        if (area.length < 2) return json({ error: "اكتب المنطقة" }, 400);
        if (!/^https?:\/\//.test(loc)) return json({ error: "رابط الموقع غير صحيح" }, 400);
        if (await env.DB.get("u:" + phone)) return json({ error: "هذا الرقم مسجّل مسبقاً، استخدم تبويب «دخول»" }, 409);
        const salt = rnd(16);
        const invited = await env.DB.get("i:" + phone);
        const user = { name, sname, phone, city, area, loc, lm, salt, hash: await hashPin(pin, salt), created: Date.now(), status: invited !== null ? "approved" : "pending" };
        const ll = await resolveLL(loc);
        if (ll) { user.lat = ll[0]; user.lng = ll[1]; } else user.llx = 1;
        if (b.shop) {
          if (!okImg(b.shop, 300000)) return json({ error: "صورة المتجر غير صالحة أو كبيرة" }, 400);
          await env.DB.put("si:" + phone, b.shop); user.shop = 1;
        }
        await env.DB.put("u:" + phone, JSON.stringify(user));
        if (invited !== null) {
          await env.DB.delete("i:" + phone);
          return json(await session(env, user, phone));
        }
        await env.DB.put("p:" + phone, "1");
        bg(ctx, notify(env, `👤 طلب تسجيل جديد (بانتظار موافقتك)\nالاسم: ${name}\nالمحل: ${sname}\nالهاتف: ${phone}\nالمحافظة: ${city}\nالمنطقة: ${area}\nالموقع: ${loc}`));
        return json({ pending: true });
      }

      if (route === "login") {
        const phone = normPhone(b.phone), pin = String(b.pin ?? "");
        if (!/^07\d{9}$/.test(phone) || !/^[A-Za-z0-9]{4,12}$/.test(pin)) return json({ error: "الرقم أو الرمز السري غير صحيح" }, 401);
        const fk = "f:" + phone;
        const fails = parseInt((await env.DB.get(fk)) || "0", 10);
        if (fails >= 5) return json({ error: "محاولات كثيرة خاطئة، حاول بعد 15 دقيقة" }, 429);
        const raw = await env.DB.get("u:" + phone);
        let ok = false, user = null;
        if (phone === ADMIN_PHONE) {
          ok = pin === adminPin(env);
          if (ok) {
            user = raw ? JSON.parse(raw) : { name: "المدير", phone, city: "", loc: "", lm: "", created: Date.now() };
            if (!raw) await env.DB.put("u:" + phone, JSON.stringify(user));
          }
        } else if (raw) { user = JSON.parse(raw); ok = (await hashPin(pin, user.salt)) === user.hash; }
        if (!ok) {
          await env.DB.put(fk, String(fails + 1), { expirationTtl: 900 });
          return json({ error: "الرقم أو الرمز السري غير صحيح" }, 401);
        }
        await env.DB.delete(fk);
        if (phone !== ADMIN_PHONE && user.status === "pending") return json({ error: "حسابك بانتظار موافقة المتجر. سنتواصل معك قريباً، ثم ادخل بنفس الرقم والرقم السري.", pending: true }, 403);
        if (phone !== ADMIN_PHONE && user.status === "rejected") return json({ error: "تعذّر قبول حسابك. تواصل معنا على واتساب." }, 403);
        return json(await session(env, user, phone));
      }

      const a = await auth(request, env);

      if (route === "q") {
        if (!a || a.admin) return json({ ok: true });
        const raw = String(b.q ?? "").replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x660)).replace(/\s+/g, " ").trim().slice(0, 40);
        if (raw.length < 2) return json({ ok: true });
        const key = "q:" + raw.toLowerCase();
        const old = await env.DB.get(key);
        let r = null; try { r = old ? JSON.parse(old) : null; } catch (e) {}
        if (!r) r = { q: raw, c: 0, nr: 0, t: 0, w: [] };
        r.c += 1; if (Number(b.n) === 0) r.nr += 1; r.t = Date.now();
        r.w = [{ ph: a.phone, nm: a.user.name, sn: a.user.sname || "" }, ...(r.w || []).filter(x => x.ph !== a.phone)].slice(0, 5);
        await env.DB.put(key, JSON.stringify(r));
        return json({ ok: true });
      }

      if (route === "admin/searchdel") {
        if (!a || !a.admin) return json({ error: "غير مصرّح" }, 403);
        const keys = b.all ? await listAll(env, "q:") : (typeof b.k === "string" && b.k.startsWith("q:") ? [b.k] : []);
        await Promise.all(keys.map(k => env.DB.delete(k)));
        return json({ ok: true, deleted: keys.length });
      }

      if (route === "coupon") {
        if (!a) return json({ error: "سجّل الدخول أولاً" }, 401);
        const c = (await getCoupons(env)).find(x => x.code === normCode(b.code));
        return c ? json({ code: c.code, pct: c.pct }) : json({ error: "كود الخصم غير صحيح أو منتهي" }, 404);
      }

      if (route === "admin/coupon") {
        if (!a || !a.admin) return json({ error: "غير مصرّح" }, 403);
        const code = normCode(b.code);
        let list = (await getCoupons(env)).filter(x => x.code !== code);
        if (!b.del) {
          const pct = Math.floor(Number(b.pct));
          if (!/^[A-Z0-9]{3,20}$/.test(code)) return json({ error: "الكود أحرف إنجليزية وأرقام (3 إلى 20)" }, 400);
          if (!(pct >= 1 && pct <= 90)) return json({ error: "نسبة الخصم من 1 إلى 90" }, 400);
          list.unshift({ code, pct });
        }
        await env.DB.put("coupons", JSON.stringify(list.slice(0, 50)));
        return json({ ok: true, coupons: list });
      }

      if (route === "rate") {
        if (!a) return json({ error: "سجّل الدخول أولاً" }, 401);
        const k = String(b.k || "");
        if (!/^o:\d+-\d+$/.test(k)) return json({ error: "طلب غير صحيح" }, 400);
        const raw = await env.DB.get(k);
        const o = raw ? JSON.parse(raw) : null;
        if (!o || o.phone !== a.phone) return json({ error: "الطلب غير موجود" }, 404);
        const stars = Math.floor(Number(b.stars)), note = clean(b.note, 500), like = b.like === 1 || b.like === -1 ? b.like : 0;
        if (!(stars >= 1 && stars <= 5)) return json({ error: "اختر عدد النجوم" }, 400);
        o.rate = { stars, note, like, at: Date.now() };
        await env.DB.put(k, JSON.stringify(o));
        bg(ctx, notify(env, `⭐ تقييم للطلب #${o.no}\n👤 ${o.name} — ${a.phone}\n${"★".repeat(stars)}${like === 1 ? "  👍" : like === -1 ? "  👎" : ""}${note ? "\n📝 " + note : ""}`));
        return json({ ok: true, rate: o.rate });
      }

      if (route === "support/send") {
        if (!a || a.admin) return json({ error: "سجّل الدخول بحساب زبون" }, 401);
        const text = clean(b.text, 500);
        if (!text) return json({ error: "اكتب رسالتك" }, 400);
        let t = await getTicket(env, a.phone);
        const fresh = !t || !t.open;
        if (fresh) t = { phone: a.phone, name: a.user.name, sname: a.user.sname || "", open: true, msgs: [] };
        if (t.msgs.length >= 100) return json({ error: "الجلسة ممتلئة، أنهها وافتح جلسة جديدة" }, 400);
        t.at = Date.now();
        t.msgs.push({ f: "c", t: text, at: t.at });
        await env.DB.put("t:" + a.phone, JSON.stringify(t));
        await env.DB.put("tn:" + a.phone, "1");
        if (fresh) bg(ctx, notify(env, `🎧 جلسة دعم فني جديدة\n👤 ${t.name} — ${a.phone}\n${text}`));
        return json({ ok: true, ticket: t });
      }

      if (route === "support/close" || route === "admin/support/reply" || route === "admin/support/close" || route === "admin/support/read") {
        const byAdmin = route.startsWith("admin/");
        if (!a || (byAdmin && !a.admin)) return json({ error: "غير مصرّح" }, 403);
        const phone = byAdmin ? normPhone(b.phone) : a.phone;
        if (route === "admin/support/read") { await env.DB.delete("tn:" + phone); return json({ ok: true }); }
        const t = await getTicket(env, phone);
        if (!t) return json({ error: "لا توجد جلسة" }, 404);
        if (route === "admin/support/reply") {
          const text = clean(b.text, 500);
          if (!text) return json({ error: "اكتب الرد" }, 400);
          if (!t.open) return json({ error: "الجلسة مغلقة" }, 400);
          t.at = Date.now();
          t.msgs.push({ f: "a", t: text, at: t.at });
        } else t.open = false;
        await env.DB.put("t:" + phone, JSON.stringify(t));
        await env.DB.delete("tn:" + phone);
        return json({ ok: true, ticket: t });
      }

      if (route === "account/delete") {
        if (!a) return json({ error: "سجّل الدخول أولاً" }, 401);
        if (a.admin) return json({ error: "لا يمكن حذف حساب المدير" }, 400);
        const ph = a.phone;
        const okeys = await listAll(env, "o:");
        const recs = await Promise.all(okeys.map(async k => { const r = await env.DB.get(k); return [k, r ? JSON.parse(r) : null]; }));
        const mine = recs.filter(([, o]) => o && o.phone === ph).map(([k]) => k);
        await Promise.all([...mine.flatMap(k => [env.DB.delete(k), env.DB.delete("n:" + k)]), env.DB.delete("u:" + ph), env.DB.delete("si:" + ph), env.DB.delete("p:" + ph), env.DB.delete("f:" + ph), env.DB.delete("i:" + ph), env.DB.delete("t:" + ph), env.DB.delete("tn:" + ph)]);
        return json({ ok: true });
      }

      if (route === "admin/save" || route === "admin/delete") {
        if (!a || !a.admin) return json({ error: "غير مصرّح" }, 403);
        const cat = await getCatalog(env);
        if (route === "admin/delete") {
          const id = Number(b.id);
          const before = cat.items.length;
          cat.items = cat.items.filter(x => x.id !== id);
          if (cat.items.length === before) return json({ error: "المنتج غير موجود" }, 404);
          await env.DB.delete("pi:" + id);
        } else {
          const n = clean(b.n, 120), c = String(b.c ?? ""), p = Math.round(Number(b.p)), h = b.h ? 1 : 0;
          if (n.length < 2) return json({ error: "اكتب اسم المنتج" }, 400);
          if (!CATKEYS.includes(c)) return json({ error: "القسم غير صحيح" }, 400);
          if (!(p > 0 && p <= 100000000)) return json({ error: "السعر غير صحيح" }, 400);
          if (b.img && !okImg(b.img, 400000)) return json({ error: "الصورة غير صالحة أو كبيرة" }, 400);
          let tgt;
          if (b.id !== undefined && b.id !== null) {
            tgt = cat.items.find(x => x.id === Number(b.id));
            if (!tgt) return json({ error: "المنتج غير موجود" }, 404);
            Object.assign(tgt, { n, c, p, h });
          } else {
            tgt = { id: cat.next, n, c, p, h };
            cat.items.push(tgt);
            cat.next += 1;
          }
          if (b.img) { await env.DB.put("pi:" + tgt.id, b.img); tgt.m = Date.now(); }
          else if (b.img === "") { await env.DB.delete("pi:" + tgt.id); delete tgt.m; }
        }
        await saveCatalog(env, cat);
        return json({ items: cat.items });
      }

      if (route === "admin/scan") {
        if (!a || !a.admin) return json({ error: "غير مصرّح" }, 403);
        const imgs = Array.isArray(b.imgs) ? b.imgs.slice(0, 4) : [];
        if (!imgs.length || !imgs.every(i => okImg(i, 2500000))) return json({ error: "الصورة غير صالحة أو كبيرة" }, 400);
        const engine = b.engine === "claude" ? "claude" : "free";
        const PROMPT =
`This image is a price list for a mobile phone spare-parts shop (Arabic and/or English text). Extract every product that has a clear price.
Reply with ONLY a JSON array, no other text. Each element: {"n":"product name exactly as written","p":price as a number in Iraqi dinar,"c":"category code"}.
Rules:
- If the price is written in thousands (like 13 or 13.5 or 13,000) convert to full dinar (13000 or 13500).
- If one line lists several models separated by "/", output each model as its own element with the same price and the same prefix (example: "شاشة سامسونج A04" then "شاشة سامسونج A04S").
- Start the name with the item type if missing (شاشة / بطارية / فلات شحن ...).
- Skip lines without a clear price. Never guess unreadable numbers.
Category codes: si iPhone screens, bi iPhone batteries, fl iPhone charging flex, fs earpiece flex, ip iPad/tablet, ss Samsung screens, sh Huawei/Honor screens, sn Infinix/Tecno screens, so Oppo/Realme screens, bs Samsung batteries, bc back covers, ch chassis, tl repair tools.`;
        const readJson = txt => {
          const t = String(txt || "");
          try { const x = JSON.parse(t.slice(t.indexOf("["), t.lastIndexOf("]") + 1)); if (Array.isArray(x)) return x; } catch (e) {}
          const out = [];
          for (const m of t.matchAll(/\{[^{}]*\}/g)) { try { out.push(JSON.parse(m[0])); } catch (e) {} }
          return out;
        };
        let arr = [];
        if (engine === "claude") {
          if (!env.ANTHROPIC_API_KEY) return json({ error: "لم يُضبط مفتاح ANTHROPIC_API_KEY في إعدادات المشروع (راجع README)" }, 400);
          const content = imgs.map(i => { const m = /^data:(image\/[a-z+]+);base64,(.*)$/s.exec(i); return { type: "image", source: { type: "base64", media_type: m[1], data: m[2] } }; });
          content.push({ type: "text", text: PROMPT });
          let r, j;
          try {
            r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "content-type": "application/json", "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" }, body: JSON.stringify({ model: "claude-sonnet-5-5", max_tokens: 12000, messages: [{ role: "user", content }] }) });
            j = await r.json();
          } catch (e) { return json({ error: "تعذّر الاتصال بخدمة القراءة" }, 502); }
          if (!r.ok) return json({ error: "خدمة القراءة رفضت الطلب" + (j && j.error && j.error.message ? ": " + j.error.message : "") }, 502);
          arr = readJson(((j.content || []).find(x => x.type === "text") || {}).text);
        } else {
          if (!env.AI) return json({ error: "لم يُربط Workers AI بالمشروع: Settings ← Bindings ← Add ← Workers AI باسم AI ثم أعد النشر (راجع README)" }, 400);
          const MODEL = "@cf/meta/llama-3.2-11b-vision-instruct", SCOUT = "@cf/meta/llama-4-scout-17b-16e-instruct";
          const text = out => typeof out === "string" ? out : (out && (out.response || (out.result && out.result.response) || (out.choices && out.choices[0] && out.choices[0].message && out.choices[0].message.content))) || "";
          const llama = async (img) => {
            const msgs = [{ role: "user", content: PROMPT }];
            try { return await env.AI.run(MODEL, { messages: msgs, image: img, max_tokens: 3000 }); }
            catch (e) {
              if (/agree|license|5016/i.test(String(e && e.message))) { try { await env.AI.run(MODEL, { prompt: "agree" }); } catch (e2) {} return await env.AI.run(MODEL, { messages: msgs, image: img, max_tokens: 3000 }); }
              throw e;
            }
          };
          const scout = img => env.AI.run(SCOUT, { messages: [{ role: "user", content: [{ type: "text", text: PROMPT }, { type: "image_url", image_url: { url: img } }] }], max_tokens: 3000 });
          const run = async (img) => {
            let err;
            for (const f of [llama, llama, scout]) { try { return text(await f(img)); } catch (e) { err = e; } }
            throw err;
          };
          try {
            for (const img of imgs) arr = arr.concat(readJson(await run(img)));
          } catch (e) { return json({ error: "خدمة القراءة المجانية فشلت: " + String((e && e.message) || e).slice(0, 160) + " — جرّب صورة أصغر أو أقرب لجزء قصير من القائمة، أو أعد المحاولة بعد قليل" }, 502); }
        }
        const seen = new Set();
        const items = (Array.isArray(arr) ? arr : []).map(x => ({ n: clean(x && x.n, 120), p: (v => v > 0 && v < 1000 ? Math.round(v * 1000) : Math.round(v))(Number(x && String(x.p).replace(/[,،\s]/g, ""))), c: CATKEYS.includes(x && x.c) ? x.c : "si" }))
          .filter(x => x.n.length >= 2 && x.p > 0 && x.p <= 100000000 && !seen.has(x.n + "|" + x.p) && seen.add(x.n + "|" + x.p)).slice(0, 300);
        if (!items.length) return json({ error: "لم أجد مواد بأسعار واضحة في الصورة، جرّب صورة أوضح وأقرب (جزء صغير من القائمة في كل صورة)" }, 422);
        return json({ items, engine });
      }

      if (route === "admin/bulkadd") {
        if (!a || !a.admin) return json({ error: "غير مصرّح" }, 403);
        const list = (Array.isArray(b.items) ? b.items : []).slice(0, 300);
        const cat = await getCatalog(env);
        let added = 0;
        for (const x of list) {
          const n = clean(x.n, 120), c = String(x.c ?? ""), p = Math.round(Number(x.p));
          if (n.length < 2 || !CATKEYS.includes(c) || !(p > 0 && p <= 100000000)) continue;
          cat.items.push({ id: cat.next, n, c, p, h: 0 }); cat.next += 1; added++;
        }
        if (!added) return json({ error: "لا توجد مواد صالحة للإضافة" }, 400);
        await saveCatalog(env, cat);
        return json({ items: cat.items, added });
      }

      if (route === "admin/user") {
        if (!a || !a.admin) return json({ error: "غير مصرّح" }, 403);
        const phone = normPhone(b.phone), act = String(b.action || "");
        if (!["approve", "reject", "remove", "uninvite"].includes(act) || phone === ADMIN_PHONE) return json({ error: "طلب غير صحيح" }, 400);
        if (act === "uninvite") { await env.DB.delete("i:" + phone); return json({ ok: true }); }
        const raw = await env.DB.get("u:" + phone);
        if (!raw) return json({ error: "المشترك غير موجود" }, 404);
        if (act === "remove") {
          await Promise.all([env.DB.delete("u:" + phone), env.DB.delete("p:" + phone), env.DB.delete("si:" + phone), env.DB.delete("i:" + phone)]);
        } else {
          const u = JSON.parse(raw);
          u.status = act === "approve" ? "approved" : "rejected";
          await env.DB.put("u:" + phone, JSON.stringify(u));
          await env.DB.delete("p:" + phone);
        }
        return json({ ok: true, pending: await pendingCount(env) });
      }

      if (route === "admin/adduser") {
        if (!a || !a.admin) return json({ error: "غير مصرّح" }, 403);
        const phone = normPhone(b.phone), name = clean(b.name, 60);
        if (!/^07\d{9}$/.test(phone) || phone === ADMIN_PHONE) return json({ error: "رقم الهاتف غير صحيح" }, 400);
        const raw = await env.DB.get("u:" + phone);
        if (raw) {
          const u = JSON.parse(raw);
          if (u.status === "approved" || !u.status) return json({ error: "هذا الرقم مشترك مسبقاً" }, 409);
          u.status = "approved"; await env.DB.put("u:" + phone, JSON.stringify(u)); await env.DB.delete("p:" + phone);
          return json({ ok: true, approved: true });
        }
        await env.DB.put("i:" + phone, name);
        return json({ ok: true });
      }

      if (route === "admin/ann") {
        if (!a || !a.admin) return json({ error: "غير مصرّح" }, 403);
        const t = clean(String(b.t ?? "").replace(/\s+/g, " "), 200);
        if (t) await env.DB.put("ann", t); else await env.DB.delete("ann");
        return json({ ok: true, ann: t });
      }

      if (route === "admin/orderdel") {
        if (!a || !a.admin) return json({ error: "غير مصرّح" }, 403);
        let keys;
        if (b.all === "closed") {
          const all = await listAll(env, "o:");
          const recs = await Promise.all(all.map(async k => { const r = await env.DB.get(k); return [k, r ? JSON.parse(r) : null]; }));
          keys = recs.filter(([, o]) => o && (o.st === "done" || o.st === "cancelled")).map(([k]) => k);
        } else {
          const k = String(b.k || "");
          if (!/^o:\d+-\d+$/.test(k)) return json({ error: "طلب غير صحيح" }, 400);
          keys = [k];
        }
        await Promise.all(keys.flatMap(k => [env.DB.delete(k), env.DB.delete("n:" + k)]));
        return json({ ok: true, deleted: keys.length });
      }

      if (route === "admin/order") {
        if (!a || !a.admin) return json({ error: "غير مصرّح" }, 403);
        const k = String(b.k || ""), st = ["done", "cancelled"].includes(b.st) ? b.st : "new";
        if (!/^o:\d+-\d+$/.test(k)) return json({ error: "طلب غير صحيح" }, 400);
        const raw = await env.DB.get(k);
        if (!raw) return json({ error: "الطلب غير موجود" }, 404);
        const o = JSON.parse(raw); o.st = st;
        await env.DB.put(k, JSON.stringify(o));
        if (st === "new") await env.DB.put("n:" + k, "1"); else await env.DB.delete("n:" + k);
        return json({ ok: true, news: await newOrdersCount(env) });
      }

      if (route === "order") {
        if (!a) return json({ error: "انتهت الجلسة، سجّل الدخول من جديد" }, 401);
        const cat = await getCatalog(env);
        const byId = new Map(cat.items.map(x => [x.id, x]));
        const items = Array.isArray(b.items) ? b.items.slice(0, 80) : [];
        const lines = []; let total = 0; const saved = [];
        for (const it of items) {
          const id = Number(it.id), q = Math.floor(Number(it.q)), x = byId.get(id);
          if (!x || x.h || !(q >= 1 && q <= 99)) return json({ error: "بعض المنتجات لم تعد متوفرة، حدّث الصفحة وأعد المحاولة" }, 400);
          total += x.p * q;
          lines.push(`• ${x.n} × ${q} = ${fmt(x.p * q)}`);
          saved.push({ id, n: x.n, q, p: x.p });
        }
        if (!lines.length) return json({ error: "السلة فارغة" }, 400);
        const city = clean(b.city, 40), loc = clean(b.loc, 300), lm = clean(b.lm, 120);
        if (!city || !/^https?:\/\//.test(loc)) return json({ error: "اختر المحافظة وأرسل موقعك" }, 400);
        let coupon = "", discount = 0;
        if (b.coupon) {
          const c = (await getCoupons(env)).find(x => x.code === normCode(b.coupon));
          if (!c) return json({ error: "كود الخصم غير صحيح أو منتهي، احذفه أو جرّب كوداً آخر" }, 400);
          coupon = c.code; discount = Math.round(total * c.pct / 100); total -= discount;
        }
        const u = a.user; u.city = city; u.loc = loc; u.lm = lm;
        await env.DB.put("u:" + a.phone, JSON.stringify(u));
        const no = String(10000 + Math.floor(Math.random() * 90000));
        const okey = "o:" + Date.now() + "-" + no;
        await env.DB.put(okey, JSON.stringify({ no, phone: a.phone, name: u.name, sname: u.sname || "", city, area: u.area || "", loc, lm, items: saved, total, coupon, discount, at: new Date().toISOString(), st: "new" }));
        await env.DB.put("n:" + okey, "1");
        bg(ctx, notify(env,
`🛒 طلب جديد #${no}

👤 ${u.name}${u.sname ? "\n🏪 " + u.sname : ""}
📞 ${a.phone}
📍 ${city}${u.area ? " - " + u.area : ""}
🗺️ ${loc}${lm ? "\n🔖 " + lm : ""}

${lines.join("\n")}

${coupon ? `🎟️ كود ${coupon}: خصم ${fmt(discount)}\n` : ""}💰 المجموع: ${fmt(total)}
💵 الدفع عند الاستلام`));
        const sent = true;
        return json({ no, total, tg: sent, k: okey });
      }
      return json({ error: "غير موجود" }, 404);
    } catch (e) {
      return json({ error: "خطأ في الخادم" }, 500);
    }
  }
};
