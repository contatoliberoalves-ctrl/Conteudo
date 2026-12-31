// node legendas.js <pasta de saída>: legendas, gancho e regra em PNG transparente 1080x1920
const{chromium}=require('playwright');const D=process.argv[2];
const F='<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&family=Antonio:wght@700&display=block" rel=stylesheet>';
const B='*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent}';
const L=["Hoje eu decreto<br>estado de sítio!","Espera!<br>O Congresso autorizou?","Eu decreto<br>e aviso depois!","Decretar antes<br>é estado de defesa.","No sítio,<br>pede primeiro!","E se eu fechar<br>o Congresso?","Esse fica aberto<br>até o fim.","E como é que eu faço?","Pede ao Congresso.<br>E explica o motivo."];
const leg=t=>`<style>${B}div{position:absolute;left:60px;right:60px;bottom:400px;text-align:center;font:700 62px/1.2 Poppins;color:#fff;-webkit-text-stroke:14px #0d1424;paint-order:stroke fill}</style><div>${t}</div>`;
const bloco=(top,a,b,c,cor)=>`<div style="position:absolute;left:0;right:0;top:${top}px;text-align:center;color:#fff"><p style="font:700 46px/1.1 Poppins">${a}</p><p style="font:700 128px/1.1 Antonio;color:${cor};margin:6px 0 10px">${b}</p><p style="font:600 38px/1.3 Poppins">${c}</p></div>`;
const regra=n=>`<style>${B}body{background:rgba(8,14,32,.72)}</style>`+bloco(400,'Estado de defesa','DECRETA E ENVIA','ao Congresso, em 24 horas<br>CF, art. 136, § 4º','#ffd98a')+(n>1?bloco(850,'Estado de sítio','PEDE ANTES','o Congresso autoriza por maioria absoluta<br>CF, art. 137','#ffb45c'):'')+(n>2?bloco(1290,'Nos dois casos','CONGRESSO ABERTO','até o fim das medidas','#ffffff'):'');
(async()=>{const b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY}});const p=await b.newPage({viewport:{width:1080,height:1920}});
const g=async(n,h)=>{await p.setContent(F+h,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${D}/${n}.png`,omitBackground:true})};
for(let i=0;i<L.length;i++)await g('l'+i,leg(L[i]));
await g('gancho',`<style>${B}div{position:absolute;left:60px;right:60px;bottom:410px;text-align:center;font:700 104px/1.12 Antonio;text-transform:uppercase;color:#fff;-webkit-text-stroke:16px #0d1424;paint-order:stroke fill}</style><div>O presidente pode decretar estado de sítio sozinho?</div>`);
for(const n of[1,2,3])await g('r'+n,regra(n));
await g('marca',`<style>${B}div{position:absolute;left:0;right:0;top:1556px;text-align:center;font:600 40px/1 Poppins;color:rgba(255,255,255,.92);text-shadow:0 0 10px rgba(5,10,25,.95),0 2px 6px rgba(5,10,25,.95)}</style><div>@liberofilho</div>`);
await g('cta',`<style>${B}body{background:rgba(8,14,32,.6);color:#fff;text-align:center}h1{position:absolute;left:80px;right:80px;top:470px;font:700 124px/1.14 Antonio;text-transform:uppercase}p{position:absolute;left:0;right:0;top:1190px;font:600 50px/1.3 Poppins}b{display:block;font:700 92px/1.25 Poppins;color:#ffd98a}</style><h1>Que outro conteúdo você quer explicado assim?</h1><p>Siga<b>@liberofilho</b>pra mais</p>`);
await b.close()})()
