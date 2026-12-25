const ALLOWED_LANGS = new Set(["te", "ur", "hi", "ta", "kn", "ml"]);
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400"
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/transliterate") {
      if (request.method === "OPTIONS") return new Response(null, {headers:corsHeaders});
      if (request.method !== "POST") return new Response("Method not allowed", {status:405,headers:corsHeaders});
      try {
        const body = await request.json();
        const target = String(body.target || "");
        const texts = Array.isArray(body.texts) ? body.texts.slice(0, 8) : [];
        if (!ALLOWED_LANGS.has(target) || !texts.length || texts.some(t => typeof t !== "string" || t.length > 4500)) {
          return Response.json({error:"Invalid transliteration request"}, {status:400,headers:corsHeaders});
        }
        const transliterations = await Promise.all(texts.map(async (text) => {
          // Transliterate long zikr passages in short word-safe chunks. The
          // input-method endpoint can omit the tail of very long requests.
          const words = text.trim().split(/\\s+/).filter(Boolean);
          const chunks = [];
          let current = "";
          for (const word of words) {
            const next = current ? current + " " + word : word;
            if (next.length > 72 && current) {
              chunks.push(current);
              current = word;
            } else {
              current = next;
            }
          }
          if (current) chunks.push(current);
          const converted = [];
          for (const chunk of chunks) {
            const query = new URLSearchParams({text:chunk, itc:target + "-t-i0-und", num:"1"});
            const result = await fetch("https://inputtools.google.com/request?" + query.toString(), {
              headers: {"Accept":"application/json"}
            });
            if (!result.ok) throw new Error("Transliteration provider returned " + result.status);
            const data = await result.json();
            const segments = data && data[0] === "SUCCESS" && Array.isArray(data[1]) ? data[1] : [];
            // Google Input Tools returns one candidate group per word/segment.
            // Collect every segment; reading only data[1][0] truncates long duas.
            const segmentTexts = segments.map((segment) =>
              Array.isArray(segment) && Array.isArray(segment[1]) ? segment[1][0] : ""
            ).filter(Boolean);
            const convertedChunk = segmentTexts.join(" ");
            if (!convertedChunk) {
              throw new Error("Transliteration returned an incomplete passage");
            }
            converted.push(convertedChunk);
          }
          return converted.join(" ");
        }));
        return Response.json({transliterations, assisted:true}, {headers:{...corsHeaders,"Cache-Control":"no-store"}});
      } catch (error) {
        return Response.json({error:"Pronunciation temporarily unavailable"}, {status:502,headers:corsHeaders});
      }
    }
    if (url.pathname === "/api/translate") {
      if (request.method === "OPTIONS") return new Response(null, {headers:corsHeaders});
      if (request.method !== "POST") return new Response("Method not allowed", {status:405,headers:corsHeaders});
      try {
        const body = await request.json();
        const target = String(body.target || "");
        const texts = Array.isArray(body.texts) ? body.texts.slice(0, 8) : [];
        if (!ALLOWED_LANGS.has(target) || !texts.length || texts.some(t => typeof t !== "string" || t.length > 4500)) {
          return Response.json({error:"Invalid translation request"}, {status:400,headers:corsHeaders});
        }
        const translations = await Promise.all(texts.map(async (text) => {
          const query = new URLSearchParams({client:"gtx",sl:"auto",tl:target,dt:"t",q:text});
          const result = await fetch("https://translate.googleapis.com/translate_a/single?" + query.toString(), {
            headers: {"Accept":"application/json"}
          });
          if (!result.ok) throw new Error("Translation provider returned " + result.status);
          const data = await result.json();
          return Array.isArray(data[0]) ? data[0].map(part => part[0] || "").join("") : text;
        }));
        return Response.json({translations, assisted:true}, {headers:{...corsHeaders,"Cache-Control":"no-store"}});
      } catch (error) {
        return Response.json({error:"Translation temporarily unavailable"}, {status:502,headers:corsHeaders});
      }
    }
    return env.ASSETS.fetch(request);
  }
};
