export default {
 async fetch(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = ["https://bonan104.github.io"];
  const cors = {"Access-Control-Allow-Origin": allowed.includes(origin) ? origin : "https://bonan104.github.io", "Access-Control-Allow-Methods":"POST, OPTIONS", "Access-Control-Allow-Headers":"Content-Type", "Vary":"Origin"};
  if (request.method === "OPTIONS") return new Response(null,{status:204,headers:cors});
  if (request.method !== "POST") return json({error:"Metodo non consentito"},405,cors);
  if (!origin || !allowed.includes(origin)) return json({error:"Origine non autorizzata"},403,cors);
  try {
   const body=await request.json();
   if(typeof body.image!=="string" || !/^data:image\/jpeg;base64,/.test(body.image) || body.image.length>3_000_000) return json({error:"Immagine non valida o troppo grande"},400,cors);
   if(!env.OPENAI_API_KEY) return json({error:"Chiave API non configurata"},500,cors);
   const prompt=`Analizza la foto di un pasto. Restituisci SOLO JSON valido con questa struttura: {"items":[{"name":"nome alimento","grams":numero,"kcal_per_100g":numero,"protein_g_per_100g":numero,"carbs_g_per_100g":numero,"fat_g_per_100g":numero}]}. Stima porzioni plausibili ma segnala implicitamente l'incertezza scegliendo stime prudenti. Non inventare precisione: valori nutrizionali medi per 100g. Se non riconosci un alimento, omettilo. Non includere testo fuori dal JSON.`;
   const r=await fetch("https://api.openai.com/v1/responses",{method:"POST",headers:{"Authorization":"Bearer "+env.OPENAI_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({model:env.OPENAI_MODEL||"gpt-6.2-sol",store:false,input:[{role:"user",content:[{type:"input_text",text:prompt},{type:"input_image",image_url:body.image,detail:"low"}]}]})});
   const data=await r.json();
   if(!r.ok) return json({error:data.error?.message||"Errore API AI"},502,cors);
   const text=(data.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==="output_text").map(x=>x.text).join("\n");
   let parsed; try { parsed=JSON.parse(text); } catch { const m=text.match(/\{[\s\S]*\}/); if(!m) throw new Error("Risposta AI non leggibile"); parsed=JSON.parse(m[0]); }
   if(!Array.isArray(parsed.items)) throw new Error("Formato risposta inatteso");
   return json({items:parsed.items.slice(0,20)},200,cors);
  } catch(e) { return json({error:e.message||"Errore interno"},500,cors); }
 }
};
function json(obj,status,headers){return new Response(JSON.stringify(obj),{status,headers:{...headers,"Content-Type":"application/json"}})}
