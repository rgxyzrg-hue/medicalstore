const $=i=>document.getElementById(i),L=["अभी नहीं","कम बचा है","उपलब्ध"];let all=false;
$("upd").textContent=UPDATED;
["सभी श्रेणियाँ",...new Set(STOCK.map(x=>x[2]))].forEach((c,i)=>$("cat").add(new Option(c,i?c:"")));
function draw(){const q=$("q").value.trim().toLowerCase(),c=$("cat").value;
 const r=STOCK.filter(x=>(!c||x[2]===c)&&(!q||x.slice(0,3).join(" ").toLowerCase().includes(q)));
 const cut=!all&&!q&&!c, v=cut?r.slice(0,12):r;
 $("list").replaceChildren(...v.map(x=>{const li=document.createElement("li");li.innerHTML=`<span><b lang="en">${x[0]}</b><small>${x[1]}, ${x[2]}</small></span><span class="s s${x[3]}">${L[x[3]]}</span>`;return li}));
 if(!r.length){const li=document.createElement("li");li.className="none";li.textContent="यह दवा सूची में नहीं मिली। दुकान पर कॉल करके पूछ लीजिए।";$("list").append(li)}
 $("count").textContent=r.length===1?"1 दवा":`${r.length} दवाएँ`;$("more").hidden=!cut}
$("q").oninput=draw;$("cat").onchange=draw;$("more").onclick=()=>{all=true;draw()};
$("hs").onsubmit=e=>{e.preventDefault();$("q").value=$("hq").value;$("cat").value="";draw();$("stock").scrollIntoView()};
draw();
// भारत के समय से खुला/बंद
const t=new Date(Date.now()+198e5),h=t.getUTCHours(),sun=!t.getUTCDay(),o=sun?h>=9&&h<20:h>=8&&h<22;
$("open").textContent=o?`अभी खुला है, रात ${sun?8:10} बजे तक`:"अभी बंद है";$("open").classList.toggle("shut",!o);
let tm;document.querySelectorAll("[data-demo]").forEach(b=>b.onclick=()=>{$("toast").textContent=b.dataset.demo;$("toast").classList.add("on");clearTimeout(tm);tm=setTimeout(()=>$("toast").classList.remove("on"),2600)});
// शेल्फ का चित्र
(()=>{let s="";const B=(x,y,w,h,c,k)=>s+=`<rect x="${x}" y="${y-h}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect x="${x}" y="${y-h*.42}" width="${w}" height="${h*.2}" fill="${k}"/><path d="M${x+w/2-5} ${y-h*.72}h10M${x+w/2} ${y-h*.72-5}v10" stroke="${k}" stroke-width="3.5"/>`,
J=(x,y,w,h,c,k)=>s+=`<rect x="${x+w*.18}" y="${y-h}" width="${w*.64}" height="13" rx="2" fill="${k}"/><path d="M${x+w*.24} ${y-h+13}h${w*.52}v7q${w*.24} 3 ${w*.24} 15V${y-4}q0 4-4 4H${x+4}q-4 0-4-4V${y-h+35}q0-12 ${w*.24}-15z" fill="${c}"/><rect x="${x}" y="${y-h*.52}" width="${w}" height="${h*.32}" fill="#fff"/><path d="M${x+7} ${y-h*.41}h${w-14}M${x+7} ${y-h*.31}h${w*.45}" stroke="${k}" stroke-width="3"/>`;
const W="#f6fbf9",M="#a9d6c8",G="#3f9d84",A="#e9b45c",R="#d9695f",N="#0c3a35";
[[130,[[B,34,44,78,W,G],[B,80,44,78,W,G],[J,140,46,92,A,N],[J,192,46,92,A,N],[B,254,66,56,M,N],[B,254,0,0,M,N],[J,336,40,76,G,N],[J,382,40,76,G,N],[B,436,46,88,W,R]]],
[272,[[J,34,52,96,M,N],[J,92,52,96,M,N],[B,160,38,84,W,R],[B,200,38,84,W,R],[B,240,38,84,W,R],[J,296,44,82,W,G],[B,356,72,58,A,N],[J,442,42,90,G,N]]],
[414,[[B,34,70,60,G,W],[B,112,42,90,W,G],[B,156,42,90,W,G],[J,214,50,98,A,N],[J,276,40,78,M,N],[J,322,40,78,M,N],[B,378,50,86,W,A],[B,432,50,86,W,A]]]]
.forEach(([y,a])=>{s+=`<rect x="14" y="${y}" width="492" height="9" fill="#2b6a5f"/>`;a.forEach(([f,x,w,h,c,k])=>w&&f(x,y,w,h,c,k))});
$("shelf").innerHTML=`<rect x="14" y="0" width="492" height="440" fill="#124841"/>${s}<path d="M10 0h8v440h-8zM502 0h8v440h-8z" fill="#2b6a5f"/>`})();
