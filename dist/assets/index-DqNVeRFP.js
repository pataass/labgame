(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const Os={GHS01:{code:"GHS01",name:"Explosive",cs:"Výbušné",icon:"💥"},GHS02:{code:"GHS02",name:"Flammable",cs:"Hořlavé",icon:"🔥"},GHS03:{code:"GHS03",name:"Oxidizing",cs:"Oxidující",icon:"⭕"},GHS04:{code:"GHS04",name:"Compressed gas",cs:"Plyny pod tlakem",icon:"🛢"},GHS05:{code:"GHS05",name:"Corrosive",cs:"Žíravé",icon:"🧪"},GHS06:{code:"GHS06",name:"Acute toxicity",cs:"Akutně toxické",icon:"☠"},GHS07:{code:"GHS07",name:"Irritant",cs:"Dráždivé",icon:"!"},GHS08:{code:"GHS08",name:"Health hazard",cs:"Nebezpečné pro zdraví",icon:"🫁"},GHS09:{code:"GHS09",name:"Environment",cs:"Nebezpečné pro ŽP",icon:"🌿"}},Cl={NS2932:{id:"NS 29/32",label:"NS 29/32",radius:.095,cone:.082},NS1423:{id:"NS 14/23",label:"NS 14/23",radius:.062,cone:.052}},Rt={ethanol:{key:"ethanol",name:"Ethanol",formula:"C2H5OH",displayFormula:"C₂H₅OH",hazards:["GHS02"],hazardStatement:"Highly flammable liquid and vapour. Keep away from heat, sparks and open flames."},hcl:{key:"hcl",name:"Hydrochloric acid",formula:"HCl",displayFormula:"HCl",hazards:["GHS05"],hazardStatement:"Causes severe skin burns and eye damage. Wear protective gloves and goggles."},cuso4:{key:"cuso4",name:"Copper(II) sulfate",formula:"CuSO4",displayFormula:"CuSO₄",hazards:["GHS07","GHS09"],hazardStatement:"Harmful if swallowed. Very toxic to aquatic life with long lasting effects."},nacl:{key:"nacl",name:"Sodium chloride solution",formula:"NaCl",displayFormula:"NaCl (aq)",hazards:[],hazardStatement:"Not classified as hazardous under GHS. Neutral saline solution."},naoh:{key:"naoh",name:"Sodium hydroxide",formula:"NaOH",displayFormula:"NaOH",hazards:["GHS05"],hazardStatement:"Causes severe skin burns and eye damage. Corrosive to metals."},water:{key:"water",name:"Distilled water",formula:"H2O",displayFormula:"H₂O",hazards:[],hazardStatement:"Not classified as hazardous."}},At={KIMBLE:"Kimble",CORNING:"Corning",SCHOTT:"Schott",PYREX:"Pyrex",SIMMAX:"Simax",SIGMA:"Sigma Aldrich"},yt={rbFlask250:{id:"rbFlask250",name:"Round-bottom flask, 250 mL",nameCs:"Baňka s kulatým dnem, 250 ml",category:"glassware",kind:"vessel",model:"rbFlask",scale:1,price:28,capacity:250,role:"boil",brand:At.SIMMAX,desc:"Borosilicate 3.3 workhorse with a single NS 29/32 socket. Heats evenly in a mantle. Made in Czech Republic.",specs:["BORO 3.3","250 mL","NS 29/32 socket"],joints:["NS 29/32 · socket"]},rbFlask500:{id:"rbFlask500",name:"Round-bottom flask, 500 mL",nameCs:"Baňka s kulatým dnem, 500 ml",category:"glassware",kind:"vessel",model:"rbFlask",scale:1.14,price:42,capacity:500,role:"boil",unlock:"c1",brand:At.SIMMAX,desc:"Larger boiling flask for bigger batches. Same NS 29/32 socket. Made in Czech Republic.",specs:["BORO 3.3","500 mL","NS 29/32 socket"],joints:["NS 29/32 · socket"]},erlenmeyer250:{id:"erlenmeyer250",name:"Erlenmeyer flask, 250 mL",nameCs:"Erlenmeyerova baňka, 250 ml",category:"glassware",kind:"vessel",model:"erlenmeyer",scale:1,price:18,capacity:250,role:"mix",brand:At.SIMMAX,desc:"Conical flask with an NS 29/32 socket. Ideal for mixing, dilution and titration. Made in Czech Republic.",specs:["BORO 3.3","250 mL","NS 29/32 socket"],joints:["NS 29/32 · socket"]},beaker250:{id:"beaker250",name:"Beaker, 250 mL",nameCs:"Kádinka, 250 ml",category:"glassware",kind:"vessel",model:"beaker",scale:1,price:9,capacity:250,role:"mix",brand:At.CORNING,desc:"Open low-form beaker with a pour spout. For dissolution and neutralization.",specs:["BORO 3.3","250 mL","spout"],joints:[]},stillHead:{id:"stillHead",name:"Distillation still head",nameCs:"Destilační nástavec",category:"glassware",kind:"stillHead",model:"stillHead",price:64,brand:At.SCHOTT,desc:"NS 29/32 cone below, NS 14/23 thermometer socket on top, angled NS 14/23 cone side arm.",specs:["BORO 3.3","NS 29/32 cone","NS 14/23 side arm"],joints:["NS 29/32 · cone","NS 14/23 · socket","NS 14/23 · cone"]},liebigCondenser:{id:"liebigCondenser",name:"Liebig condenser, 200 mm",nameCs:"Liebigův chladič, 200 mm",category:"glassware",kind:"condenser",model:"condenser",price:72,brand:At.SCHOTT,desc:"Straight-tube condenser with a water jacket and downturned delivery tip. NS 14/23 joints.",specs:["BORO 3.3","200 mm jacket","NS 14/23 in/out"],joints:["NS 14/23 · socket","NS 14/23 · cone"]},receivingFlask100:{id:"receivingFlask100",name:"Receiving flask, 100 mL",nameCs:"Předloha, 100 ml",category:"glassware",kind:"vessel",model:"receivingFlask",scale:1,price:22,capacity:100,role:"receiver",brand:At.SIMMAX,desc:"Conical receiver with an NS 14/23 socket. Collects the distillate. Made in Czech Republic.",specs:["BORO 3.3","100 mL","NS 14/23 socket"],joints:["NS 14/23 · socket"]},receivingFlask250:{id:"receivingFlask250",name:"Receiving flask, 250 mL",nameCs:"Předloha, 250 ml",category:"glassware",kind:"vessel",model:"receivingFlask",scale:1.3,price:34,capacity:250,role:"receiver",unlock:"c1",brand:At.SIMMAX,desc:"Wide-bellied conical receiver with an NS 14/23 socket. Collects larger distillate cuts for bigger orders. Made in Czech Republic.",specs:["BORO 3.3","250 mL","NS 14/23 socket"],joints:["NS 14/23 · socket"]},vigreuxColumn:{id:"vigreuxColumn",name:"Vigreux column, 200 mm",nameCs:"Vigreuxova kolona, 200 mm",category:"glassware",kind:"column",model:"column",price:96,unlock:"c1",brand:At.SIMMAX,desc:"Fractionating column with glass spikes. Improves separation of ethanol and water. Made in Czech Republic.",specs:["BORO 3.3","200 mm","NS 29/32 in/out"],joints:["NS 29/32 · cone","NS 29/32 · socket"]},burette50:{id:"burette50",name:"Burette, 50 mL",nameCs:"Byreta, 50 ml",category:"glassware",kind:"burette",model:"burette",price:56,capacity:50,brand:At.SIMMAX,desc:"Graduated burette on a stand with a PTFE stopcock. For precise titration. Made in Czech Republic.",specs:["50 mL","0.1 mL div.","PTFE stopcock"],joints:[]},beaker250:{id:"beaker250",name:"Beaker, 250 mL",nameCs:"Kádinka, 250 ml",category:"glassware",kind:"vessel",model:"beaker",scale:1,price:9,capacity:250,role:"mix",desc:"Open low-form beaker with a pour spout. For dissolution and neutralization.",specs:["BORO 3.3","250 mL","spout"],joints:[]},stillHead:{id:"stillHead",name:"Distillation still head",nameCs:"Destilační nástavec",category:"glassware",kind:"stillHead",model:"stillHead",price:64,desc:"NS 29/32 cone below, NS 14/23 thermometer socket on top, angled NS 14/23 cone side arm.",specs:["BORO 3.3","NS 29/32 cone","NS 14/23 side arm"],joints:["NS 29/32 · cone","NS 14/23 · socket","NS 14/23 · cone"]},liebigCondenser:{id:"liebigCondenser",name:"Liebig condenser, 200 mm",nameCs:"Liebigův chladič, 200 mm",category:"glassware",kind:"condenser",model:"condenser",price:72,desc:"Straight-tube condenser with a water jacket and downturned delivery tip. NS 14/23 joints.",specs:["BORO 3.3","200 mm jacket","NS 14/23 in/out"],joints:["NS 14/23 · socket","NS 14/23 · cone"]},receivingFlask100:{id:"receivingFlask100",name:"Receiving flask, 100 mL",nameCs:"Předloha, 100 ml",category:"glassware",kind:"vessel",model:"receivingFlask",scale:1,price:22,capacity:100,role:"receiver",desc:"Conical receiver with an NS 14/23 socket. Collects the distillate.",specs:["BORO 3.3","100 mL","NS 14/23 socket"],joints:["NS 14/23 · socket"]},receivingFlask250:{id:"receivingFlask250",name:"Receiving flask, 250 mL",nameCs:"Předloha, 250 ml",category:"glassware",kind:"vessel",model:"receivingFlask",scale:1.3,price:34,capacity:250,role:"receiver",unlock:"c1",brand:At.SIMMAX,desc:"Wide-bellied conical receiver with an NS 14/23 socket. Collects larger distillate cuts for bigger orders. Made in Czech Republic.",specs:["BORO 3.3","250 mL","NS 14/23 socket"],joints:["NS 14/23 · socket"]},vigreuxColumn:{id:"vigreuxColumn",name:"Vigreux column, 200 mm",nameCs:"Vigreuxova kolona, 200 mm",category:"glassware",kind:"column",model:"column",price:96,unlock:"c1",brand:At.SIMMAX,desc:"Fractionating column with glass spikes. Improves separation of ethanol and water. Made in Czech Republic.",specs:["BORO 3.3","200 mm","NS 29/32 in/out"],joints:["NS 29/32 · cone","NS 29/32 · socket"]},burette50:{id:"burette50",name:"Burette, 50 mL",nameCs:"Byreta, 50 ml",category:"glassware",kind:"burette",model:"burette",price:56,capacity:50,brand:At.SIMMAX,desc:"Graduated burette on a stand with a PTFE stopcock. For precise titration. Made in Czech Republic.",specs:["50 mL","0.1 mL div.","PTFE stopcock"],joints:[]},heatingMantle:{id:"heatingMantle",name:"Heating mantle, 250 mL",nameCs:"Topná hnízda, 250 ml",category:"hardware",kind:"mantle",model:"mantle",price:65,brand:At.CORNING,desc:"Controlled heating mantle with a 0–100% power dial. Place a flask directly in the nest.",specs:["250 mL","0–450 °C","power dial"],joints:[]},retortStand:{id:"retortStand",name:"Retort stand with clamps",nameCs:"Stojan s držáky",category:"hardware",kind:"decor",model:"retortStand",price:38,brand:At.KIMBLE,desc:"Cast-iron base, stainless rod and two boss-head clamps for securing glassware.",specs:["60 cm rod","2 clamps","cast iron"],joints:[]},labJack:{id:"labJack",name:"Lab jack, 460 mm",nameCs:"Laboratorní zvedák, 460 mm",category:"hardware",kind:"jack",model:"labJack",price:26,brand:At.KIMBLE,desc:"Tall scissor lab jack with a 460 mm platform. Park a receiving flask on it when a fractionating column raises the condenser.",specs:["platform 0.46 m","scissor lift","steel"],joints:[]},glassStopper2932:{id:"glassStopper2932",name:"Glass stopper, NS 29/32",nameCs:"Skleněná zátka, NS 29/32",category:"hardware",kind:"stopper",model:"stopper",price:4,brand:At.SIGMA,desc:"Frosted NS 29/32 cone stopper. Seals a flask — never heat a sealed vessel.",specs:["BORO 3.3","NS 29/32 cone"],joints:["NS 29/32 · cone"]},bottlePack:{id:"bottlePack",name:"Amber shipping bottle, 250 mL",nameCs:"Jantarová přepravníláhev, 250 ml",category:"consumables",kind:"bottlePack",model:"bottle",price:12,pack:3,brand:At.PYREX,desc:"Three amber glass bottles with PP caps. Required for shipping finished product.",specs:["3 × 250 mL","amber glass","GHS label ready"],joints:[]},water:{id:"water",name:"Distilled water",nameCs:"Destilovaná voda",category:"reagents",kind:"reagent",price:4,pack:1e3,unit:"mL",formula:"H2O",ghs:[],desc:"HPLC-grade distilled water. The universal solvent.",specs:["1 L","pH 7.0","HPLC grade"],joints:[]},ethanol60:{id:"ethanol60",name:"Ethanol wash, 60% v/v",nameCs:"Etanolová směs, 60 % v/v",category:"reagents",kind:"reagent",price:16,pack:500,unit:"mL",formula:"C2H5OH / H2O",ghs:["GHS02"],desc:"Fermentation-grade ethanol/water mixture. Distil to concentrate.",specs:["500 mL","60% v/v","bp ≈ 85 °C"],joints:[]},ethanol96:{id:"ethanol96",name:"Ethanol, 96% v/v",nameCs:"Etanol, 96 % v/v",category:"reagents",kind:"reagent",price:26,pack:500,unit:"mL",formula:"C2H5OH",ghs:["GHS02"],desc:"High-grade ethanol. Flammable; keep away from the mantle.",specs:["500 mL","96% v/v","bp 78 °C"],joints:[]},hcl1m:{id:"hcl1m",name:"Hydrochloric acid, 1.0 M",nameCs:"Kyselina chlorovodíková, 1,0 M",category:"reagents",kind:"reagent",price:14,pack:500,unit:"mL",formula:"HCl",ghs:["GHS05"],desc:"Standardized 1.0 M HCl. Corrosive — dilute before handling large volumes.",specs:["500 mL","1.0 M","pH 0"],joints:[],brand:At.SIGMA},naoh1m:{id:"naoh1m",name:"Sodium hydroxide, 1.0 M",nameCs:"Hydroxid sodný, 1,0 M",category:"reagents",kind:"reagent",price:14,pack:500,unit:"mL",formula:"NaOH",ghs:["GHS05"],desc:"Standardized 1.0 M NaOH. Corrosive; use for titration and neutralization.",specs:["500 mL","1.0 M","pH 14"],joints:[],brand:At.SIGMA},cuso4:{id:"cuso4",name:"Copper(II) sulfate pentahydrate",nameCs:"Síran měďnatý pentahydrát",category:"reagents",kind:"reagent",price:16,pack:100,unit:"g",formula:"CuSO4·5H2O",ghs:["GHS07","GHS09"],desc:"Blue crystalline solid, MW 249.68 g/mol. Dissolves to a deep blue solution.",specs:["100 g","MW 249.68","≥98%"],joints:[],brand:At.SIGMA},phenolphthalein:{id:"phenolphthalein",name:"Phenolphthalein indicator, 1%",nameCs:"Fenolftalein, 1%",category:"reagents",kind:"reagent",price:9,pack:50,unit:"mL",formula:"C20H14O4",ghs:["GHS02"],desc:"Acid-base indicator: colourless below pH 8.2, pink above. Alcoholic solution.",specs:["50 mL","1% w/v","transition pH 8.2–10"],joints:[]}},qd={water:{unit:"mL",water:1},ethanol60:{unit:"mL",ethanol:.6,water:.4},ethanol96:{unit:"mL",ethanol:.96,water:.04},hcl1m:{unit:"mL",water:1,hcl:.001},naoh1m:{unit:"mL",water:1,naoh:.001},cuso4:{unit:"g",cuso4:1/249.68},phenolphthalein:{unit:"mL",water:1,indicator:!0}},ro={glassware:{label:"Glassware",cs:"Laboratorní sklo"},hardware:{label:"Hardware",cs:"Příslušenství"},reagents:{label:"Reagents",cs:"Reagencie"},consumables:{label:"Consumables",cs:"Spotřební materiál"}};function Na(i){return yt[i]||null}function Pl(i){return Object.values(yt).filter(e=>e.category===i)}function Yd(i){return i.pack?i.category==="reagents"?`${i.pack} ${i.unit==="g"?"g":"mL"}`:`${i.pack} pcs`:""}const Zn=22,Ui={ethanol:46.07,water:18.015},ls=(i,e,t)=>Math.min(t,Math.max(e,i));function $s(){return{volume:0,water:0,ethanol:0,hcl:0,naoh:0,cuso4:0,salt:0,indicator:!1,temp:Zn,pressure:0}}function Va(i){return{...$s(),...i||{}}}function jd(i){if(!i)return 0;const e=Math.min(i.hcl,i.naoh);if(e>1e-9){i.hcl-=e,i.naoh-=e,i.salt+=e;const t=e*57e3,n=Math.max(1,i.volume)*4.18;i.temp=ls(i.temp+t/n,Zn,120)}return e}function sd(i){if(!i)return 7;const e=Math.max(i.volume,1)/1e3;return i.hcl>1e-9?ls(-Math.log10(i.hcl/e),0,7):i.naoh>1e-9?ls(14+Math.log10(i.naoh/e),7,14):i.cuso4>1e-9?4.5:7}function ad(i){const e=i.ethanol+i.water;return e>1e-9?i.ethanol/e*100:0}function Ua(i,e){return!i||i.volume<=0?0:i[e]/(i.volume/1e3)}function od(i){if(!i)return 100;const e=i.ethanol+i.water,t=e>1e-9?i.ethanol/e:0;return t<.005?100:100-22*Math.pow(Math.min(t,.96),.7)}function Kd(i,e=!1){if(i.ethanol+i.water<=1e-9)return 0;const n=i.ethanol/Ui.ethanol/(i.ethanol/Ui.ethanol+i.water/Ui.water),s=e?7.5:4,a=n*s/(1+n*(s-1)),o=a*Ui.ethanol/(a*Ui.ethanol+(1-a)*Ui.water);return ls(o,0,.985)}function Zd(i){return!i||i.volume<=.01?null:i.ethanol>.5&&ad(i)>10?"ethanol":i.cuso4>1e-6?"cuso4":i.hcl>1e-6?"hcl":i.naoh>1e-6?"naoh":i.salt>1e-6?"nacl":"water"}function Jd(i,e=sd(i)){if(!i)return"#cfe9ff";if(i.cuso4>1e-6){const t=Ua(i,"cuso4"),n=ls(t/.7,.08,1),s=[176,221,255],a=[10,74,190],o=s.map((r,l)=>Math.round(r+(a[l]-r)*n));return`rgb(${o[0]}, ${o[1]}, ${o[2]})`}return i.indicator&&e>8.2?"#d63d9e":"#cfe9ff"}function it(i){if(!i)return null;const e=sd(i),t=Zd(i);return{volume:i.volume,temp:i.temp,pH:e,purity:ad(i),hclConc:Ua(i,"hcl"),naohConc:Ua(i,"naoh"),cuso4Conc:Ua(i,"cuso4"),salt:i.salt,indicator:!!i.indicator,productKey:t,product:t&&Rt[t]||null,color:Jd(i,e),boilingPoint:od(i),pressure:i.pressure}}function jr(i,e,t,n=1/0){const s=yt[e],a=qd[e];if(!s||!a)return{ok:!1,added:0,reason:"Unknown reagent."};const o=Number(t);if(!Number.isFinite(o)||o<=0)return{ok:!1,added:0,reason:"Enter a positive amount."};if(a.unit==="mL"){const r=n-i.volume;if(r<=.01)return{ok:!1,added:0,reason:"Vessel is full."};if(o>r+.01)return{ok:!1,added:0,reason:`Only ${r.toFixed(0)} mL of headspace left.`}}if(a.water&&(i.water+=a.water*o),a.ethanol&&(i.ethanol+=a.ethanol*o),a.hcl&&(i.hcl+=a.hcl*o),a.naoh&&(i.naoh+=a.naoh*o),a.cuso4&&(i.cuso4+=a.cuso4*o),a.indicator&&(i.indicator=!0),a.unit==="mL"&&(i.volume+=o),a.unit==="mL"&&i.volume>0){const r=i.volume-o;i.temp=(i.temp*Math.max(0,r)+Zn*o)/Math.max(1e-6,i.volume)}return jd(i),i.pressure=Math.max(0,i.pressure-.05),{ok:!0,added:o,reason:""}}function Qd(i){const e=i.volume;return Object.assign(i,$s()),e}function eh(i,e,t=250){const n=i;if(!n||n.volume<=.05)return 0;const s=Math.min(n.volume,t),a=s/n.volume,o=$s();o.volume=s;for(const r of["water","ethanol","hcl","naoh","cuso4","salt"])o[r]=n[r]*a,n[r]-=o[r];return o.indicator=!!n.indicator,o.temp=Zn,n.volume-=s,n.volume<=.01&&(n.temp=Zn),e.contents=o,e.label=null,s}class th{constructor(e,t){this.apparatus=e,this.game=t,this._lastNotice=new Map,this._lastReceiverWarn=0}notice(e,t,n="amber",s="LAB"){const a=this.game.state.clock,o=this._lastNotice.get(e)??-999;a-o<6||(this._lastNotice.set(e,a),this.game.notify(t,n,s))}mantleUnder(e){if(!e||e.kind!=="vessel")return null;let t=null,n=1/0;for(const s of this.apparatus.nodes.values()){if(s.kind!=="mantle")continue;const a=s.group.position.x-e.group.position.x,o=s.group.position.z-e.group.position.z,r=Math.hypot(a,o),l=e.group.position.y-s.group.position.y;r<.42&&l>.02&&l<.45&&r<n&&(t=s,n=r)}return t}isPortConnected(e,t){return this.apparatus.connections.some(n=>n.a.uid===e&&n.a.port===t||n.b.uid===e&&n.b.port===t)}isSealed(e){if(!e)return!1;for(const t of e.assembly){const n=this.apparatus.nodes.get(t);if(n&&(["beaker","erlenmeyer","receiver","burette"].includes(n.kind)||n.def?.role==="receiver"||n.ports.some(s=>!this.isPortConnected(n.uid,s.id))))return!1}return!0}findDistillPath(e){const t=new Map;for(const a of this.apparatus.connections)t.has(a.a.uid)||t.set(a.a.uid,[]),t.has(a.b.uid)||t.set(a.b.uid,[]),t.get(a.a.uid).push(a.b.uid),t.get(a.b.uid).push(a.a.uid);const n=[{uid:e,condenser:!1,column:!1}],s=new Set([e]);for(;n.length;){const a=n.shift(),o=this.apparatus.nodes.get(a.uid);if(o){if(o.uid!==e&&o.def?.role==="receiver")return{receiver:o,hasCondenser:a.condenser,hasColumn:a.column};for(const r of t.get(a.uid)||[]){if(s.has(r))continue;s.add(r);const l=this.apparatus.nodes.get(r);l&&n.push({uid:r,condenser:a.condenser||l.kind==="condenser",column:a.column||l.kind==="column"})}}}return null}popStopper(e){const t=[];for(const n of e.assembly){const s=this.apparatus.nodes.get(n);s&&s.kind==="stopper"&&t.push(s)}for(const n of t)this.apparatus.disconnectNode(n.uid);t.length&&(this.game.notify("The stopper popped out with a sharp hiss. Do not heat sealed glassware.","red","OVERPRESSURE"),e.contents.pressure=0,this.game.commit())}tick(e){const t=[...this.apparatus.nodes.values()];for(const n of t)n.condensing=!1;for(const n of t){if(n.kind!=="vessel"||!n.contents)continue;const s=n.contents,a=this.mantleUnder(n),o=!!(a&&a.mantle?.on&&s.volume>.2);if(o){const c=a.mantle.power??.7,d=Zn+150*c;s.temp+=(d-s.temp)*.12*e}else s.temp+=(Zn-s.temp)*.06*e;s.temp=ls(s.temp,Zn,350);const r=od(s),l=o&&s.temp>=r-.4&&s.volume>1;if(n.boiling=l,n.bp=r,l){const c=this.findDistillPath(n.uid);if(c&&c.receiver)if(!c.hasCondenser)this.notice(`no-cond-${n.uid}`,"Vapours are escaping — add a Liebig condenser between the still head and receiver.","red","VAPOUR LEAK");else{const d=c.receiver,f=d.capacity-d.contents.volume;if(f<.5)this.notice("receiver-full","The receiving flask is full. Swap it before continuing.","amber","RECEIVER FULL");else{const u=Math.min(2.8,.5+Math.max(0,s.temp-r)*1.8);let p=Math.min(u*e,s.volume,f);const m=Kd(s,c.hasColumn);let v=Math.min(s.ethanol,p*m),g=Math.min(s.water,p-v);p=Math.max(1e-4,v+g),s.ethanol=Math.max(0,s.ethanol-v),s.water=Math.max(0,s.water-g),s.volume=Math.max(0,s.volume-p),d.contents.ethanol+=v,d.contents.water+=g,d.contents.volume+=p,d.contents.temp=Math.min(45,d.contents.temp+.4*e),d.condensing=!0,n._distilled=(n._distilled||0)+p}}else this.notice(`no-path-${n.uid}`,"Vapours have nowhere to go. Connect a condenser and a receiving flask.","amber","OPEN APPARATUS")}else n.boiling=!1;this.isSealed(n)?s.temp>40?(s.pressure+=e*.008*Math.max(0,(s.temp-40)/60),s.pressure>.5&&this.notice(`pressure-${n.uid}`,"Pressure is building in a sealed vessel. Open the apparatus!","red","OVERPRESSURE"),s.pressure>2&&this.popStopper(n)):s.pressure=Math.max(0,s.pressure-e*.15):s.pressure=Math.max(0,s.pressure-e*.3),n.analysis=it(s)}for(const n of t)n.kind!=="vessel"||!n.contents||this.mantleUnder(n)||n.boiling||(n.contents.temp+=(Zn-n.contents.temp)*.02*e,n.analysis=it(n.contents))}fillBurette(e){return this.game.inventoryQty("naoh1m")<50?(this.game.notify("You need at least 50 mL of 1.0 M NaOH in inventory.","amber","TITRATION"),!1):e.burette&&e.burette.volume>1?(this.game.notify("The burette is already charged.","amber","TITRATION"),!1):(this.game.removeInventory("naoh1m",50),e.burette={volume:50,naoh:.05},this.game.notify("Burette charged with 50 mL of 1.0 M NaOH.","cyan","TITRATION"),this.game.commit(),!0)}nearbyBurette(e){for(const t of this.apparatus.nodes.values()){if(t.kind!=="burette")continue;const n=t.group.position.x-e.group.position.x,s=t.group.position.z-e.group.position.z;if(Math.hypot(n,s)<.75)return t}return null}titrate(e,t,n){if(!e||!t||!t.contents)return{ok:!1,reason:"No vessel selected."};if(!e.burette||e.burette.volume<=0)return{ok:!1,reason:"Burette is empty."};const s=Math.min(n,e.burette.volume),a=t.contents.volume,o=jr(t.contents,"naoh1m",s,t.capacity);return o.ok?(e.burette.volume-=s,e.burette.naoh-=s*.001,t.analysis=it(t.contents),this.game.notify(`Added ${s.toFixed(1)} mL NaOH · pH ${t.analysis.pH.toFixed(2)} · volume ${t.contents.volume.toFixed(0)} mL`,"cyan","TITRATION"),this.game.commit(),{ok:!0,added:s,pH:t.analysis.pH,before:a}):o}}function Qs(i){return String(i||"").toLowerCase().replace(/[₀₁₂₃₄₅₆₇₈₉]/g,e=>String("₀₁₂₃₄₅₆₇₈₉".indexOf(e))).replace(/[·•]/g,"").replace(/\s+/g,"").replace(/\(aq\)/g,"").trim()}const nh={cuso4:["copper(ii)sulfate","coppersulfate","copper(ii)sulphate"],nacl:["sodiumchloridesolution","sodiumchloride","naclsolution","salinesolution"],hcl:["hydrochloricacid","hydrogenchloride"],ethanol:["ethanol","ethylalcohol"],naoh:["sodiumhydroxide","causticsoda"],water:["distilledwater","water"]},ih={ethanol:["c2h5oh","c2h6o","ch3ch2oh"],cuso4:["cuso4","cuso4·5h2o","cuso45h2o"],nacl:["nacl","naclaq"],hcl:["hcl"],naoh:["naoh"],water:["h2o"]};function sh(i,e){const t=i.product;return t.minPurity!=null?{unit:"Purity (% v/v)",actual:e.purity,tolerance:2,mode:"abs"}:t.concentration!=null?{unit:"Concentration (M)",actual:e[`${t.key}Conc`],tolerance:.06,mode:"rel"}:t.pHRange?{unit:"pH",actual:e.pH,tolerance:.2,mode:"abs"}:null}function Kr(i,e){const t=[],n=(y,b,x="")=>t.push({label:y,pass:b,detail:x}),s=i.product;if(!e||!e.contents||e.contents.volume<=.01)return n("Bottle contains product",!1,"The bottle is empty."),{ok:!1,checks:t,analysis:null};const a=it(e.contents);n("Product identity",a.productKey===s.key,`Found: ${a.product?.name||"unknown"} · expected ${s.name}`);const o=s.volumeTolerance??.15,r=s.volume*(1-o),l=s.volume*(1+o);if(n("Volume",a.volume>=r-.01&&a.volume<=l+.01,`${a.volume.toFixed(1)} mL · target ${r.toFixed(0)}–${l.toFixed(0)} mL`),s.minPurity!=null&&n("Purity",a.purity>=s.minPurity-1e-6,`${a.purity.toFixed(1)}% v/v · minimum ${s.minPurity}%`),s.concentration!=null){const y=a[`${s.key}Conc`],b=s.concentration*(s.concentrationTolerance??.1);n("Concentration",Math.abs(y-s.concentration)<=b+1e-9,`${y.toFixed(3)} M · target ${s.concentration.toFixed(2)} ± ${b.toFixed(3)} M`)}s.pHRange&&n("pH",a.pH>=s.pHRange[0]&&a.pH<=s.pHRange[1],`pH ${a.pH.toFixed(2)} · target ${s.pHRange[0]}–${s.pHRange[1]}`);const c=e.label;if(n("GHS label applied",!!c,c?`Batch ${c.batchId}`:"No label on bottle."),!c)return{ok:!1,checks:t,analysis:a};const d=Qs(c.name),f=(nh[s.key]||[]).includes(d)||d===Qs(s.name);n("Chemical name",f,`“${c.name||"—"}” · expected “${s.name}”`);const u=Qs(c.formula),p=(ih[s.key]||[]).includes(u)||u===Qs(s.formula);n("Formula",p,`“${c.formula||"—"}” · expected “${s.displayFormula}”`);const m=sh(i,a);if(m){const y=Number(c.value);let b=Number.isFinite(y),x="Missing declared value.";if(b){const A=Math.abs(y-m.actual),R=m.mode==="rel"?Math.abs(m.actual)*m.tolerance:m.tolerance;b=A<=R+1e-9,x=`Declared ${y} · measured ${m.actual.toFixed(m.mode==="rel"?3:1)} ${m.unit}`}n(`Label ${m.unit}`,b,x)}const v=[...s.hazards||[]].sort(),g=[...c.hazards||[]].sort(),h=v.length===g.length&&v.every((y,b)=>y===g[b]);return n("Hazard pictograms",h,`Label: ${g.length?g.join(" + "):"none"} · required: ${v.length?v.join(" + "):"none"}`),n("Batch ID",!!String(c.batchId||"").trim(),c.batchId||"Missing batch ID"),{ok:t.every(y=>y.pass),checks:t,analysis:a}}const ir="chemworks.save.v1",ah=480,oh=1;function Ns(i="id"){return`${i}-${Date.now().toString(36).slice(-4)}${Math.random().toString(36).slice(2,6)}`}function Ps(){return{version:1,budget:500,clock:0,inventory:[{uid:Ns("inv"),itemId:"water",qty:2e3},{uid:Ns("inv"),itemId:"erlenmeyer250",qty:1}],bottles:[],cart:{},deliveries:[],placements:[{uid:"node-mantle-1",itemId:"heatingMantle",position:[-.62,0,.08],quaternion:[0,0,0,1],contents:null,mantle:{on:!1,power:.75}},{uid:"node-flask-1",itemId:"rbFlask250",position:[-.62,.14,.08],quaternion:[0,0,0,1],contents:$s(),mantle:null}],connections:[],contracts:{active:[],completed:[],failed:[]},stats:{orders:0,unpacked:0,distillations:0,shipments:0,spills:0},tutorialDismissed:!1,createdAt:Date.now()}}function rh(){try{const i=localStorage.getItem(ir);if(!i)return Ps();const e=JSON.parse(i);if(!e||e.version!==1)return Ps();const t=Ps();return{...t,...e,contracts:{...t.contracts,...e.contracts||{}},stats:{...t.stats,...e.stats||{}}}}catch(i){return console.warn("[CHEMWORKS] Save could not be read, starting fresh.",i),Ps()}}class lh{constructor(e){this.state=e,this.listeners=new Set,this._dirty=!1,this._lastSave=0}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(e="change",t={}){for(const n of this.listeners)try{n(e,t)}catch(s){console.error("[CHEMWORKS] UI listener error",s)}}notify(e,t="info",n=""){this.emit("toast",{message:e,kind:t,title:n})}save(){try{localStorage.setItem(ir,JSON.stringify(this.state)),this._lastSave=performance.now()}catch(e){console.warn("[CHEMWORKS] Could not persist save",e)}}commit(e=!0){e&&this.save(),this.emit("change")}spend(e){return e<0||this.state.budget<e?!1:(this.state.budget-=e,!0)}addInventory(e,t){if(!t)return;const n=this.state.inventory.find(s=>s.itemId===e);n?n.qty+=t:this.state.inventory.push({uid:Ns("inv"),itemId:e,qty:t})}inventoryQty(e){const t=this.state.inventory.find(n=>n.itemId===e);return t?t.qty:0}removeInventory(e,t){const n=this.state.inventory.findIndex(a=>a.itemId===e);if(n<0)return!1;const s=this.state.inventory[n];return s.qty+1e-9<t?!1:(s.qty-=t,s.qty<=1e-9&&this.state.inventory.splice(n,1),!0)}addBottle(){const e={uid:Ns("bottle"),itemId:"bottlePack",contents:null,label:null,filledAt:null};return this.state.bottles.push(e),e}getBottle(e){return this.state.bottles.find(t=>t.uid===e)||null}removeBottle(e){const t=this.state.bottles.findIndex(n=>n.uid===e);t>=0&&this.state.bottles.splice(t,1)}queueDelivery(e,t=15){const n={id:Ns("del"),items:e.map(s=>({itemId:s.itemId,qty:s.qty})),orderedAt:this.state.clock,eta:this.state.clock+t,arrived:!1};return this.state.deliveries.push(n),this.state.stats.orders+=1,n}unpackDelivery(e){const t=this.state.deliveries.findIndex(s=>s.id===e);if(t<0)return!1;const n=this.state.deliveries[t];if(this.state.clock<n.eta)return!1;for(const s of n.items)if(s.itemId==="bottlePack"){const a=yt.bottlePack?.pack||1;for(let o=0;o<s.qty*a;o++)this.addBottle()}else{const a=yt[s.itemId],o=a&&a.kind==="reagent"?s.qty*(a.pack||1):s.qty;this.addInventory(s.itemId,o)}return this.state.deliveries.splice(t,1),this.state.stats.unpacked+=1,this.notify("Delivery unpacked into inventory.","green","LOGISTICS"),this.commit(),!0}tickClock(e){this.state.clock+=e*oh;for(const n of this.state.deliveries)!n.arrived&&this.state.clock>=n.eta&&(n.arrived=!0,this.notify("A delivery has arrived at the loading dock.","cyan","LOGISTICS"),this.emit("change"));const t=this.state.contracts.active;for(let n=t.length-1;n>=0;n--){const s=t[n];this.state.clock>s.deadline&&(t.splice(n,1),this.state.contracts.failed.push({id:s.id,at:this.state.clock}),this.notify("A contract passed its deadline. The client is not pleased.","red","CONTRACT EXPIRED"),this.commit())}}acceptContract(e){return this.state.contracts.active.some(t=>t.id===e.id)||this.hasCompleted(e.id)?!1:(this.state.contracts.active.push({id:e.id,acceptedAt:this.state.clock,deadline:this.state.clock+e.deadlineHours*60}),this.notify(`${e.company} contract accepted. Deadline is live.`,"amber","CONTRACT ACTIVE"),this.commit(),!0)}activeContract(e){return this.state.contracts.active.find(t=>t.id===e)||null}hasCompleted(e){return this.state.contracts.completed.some(t=>t.id===e)}completeContract(e,t){const n=this.state.contracts.active.findIndex(s=>s.id===e);n>=0&&this.state.contracts.active.splice(n,1),this.state.contracts.completed.push({id:e,at:this.state.clock}),this.state.budget+=t,this.state.stats.shipments+=1,this.commit()}isUnlocked(e){return!e||!e.unlock?!0:this.hasCompleted(e.unlock)}reset(){try{localStorage.removeItem(ir)}catch{}this.state=Ps(),this.commit()}clockLabel(){const e=ah+this.state.clock,t=Math.floor(e/1440)+1,n=Math.floor(e%1440),s=String(Math.floor(n/60)).padStart(2,"0"),a=String(Math.floor(n%60)).padStart(2,"0");return`DAY ${t} · ${s}:${a}`}deadlineLabel(e){const t=e-this.state.clock;if(t<=0)return"EXPIRED";const n=Math.floor(t/60),s=Math.floor(t%60);return n>=24?`${Math.floor(n/24)}d ${n%24}h left`:`${n}h ${String(s).padStart(2,"0")}m left`}}function wt(i){return`$${Math.round(i).toLocaleString("en-US")}`}const Dn={c1:{id:"c1",company:"NORTHWIND PHARMA",title:"Solvent recovery — ethanol concentrate",brief:"Our extraction line sends us 60% ethanol wash. Recover a usable 70%+ fraction on site and ship it back. We supply the wash through your catalog account.",reward:240,deadlineHours:96,requires:[],product:{key:"ethanol",name:Rt.ethanol.name,formula:Rt.ethanol.formula,displayFormula:Rt.ethanol.displayFormula,hazards:Rt.ethanol.hazards,volume:100,volumeTolerance:.25,minPurity:70},steps:["Order the still head, Liebig condenser, 100 mL receiving flask, ethanol wash and a bottle pack.","Unpack the delivery in the Inventory tab.","Charge the 250 mL flask with ~200 mL ethanol wash.","Assemble: flask → still head → condenser → receiving flask.","Heat the mantle and collect at least 100 mL of distillate.","Fill a shipping bottle, print a GHS label, then ship from Contracts."]},c2:{id:"c2",company:"VLTAVA ANALYTICAL",title:"0.10 M hydrochloric acid, 250 mL",brief:"We need a fresh batch of dilute HCl for a titration workshop. Prepare 250 mL at 0.10 M from your 1.0 M stock, bottle it and label it correctly.",reward:190,deadlineHours:72,requires:["c1"],product:{key:"hcl",name:Rt.hcl.name,formula:Rt.hcl.formula,displayFormula:Rt.hcl.displayFormula,hazards:Rt.hcl.hazards,volume:250,volumeTolerance:.1,concentration:.1,concentrationTolerance:.12},steps:["Place a 250 mL Erlenmeyer or beaker on the bench.","Add 25 mL of 1.0 M HCl, then 225 mL distilled water (total 250 mL).","Check the live concentration readout reads ≈0.10 M.","Fill a bottle, label it Hydrochloric acid / HCl / 0.10 M with GHS05."]},c3:{id:"c3",company:"BOHEMIA BIOTECH",title:"Copper(II) sulfate, 0.50 M / 150 mL",brief:"A staining protocol needs 150 mL of 0.50 M copper(II) sulfate. Dissolve the pentahydrate in distilled water and ship a properly labelled bottle.",reward:210,deadlineHours:72,requires:["c1"],product:{key:"cuso4",name:Rt.cuso4.name,formula:Rt.cuso4.formula,displayFormula:Rt.cuso4.displayFormula,hazards:Rt.cuso4.hazards,volume:150,volumeTolerance:.15,concentration:.5,concentrationTolerance:.1},steps:["Place a 250 mL beaker or Erlenmeyer on the bench.","Add 150 mL distilled water.","Add 18.7 g copper(II) sulfate pentahydrate (0.075 mol).","Confirm the concentration readout is ≈0.50 M and the solution is deep blue.","Fill a bottle; label with GHS07 + GHS09."]},c4:{id:"c4",company:"KŘEMŽE BREWERY",title:"Neutralization — pH 7 saline, 100 mL",brief:"Our water panel needs a neutralized reference solution. Take 100 mL of 0.10 M HCl to pH 7 with 1.0 M NaOH, without overshooting. A drop of phenolphthalein helps.",reward:260,deadlineHours:96,requires:["c2"],product:{key:"nacl",name:Rt.nacl.name,formula:Rt.nacl.formula,displayFormula:Rt.nacl.displayFormula,hazards:Rt.nacl.hazards,volume:100,volumeTolerance:.25,pHRange:[6.8,7.3]},steps:["Place a beaker on the bench and add 100 mL distilled water.","Add 10 mL of 1.0 M HCl → 0.01 mol acid (≈0.091 M).","Add 10 mL of 1.0 M NaOH → exactly 0.01 mol base, pH 7.","Optional: add phenolphthalein; it must stay colourless at pH 7.","Fill and label as Sodium chloride solution / NaCl, no hazard diamonds."]},c5:{id:"c5",company:"NORTHWIND PHARMA",title:"High-purity ethanol, 200 mL (≥82%)",brief:"Follow-up order. Use a larger flask and a Vigreux column to reach 82%+ ethanol. This is our qualifying batch for the long-term supply contract.",reward:420,deadlineHours:120,requires:["c2","c3"],product:{key:"ethanol",name:Rt.ethanol.name,formula:Rt.ethanol.formula,displayFormula:Rt.ethanol.displayFormula,hazards:Rt.ethanol.hazards,volume:200,volumeTolerance:.2,minPurity:82},steps:["Unlock and buy the 500 mL flask, 250 mL receiving flask, Vigreux column and lab jack (all available after contract #1).","Charge the 500 mL flask with 400–500 mL ethanol wash and seat it in the heating mantle.","Assemble flask → Vigreux column → still head → condenser → 250 mL receiver resting on the lab jack.","Collect 200–240 mL of distillate at ≥82% purity, then switch the mantle off before the receiver fills.","Fill a bottle and label with GHS02."]}},Zr=["c1","c2","c3","c4","c5"];function Ll(i=[]){return Zr.map(e=>Dn[e]).filter(e=>!i.includes(e.id)&&e.requires.every(t=>i.includes(t)))}function Il(i){const e=i.product,t=[`${e.volume} mL`,e.name];return e.minPurity!=null&&t.push(`≥ ${e.minPurity}% purity`),e.concentration!=null&&t.push(`${e.concentration.toFixed(2)} M ±${Math.round(e.concentrationTolerance*100)}%`),e.pHRange&&t.push(`pH ${e.pHRange[0]}–${e.pHRange[1]}`),t.push(e.hazards.length?e.hazards.join(" + "):"no GHS hazard"),t}const Jr="180",is={ROTATE:0,DOLLY:1,PAN:2},ts={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ch=0,Dl=1,dh=2,rd=1,ld=2,Yn=3,mi=0,Kt=1,Dt=2,ui=0,ss=1,Nl=2,Ul=3,Ol=4,hh=5,Ai=100,uh=101,fh=102,ph=103,mh=104,gh=200,vh=201,_h=202,yh=203,sr=204,ar=205,xh=206,bh=207,Sh=208,Mh=209,Eh=210,Th=211,wh=212,Ah=213,Rh=214,or=0,rr=1,lr=2,cs=3,cr=4,dr=5,hr=6,ur=7,Qr=0,Ch=1,Ph=2,fi=0,Lh=1,Ih=2,Dh=3,cd=4,Nh=5,Uh=6,Oh=7,dd=300,ds=301,hs=302,fr=303,pr=304,Qa=306,ks=1e3,Jn=1001,mr=1002,un=1003,kh=1004,ea=1005,Nn=1006,lo=1007,Ci=1008,Bn=1009,hd=1010,ud=1011,Fs=1012,el=1013,Pi=1014,Un=1015,Xs=1016,tl=1017,nl=1018,Bs=1020,fd=35902,pd=35899,md=1021,gd=1022,En=1023,Hs=1026,zs=1027,il=1028,sl=1029,vd=1030,al=1031,ol=1033,Oa=33776,ka=33777,Fa=33778,Ba=33779,gr=35840,vr=35841,_r=35842,yr=35843,xr=36196,br=37492,Sr=37496,Mr=37808,Er=37809,Tr=37810,wr=37811,Ar=37812,Rr=37813,Cr=37814,Pr=37815,Lr=37816,Ir=37817,Dr=37818,Nr=37819,Ur=37820,Or=37821,kr=36492,Fr=36494,Br=36495,Hr=36283,zr=36284,Gr=36285,Vr=36286,Fh=3200,Bh=3201,rl=0,Hh=1,di="",Gt="srgb",us="srgb-linear",Wa="linear",ut="srgb",Oi=7680,kl=519,zh=512,Gh=513,Vh=514,_d=515,Wh=516,$h=517,Xh=518,qh=519,Fl=35044,Bl="300 es",On=2e3,$a=2001;class Ii{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,e);e.target=null}}}const Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Us=Math.PI/180,Xa=180/Math.PI;function qs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function Yh(i,e){return(i%e+e)%e}function co(i,e,t){return(1-t)*i+t*e}function ys(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const jh={DEG2RAD:Us};class Le{constructor(e=0,t=0){Le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*n-o*s+e.x,this.y=a*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Tn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,o,r){let l=n[s+0],c=n[s+1],d=n[s+2],f=n[s+3];const u=a[o+0],p=a[o+1],m=a[o+2],v=a[o+3];if(r===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f;return}if(r===1){e[t+0]=u,e[t+1]=p,e[t+2]=m,e[t+3]=v;return}if(f!==v||l!==u||c!==p||d!==m){let g=1-r;const h=l*u+c*p+d*m+f*v,y=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){const A=Math.sqrt(b),R=Math.atan2(A,h*y);g=Math.sin(g*R)/A,r=Math.sin(r*R)/A}const x=r*y;if(l=l*g+u*x,c=c*g+p*x,d=d*g+m*x,f=f*g+v*x,g===1-r){const A=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=A,c*=A,d*=A,f*=A}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,a,o){const r=n[s],l=n[s+1],c=n[s+2],d=n[s+3],f=a[o],u=a[o+1],p=a[o+2],m=a[o+3];return e[t]=r*m+d*f+l*p-c*u,e[t+1]=l*m+d*u+c*f-r*p,e[t+2]=c*m+d*p+r*u-l*f,e[t+3]=d*m-r*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,o=e._order,r=Math.cos,l=Math.sin,c=r(n/2),d=r(s/2),f=r(a/2),u=l(n/2),p=l(s/2),m=l(a/2);switch(o){case"XYZ":this._x=u*d*f+c*p*m,this._y=c*p*f-u*d*m,this._z=c*d*m+u*p*f,this._w=c*d*f-u*p*m;break;case"YXZ":this._x=u*d*f+c*p*m,this._y=c*p*f-u*d*m,this._z=c*d*m-u*p*f,this._w=c*d*f+u*p*m;break;case"ZXY":this._x=u*d*f-c*p*m,this._y=c*p*f+u*d*m,this._z=c*d*m+u*p*f,this._w=c*d*f-u*p*m;break;case"ZYX":this._x=u*d*f-c*p*m,this._y=c*p*f+u*d*m,this._z=c*d*m-u*p*f,this._w=c*d*f+u*p*m;break;case"YZX":this._x=u*d*f+c*p*m,this._y=c*p*f+u*d*m,this._z=c*d*m-u*p*f,this._w=c*d*f-u*p*m;break;case"XZY":this._x=u*d*f-c*p*m,this._y=c*p*f-u*d*m,this._z=c*d*m+u*p*f,this._w=c*d*f+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],o=t[1],r=t[5],l=t[9],c=t[2],d=t[6],f=t[10],u=n+r+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(a-c)*p,this._z=(o-s)*p}else if(n>r&&n>f){const p=2*Math.sqrt(1+n-r-f);this._w=(d-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(a+c)/p}else if(r>f){const p=2*Math.sqrt(1+r-n-f);this._w=(a-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+f-n-r);this._w=(o-s)/p,this._x=(a+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,o=e._w,r=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*r+s*c-a*l,this._y=s*d+o*l+a*r-n*c,this._z=a*d+o*c+n*l-s*r,this._w=o*d-n*r-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,a=this._z,o=this._w;let r=o*e._w+n*e._x+s*e._y+a*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=o,this._x=n,this._y=s,this._z=a,this;const l=1-r*r;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,r),f=Math.sin((1-t)*d)/c,u=Math.sin(t*d)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=a*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,o=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,o=e.y,r=e.z,l=e.w,c=2*(o*s-r*n),d=2*(r*t-a*s),f=2*(a*n-o*t);return this.x=t+l*c+o*f-r*d,this.y=n+l*d+r*c-a*f,this.z=s+l*f+a*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,o=t.x,r=t.y,l=t.z;return this.x=s*l-a*r,this.y=a*o-n*l,this.z=n*r-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ho.copy(this).projectOnVector(e),this.sub(ho)}reflect(e){return this.sub(ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ho=new C,Hl=new Tn;class Ye{constructor(e,t,n,s,a,o,r,l,c){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,o,r,l,c)}set(e,t,n,s,a,o,r,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=r,d[3]=t,d[4]=a,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,o=n[0],r=n[3],l=n[6],c=n[1],d=n[4],f=n[7],u=n[2],p=n[5],m=n[8],v=s[0],g=s[3],h=s[6],y=s[1],b=s[4],x=s[7],A=s[2],R=s[5],L=s[8];return a[0]=o*v+r*y+l*A,a[3]=o*g+r*b+l*R,a[6]=o*h+r*x+l*L,a[1]=c*v+d*y+f*A,a[4]=c*g+d*b+f*R,a[7]=c*h+d*x+f*L,a[2]=u*v+p*y+m*A,a[5]=u*g+p*b+m*R,a[8]=u*h+p*x+m*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],r=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*r*c-n*a*d+n*r*l+s*a*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],r=e[5],l=e[6],c=e[7],d=e[8],f=d*o-r*c,u=r*l-d*a,p=c*a-o*l,m=t*f+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=f*v,e[1]=(s*c-d*n)*v,e[2]=(r*n-s*o)*v,e[3]=u*v,e[4]=(d*t-s*l)*v,e[5]=(s*a-r*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*o+c*r)+o+e,-s*c,s*l,-s*(-c*o+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(uo.makeScale(e,t)),this}rotate(e){return this.premultiply(uo.makeRotation(-e)),this}translate(e,t){return this.premultiply(uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const uo=new Ye;function yd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kh(){const i=qa("canvas");return i.style.display="block",i}const zl={};function Gs(i){i in zl||(zl[i]=!0,console.warn(i))}function Zh(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const Gl=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vl=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jh(){const i={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===ut&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?Wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,o){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Gs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Gs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:e,whitePoint:n,transfer:Wa,toXYZ:Gl,fromXYZ:Vl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Gl,fromXYZ:Vl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}const nt=Jh();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ki;class Qh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ki===void 0&&(ki=qa("canvas")),ki.width=e.width,ki.height=e.height;const s=ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=ei(a[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eu=0;class ll{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(fo(s[o].image)):a.push(fo(s[o]))}else a=fo(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tu=0;const po=new C;class Wt extends Ii{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,n=Jn,s=Jn,a=Nn,o=Ci,r=En,l=Bn,c=Wt.DEFAULT_ANISOTROPY,d=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=qs(),this.name="",this.source=new ll(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(po).x}get height(){return this.source.getSize(po).y}get depth(){return this.source.getSize(po).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ks:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ks:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=dd;Wt.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,n=0,s=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*a,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*a,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*a,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const l=e.elements,c=l[0],d=l[4],f=l[8],u=l[1],p=l[5],m=l[9],v=l[2],g=l[6],h=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,x=(p+1)/2,A=(h+1)/2,R=(d+u)/4,L=(f+v)/4,U=(m+g)/4;return b>x&&b>A?b<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(b),s=R/n,a=L/n):x>A?x<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),n=R/s,a=U/s):A<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),n=L/a,s=U/a),this.set(n,s,a,t),this}let y=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-v)/y,this.z=(u-d)/y,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nu extends Ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);const s={width:e,height:t,depth:n.depth},a=new Wt(s);this.textures=[];const o=n.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new ll(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends nu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class xd extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class iu extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class An{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)e.isMesh===!0?e.getVertexPosition(o,bn):bn.fromBufferAttribute(a,o),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}const s=e.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),na.subVectors(this.max,xs),Fi.subVectors(e.a,xs),Bi.subVectors(e.b,xs),Hi.subVectors(e.c,xs),ii.subVectors(Bi,Fi),si.subVectors(Hi,Bi),xi.subVectors(Fi,Hi);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-xi.z,xi.y,ii.z,0,-ii.x,si.z,0,-si.x,xi.z,0,-xi.x,-ii.y,ii.x,0,-si.y,si.x,0,-xi.y,xi.x,0];return!mo(t,Fi,Bi,Hi,na)||(t=[1,0,0,0,1,0,0,0,1],!mo(t,Fi,Bi,Hi,na))?!1:(ia.crossVectors(ii,si),t=[ia.x,ia.y,ia.z],mo(t,Fi,Bi,Hi,na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Vn=[new C,new C,new C,new C,new C,new C,new C,new C],bn=new C,ta=new An,Fi=new C,Bi=new C,Hi=new C,ii=new C,si=new C,xi=new C,xs=new C,na=new C,ia=new C,bi=new C;function mo(i,e,t,n,s){for(let a=0,o=i.length-3;a<=o;a+=3){bi.fromArray(i,a);const r=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),l=e.dot(bi),c=t.dot(bi),d=n.dot(bi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>r)return!1}return!0}const su=new An,bs=new C,go=new C;class ps{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):su.setFromPoints(e).getCenter(n);let s=0;for(let a=0,o=e.length;a<o;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);const t=bs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(go)),this.expandByPoint(bs.copy(e.center).sub(go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Wn=new C,vo=new C,sa=new C,ai=new C,_o=new C,aa=new C,yo=new C;class eo{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vo.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(vo);const a=e.distanceTo(t)*.5,o=-this.direction.dot(sa),r=ai.dot(this.direction),l=-ai.dot(sa),c=ai.lengthSq(),d=Math.abs(1-o*o);let f,u,p,m;if(d>0)if(f=o*l-r,u=o*r-l,m=a*d,f>=0)if(u>=-m)if(u<=m){const v=1/d;f*=v,u*=v,p=f*(f+o*u+2*r)+u*(o*f+u+2*l)+c}else u=a,f=Math.max(0,-(o*u+r)),p=-f*f+u*(u+2*l)+c;else u=-a,f=Math.max(0,-(o*u+r)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*a+r)),u=f>0?-a:Math.min(Math.max(-a,-l),a),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(f=Math.max(0,-(o*a+r)),u=f>0?a:Math.min(Math.max(-a,-l),a),p=-f*f+u*(u+2*l)+c);else u=o>0?-a:a,f=Math.max(0,-(o*u+r)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vo).addScaledVector(sa,u),p}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);const n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,a=e.radius*e.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,o,r,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(a=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),n>o||a>s||((a>n||isNaN(n))&&(n=a),(o<s||isNaN(s))&&(s=o),f>=0?(r=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(r=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,s,a){_o.subVectors(t,e),aa.subVectors(n,e),yo.crossVectors(_o,aa);let o=this.direction.dot(yo),r;if(o>0){if(s)return null;r=1}else if(o<0)r=-1,o=-o;else return null;ai.subVectors(this.origin,e);const l=r*this.direction.dot(aa.crossVectors(ai,aa));if(l<0)return null;const c=r*this.direction.dot(_o.cross(ai));if(c<0||l+c>o)return null;const d=-r*ai.dot(yo);return d<0?null:this.at(d/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,t,n,s,a,o,r,l,c,d,f,u,p,m,v,g){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,o,r,l,c,d,f,u,p,m,v,g)}set(e,t,n,s,a,o,r,l,c,d,f,u,p,m,v,g){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=a,h[5]=o,h[9]=r,h[13]=l,h[2]=c,h[6]=d,h[10]=f,h[14]=u,h[3]=p,h[7]=m,h[11]=v,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/zi.setFromMatrixColumn(e,0).length(),a=1/zi.setFromMatrixColumn(e,1).length(),o=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){const u=o*d,p=o*f,m=r*d,v=r*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=p+m*c,t[5]=u-v*c,t[9]=-r*l,t[2]=v-u*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*d,p=l*f,m=c*d,v=c*f;t[0]=u+v*r,t[4]=m*r-p,t[8]=o*c,t[1]=o*f,t[5]=o*d,t[9]=-r,t[2]=p*r-m,t[6]=v+u*r,t[10]=o*l}else if(e.order==="ZXY"){const u=l*d,p=l*f,m=c*d,v=c*f;t[0]=u-v*r,t[4]=-o*f,t[8]=m+p*r,t[1]=p+m*r,t[5]=o*d,t[9]=v-u*r,t[2]=-o*c,t[6]=r,t[10]=o*l}else if(e.order==="ZYX"){const u=o*d,p=o*f,m=r*d,v=r*f;t[0]=l*d,t[4]=m*c-p,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=p*c-m,t[2]=-c,t[6]=r*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,m=r*l,v=r*c;t[0]=l*d,t[4]=v-u*f,t[8]=m*f+p,t[1]=f,t[5]=o*d,t[9]=-r*d,t[2]=-c*d,t[6]=p*f+m,t[10]=u-v*f}else if(e.order==="XZY"){const u=o*l,p=o*c,m=r*l,v=r*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=u*f+v,t[5]=o*d,t[9]=p*f-m,t[2]=m*f-p,t[6]=r*d,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(au,e,ou)}lookAt(e,t,n){const s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),oi.crossVectors(n,rn),oi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),oi.crossVectors(n,rn)),oi.normalize(),oa.crossVectors(rn,oi),s[0]=oi.x,s[4]=oa.x,s[8]=rn.x,s[1]=oi.y,s[5]=oa.y,s[9]=rn.y,s[2]=oi.z,s[6]=oa.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,o=n[0],r=n[4],l=n[8],c=n[12],d=n[1],f=n[5],u=n[9],p=n[13],m=n[2],v=n[6],g=n[10],h=n[14],y=n[3],b=n[7],x=n[11],A=n[15],R=s[0],L=s[4],U=s[8],E=s[12],T=s[1],N=s[5],z=s[9],V=s[13],Z=s[2],K=s[6],$=s[10],se=s[14],j=s[3],ue=s[7],ye=s[11],Ae=s[15];return a[0]=o*R+r*T+l*Z+c*j,a[4]=o*L+r*N+l*K+c*ue,a[8]=o*U+r*z+l*$+c*ye,a[12]=o*E+r*V+l*se+c*Ae,a[1]=d*R+f*T+u*Z+p*j,a[5]=d*L+f*N+u*K+p*ue,a[9]=d*U+f*z+u*$+p*ye,a[13]=d*E+f*V+u*se+p*Ae,a[2]=m*R+v*T+g*Z+h*j,a[6]=m*L+v*N+g*K+h*ue,a[10]=m*U+v*z+g*$+h*ye,a[14]=m*E+v*V+g*se+h*Ae,a[3]=y*R+b*T+x*Z+A*j,a[7]=y*L+b*N+x*K+A*ue,a[11]=y*U+b*z+x*$+A*ye,a[15]=y*E+b*V+x*se+A*Ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],o=e[1],r=e[5],l=e[9],c=e[13],d=e[2],f=e[6],u=e[10],p=e[14],m=e[3],v=e[7],g=e[11],h=e[15];return m*(+a*l*f-s*c*f-a*r*u+n*c*u+s*r*p-n*l*p)+v*(+t*l*p-t*c*u+a*o*u-s*o*p+s*c*d-a*l*d)+g*(+t*c*f-t*r*p-a*o*f+n*o*p+a*r*d-n*c*d)+h*(-s*r*d-t*l*f+t*r*u+s*o*f-n*o*u+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],r=e[5],l=e[6],c=e[7],d=e[8],f=e[9],u=e[10],p=e[11],m=e[12],v=e[13],g=e[14],h=e[15],y=f*g*c-v*u*c+v*l*p-r*g*p-f*l*h+r*u*h,b=m*u*c-d*g*c-m*l*p+o*g*p+d*l*h-o*u*h,x=d*v*c-m*f*c+m*r*p-o*v*p-d*r*h+o*f*h,A=m*f*l-d*v*l-m*r*u+o*v*u+d*r*g-o*f*g,R=t*y+n*b+s*x+a*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/R;return e[0]=y*L,e[1]=(v*u*a-f*g*a-v*s*p+n*g*p+f*s*h-n*u*h)*L,e[2]=(r*g*a-v*l*a+v*s*c-n*g*c-r*s*h+n*l*h)*L,e[3]=(f*l*a-r*u*a-f*s*c+n*u*c+r*s*p-n*l*p)*L,e[4]=b*L,e[5]=(d*g*a-m*u*a+m*s*p-t*g*p-d*s*h+t*u*h)*L,e[6]=(m*l*a-o*g*a-m*s*c+t*g*c+o*s*h-t*l*h)*L,e[7]=(o*u*a-d*l*a+d*s*c-t*u*c-o*s*p+t*l*p)*L,e[8]=x*L,e[9]=(m*f*a-d*v*a-m*n*p+t*v*p+d*n*h-t*f*h)*L,e[10]=(o*v*a-m*r*a+m*n*c-t*v*c-o*n*h+t*r*h)*L,e[11]=(d*r*a-o*f*a-d*n*c+t*f*c+o*n*p-t*r*p)*L,e[12]=A*L,e[13]=(d*v*s-m*f*s+m*n*u-t*v*u-d*n*g+t*f*g)*L,e[14]=(m*r*s-o*v*s-m*n*l+t*v*l+o*n*g-t*r*g)*L,e[15]=(o*f*s-d*r*s+d*n*l-t*f*l-o*n*u+t*r*u)*L,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,o=e.x,r=e.y,l=e.z,c=a*o,d=a*r;return this.set(c*o+n,c*r-s*l,c*l+s*r,0,c*r+s*l,d*r+n,d*l-s*o,0,c*l-s*r,d*l+s*o,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,o){return this.set(1,n,a,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,o=t._y,r=t._z,l=t._w,c=a+a,d=o+o,f=r+r,u=a*c,p=a*d,m=a*f,v=o*d,g=o*f,h=r*f,y=l*c,b=l*d,x=l*f,A=n.x,R=n.y,L=n.z;return s[0]=(1-(v+h))*A,s[1]=(p+x)*A,s[2]=(m-b)*A,s[3]=0,s[4]=(p-x)*R,s[5]=(1-(u+h))*R,s[6]=(g+y)*R,s[7]=0,s[8]=(m+b)*L,s[9]=(g-y)*L,s[10]=(1-(u+v))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let a=zi.set(s[0],s[1],s[2]).length();const o=zi.set(s[4],s[5],s[6]).length(),r=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],Sn.copy(this);const c=1/a,d=1/o,f=1/r;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=d,Sn.elements[5]*=d,Sn.elements[6]*=d,Sn.elements[8]*=f,Sn.elements[9]*=f,Sn.elements[10]*=f,t.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=r,this}makePerspective(e,t,n,s,a,o,r=On,l=!1){const c=this.elements,d=2*a/(t-e),f=2*a/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s);let m,v;if(l)m=a/(o-a),v=o*a/(o-a);else if(r===On)m=-(o+a)/(o-a),v=-2*o*a/(o-a);else if(r===$a)m=-o/(o-a),v=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,o,r=On,l=!1){const c=this.elements,d=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s);let m,v;if(l)m=1/(o-a),v=o/(o-a);else if(r===On)m=-2/(o-a),v=-(o+a)/(o-a);else if(r===$a)m=-1/(o-a),v=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const zi=new C,Sn=new gt,au=new C(0,0,0),ou=new C(1,1,1),oi=new C,oa=new C,rn=new C,Wl=new gt,$l=new Tn;class mn{constructor(e=0,t=0,n=0,s=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],o=s[4],r=s[8],l=s[1],c=s[5],d=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $l.setFromEuler(this),this.setFromQuaternion($l,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class cl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ru=0;const Xl=new C,Gi=new Tn,$n=new gt,ra=new C,Ss=new C,lu=new C,cu=new Tn,ql=new C(1,0,0),Yl=new C(0,1,0),jl=new C(0,0,1),Kl={type:"added"},du={type:"removed"},Vi={type:"childadded",child:null},xo={type:"childremoved",child:null};class Lt extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new C,t=new mn,n=new Tn,s=new C(1,1,1);function a(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new Ye}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(ql,e)}rotateY(e){return this.rotateOnAxis(Yl,e)}rotateZ(e){return this.rotateOnAxis(jl,e)}translateOnAxis(e,t){return Xl.copy(e).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ql,e)}translateY(e){return this.translateOnAxis(Yl,e)}translateZ(e){return this.translateOnAxis(jl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ra.copy(e):ra.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Ss,ra,this.up):$n.lookAt(ra,Ss,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix($n),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kl),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(du),xo.child=e,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kl),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,lu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,cu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(r=>({...r})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];a(e.shapes,f)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(e.materials,this.material[l]));s.material=r}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(a(e.animations,l))}}if(t){const r=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),m=o(e.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(r){const l=[];for(const c in r){const d=r[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Lt.DEFAULT_UP=new C(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new C,Xn=new C,bo=new C,qn=new C,Wi=new C,$i=new C,Zl=new C,So=new C,Mo=new C,Eo=new C,To=new pt,wo=new pt,Ao=new pt;class xn{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Mn.subVectors(s,t),Xn.subVectors(n,t),bo.subVectors(e,t);const o=Mn.dot(Mn),r=Mn.dot(Xn),l=Mn.dot(bo),c=Xn.dot(Xn),d=Xn.dot(bo),f=o*c-r*r;if(f===0)return a.set(0,0,0),null;const u=1/f,p=(c*l-r*d)*u,m=(o*d-r*l)*u;return a.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,s,a,o,r,l){return this.getBarycoord(e,t,n,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,qn.x),l.addScaledVector(o,qn.y),l.addScaledVector(r,qn.z),l)}static getInterpolatedAttribute(e,t,n,s,a,o){return To.setScalar(0),wo.setScalar(0),Ao.setScalar(0),To.fromBufferAttribute(e,t),wo.fromBufferAttribute(e,n),Ao.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(To,a.x),o.addScaledVector(wo,a.y),o.addScaledVector(Ao,a.z),o}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),Xn.subVectors(e,t),Mn.cross(Xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Mn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return xn.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let o,r;Wi.subVectors(s,n),$i.subVectors(a,n),So.subVectors(e,n);const l=Wi.dot(So),c=$i.dot(So);if(l<=0&&c<=0)return t.copy(n);Mo.subVectors(e,s);const d=Wi.dot(Mo),f=$i.dot(Mo);if(d>=0&&f<=d)return t.copy(s);const u=l*f-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(Wi,o);Eo.subVectors(e,a);const p=Wi.dot(Eo),m=$i.dot(Eo);if(m>=0&&p<=m)return t.copy(a);const v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return r=c/(c-m),t.copy(n).addScaledVector($i,r);const g=d*m-p*f;if(g<=0&&f-d>=0&&p-m>=0)return Zl.subVectors(a,s),r=(f-d)/(f-d+(p-m)),t.copy(s).addScaledVector(Zl,r);const h=1/(g+v+u);return o=v*h,r=u*h,t.copy(n).addScaledVector(Wi,o).addScaledVector($i,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},la={h:0,s:0,l:0};function Ro(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=Yh(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,o=2*n-a;this.r=Ro(o,a,e+1/3),this.g=Ro(o,a,e),this.b=Ro(o,a,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const n=bd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return nt.workingToColorSpace(Ht.copy(this),e),Math.round(Ke(Ht.r*255,0,255))*65536+Math.round(Ke(Ht.g*255,0,255))*256+Math.round(Ke(Ht.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Ht.copy(this),t);const n=Ht.r,s=Ht.g,a=Ht.b,o=Math.max(n,s,a),r=Math.min(n,s,a);let l,c;const d=(r+o)/2;if(r===o)l=0,c=0;else{const f=o-r;switch(c=d<=.5?f/(o+r):f/(2-o-r),o){case n:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-n)/f+2;break;case a:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Gt){nt.workingToColorSpace(Ht.copy(this),e);const t=Ht.r,n=Ht.g,s=Ht.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(la);const n=co(ri.h,la.h,t),s=co(ri.s,la.s,t),a=co(ri.l,la.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new Xe;Xe.NAMES=bd;let hu=0;class Di extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=ss,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sr,this.blendDst=ar,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sr&&(n.blendSrc=this.blendSrc),this.blendDst!==ar&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(t){const a=s(e.textures),o=s(e.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Pt extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new C,ca=new Le;let uu=0;class fn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fl,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ys(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ys(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ys(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ys(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ys(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),s=Jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),s=Jt(s,this.array),a=Jt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fl&&(e.usage=this.usage),e}}class Sd extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Md extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class vt extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let fu=0;const yn=new gt,Co=new Lt,Xi=new C,ln=new An,Ms=new An,Ot=new C;class Ft extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yd(e)?Md:Sd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ye().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Co.lookAt(e),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];ln.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){const r=t[a];Ms.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(ln.min,Ms.min),ln.expandByPoint(Ot),Ot.addVectors(ln.max,Ms.max),ln.expandByPoint(Ot)):(ln.expandByPoint(Ms.min),ln.expandByPoint(Ms.max))}ln.getCenter(n);let s=0;for(let a=0,o=e.count;a<o;a++)Ot.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let a=0,o=t.length;a<o;a++){const r=t[a],l=this.morphTargetsRelative;for(let c=0,d=r.count;c<d;c++)Ot.fromBufferAttribute(r,c),l&&(Xi.fromBufferAttribute(e,c),Ot.add(Xi)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let U=0;U<n.count;U++)r[U]=new C,l[U]=new C;const c=new C,d=new C,f=new C,u=new Le,p=new Le,m=new Le,v=new C,g=new C;function h(U,E,T){c.fromBufferAttribute(n,U),d.fromBufferAttribute(n,E),f.fromBufferAttribute(n,T),u.fromBufferAttribute(a,U),p.fromBufferAttribute(a,E),m.fromBufferAttribute(a,T),d.sub(c),f.sub(c),p.sub(u),m.sub(u);const N=1/(p.x*m.y-m.x*p.y);isFinite(N)&&(v.copy(d).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(N),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-m.x).multiplyScalar(N),r[U].add(v),r[E].add(v),r[T].add(v),l[U].add(g),l[E].add(g),l[T].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,E=y.length;U<E;++U){const T=y[U],N=T.start,z=T.count;for(let V=N,Z=N+z;V<Z;V+=3)h(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const b=new C,x=new C,A=new C,R=new C;function L(U){A.fromBufferAttribute(s,U),R.copy(A);const E=r[U];b.copy(E),b.sub(A.multiplyScalar(A.dot(E))).normalize(),x.crossVectors(R,E);const N=x.dot(l[U])<0?-1:1;o.setXYZW(U,b.x,b.y,b.z,N)}for(let U=0,E=y.length;U<E;++U){const T=y[U],N=T.start,z=T.count;for(let V=N,Z=N+z;V<Z;V+=3)L(e.getX(V+0)),L(e.getX(V+1)),L(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new C,a=new C,o=new C,r=new C,l=new C,c=new C,d=new C,f=new C;if(e)for(let u=0,p=e.count;u<p;u+=3){const m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),d.subVectors(o,a),f.subVectors(s,a),d.cross(f),r.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),r.add(d),l.add(d),c.add(d),n.setXYZ(m,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,a),f.subVectors(s,a),d.cross(f),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(r,l){const c=r.array,d=r.itemSize,f=r.normalized,u=new c.constructor(l.length*d);let p=0,m=0;for(let v=0,g=l.length;v<g;v++){r.isInterleavedBufferAttribute?p=l[v]*r.data.stride+r.offset:p=l[v]*d;for(let h=0;h<d;h++)u[m++]=c[p++]}return new fn(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=e(l,n);t.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let d=0,f=c.length;d<f;d++){const u=c[d],p=e(u,n);l.push(p)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){const p=c[f];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere=r.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const a=e.morphAttributes;for(const c in a){const d=[],f=a[c];for(let u=0,p=f.length;u<p;u++)d.push(f[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jl=new gt,Si=new eo,da=new ps,Ql=new C,ha=new C,ua=new C,fa=new C,Po=new C,pa=new C,ec=new C,ma=new C;class ce extends Lt{constructor(e=new Ft,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const r=this.morphTargetInfluences;if(a&&r){pa.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=r[l],f=a[l];d!==0&&(Po.fromBufferAttribute(f,e),o?pa.addScaledVector(Po,d):pa.addScaledVector(Po.sub(t),d))}t.add(pa)}return t}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(a),Si.copy(e.ray).recast(e.near),!(da.containsPoint(Si.origin)===!1&&(Si.intersectSphere(da,Ql)===null||Si.origin.distanceToSquared(Ql)>(e.far-e.near)**2))&&(Jl.copy(a).invert(),Si.copy(e.ray).applyMatrix4(Jl),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,n){let s;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,u=a.groups,p=a.drawRange;if(r!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],h=o[g.materialIndex],y=Math.max(g.start,p.start),b=Math.min(r.count,Math.min(g.start+g.count,p.start+p.count));for(let x=y,A=b;x<A;x+=3){const R=r.getX(x),L=r.getX(x+1),U=r.getX(x+2);s=ga(this,h,e,n,c,d,f,R,L,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,p.start),v=Math.min(r.count,p.start+p.count);for(let g=m,h=v;g<h;g+=3){const y=r.getX(g),b=r.getX(g+1),x=r.getX(g+2);s=ga(this,o,e,n,c,d,f,y,b,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],h=o[g.materialIndex],y=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let x=y,A=b;x<A;x+=3){const R=x,L=x+1,U=x+2;s=ga(this,h,e,n,c,d,f,R,L,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,h=v;g<h;g+=3){const y=g,b=g+1,x=g+2;s=ga(this,o,e,n,c,d,f,y,b,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function pu(i,e,t,n,s,a,o,r){let l;if(e.side===Kt?l=n.intersectTriangle(o,a,s,!0,r):l=n.intersectTriangle(s,a,o,e.side===mi,r),l===null)return null;ma.copy(r),ma.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ma);return c<t.near||c>t.far?null:{distance:c,point:ma.clone(),object:i}}function ga(i,e,t,n,s,a,o,r,l,c){i.getVertexPosition(r,ha),i.getVertexPosition(l,ua),i.getVertexPosition(c,fa);const d=pu(i,e,t,n,ha,ua,fa,ec);if(d){const f=new C;xn.getBarycoord(ec,ha,ua,fa,f),s&&(d.uv=xn.getInterpolatedAttribute(s,r,l,c,f,new Le)),a&&(d.uv1=xn.getInterpolatedAttribute(a,r,l,c,f,new Le)),o&&(d.normal=xn.getInterpolatedAttribute(o,r,l,c,f,new C),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new C,materialIndex:0};xn.getNormal(ha,ua,fa,u.normal),d.face=u,d.barycoord=f}return d}class Hn extends Ft{constructor(e=1,t=1,n=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],d=[],f=[];let u=0,p=0;m("z","y","x",-1,-1,n,t,e,o,a,0),m("z","y","x",1,-1,n,t,-e,o,a,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,a,4),m("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function m(v,g,h,y,b,x,A,R,L,U,E){const T=x/L,N=A/U,z=x/2,V=A/2,Z=R/2,K=L+1,$=U+1;let se=0,j=0;const ue=new C;for(let ye=0;ye<$;ye++){const Ae=ye*N-V;for(let Ve=0;Ve<K;Ve++){const et=Ve*T-z;ue[v]=et*y,ue[g]=Ae*b,ue[h]=Z,c.push(ue.x,ue.y,ue.z),ue[v]=0,ue[g]=0,ue[h]=R>0?1:-1,d.push(ue.x,ue.y,ue.z),f.push(Ve/L),f.push(1-ye/U),se+=1}}for(let ye=0;ye<U;ye++)for(let Ae=0;Ae<L;Ae++){const Ve=u+Ae+K*ye,et=u+Ae+K*(ye+1),st=u+(Ae+1)+K*(ye+1),Ze=u+(Ae+1)+K*ye;l.push(Ve,et,Ze),l.push(et,st,Ze),j+=6}r.addGroup(p,j,E),p+=j,u+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Xt(i){const e={};for(let t=0;t<i.length;t++){const n=fs(i[t]);for(const s in n)e[s]=n[s]}return e}function mu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ed(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const gu={clone:fs,merge:Xt};var vu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gi extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vu,this.fragmentShader=_u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=mu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Td extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new C,tc=new Le,nc=new Le;class tn extends Td{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,tc,nc),t.subVectors(nc,tc)}setViewOffset(e,t,n,s,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Us*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const r=this.filmOffset;r!==0&&(a+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const qi=-90,Yi=1;class yu extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new tn(qi,Yi,e,t);s.layers=this.layers,this.add(s);const a=new tn(qi,Yi,e,t);a.layers=this.layers,this.add(a);const o=new tn(qi,Yi,e,t);o.layers=this.layers,this.add(o);const r=new tn(qi,Yi,e,t);r.layers=this.layers,this.add(r);const l=new tn(qi,Yi,e,t);l.layers=this.layers,this.add(l);const c=new tn(qi,Yi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,o,r,l]=t;for(const c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$a)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,r),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(f,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class wd extends Wt{constructor(e=[],t=ds,n,s,a,o,r,l,c,d){super(e,t,n,s,a,o,r,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class xu extends Li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Hn(5,5,5),a=new gi({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:ui});a.uniforms.tEquirect.value=t;const o=new ce(s,a),r=t.minFilter;return t.minFilter===Ci&&(t.minFilter=Nn),new yu(1,10,this).update(e,o),t.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(a)}}class ze extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bu={type:"move"};class Lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),h=this._getHandJoint(c,v);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(bu)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class dl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=n}clone(){return new dl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ad extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Su extends Wt{constructor(e=null,t=1,n=1,s,a,o,r,l,c=un,d=un,f,u){super(null,o,r,l,c,d,s,a,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ic extends fn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ji=new gt,sc=new gt,va=[],ac=new An,Mu=new gt,Es=new ce,Ts=new ps;class Eu extends ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),ac.copy(e.boundingBox).applyMatrix4(ji),this.boundingBox.union(ac)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),Ts.copy(e.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Ts)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,o=e*a+1;for(let r=0;r<n.length;r++)n[r]=s[o+r]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),e.ray.intersectsSphere(Ts)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,ji),sc.multiplyMatrices(n,ji),Es.matrixWorld=sc,Es.raycast(e,va);for(let o=0,r=va.length;o<r;o++){const l=va[o];l.instanceId=a,l.object=this,t.push(l)}va.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Su(new Float32Array(s*this.count),s,this.count,il,Un));const a=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const r=this.geometry.morphTargetsRelative?1:1-o,l=s*e;a[l]=r,a.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Io=new C,Tu=new C,wu=new Ye;class jn{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Io.subVectors(n,t).cross(Tu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Io),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||wu.getNormalMatrix(e),s=this.coplanarPoint(Io).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new ps,Au=new Le(.5,.5),_a=new C;class hl{constructor(e=new jn,t=new jn,n=new jn,s=new jn,a=new jn,o=new jn){this.planes=[e,t,n,s,a,o]}set(e,t,n,s,a,o){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(n),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){const s=this.planes,a=e.elements,o=a[0],r=a[1],l=a[2],c=a[3],d=a[4],f=a[5],u=a[6],p=a[7],m=a[8],v=a[9],g=a[10],h=a[11],y=a[12],b=a[13],x=a[14],A=a[15];if(s[0].setComponents(c-o,p-d,h-m,A-y).normalize(),s[1].setComponents(c+o,p+d,h+m,A+y).normalize(),s[2].setComponents(c+r,p+f,h+v,A+b).normalize(),s[3].setComponents(c-r,p-f,h-v,A-b).normalize(),n)s[4].setComponents(l,u,g,x).normalize(),s[5].setComponents(c-l,p-u,h-g,A-x).normalize();else if(s[4].setComponents(c-l,p-u,h-g,A-x).normalize(),t===On)s[5].setComponents(c+l,p+u,h+g,A+x).normalize();else if(t===$a)s[5].setComponents(l,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);const t=Au.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(_a.x=s.normal.x>0?e.max.x:e.min.x,_a.y=s.normal.y>0?e.max.y:e.min.y,_a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vs extends Di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ya=new C,ja=new C,oc=new gt,ws=new eo,ya=new ps,Do=new C,rc=new C;class Ru extends Lt{constructor(e=new Ft,t=new Vs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Ya.fromBufferAttribute(t,s-1),ja.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ya.distanceTo(ja);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=a,e.ray.intersectsSphere(ya)===!1)return;oc.copy(s).invert(),ws.copy(e.ray).applyMatrix4(oc);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=p,g=m-1;v<g;v+=c){const h=d.getX(v),y=d.getX(v+1),b=xa(this,e,ws,l,h,y,v);b&&t.push(b)}if(this.isLineLoop){const v=d.getX(m-1),g=d.getX(p),h=xa(this,e,ws,l,v,g,m-1);h&&t.push(h)}}else{const p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=p,g=m-1;v<g;v+=c){const h=xa(this,e,ws,l,v,v+1,v);h&&t.push(h)}if(this.isLineLoop){const v=xa(this,e,ws,l,m-1,p,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function xa(i,e,t,n,s,a,o){const r=i.geometry.attributes.position;if(Ya.fromBufferAttribute(r,s),ja.fromBufferAttribute(r,a),t.distanceSqToSegment(Ya,ja,Do,rc)>n)return;Do.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Do);if(!(c<e.near||c>e.far))return{distance:c,point:rc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const lc=new C,cc=new C;class ul extends Ru{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)lc.fromBufferAttribute(t,s),cc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+lc.distanceTo(cc);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fl extends Wt{constructor(e,t,n,s,a,o,r,l,c){super(e,t,n,s,a,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rd extends Wt{constructor(e,t,n=Pi,s,a,o,r=un,l=un,c,d=Hs,f=1){if(d!==Hs&&d!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,s,a,o,r,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ll(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Cd extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class xt extends Ft{constructor(e=1,t=1,n=1,s=32,a=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const d=[],f=[],u=[],p=[];let m=0;const v=[],g=n/2;let h=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(p,2));function y(){const x=new C,A=new C;let R=0;const L=(t-e)/n;for(let U=0;U<=a;U++){const E=[],T=U/a,N=T*(t-e)+e;for(let z=0;z<=s;z++){const V=z/s,Z=V*l+r,K=Math.sin(Z),$=Math.cos(Z);A.x=N*K,A.y=-T*n+g,A.z=N*$,f.push(A.x,A.y,A.z),x.set(K,L,$).normalize(),u.push(x.x,x.y,x.z),p.push(V,1-T),E.push(m++)}v.push(E)}for(let U=0;U<s;U++)for(let E=0;E<a;E++){const T=v[E][U],N=v[E+1][U],z=v[E+1][U+1],V=v[E][U+1];(e>0||E!==0)&&(d.push(T,N,V),R+=3),(t>0||E!==a-1)&&(d.push(N,z,V),R+=3)}c.addGroup(h,R,0),h+=R}function b(x){const A=m,R=new Le,L=new C;let U=0;const E=x===!0?e:t,T=x===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,g*T,0),u.push(0,T,0),p.push(.5,.5),m++;const N=m;for(let z=0;z<=s;z++){const Z=z/s*l+r,K=Math.cos(Z),$=Math.sin(Z);L.x=E*$,L.y=g*T,L.z=E*K,f.push(L.x,L.y,L.z),u.push(0,T,0),R.x=K*.5+.5,R.y=$*.5*T+.5,p.push(R.x,R.y),m++}for(let z=0;z<s;z++){const V=A+z,Z=N+z;x===!0?d.push(Z,Z+1,V):d.push(Z+1,Z,V),U+=3}c.addGroup(h,U,x===!0?1:2),h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pl extends xt{constructor(e=1,t=1,n=32,s=1,a=!1,o=0,r=Math.PI*2){super(0,e,t,n,s,a,o,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(e){return new pl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ml extends Ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],o=[];r(s),c(n),d(),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(a.slice(),3)),this.setAttribute("uv",new vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(y){const b=new C,x=new C,A=new C;for(let R=0;R<t.length;R+=3)p(t[R+0],b),p(t[R+1],x),p(t[R+2],A),l(b,x,A,y)}function l(y,b,x,A){const R=A+1,L=[];for(let U=0;U<=R;U++){L[U]=[];const E=y.clone().lerp(x,U/R),T=b.clone().lerp(x,U/R),N=R-U;for(let z=0;z<=N;z++)z===0&&U===R?L[U][z]=E:L[U][z]=E.clone().lerp(T,z/N)}for(let U=0;U<R;U++)for(let E=0;E<2*(R-U)-1;E++){const T=Math.floor(E/2);E%2===0?(u(L[U][T+1]),u(L[U+1][T]),u(L[U][T])):(u(L[U][T+1]),u(L[U+1][T+1]),u(L[U+1][T]))}}function c(y){const b=new C;for(let x=0;x<a.length;x+=3)b.x=a[x+0],b.y=a[x+1],b.z=a[x+2],b.normalize().multiplyScalar(y),a[x+0]=b.x,a[x+1]=b.y,a[x+2]=b.z}function d(){const y=new C;for(let b=0;b<a.length;b+=3){y.x=a[b+0],y.y=a[b+1],y.z=a[b+2];const x=g(y)/2/Math.PI+.5,A=h(y)/Math.PI+.5;o.push(x,1-A)}m(),f()}function f(){for(let y=0;y<o.length;y+=6){const b=o[y+0],x=o[y+2],A=o[y+4],R=Math.max(b,x,A),L=Math.min(b,x,A);R>.9&&L<.1&&(b<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function u(y){a.push(y.x,y.y,y.z)}function p(y,b){const x=y*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function m(){const y=new C,b=new C,x=new C,A=new C,R=new Le,L=new Le,U=new Le;for(let E=0,T=0;E<a.length;E+=9,T+=6){y.set(a[E+0],a[E+1],a[E+2]),b.set(a[E+3],a[E+4],a[E+5]),x.set(a[E+6],a[E+7],a[E+8]),R.set(o[T+0],o[T+1]),L.set(o[T+2],o[T+3]),U.set(o[T+4],o[T+5]),A.copy(y).add(b).add(x).divideScalar(3);const N=g(A);v(R,T+0,y,N),v(L,T+2,b,N),v(U,T+4,x,N)}}function v(y,b,x,A){A<0&&y.x===1&&(o[b]=y.x-1),x.x===0&&x.z===0&&(o[b]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ml(e.vertices,e.indices,e.radius,e.details)}}const ba=new C,Sa=new C,No=new C,Ma=new xn;class Cu extends Ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),a=Math.cos(Us*t),o=e.getIndex(),r=e.getAttribute("position"),l=o?o.count:r.count,c=[0,0,0],d=["a","b","c"],f=new Array(3),u={},p=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:v,b:g,c:h}=Ma;if(v.fromBufferAttribute(r,c[0]),g.fromBufferAttribute(r,c[1]),h.fromBufferAttribute(r,c[2]),Ma.getNormal(No),f[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(h.x*s)},${Math.round(h.y*s)},${Math.round(h.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let y=0;y<3;y++){const b=(y+1)%3,x=f[y],A=f[b],R=Ma[d[y]],L=Ma[d[b]],U=`${x}_${A}`,E=`${A}_${x}`;E in u&&u[E]?(No.dot(u[E].normal)<=a&&(p.push(R.x,R.y,R.z),p.push(L.x,L.y,L.z)),u[E]=null):U in u||(u[U]={index0:c[y],index1:c[b],normal:No.clone()})}}for(const m in u)if(u[m]){const{index0:v,index1:g}=u[m];ba.fromBufferAttribute(r,v),Sa.fromBufferAttribute(r,g),p.push(ba.x,ba.y,ba.z),p.push(Sa.x,Sa.y,Sa.z)}this.setAttribute("position",new vt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class to extends Ft{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ke(s,0,Math.PI*2);const a=[],o=[],r=[],l=[],c=[],d=1/t,f=new C,u=new Le,p=new C,m=new C,v=new C;let g=0,h=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,h=e[y+1].y-e[y].y,p.x=h*1,p.y=-g,p.z=h*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[y+1].x-e[y].x,h=e[y+1].y-e[y].y,p.x=h*1,p.y=-g,p.z=h*0,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(m)}for(let y=0;y<=t;y++){const b=n+y*d*s,x=Math.sin(b),A=Math.cos(b);for(let R=0;R<=e.length-1;R++){f.x=e[R].x*x,f.y=e[R].y,f.z=e[R].x*A,o.push(f.x,f.y,f.z),u.x=y/t,u.y=R/(e.length-1),r.push(u.x,u.y);const L=l[3*R+0]*x,U=l[3*R+1],E=l[3*R+0]*A;c.push(L,U,E)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){const x=b+y*e.length,A=x,R=x+e.length,L=x+e.length+1,U=x+1;a.push(A,R,U),a.push(L,U,R)}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("uv",new vt(r,2)),this.setAttribute("normal",new vt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new to(e.points,e.segments,e.phiStart,e.phiLength)}}class gl extends ml{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gl(e.radius,e.detail)}}class jt extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,o=t/2,r=Math.floor(n),l=Math.floor(s),c=r+1,d=l+1,f=e/r,u=t/l,p=[],m=[],v=[],g=[];for(let h=0;h<d;h++){const y=h*u-o;for(let b=0;b<c;b++){const x=b*f-a;m.push(x,-y,0),v.push(0,0,1),g.push(b/r),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<r;y++){const b=y+c*h,x=y+c*(h+1),A=y+1+c*(h+1),R=y+1+c*h;p.push(b,x,R),p.push(x,A,R)}this.setIndex(p),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.width,e.height,e.widthSegments,e.heightSegments)}}class ms extends Ft{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:o,thetaLength:r},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+r,Math.PI);let c=0;const d=[],f=new C,u=new C,p=[],m=[],v=[],g=[];for(let h=0;h<=n;h++){const y=[],b=h/n;let x=0;h===0&&o===0?x=.5/t:h===n&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){const R=A/t;f.x=-e*Math.cos(s+R*a)*Math.sin(o+b*r),f.y=e*Math.cos(o+b*r),f.z=e*Math.sin(s+R*a)*Math.sin(o+b*r),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(R+x,1-b),y.push(c++)}d.push(y)}for(let h=0;h<n;h++)for(let y=0;y<t;y++){const b=d[h][y+1],x=d[h][y],A=d[h+1][y],R=d[h+1][y+1];(h!==0||o>0)&&p.push(b,x,R),(h!==n-1||l<Math.PI)&&p.push(x,A,R)}this.setIndex(p),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pn extends Ft{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const o=[],r=[],l=[],c=[],d=new C,f=new C,u=new C;for(let p=0;p<=n;p++)for(let m=0;m<=s;m++){const v=m/s*a,g=p/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),r.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),u.subVectors(f,d).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=s;m++){const v=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,h=(s+1)*(p-1)+m,y=(s+1)*p+m;o.push(v,g,y),o.push(g,h,y)}this.setIndex(o),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ge extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dn extends Ge{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Pu extends Di{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lu extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Iu extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class vl extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Du extends vl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Uo=new gt,dc=new C,hc=new C;class Pd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hl,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;dc.setFromMatrixPosition(e.matrixWorld),t.position.copy(dc),hc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hc),t.updateMatrixWorld(),Uo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Nu extends Pd{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Xa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Oo extends vl{constructor(e,t,n=0,s=Math.PI/3,a=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=a,this.decay=o,this.map=null,this.shadow=new Nu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const uc=new gt,As=new C,ko=new C;class Uu extends Pd{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),As.setFromMatrixPosition(e.matrixWorld),n.position.copy(As),ko.copy(n.position),ko.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ko),n.updateMatrixWorld(),s.makeTranslation(-As.x,-As.y,-As.z),uc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uc,n.coordinateSystem,n.reversedDepth)}}class Ls extends vl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ou extends Td{constructor(e=-1,t=1,n=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,o=n+e,r=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=d*this.view.offsetY,l=r-d*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ku extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Fu{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const fc=new gt;class Ld{constructor(e,t,n=0,s=1/0){this.ray=new eo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new cl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fc),this}intersectObject(e,t=!0,n=[]){return Wr(e,this,n,t),n.sort(pc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)Wr(e[s],this,n,t);return n.sort(pc),n}}function pc(i,e){return i.distance-e.distance}function Wr(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let o=0,r=a.length;o<r;o++)Wr(a[o],e,t,!0)}}class mc{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Bu extends ul{constructor(e=10,t=10,n=4473924,s=8947848){n=new Xe(n),s=new Xe(s);const a=t/2,o=e/t,r=e/2,l=[],c=[];for(let u=0,p=0,m=-r;u<=t;u++,m+=o){l.push(-r,0,m,r,0,m),l.push(m,0,-r,m,0,r);const v=u===a?n:s;v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3}const d=new Ft;d.setAttribute("position",new vt(l,3)),d.setAttribute("color",new vt(c,3));const f=new Vs({vertexColors:!0,toneMapped:!1});super(d,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const Ea=new An;class Hu extends ul{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),a=new Ft;a.setIndex(new fn(n,1)),a.setAttribute("position",new fn(s,3)),super(a,new Vs({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Ea.setFromObject(this.object),Ea.isEmpty())return;const e=Ea.min,t=Ea.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Id extends Ii{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function gc(i,e,t,n){const s=zu(n);switch(t){case md:return i*e;case il:return i*e/s.components*s.byteLength;case sl:return i*e/s.components*s.byteLength;case vd:return i*e*2/s.components*s.byteLength;case al:return i*e*2/s.components*s.byteLength;case gd:return i*e*3/s.components*s.byteLength;case En:return i*e*4/s.components*s.byteLength;case ol:return i*e*4/s.components*s.byteLength;case Oa:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vr:case yr:return Math.max(i,16)*Math.max(e,8)/4;case gr:case _r:return Math.max(i,8)*Math.max(e,8)/2;case xr:case br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Er:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ar:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Lr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ir:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ur:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Or:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kr:case Fr:case Br:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hr:case zr:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gr:case Vr:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zu(i){switch(i){case Bn:case hd:return{byteLength:1,components:1};case Fs:case ud:case Xs:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case Pi:case el:case Un:return{byteLength:4,components:1};case fd:case pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jr);function Dd(){let i=null,e=!1,t=null,n=null;function s(a,o){t(a,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Gu(i){const e=new WeakMap;function t(r,l){const c=r.array,d=r.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),r.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:f}}function n(r,l,c){const d=l.array,f=l.updateRanges;if(i.bindBuffer(c,r),f.length===0)i.bufferSubData(c,0,d);else{f.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<f.length;p++){const m=f[u],v=f[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,f[u]=v)}f.length=u+1;for(let p=0,m=f.length;p<m;p++){const v=f[p];i.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(i.deleteBuffer(l.buffer),e.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const d=e.get(r);(!d||d.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:s,remove:a,update:o}}var Vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ju=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ju=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,nf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ff=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,If=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Of=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ff=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Gf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Qf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,up=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_p=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Rp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ip=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Op=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,kp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Fp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Kp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Jp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,im=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,am=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,om=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,lm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,um=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,pm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_m=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ym=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:Vu,alphahash_pars_fragment:Wu,alphamap_fragment:$u,alphamap_pars_fragment:Xu,alphatest_fragment:qu,alphatest_pars_fragment:Yu,aomap_fragment:ju,aomap_pars_fragment:Ku,batching_pars_vertex:Zu,batching_vertex:Ju,begin_vertex:Qu,beginnormal_vertex:ef,bsdfs:tf,iridescence_fragment:nf,bumpmap_pars_fragment:sf,clipping_planes_fragment:af,clipping_planes_pars_fragment:of,clipping_planes_pars_vertex:rf,clipping_planes_vertex:lf,color_fragment:cf,color_pars_fragment:df,color_pars_vertex:hf,color_vertex:uf,common:ff,cube_uv_reflection_fragment:pf,defaultnormal_vertex:mf,displacementmap_pars_vertex:gf,displacementmap_vertex:vf,emissivemap_fragment:_f,emissivemap_pars_fragment:yf,colorspace_fragment:xf,colorspace_pars_fragment:bf,envmap_fragment:Sf,envmap_common_pars_fragment:Mf,envmap_pars_fragment:Ef,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Of,envmap_vertex:wf,fog_vertex:Af,fog_pars_vertex:Rf,fog_fragment:Cf,fog_pars_fragment:Pf,gradientmap_pars_fragment:Lf,lightmap_pars_fragment:If,lights_lambert_fragment:Df,lights_lambert_pars_fragment:Nf,lights_pars_begin:Uf,lights_toon_fragment:kf,lights_toon_pars_fragment:Ff,lights_phong_fragment:Bf,lights_phong_pars_fragment:Hf,lights_physical_fragment:zf,lights_physical_pars_fragment:Gf,lights_fragment_begin:Vf,lights_fragment_maps:Wf,lights_fragment_end:$f,logdepthbuf_fragment:Xf,logdepthbuf_pars_fragment:qf,logdepthbuf_pars_vertex:Yf,logdepthbuf_vertex:jf,map_fragment:Kf,map_pars_fragment:Zf,map_particle_fragment:Jf,map_particle_pars_fragment:Qf,metalnessmap_fragment:ep,metalnessmap_pars_fragment:tp,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:sp,morphtarget_pars_vertex:ap,morphtarget_vertex:op,normal_fragment_begin:rp,normal_fragment_maps:lp,normal_pars_fragment:cp,normal_pars_vertex:dp,normal_vertex:hp,normalmap_pars_fragment:up,clearcoat_normal_fragment_begin:fp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:vp,packing:_p,premultiplied_alpha_fragment:yp,project_vertex:xp,dithering_fragment:bp,dithering_pars_fragment:Sp,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:Ep,shadowmap_pars_fragment:Tp,shadowmap_pars_vertex:wp,shadowmap_vertex:Ap,shadowmask_pars_fragment:Rp,skinbase_vertex:Cp,skinning_pars_vertex:Pp,skinning_vertex:Lp,skinnormal_vertex:Ip,specularmap_fragment:Dp,specularmap_pars_fragment:Np,tonemapping_fragment:Up,tonemapping_pars_fragment:Op,transmission_fragment:kp,transmission_pars_fragment:Fp,uv_pars_fragment:Bp,uv_pars_vertex:Hp,uv_vertex:zp,worldpos_vertex:Gp,background_vert:Vp,background_frag:Wp,backgroundCube_vert:$p,backgroundCube_frag:Xp,cube_vert:qp,cube_frag:Yp,depth_vert:jp,depth_frag:Kp,distanceRGBA_vert:Zp,distanceRGBA_frag:Jp,equirect_vert:Qp,equirect_frag:em,linedashed_vert:tm,linedashed_frag:nm,meshbasic_vert:im,meshbasic_frag:sm,meshlambert_vert:am,meshlambert_frag:om,meshmatcap_vert:rm,meshmatcap_frag:lm,meshnormal_vert:cm,meshnormal_frag:dm,meshphong_vert:hm,meshphong_frag:um,meshphysical_vert:fm,meshphysical_frag:pm,meshtoon_vert:mm,meshtoon_frag:gm,points_vert:vm,points_frag:_m,shadow_vert:ym,shadow_frag:xm,sprite_vert:bm,sprite_frag:Sm},ve={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},In={basic:{uniforms:Xt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Xt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Xt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Xt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Xt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Xt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Xt([ve.points,ve.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Xt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Xt([ve.common,ve.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Xt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Xt([ve.sprite,ve.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Xt([ve.common,ve.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Xt([ve.lights,ve.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};In.physical={uniforms:Xt([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Ta={r:0,b:0,g:0},Ei=new mn,Mm=new gt;function Em(i,e,t,n,s,a,o){const r=new Xe(0);let l=a===!0?0:1,c,d,f=null,u=0,p=null;function m(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function v(b){let x=!1;const A=m(b);A===null?h(r,l):A&&A.isColor&&(h(A,1),x=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,x){const A=m(x);A&&(A.isCubeTexture||A.mapping===Qa)?(d===void 0&&(d=new ce(new Hn(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:fs(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ei.copy(x.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(Ei)),d.material.toneMapped=nt.getTransfer(A.colorSpace)!==ut,(f!==A||u!==A.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,f=A,u=A.version,p=i.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ce(new jt(2,2),new gi({name:"BackgroundMaterial",uniforms:fs(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=nt.getTransfer(A.colorSpace)!==ut,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||u!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=A,u=A.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function h(b,x){b.getRGB(Ta,Ed(i)),n.buffers.color.setClear(Ta.r,Ta.g,Ta.b,x,o)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,x=1){r.set(b),l=x,h(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(r,l)},render:v,addToRenderList:g,dispose:y}}function Tm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,o=!1;function r(T,N,z,V,Z){let K=!1;const $=f(V,z,N);a!==$&&(a=$,c(a.object)),K=p(T,V,z,Z),K&&m(T,V,z,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,x(T,N,z,V),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function d(T){return i.deleteVertexArray(T)}function f(T,N,z){const V=z.wireframe===!0;let Z=n[T.id];Z===void 0&&(Z={},n[T.id]=Z);let K=Z[N.id];K===void 0&&(K={},Z[N.id]=K);let $=K[V];return $===void 0&&($=u(l()),K[V]=$),$}function u(T){const N=[],z=[],V=[];for(let Z=0;Z<t;Z++)N[Z]=0,z[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:V,object:T,attributes:{},index:null}}function p(T,N,z,V){const Z=a.attributes,K=N.attributes;let $=0;const se=z.getAttributes();for(const j in se)if(se[j].location>=0){const ye=Z[j];let Ae=K[j];if(Ae===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(Ae=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(Ae=T.instanceColor)),ye===void 0||ye.attribute!==Ae||Ae&&ye.data!==Ae.data)return!0;$++}return a.attributesNum!==$||a.index!==V}function m(T,N,z,V){const Z={},K=N.attributes;let $=0;const se=z.getAttributes();for(const j in se)if(se[j].location>=0){let ye=K[j];ye===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(ye=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(ye=T.instanceColor));const Ae={};Ae.attribute=ye,ye&&ye.data&&(Ae.data=ye.data),Z[j]=Ae,$++}a.attributes=Z,a.attributesNum=$,a.index=V}function v(){const T=a.newAttributes;for(let N=0,z=T.length;N<z;N++)T[N]=0}function g(T){h(T,0)}function h(T,N){const z=a.newAttributes,V=a.enabledAttributes,Z=a.attributeDivisors;z[T]=1,V[T]===0&&(i.enableVertexAttribArray(T),V[T]=1),Z[T]!==N&&(i.vertexAttribDivisor(T,N),Z[T]=N)}function y(){const T=a.newAttributes,N=a.enabledAttributes;for(let z=0,V=N.length;z<V;z++)N[z]!==T[z]&&(i.disableVertexAttribArray(z),N[z]=0)}function b(T,N,z,V,Z,K,$){$===!0?i.vertexAttribIPointer(T,N,z,Z,K):i.vertexAttribPointer(T,N,z,V,Z,K)}function x(T,N,z,V){v();const Z=V.attributes,K=z.getAttributes(),$=N.defaultAttributeValues;for(const se in K){const j=K[se];if(j.location>=0){let ue=Z[se];if(ue===void 0&&(se==="instanceMatrix"&&T.instanceMatrix&&(ue=T.instanceMatrix),se==="instanceColor"&&T.instanceColor&&(ue=T.instanceColor)),ue!==void 0){const ye=ue.normalized,Ae=ue.itemSize,Ve=e.get(ue);if(Ve===void 0)continue;const et=Ve.buffer,st=Ve.type,Ze=Ve.bytesPerElement,G=st===i.INT||st===i.UNSIGNED_INT||ue.gpuType===el;if(ue.isInterleavedBufferAttribute){const ee=ue.data,me=ee.stride,Ie=ue.offset;if(ee.isInstancedInterleavedBuffer){for(let Me=0;Me<j.locationSize;Me++)h(j.location+Me,ee.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Me=0;Me<j.locationSize;Me++)g(j.location+Me);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Me=0;Me<j.locationSize;Me++)b(j.location+Me,Ae/j.locationSize,st,ye,me*Ze,(Ie+Ae/j.locationSize*Me)*Ze,G)}else{if(ue.isInstancedBufferAttribute){for(let ee=0;ee<j.locationSize;ee++)h(j.location+ee,ue.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ee=0;ee<j.locationSize;ee++)g(j.location+ee);i.bindBuffer(i.ARRAY_BUFFER,et);for(let ee=0;ee<j.locationSize;ee++)b(j.location+ee,Ae/j.locationSize,st,ye,Ae*Ze,Ae/j.locationSize*ee*Ze,G)}}else if($!==void 0){const ye=$[se];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(j.location,ye);break;case 3:i.vertexAttrib3fv(j.location,ye);break;case 4:i.vertexAttrib4fv(j.location,ye);break;default:i.vertexAttrib1fv(j.location,ye)}}}}y()}function A(){U();for(const T in n){const N=n[T];for(const z in N){const V=N[z];for(const Z in V)d(V[Z].object),delete V[Z];delete N[z]}delete n[T]}}function R(T){if(n[T.id]===void 0)return;const N=n[T.id];for(const z in N){const V=N[z];for(const Z in V)d(V[Z].object),delete V[Z];delete N[z]}delete n[T.id]}function L(T){for(const N in n){const z=n[N];if(z[T.id]===void 0)continue;const V=z[T.id];for(const Z in V)d(V[Z].object),delete V[Z];delete z[T.id]}}function U(){E(),o=!0,a!==s&&(a=s,c(a.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:U,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function wm(i,e,t){let n;function s(c){n=c}function a(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,f){f!==0&&(i.drawArraysInstanced(n,c,d,f),t.update(d,n,f))}function r(c,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,f);let p=0;for(let m=0;m<f;m++)p+=d[m];t.update(p,n,1)}function l(c,d,f,u){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],d[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=d[v]*u[v];t.update(m,n,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function Am(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==En&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(L){const U=L===Xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Bn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Un&&!U)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:A,maxSamples:R}}function Rm(i){const e=this;let t=null,n=0,s=!1,a=!1;const o=new jn,r=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,p){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,h=i.get(f);if(!s||m===null||m.length===0||a&&!g)a?d(null):c();else{const y=a?0:n,b=y*4;let x=h.clippingState||null;l.value=x,x=d(m,u,b,p);for(let A=0;A!==b;++A)x[A]=t[A];h.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(f,u,p,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const h=p+v*4,y=u.matrixWorldInverse;r.getNormalMatrix(y),(g===null||g.length<h)&&(g=new Float32Array(h));for(let b=0,x=p;b!==v;++b,x+=4)o.copy(f[b]).applyMatrix4(y,r),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Cm(i){let e=new WeakMap;function t(o,r){return r===fr?o.mapping=ds:r===pr&&(o.mapping=hs),o}function n(o){if(o&&o.isTexture){const r=o.mapping;if(r===fr||r===pr)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new xu(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const r=o.target;r.removeEventListener("dispose",s);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}const ns=4,vc=[.125,.215,.35,.446,.526,.582],Ri=20,Fo=new Ou,_c=new Xe;let Bo=null,Ho=0,zo=0,Go=!1;const wi=(1+Math.sqrt(5))/2,Ki=1/wi,yc=[new C(-wi,Ki,0),new C(wi,Ki,0),new C(-Ki,0,wi),new C(Ki,0,wi),new C(0,wi,-Ki),new C(0,wi,Ki),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Pm=new C;class $r{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,a={}){const{size:o=256,position:r=Pm}=a;Bo=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,r),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bo,Ho,zo),this._renderer.xr.enabled=Go,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bo=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Xs,format:En,colorSpace:us,depthBuffer:!1},s=xc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xc(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lm(a)),this._blurMaterial=Im(a,e,t)}return s}_compileMaterial(e){const t=new ce(this._lodPlanes[0],e);this._renderer.compile(t,Fo)}_sceneToCubeUV(e,t,n,s,a){const l=new tn(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(_c),f.toneMapping=fi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const v=new Pt({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),g=new ce(new Hn,v);let h=!1;const y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,h=!0):(v.color.copy(_c),h=!0);for(let b=0;b<6;b++){const x=b%3;x===0?(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+d[b],a.y,a.z)):x===1?(l.up.set(0,0,c[b]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+d[b],a.z)):(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+d[b]));const A=this._cubeSize;wa(s,x*A,b>2?A:0,A,A),f.setRenderTarget(s),h&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=u,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ds||e.mapping===hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bc());const a=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=e;const l=this._cubeSize;wa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Fo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=yc[(s-a-1)%yc.length];this._blur(e,a-1,a,o,r)}t.autoClear=n}_blur(e,t,n,s,a){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",a),this._halfBlur(o,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new ce(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Ri-1),v=a/m,g=isFinite(a)?1+Math.floor(d*v):Ri;g>Ri&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ri}`);const h=[];let y=0;for(let L=0;L<Ri;++L){const U=L/v,E=Math.exp(-U*U/2);h.push(E),L===0?y+=E:L<g&&(y+=2*E)}for(let L=0;L<h.length;L++)h[L]=h[L]/y;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=h,u.latitudinal.value=o==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:b}=this;u.dTheta.value=m,u.mipInt.value=b-n;const x=this._sizeLods[s],A=3*x*(s>b-ns?s-b+ns:0),R=4*(this._cubeSize-x);wa(t,A,R,3*x,2*x),l.setRenderTarget(t),l.render(f,Fo)}}function Lm(i){const e=[],t=[],n=[];let s=i;const a=i-ns+1+vc.length;for(let o=0;o<a;o++){const r=Math.pow(2,s);t.push(r);let l=1/r;o>i-ns?l=vc[o-i+ns-1]:o===0&&(l=0),n.push(l);const c=1/(r-2),d=-c,f=1+c,u=[d,d,f,d,f,f,d,d,f,f,d,f],p=6,m=6,v=3,g=2,h=1,y=new Float32Array(v*m*p),b=new Float32Array(g*m*p),x=new Float32Array(h*m*p);for(let R=0;R<p;R++){const L=R%3*2/3-1,U=R>2?0:-1,E=[L,U,0,L+2/3,U,0,L+2/3,U+1,0,L,U,0,L+2/3,U+1,0,L,U+1,0];y.set(E,v*m*R),b.set(u,g*m*R);const T=[R,R,R,R,R,R];x.set(T,h*m*R)}const A=new Ft;A.setAttribute("position",new fn(y,v)),A.setAttribute("uv",new fn(b,g)),A.setAttribute("faceIndex",new fn(x,h)),e.push(A),s>ns&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xc(i,e,t){const n=new Li(i,e,t);return n.texture.mapping=Qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Im(i,e,t){const n=new Float32Array(Ri),s=new C(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function bc(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Sc(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function _l(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Dm(i){let e=new WeakMap,t=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===fr||l===pr,d=l===ds||l===hs;if(c||d){let f=e.get(r);const u=f!==void 0?f.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return t===null&&(t=new $r(i)),f=c?t.fromEquirectangular(r,f):t.fromCubemap(r,f),f.texture.pmremVersion=r.pmremVersion,e.set(r,f),f.texture;if(f!==void 0)return f.texture;{const p=r.image;return c&&p&&p.height>0||d&&p&&s(p)?(t===null&&(t=new $r(i)),f=c?t.fromEquirectangular(r):t.fromCubemap(r),f.texture.pmremVersion=r.pmremVersion,e.set(r,f),r.addEventListener("dispose",a),f.texture):null}}}return r}function s(r){let l=0;const c=6;for(let d=0;d<c;d++)r[d]!==void 0&&l++;return l===c}function a(r){const l=r.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Nm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Gs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Um(i,e,t,n){const s={},a=new WeakMap;function o(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];const p=a.get(u);p&&(e.remove(p),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function r(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const p in u)e.update(u[p],i.ARRAY_BUFFER)}function c(f){const u=[],p=f.index,m=f.attributes.position;let v=0;if(p!==null){const y=p.array;v=p.version;for(let b=0,x=y.length;b<x;b+=3){const A=y[b+0],R=y[b+1],L=y[b+2];u.push(A,R,R,L,L,A)}}else if(m!==void 0){const y=m.array;v=m.version;for(let b=0,x=y.length/3-1;b<x;b+=3){const A=b+0,R=b+1,L=b+2;u.push(A,R,R,L,L,A)}}else return;const g=new(yd(u)?Md:Sd)(u,1);g.version=v;const h=a.get(f);h&&e.remove(h),a.set(f,g)}function d(f){const u=a.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return a.get(f)}return{get:r,update:l,getWireframeAttribute:d}}function Om(i,e,t){let n;function s(u){n=u}let a,o;function r(u){a=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,a,u*o),t.update(p,n,1)}function c(u,p,m){m!==0&&(i.drawElementsInstanced(n,p,a,u*o,m),t.update(p,n,m))}function d(u,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,u,0,m);let g=0;for(let h=0;h<m;h++)g+=p[h];t.update(g,n,1)}function f(u,p,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<u.length;h++)c(u[h]/o,p[h],v[h]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,a,u,0,v,0,m);let h=0;for(let y=0;y<m;y++)h+=p[y]*v[y];t.update(h,n,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function km(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=r*(a/3);break;case i.LINES:t.lines+=r*(a/2);break;case i.LINE_STRIP:t.lines+=r*(a-1);break;case i.LINE_LOOP:t.lines+=r*a;break;case i.POINTS:t.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Fm(i,e,t){const n=new WeakMap,s=new pt;function a(o,r,l){const c=o.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,f=d!==void 0?d.length:0;let u=n.get(r);if(u===void 0||u.count!==f){let T=function(){U.dispose(),n.delete(r),r.removeEventListener("dispose",T)};var p=T;u!==void 0&&u.texture.dispose();const m=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,g=r.morphAttributes.color!==void 0,h=r.morphAttributes.position||[],y=r.morphAttributes.normal||[],b=r.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let A=r.attributes.position.count*x,R=1;A>e.maxTextureSize&&(R=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const L=new Float32Array(A*R*4*f),U=new xd(L,A,R,f);U.type=Un,U.needsUpdate=!0;const E=x*4;for(let N=0;N<f;N++){const z=h[N],V=y[N],Z=b[N],K=A*R*4*N;for(let $=0;$<z.count;$++){const se=$*E;m===!0&&(s.fromBufferAttribute(z,$),L[K+se+0]=s.x,L[K+se+1]=s.y,L[K+se+2]=s.z,L[K+se+3]=0),v===!0&&(s.fromBufferAttribute(V,$),L[K+se+4]=s.x,L[K+se+5]=s.y,L[K+se+6]=s.z,L[K+se+7]=0),g===!0&&(s.fromBufferAttribute(Z,$),L[K+se+8]=s.x,L[K+se+9]=s.y,L[K+se+10]=s.z,L[K+se+11]=Z.itemSize===4?s.w:1)}}u={count:f,texture:U,size:new Le(A,R)},n.set(r,u),r.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=r.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Bm(i,e,t,n){let s=new WeakMap;function a(l){const c=n.render.frame,d=l.geometry,f=e.get(l,d);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}const Nd=new Wt,Mc=new Rd(1,1),Ud=new xd,Od=new iu,kd=new wd,Ec=[],Tc=[],wc=new Float32Array(16),Ac=new Float32Array(9),Rc=new Float32Array(4);function gs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Ec[s];if(a===void 0&&(a=new Float32Array(s),Ec[s]=a),e!==0){n.toArray(a,0);for(let o=1,r=0;o!==e;++o)r+=t,i[o].toArray(a,r)}return a}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function no(i,e){let t=Tc[e];t===void 0&&(t=new Int32Array(e),Tc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Hm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function Gm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function Vm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function Wm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Rc.set(n),i.uniformMatrix2fv(this.addr,!1,Rc),Ut(t,n)}}function $m(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Ac.set(n),i.uniformMatrix3fv(this.addr,!1,Ac),Ut(t,n)}}function Xm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;wc.set(n),i.uniformMatrix4fv(this.addr,!1,wc),Ut(t,n)}}function qm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ym(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function Km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function Zm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function Qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function e0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function t0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Mc.compareFunction=_d,a=Mc):a=Nd,t.setTexture2D(e||a,s)}function n0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Od,s)}function i0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||kd,s)}function s0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ud,s)}function a0(i){switch(i){case 5126:return Hm;case 35664:return zm;case 35665:return Gm;case 35666:return Vm;case 35674:return Wm;case 35675:return $m;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return jm;case 35669:case 35673:return Km;case 5125:return Zm;case 36294:return Jm;case 36295:return Qm;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return s0}}function o0(i,e){i.uniform1fv(this.addr,e)}function r0(i,e){const t=gs(e,this.size,2);i.uniform2fv(this.addr,t)}function l0(i,e){const t=gs(e,this.size,3);i.uniform3fv(this.addr,t)}function c0(i,e){const t=gs(e,this.size,4);i.uniform4fv(this.addr,t)}function d0(i,e){const t=gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function h0(i,e){const t=gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function u0(i,e){const t=gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f0(i,e){i.uniform1iv(this.addr,e)}function p0(i,e){i.uniform2iv(this.addr,e)}function m0(i,e){i.uniform3iv(this.addr,e)}function g0(i,e){i.uniform4iv(this.addr,e)}function v0(i,e){i.uniform1uiv(this.addr,e)}function _0(i,e){i.uniform2uiv(this.addr,e)}function y0(i,e){i.uniform3uiv(this.addr,e)}function x0(i,e){i.uniform4uiv(this.addr,e)}function b0(i,e,t){const n=this.cache,s=e.length,a=no(t,s);Nt(n,a)||(i.uniform1iv(this.addr,a),Ut(n,a));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Nd,a[o])}function S0(i,e,t){const n=this.cache,s=e.length,a=no(t,s);Nt(n,a)||(i.uniform1iv(this.addr,a),Ut(n,a));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Od,a[o])}function M0(i,e,t){const n=this.cache,s=e.length,a=no(t,s);Nt(n,a)||(i.uniform1iv(this.addr,a),Ut(n,a));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||kd,a[o])}function E0(i,e,t){const n=this.cache,s=e.length,a=no(t,s);Nt(n,a)||(i.uniform1iv(this.addr,a),Ut(n,a));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ud,a[o])}function T0(i){switch(i){case 5126:return o0;case 35664:return r0;case 35665:return l0;case 35666:return c0;case 35674:return d0;case 35675:return h0;case 35676:return u0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return v0;case 36294:return _0;case 36295:return y0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return M0;case 36289:case 36303:case 36311:case 36292:return E0}}class w0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=a0(t.type)}}class A0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T0(t.type)}}class R0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(e,t[r.id],n)}}}const Vo=/(\w+)(\])?(\[|\.)?/g;function Cc(i,e){i.seq.push(e),i.map[e.id]=e}function C0(i,e,t){const n=i.name,s=n.length;for(Vo.lastIndex=0;;){const a=Vo.exec(n),o=Vo.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===s){Cc(t,c===void 0?new w0(r,i,e):new A0(r,i,e));break}else{let f=t.map[r];f===void 0&&(f=new R0(r),Cc(t,f)),t=f}}}class Ha{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=e.getActiveUniform(t,s),o=e.getUniformLocation(t,a.name);C0(a,o,this)}}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,o=t.length;a!==o;++a){const r=t[a],l=n[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Pc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const P0=37297;let L0=0;function I0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=s;o<a;o++){const r=o+1;n.push(`${r===e?">":" "} ${r}: ${t[o]}`)}return n.join(`
`)}const Lc=new Ye;function D0(i){nt._getMatrix(Lc,nt.workingColorSpace,i);const e=`mat3( ${Lc.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Wa:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ic(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const r=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+I0(i.getShaderSource(e),r)}else return a}function N0(i,e){const t=D0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function U0(i,e){let t;switch(e){case Lh:t="Linear";break;case Ih:t="Reinhard";break;case Dh:t="Cineon";break;case cd:t="ACESFilmic";break;case Uh:t="AgX";break;case Oh:t="Neutral";break;case Nh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Aa=new C;function O0(){nt.getLuminanceCoefficients(Aa);const i=Aa.x.toFixed(4),e=Aa.y.toFixed(4),t=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function F0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function B0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),o=a.name;let r=1;a.type===i.FLOAT_MAT2&&(r=2),a.type===i.FLOAT_MAT3&&(r=3),a.type===i.FLOAT_MAT4&&(r=4),t[o]={type:a.type,location:i.getAttribLocation(e,o),locationSize:r}}return t}function Is(i){return i!==""}function Dc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const H0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xr(i){return i.replace(H0,G0)}const z0=new Map;function G0(i,e){let t=je[e];if(t===void 0){const n=z0.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xr(t)}const V0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uc(i){return i.replace(V0,W0)}function W0(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Oc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ld?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function X0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case hs:e="ENVMAP_TYPE_CUBE";break;case Qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function q0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===hs&&(e="ENVMAP_MODE_REFRACTION"),e}function Y0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qr:e="ENVMAP_BLENDING_MULTIPLY";break;case Ch:e="ENVMAP_BLENDING_MIX";break;case Ph:e="ENVMAP_BLENDING_ADD";break}return e}function j0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function K0(i,e,t,n){const s=i.getContext(),a=t.defines;let o=t.vertexShader,r=t.fragmentShader;const l=$0(t),c=X0(t),d=q0(t),f=Y0(t),u=j0(t),p=k0(t),m=F0(a),v=s.createProgram();let g,h,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Is).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Is).join(`
`),h.length>0&&(h+=`
`)):(g=[Oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),h=[Oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?je.tonemapping_pars_fragment:"",t.toneMapping!==fi?U0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,N0("linearToOutputTexel",t.outputColorSpace),O0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),o=Xr(o),o=Dc(o,t),o=Nc(o,t),r=Xr(r),r=Dc(r,t),r=Nc(r,t),o=Uc(o),r=Uc(r),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const b=y+g+o,x=y+h+r,A=Pc(s,s.VERTEX_SHADER,b),R=Pc(s,s.FRAGMENT_SHADER,x);s.attachShader(v,A),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(N){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(v)||"",V=s.getShaderInfoLog(A)||"",Z=s.getShaderInfoLog(R)||"",K=z.trim(),$=V.trim(),se=Z.trim();let j=!0,ue=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,R);else{const ye=Ic(s,A,"vertex"),Ae=Ic(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+K+`
`+ye+`
`+Ae)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):($===""||se==="")&&(ue=!1);ue&&(N.diagnostics={runnable:j,programLog:K,vertexShader:{log:$,prefix:g},fragmentShader:{log:se,prefix:h}})}s.deleteShader(A),s.deleteShader(R),U=new Ha(s,v),E=B0(s,v)}let U;this.getUniforms=function(){return U===void 0&&L(this),U};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(v,P0)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=R,this}let Z0=0;class J0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Q0(e),t.set(e,n)),n}}class Q0{constructor(e){this.id=Z0++,this.code=e,this.usedTimes=0}}function eg(i,e,t,n,s,a,o){const r=new cl,l=new J0,c=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,T,N,z,V){const Z=z.fog,K=V.geometry,$=E.isMeshStandardMaterial?z.environment:null,se=(E.isMeshStandardMaterial?t:e).get(E.envMap||$),j=se&&se.mapping===Qa?se.image.height:null,ue=m[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const ye=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ae=ye!==void 0?ye.length:0;let Ve=0;K.morphAttributes.position!==void 0&&(Ve=1),K.morphAttributes.normal!==void 0&&(Ve=2),K.morphAttributes.color!==void 0&&(Ve=3);let et,st,Ze,G;if(ue){const rt=In[ue];et=rt.vertexShader,st=rt.fragmentShader}else et=E.vertexShader,st=E.fragmentShader,l.update(E),Ze=l.getVertexShaderID(E),G=l.getFragmentShaderID(E);const ee=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Ie=V.isInstancedMesh===!0,Me=V.isBatchedMesh===!0,qe=!!E.map,St=!!E.matcap,I=!!se,ot=!!E.aoMap,Be=!!E.lightMap,w=!!E.bumpMap,O=!!E.normalMap,D=!!E.displacementMap,P=!!E.emissiveMap,q=!!E.metalnessMap,J=!!E.roughnessMap,te=E.anisotropy>0,S=E.clearcoat>0,_=E.dispersion>0,F=E.iridescence>0,Y=E.sheen>0,ne=E.transmission>0,Q=te&&!!E.anisotropyMap,Pe=S&&!!E.clearcoatMap,he=S&&!!E.clearcoatNormalMap,be=S&&!!E.clearcoatRoughnessMap,Ee=F&&!!E.iridescenceMap,oe=F&&!!E.iridescenceThicknessMap,pe=Y&&!!E.sheenColorMap,Ue=Y&&!!E.sheenRoughnessMap,Te=!!E.specularMap,ge=!!E.specularColorMap,We=!!E.specularIntensityMap,k=ne&&!!E.transmissionMap,de=ne&&!!E.thicknessMap,fe=!!E.gradientMap,we=!!E.alphaMap,re=E.alphaTest>0,ie=!!E.alphaHash,Ce=!!E.extensions;let $e=fi;E.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&($e=i.toneMapping);const _t={shaderID:ue,shaderType:E.type,shaderName:E.name,vertexShader:et,fragmentShader:st,defines:E.defines,customVertexShaderID:Ze,customFragmentShaderID:G,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Me,batchingColor:Me&&V._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&V.instanceColor!==null,instancingMorph:Ie&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:us,alphaToCoverage:!!E.alphaToCoverage,map:qe,matcap:St,envMap:I,envMapMode:I&&se.mapping,envMapCubeUVHeight:j,aoMap:ot,lightMap:Be,bumpMap:w,normalMap:O,displacementMap:u&&D,emissiveMap:P,normalMapObjectSpace:O&&E.normalMapType===Hh,normalMapTangentSpace:O&&E.normalMapType===rl,metalnessMap:q,roughnessMap:J,anisotropy:te,anisotropyMap:Q,clearcoat:S,clearcoatMap:Pe,clearcoatNormalMap:he,clearcoatRoughnessMap:be,dispersion:_,iridescence:F,iridescenceMap:Ee,iridescenceThicknessMap:oe,sheen:Y,sheenColorMap:pe,sheenRoughnessMap:Ue,specularMap:Te,specularColorMap:ge,specularIntensityMap:We,transmission:ne,transmissionMap:k,thicknessMap:de,gradientMap:fe,opaque:E.transparent===!1&&E.blending===ss&&E.alphaToCoverage===!1,alphaMap:we,alphaTest:re,alphaHash:ie,combine:E.combine,mapUv:qe&&v(E.map.channel),aoMapUv:ot&&v(E.aoMap.channel),lightMapUv:Be&&v(E.lightMap.channel),bumpMapUv:w&&v(E.bumpMap.channel),normalMapUv:O&&v(E.normalMap.channel),displacementMapUv:D&&v(E.displacementMap.channel),emissiveMapUv:P&&v(E.emissiveMap.channel),metalnessMapUv:q&&v(E.metalnessMap.channel),roughnessMapUv:J&&v(E.roughnessMap.channel),anisotropyMapUv:Q&&v(E.anisotropyMap.channel),clearcoatMapUv:Pe&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:he&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&v(E.sheenRoughnessMap.channel),specularMapUv:Te&&v(E.specularMap.channel),specularColorMapUv:ge&&v(E.specularColorMap.channel),specularIntensityMapUv:We&&v(E.specularIntensityMap.channel),transmissionMapUv:k&&v(E.transmissionMap.channel),thicknessMapUv:de&&v(E.thicknessMap.channel),alphaMapUv:we&&v(E.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(O||te),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!K.attributes.uv&&(qe||we),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:V.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Ve,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:qe&&E.map.isVideoTexture===!0&&nt.getTransfer(E.map.colorSpace)===ut,decodeVideoTextureEmissive:P&&E.emissiveMap.isVideoTexture===!0&&nt.getTransfer(E.emissiveMap.colorSpace)===ut,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Dt,flipSided:E.side===Kt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ce&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&E.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t}function h(E){const T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(const N in E.defines)T.push(N),T.push(E.defines[N]);return E.isRawShaderMaterial===!1&&(y(T,E),b(T,E),T.push(i.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function y(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function b(E,T){r.disableAll(),T.supportsVertexTextures&&r.enable(0),T.instancing&&r.enable(1),T.instancingColor&&r.enable(2),T.instancingMorph&&r.enable(3),T.matcap&&r.enable(4),T.envMap&&r.enable(5),T.normalMapObjectSpace&&r.enable(6),T.normalMapTangentSpace&&r.enable(7),T.clearcoat&&r.enable(8),T.iridescence&&r.enable(9),T.alphaTest&&r.enable(10),T.vertexColors&&r.enable(11),T.vertexAlphas&&r.enable(12),T.vertexUv1s&&r.enable(13),T.vertexUv2s&&r.enable(14),T.vertexUv3s&&r.enable(15),T.vertexTangents&&r.enable(16),T.anisotropy&&r.enable(17),T.alphaHash&&r.enable(18),T.batching&&r.enable(19),T.dispersion&&r.enable(20),T.batchingColor&&r.enable(21),T.gradientMap&&r.enable(22),E.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),E.push(r.mask)}function x(E){const T=m[E.type];let N;if(T){const z=In[T];N=gu.clone(z.uniforms)}else N=E.uniforms;return N}function A(E,T){let N;for(let z=0,V=d.length;z<V;z++){const Z=d[z];if(Z.cacheKey===T){N=Z,++N.usedTimes;break}}return N===void 0&&(N=new K0(i,T,E,a),d.push(N)),N}function R(E){if(--E.usedTimes===0){const T=d.indexOf(E);d[T]=d[d.length-1],d.pop(),E.destroy()}}function L(E){l.remove(E)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:h,getUniforms:x,acquireProgram:A,releaseProgram:R,releaseShaderCache:L,programs:d,dispose:U}}function tg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function n(o){i.delete(o)}function s(o,r,l){i.get(o)[r]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function ng(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function kc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Fc(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function o(f,u,p,m,v,g){let h=i[e];return h===void 0?(h={id:f.id,object:f,geometry:u,material:p,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},i[e]=h):(h.id=f.id,h.object=f,h.geometry=u,h.material=p,h.groupOrder=m,h.renderOrder=f.renderOrder,h.z=v,h.group=g),e++,h}function r(f,u,p,m,v,g){const h=o(f,u,p,m,v,g);p.transmission>0?n.push(h):p.transparent===!0?s.push(h):t.push(h)}function l(f,u,p,m,v,g){const h=o(f,u,p,m,v,g);p.transmission>0?n.unshift(h):p.transparent===!0?s.unshift(h):t.unshift(h)}function c(f,u){t.length>1&&t.sort(f||ng),n.length>1&&n.sort(u||kc),s.length>1&&s.sort(u||kc)}function d(){for(let f=e,u=i.length;f<u;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:r,unshift:l,finish:d,sort:c}}function ig(){let i=new WeakMap;function e(n,s){const a=i.get(n);let o;return a===void 0?(o=new Fc,i.set(n,[o])):s>=a.length?(o=new Fc,a.push(o)):o=a[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function sg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Xe};break;case"SpotLight":t={position:new C,direction:new C,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function ag(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let og=0;function rg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lg(i){const e=new sg,t=ag(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const s=new C,a=new gt,o=new gt;function r(c){let d=0,f=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,m=0,v=0,g=0,h=0,y=0,b=0,x=0,A=0,R=0,L=0;c.sort(rg);for(let E=0,T=c.length;E<T;E++){const N=c[E],z=N.color,V=N.intensity,Z=N.distance,K=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)d+=z.r*V,f+=z.g*V,u+=z.b*V;else if(N.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(N.sh.coefficients[$],V);L++}else if(N.isDirectionalLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const se=N.shadow,j=t.get(N);j.shadowIntensity=se.intensity,j.shadowBias=se.bias,j.shadowNormalBias=se.normalBias,j.shadowRadius=se.radius,j.shadowMapSize=se.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=N.shadow.matrix,y++}n.directional[p]=$,p++}else if(N.isSpotLight){const $=e.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(z).multiplyScalar(V),$.distance=Z,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[v]=$;const se=N.shadow;if(N.map&&(n.spotLightMap[A]=N.map,A++,se.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[v]=se.matrix,N.castShadow){const j=t.get(N);j.shadowIntensity=se.intensity,j.shadowBias=se.bias,j.shadowNormalBias=se.normalBias,j.shadowRadius=se.radius,j.shadowMapSize=se.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=K,x++}v++}else if(N.isRectAreaLight){const $=e.get(N);$.color.copy(z).multiplyScalar(V),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=$,g++}else if(N.isPointLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){const se=N.shadow,j=t.get(N);j.shadowIntensity=se.intensity,j.shadowBias=se.bias,j.shadowNormalBias=se.normalBias,j.shadowRadius=se.radius,j.shadowMapSize=se.mapSize,j.shadowCameraNear=se.camera.near,j.shadowCameraFar=se.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=N.shadow.matrix,b++}n.point[m]=$,m++}else if(N.isHemisphereLight){const $=e.get(N);$.skyColor.copy(N.color).multiplyScalar(V),$.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[h]=$,h++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=u;const U=n.hash;(U.directionalLength!==p||U.pointLength!==m||U.spotLength!==v||U.rectAreaLength!==g||U.hemiLength!==h||U.numDirectionalShadows!==y||U.numPointShadows!==b||U.numSpotShadows!==x||U.numSpotMaps!==A||U.numLightProbes!==L)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=h,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+A-R,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=L,U.directionalLength=p,U.pointLength=m,U.spotLength=v,U.rectAreaLength=g,U.hemiLength=h,U.numDirectionalShadows=y,U.numPointShadows=b,U.numSpotShadows=x,U.numSpotMaps=A,U.numLightProbes=L,n.version=og++)}function l(c,d){let f=0,u=0,p=0,m=0,v=0;const g=d.matrixWorldInverse;for(let h=0,y=c.length;h<y;h++){const b=c[h];if(b.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(b.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),p++}else if(b.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),o.identity(),a.copy(b.matrixWorld),a.premultiply(g),o.extractRotation(a),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:r,setupView:l,state:n}}function Bc(i){const e=new lg(i),t=[],n=[];function s(d){c.camera=d,t.length=0,n.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function r(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:a,pushShadow:o}}function cg(i){let e=new WeakMap;function t(s,a=0){const o=e.get(s);let r;return o===void 0?(r=new Bc(i),e.set(s,[r])):a>=o.length?(r=new Bc(i),o.push(r)):r=o[a],r}function n(){e=new WeakMap}return{get:t,dispose:n}}const dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ug(i,e,t){let n=new hl;const s=new Le,a=new Le,o=new pt,r=new Lu({depthPacking:Bh}),l=new Iu,c={},d=t.maxTextureSize,f={[mi]:Kt,[Kt]:mi,[Dt]:Dt},u=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:dg,fragmentShader:hg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const m=new Ft;m.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ce(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rd;let h=this.type;this.render=function(R,L,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const E=i.getRenderTarget(),T=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ui),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const V=h!==Yn&&this.type===Yn,Z=h===Yn&&this.type!==Yn;for(let K=0,$=R.length;K<$;K++){const se=R[K],j=se.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const ue=j.getFrameExtents();if(s.multiply(ue),a.copy(j.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/ue.x),s.x=a.x*ue.x,j.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/ue.y),s.y=a.y*ue.y,j.mapSize.y=a.y)),j.map===null||V===!0||Z===!0){const Ae=this.type!==Yn?{minFilter:un,magFilter:un}:{};j.map!==null&&j.map.dispose(),j.map=new Li(s.x,s.y,Ae),j.map.texture.name=se.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();const ye=j.getViewportCount();for(let Ae=0;Ae<ye;Ae++){const Ve=j.getViewport(Ae);o.set(a.x*Ve.x,a.y*Ve.y,a.x*Ve.z,a.y*Ve.w),z.viewport(o),j.updateMatrices(se,Ae),n=j.getFrustum(),x(L,U,j.camera,se,this.type)}j.isPointLightShadow!==!0&&this.type===Yn&&y(j,U),j.needsUpdate=!1}h=this.type,g.needsUpdate=!1,i.setRenderTarget(E,T,N)};function y(R,L){const U=e.update(v);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Li(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(L,null,U,u,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(L,null,U,p,v,null)}function b(R,L,U,E){let T=null;const N=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(N!==void 0)T=N;else if(T=U.isPointLight===!0?l:r,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const z=T.uuid,V=L.uuid;let Z=c[z];Z===void 0&&(Z={},c[z]=Z);let K=Z[V];K===void 0&&(K=T.clone(),Z[V]=K,L.addEventListener("dispose",A)),T=K}if(T.visible=L.visible,T.wireframe=L.wireframe,E===Yn?T.side=L.shadowSide!==null?L.shadowSide:L.side:T.side=L.shadowSide!==null?L.shadowSide:f[L.side],T.alphaMap=L.alphaMap,T.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,T.map=L.map,T.clipShadows=L.clipShadows,T.clippingPlanes=L.clippingPlanes,T.clipIntersection=L.clipIntersection,T.displacementMap=L.displacementMap,T.displacementScale=L.displacementScale,T.displacementBias=L.displacementBias,T.wireframeLinewidth=L.wireframeLinewidth,T.linewidth=L.linewidth,U.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const z=i.properties.get(T);z.light=U}return T}function x(R,L,U,E,T){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&T===Yn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);const V=e.update(R),Z=R.material;if(Array.isArray(Z)){const K=V.groups;for(let $=0,se=K.length;$<se;$++){const j=K[$],ue=Z[j.materialIndex];if(ue&&ue.visible){const ye=b(R,ue,E,T);R.onBeforeShadow(i,R,L,U,V,ye,j),i.renderBufferDirect(U,null,V,ye,R,j),R.onAfterShadow(i,R,L,U,V,ye,j)}}}else if(Z.visible){const K=b(R,Z,E,T);R.onBeforeShadow(i,R,L,U,V,K,null),i.renderBufferDirect(U,null,V,K,R,null),R.onAfterShadow(i,R,L,U,V,K,null)}}const z=R.children;for(let V=0,Z=z.length;V<Z;V++)x(z[V],L,U,E,T)}function A(R){R.target.removeEventListener("dispose",A);for(const U in c){const E=c[U],T=R.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}const fg={[or]:rr,[lr]:hr,[cr]:ur,[cs]:dr,[rr]:or,[hr]:lr,[ur]:cr,[dr]:cs};function pg(i,e){function t(){let k=!1;const de=new pt;let fe=null;const we=new pt(0,0,0,0);return{setMask:function(re){fe!==re&&!k&&(i.colorMask(re,re,re,re),fe=re)},setLocked:function(re){k=re},setClear:function(re,ie,Ce,$e,_t){_t===!0&&(re*=$e,ie*=$e,Ce*=$e),de.set(re,ie,Ce,$e),we.equals(de)===!1&&(i.clearColor(re,ie,Ce,$e),we.copy(de))},reset:function(){k=!1,fe=null,we.set(-1,0,0,0)}}}function n(){let k=!1,de=!1,fe=null,we=null,re=null;return{setReversed:function(ie){if(de!==ie){const Ce=e.get("EXT_clip_control");ie?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),de=ie;const $e=re;re=null,this.setClear($e)}},getReversed:function(){return de},setTest:function(ie){ie?ee(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(ie){fe!==ie&&!k&&(i.depthMask(ie),fe=ie)},setFunc:function(ie){if(de&&(ie=fg[ie]),we!==ie){switch(ie){case or:i.depthFunc(i.NEVER);break;case rr:i.depthFunc(i.ALWAYS);break;case lr:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case cr:i.depthFunc(i.EQUAL);break;case dr:i.depthFunc(i.GEQUAL);break;case hr:i.depthFunc(i.GREATER);break;case ur:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=ie}},setLocked:function(ie){k=ie},setClear:function(ie){re!==ie&&(de&&(ie=1-ie),i.clearDepth(ie),re=ie)},reset:function(){k=!1,fe=null,we=null,re=null,de=!1}}}function s(){let k=!1,de=null,fe=null,we=null,re=null,ie=null,Ce=null,$e=null,_t=null;return{setTest:function(rt){k||(rt?ee(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(rt){de!==rt&&!k&&(i.stencilMask(rt),de=rt)},setFunc:function(rt,Gn,Rn){(fe!==rt||we!==Gn||re!==Rn)&&(i.stencilFunc(rt,Gn,Rn),fe=rt,we=Gn,re=Rn)},setOp:function(rt,Gn,Rn){(ie!==rt||Ce!==Gn||$e!==Rn)&&(i.stencilOp(rt,Gn,Rn),ie=rt,Ce=Gn,$e=Rn)},setLocked:function(rt){k=rt},setClear:function(rt){_t!==rt&&(i.clearStencil(rt),_t=rt)},reset:function(){k=!1,de=null,fe=null,we=null,re=null,ie=null,Ce=null,$e=null,_t=null}}}const a=new t,o=new n,r=new s,l=new WeakMap,c=new WeakMap;let d={},f={},u=new WeakMap,p=[],m=null,v=!1,g=null,h=null,y=null,b=null,x=null,A=null,R=null,L=new Xe(0,0,0),U=0,E=!1,T=null,N=null,z=null,V=null,Z=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,se=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(j)[1]),$=se>=1):j.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),$=se>=2);let ue=null,ye={};const Ae=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),et=new pt().fromArray(Ae),st=new pt().fromArray(Ve);function Ze(k,de,fe,we){const re=new Uint8Array(4),ie=i.createTexture();i.bindTexture(k,ie),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<fe;Ce++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(de+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return ie}const G={};G[i.TEXTURE_2D]=Ze(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=Ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=Ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=Ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),ee(i.DEPTH_TEST),o.setFunc(cs),w(!1),O(Dl),ee(i.CULL_FACE),ot(ui);function ee(k){d[k]!==!0&&(i.enable(k),d[k]=!0)}function me(k){d[k]!==!1&&(i.disable(k),d[k]=!1)}function Ie(k,de){return f[k]!==de?(i.bindFramebuffer(k,de),f[k]=de,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=de),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=de),!0):!1}function Me(k,de){let fe=p,we=!1;if(k){fe=u.get(de),fe===void 0&&(fe=[],u.set(de,fe));const re=k.textures;if(fe.length!==re.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Ce=re.length;ie<Ce;ie++)fe[ie]=i.COLOR_ATTACHMENT0+ie;fe.length=re.length,we=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,we=!0);we&&i.drawBuffers(fe)}function qe(k){return m!==k?(i.useProgram(k),m=k,!0):!1}const St={[Ai]:i.FUNC_ADD,[uh]:i.FUNC_SUBTRACT,[fh]:i.FUNC_REVERSE_SUBTRACT};St[ph]=i.MIN,St[mh]=i.MAX;const I={[gh]:i.ZERO,[vh]:i.ONE,[_h]:i.SRC_COLOR,[sr]:i.SRC_ALPHA,[Eh]:i.SRC_ALPHA_SATURATE,[Sh]:i.DST_COLOR,[xh]:i.DST_ALPHA,[yh]:i.ONE_MINUS_SRC_COLOR,[ar]:i.ONE_MINUS_SRC_ALPHA,[Mh]:i.ONE_MINUS_DST_COLOR,[bh]:i.ONE_MINUS_DST_ALPHA,[Th]:i.CONSTANT_COLOR,[wh]:i.ONE_MINUS_CONSTANT_COLOR,[Ah]:i.CONSTANT_ALPHA,[Rh]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(k,de,fe,we,re,ie,Ce,$e,_t,rt){if(k===ui){v===!0&&(me(i.BLEND),v=!1);return}if(v===!1&&(ee(i.BLEND),v=!0),k!==hh){if(k!==g||rt!==E){if((h!==Ai||x!==Ai)&&(i.blendEquation(i.FUNC_ADD),h=Ai,x=Ai),rt)switch(k){case ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ul:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,b=null,A=null,R=null,L.set(0,0,0),U=0,g=k,E=rt}return}re=re||de,ie=ie||fe,Ce=Ce||we,(de!==h||re!==x)&&(i.blendEquationSeparate(St[de],St[re]),h=de,x=re),(fe!==y||we!==b||ie!==A||Ce!==R)&&(i.blendFuncSeparate(I[fe],I[we],I[ie],I[Ce]),y=fe,b=we,A=ie,R=Ce),($e.equals(L)===!1||_t!==U)&&(i.blendColor($e.r,$e.g,$e.b,_t),L.copy($e),U=_t),g=k,E=!1}function Be(k,de){k.side===Dt?me(i.CULL_FACE):ee(i.CULL_FACE);let fe=k.side===Kt;de&&(fe=!fe),w(fe),k.blending===ss&&k.transparent===!1?ot(ui):ot(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),a.setMask(k.colorWrite);const we=k.stencilWrite;r.setTest(we),we&&(r.setMask(k.stencilWriteMask),r.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),r.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),P(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function w(k){T!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),T=k)}function O(k){k!==ch?(ee(i.CULL_FACE),k!==N&&(k===Dl?i.cullFace(i.BACK):k===dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),N=k}function D(k){k!==z&&($&&i.lineWidth(k),z=k)}function P(k,de,fe){k?(ee(i.POLYGON_OFFSET_FILL),(V!==de||Z!==fe)&&(i.polygonOffset(de,fe),V=de,Z=fe)):me(i.POLYGON_OFFSET_FILL)}function q(k){k?ee(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function J(k){k===void 0&&(k=i.TEXTURE0+K-1),ue!==k&&(i.activeTexture(k),ue=k)}function te(k,de,fe){fe===void 0&&(ue===null?fe=i.TEXTURE0+K-1:fe=ue);let we=ye[fe];we===void 0&&(we={type:void 0,texture:void 0},ye[fe]=we),(we.type!==k||we.texture!==de)&&(ue!==fe&&(i.activeTexture(fe),ue=fe),i.bindTexture(k,de||G[k]),we.type=k,we.texture=de)}function S(){const k=ye[ue];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function be(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(k){et.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),et.copy(k))}function Ue(k){st.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),st.copy(k))}function Te(k,de){let fe=c.get(de);fe===void 0&&(fe=new WeakMap,c.set(de,fe));let we=fe.get(k);we===void 0&&(we=i.getUniformBlockIndex(de,k.name),fe.set(k,we))}function ge(k,de){const we=c.get(de).get(k);l.get(de)!==we&&(i.uniformBlockBinding(de,we,k.__bindingPointIndex),l.set(de,we))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ue=null,ye={},f={},u=new WeakMap,p=[],m=null,v=!1,g=null,h=null,y=null,b=null,x=null,A=null,R=null,L=new Xe(0,0,0),U=0,E=!1,T=null,N=null,z=null,V=null,Z=null,et.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:ee,disable:me,bindFramebuffer:Ie,drawBuffers:Me,useProgram:qe,setBlending:ot,setMaterial:Be,setFlipSided:w,setCullFace:O,setLineWidth:D,setPolygonOffset:P,setScissorTest:q,activeTexture:J,bindTexture:te,unbindTexture:S,compressedTexImage2D:_,compressedTexImage3D:F,texImage2D:Ee,texImage3D:oe,updateUBOMapping:Te,uniformBlockBinding:ge,texStorage2D:he,texStorage3D:be,texSubImage2D:Y,texSubImage3D:ne,compressedTexSubImage2D:Q,compressedTexSubImage3D:Pe,scissor:pe,viewport:Ue,reset:We}}function mg(i,e,t,n,s,a,o){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,d=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,_){return p?new OffscreenCanvas(S,_):qa("canvas")}function v(S,_,F){let Y=1;const ne=te(S);if((ne.width>F||ne.height>F)&&(Y=F/Math.max(ne.width,ne.height)),Y<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const Q=Math.floor(Y*ne.width),Pe=Math.floor(Y*ne.height);f===void 0&&(f=m(Q,Pe));const he=_?m(Q,Pe):f;return he.width=Q,he.height=Pe,he.getContext("2d").drawImage(S,0,0,Q,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Q+"x"+Pe+")."),he}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),S;return S}function g(S){return S.generateMipmaps}function h(S){i.generateMipmap(S)}function y(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(S,_,F,Y,ne=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let Q=_;if(_===i.RED&&(F===i.FLOAT&&(Q=i.R32F),F===i.HALF_FLOAT&&(Q=i.R16F),F===i.UNSIGNED_BYTE&&(Q=i.R8)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.R8UI),F===i.UNSIGNED_SHORT&&(Q=i.R16UI),F===i.UNSIGNED_INT&&(Q=i.R32UI),F===i.BYTE&&(Q=i.R8I),F===i.SHORT&&(Q=i.R16I),F===i.INT&&(Q=i.R32I)),_===i.RG&&(F===i.FLOAT&&(Q=i.RG32F),F===i.HALF_FLOAT&&(Q=i.RG16F),F===i.UNSIGNED_BYTE&&(Q=i.RG8)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RG8UI),F===i.UNSIGNED_SHORT&&(Q=i.RG16UI),F===i.UNSIGNED_INT&&(Q=i.RG32UI),F===i.BYTE&&(Q=i.RG8I),F===i.SHORT&&(Q=i.RG16I),F===i.INT&&(Q=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),F===i.UNSIGNED_INT&&(Q=i.RGB32UI),F===i.BYTE&&(Q=i.RGB8I),F===i.SHORT&&(Q=i.RGB16I),F===i.INT&&(Q=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),F===i.UNSIGNED_INT&&(Q=i.RGBA32UI),F===i.BYTE&&(Q=i.RGBA8I),F===i.SHORT&&(Q=i.RGBA16I),F===i.INT&&(Q=i.RGBA32I)),_===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),_===i.RGBA){const Pe=ne?Wa:nt.getTransfer(Y);F===i.FLOAT&&(Q=i.RGBA32F),F===i.HALF_FLOAT&&(Q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Q=Pe===ut?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(S,_){let F;return S?_===null||_===Pi||_===Bs?F=i.DEPTH24_STENCIL8:_===Un?F=i.DEPTH32F_STENCIL8:_===Fs&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Pi||_===Bs?F=i.DEPTH_COMPONENT24:_===Un?F=i.DEPTH_COMPONENT32F:_===Fs&&(F=i.DEPTH_COMPONENT16),F}function A(S,_){return g(S)===!0||S.isFramebufferTexture&&S.minFilter!==un&&S.minFilter!==Nn?Math.log2(Math.max(_.width,_.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?_.mipmaps.length:1}function R(S){const _=S.target;_.removeEventListener("dispose",R),U(_),_.isVideoTexture&&d.delete(_)}function L(S){const _=S.target;_.removeEventListener("dispose",L),T(_)}function U(S){const _=n.get(S);if(_.__webglInit===void 0)return;const F=S.source,Y=u.get(F);if(Y){const ne=Y[_.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&E(S),Object.keys(Y).length===0&&u.delete(F)}n.remove(S)}function E(S){const _=n.get(S);i.deleteTexture(_.__webglTexture);const F=S.source,Y=u.get(F);delete Y[_.__cacheKey],o.memory.textures--}function T(S){const _=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(_.__webglFramebuffer[Y]))for(let ne=0;ne<_.__webglFramebuffer[Y].length;ne++)i.deleteFramebuffer(_.__webglFramebuffer[Y][ne]);else i.deleteFramebuffer(_.__webglFramebuffer[Y]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Y])}else{if(Array.isArray(_.__webglFramebuffer))for(let Y=0;Y<_.__webglFramebuffer.length;Y++)i.deleteFramebuffer(_.__webglFramebuffer[Y]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Y=0;Y<_.__webglColorRenderbuffer.length;Y++)_.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Y]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const F=S.textures;for(let Y=0,ne=F.length;Y<ne;Y++){const Q=n.get(F[Y]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(F[Y])}n.remove(S)}let N=0;function z(){N=0}function V(){const S=N;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),N+=1,S}function Z(S){const _=[];return _.push(S.wrapS),_.push(S.wrapT),_.push(S.wrapR||0),_.push(S.magFilter),_.push(S.minFilter),_.push(S.anisotropy),_.push(S.internalFormat),_.push(S.format),_.push(S.type),_.push(S.generateMipmaps),_.push(S.premultiplyAlpha),_.push(S.flipY),_.push(S.unpackAlignment),_.push(S.colorSpace),_.join()}function K(S,_){const F=n.get(S);if(S.isVideoTexture&&q(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&F.__version!==S.version){const Y=S.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(F,S,_);return}}else S.isExternalTexture&&(F.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function $(S,_){const F=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version){G(F,S,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function se(S,_){const F=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version){G(F,S,_);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function j(S,_){const F=n.get(S);if(S.version>0&&F.__version!==S.version){ee(F,S,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}const ue={[ks]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[mr]:i.MIRRORED_REPEAT},ye={[un]:i.NEAREST,[kh]:i.NEAREST_MIPMAP_NEAREST,[ea]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[lo]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},Ae={[zh]:i.NEVER,[qh]:i.ALWAYS,[Gh]:i.LESS,[_d]:i.LEQUAL,[Vh]:i.EQUAL,[Xh]:i.GEQUAL,[Wh]:i.GREATER,[$h]:i.NOTEQUAL};function Ve(S,_){if(_.type===Un&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Nn||_.magFilter===lo||_.magFilter===ea||_.magFilter===Ci||_.minFilter===Nn||_.minFilter===lo||_.minFilter===ea||_.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,ue[_.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,ue[_.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,ue[_.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ye[_.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ye[_.minFilter]),_.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Ae[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===un||_.minFilter!==ea&&_.minFilter!==Ci||_.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function et(S,_){let F=!1;S.__webglInit===void 0&&(S.__webglInit=!0,_.addEventListener("dispose",R));const Y=_.source;let ne=u.get(Y);ne===void 0&&(ne={},u.set(Y,ne));const Q=Z(_);if(Q!==S.__cacheKey){ne[Q]===void 0&&(ne[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),ne[Q].usedTimes++;const Pe=ne[S.__cacheKey];Pe!==void 0&&(ne[S.__cacheKey].usedTimes--,Pe.usedTimes===0&&E(_)),S.__cacheKey=Q,S.__webglTexture=ne[Q].texture}return F}function st(S,_,F){return Math.floor(Math.floor(S/F)/_)}function Ze(S,_,F,Y){const Q=S.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,F,Y,_.data);else{Q.sort((oe,pe)=>oe.start-pe.start);let Pe=0;for(let oe=1;oe<Q.length;oe++){const pe=Q[Pe],Ue=Q[oe],Te=pe.start+pe.count,ge=st(Ue.start,_.width,4),We=st(pe.start,_.width,4);Ue.start<=Te+1&&ge===We&&st(Ue.start+Ue.count-1,_.width,4)===ge?pe.count=Math.max(pe.count,Ue.start+Ue.count-pe.start):(++Pe,Q[Pe]=Ue)}Q.length=Pe+1;const he=i.getParameter(i.UNPACK_ROW_LENGTH),be=i.getParameter(i.UNPACK_SKIP_PIXELS),Ee=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let oe=0,pe=Q.length;oe<pe;oe++){const Ue=Q[oe],Te=Math.floor(Ue.start/4),ge=Math.ceil(Ue.count/4),We=Te%_.width,k=Math.floor(Te/_.width),de=ge,fe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,We,k,de,fe,F,Y,_.data)}S.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,he),i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function G(S,_,F){let Y=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Y=i.TEXTURE_3D);const ne=et(S,_),Q=_.source;t.bindTexture(Y,S.__webglTexture,i.TEXTURE0+F);const Pe=n.get(Q);if(Q.version!==Pe.__version||ne===!0){t.activeTexture(i.TEXTURE0+F);const he=nt.getPrimaries(nt.workingColorSpace),be=_.colorSpace===di?null:nt.getPrimaries(_.colorSpace),Ee=_.colorSpace===di||he===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let oe=v(_.image,!1,s.maxTextureSize);oe=J(_,oe);const pe=a.convert(_.format,_.colorSpace),Ue=a.convert(_.type);let Te=b(_.internalFormat,pe,Ue,_.colorSpace,_.isVideoTexture);Ve(Y,_);let ge;const We=_.mipmaps,k=_.isVideoTexture!==!0,de=Pe.__version===void 0||ne===!0,fe=Q.dataReady,we=A(_,oe);if(_.isDepthTexture)Te=x(_.format===zs,_.type),de&&(k?t.texStorage2D(i.TEXTURE_2D,1,Te,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Te,oe.width,oe.height,0,pe,Ue,null));else if(_.isDataTexture)if(We.length>0){k&&de&&t.texStorage2D(i.TEXTURE_2D,we,Te,We[0].width,We[0].height);for(let re=0,ie=We.length;re<ie;re++)ge=We[re],k?fe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ge.width,ge.height,pe,Ue,ge.data):t.texImage2D(i.TEXTURE_2D,re,Te,ge.width,ge.height,0,pe,Ue,ge.data);_.generateMipmaps=!1}else k?(de&&t.texStorage2D(i.TEXTURE_2D,we,Te,oe.width,oe.height),fe&&Ze(_,oe,pe,Ue)):t.texImage2D(i.TEXTURE_2D,0,Te,oe.width,oe.height,0,pe,Ue,oe.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){k&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Te,We[0].width,We[0].height,oe.depth);for(let re=0,ie=We.length;re<ie;re++)if(ge=We[re],_.format!==En)if(pe!==null)if(k){if(fe)if(_.layerUpdates.size>0){const Ce=gc(ge.width,ge.height,_.format,_.type);for(const $e of _.layerUpdates){const _t=ge.data.subarray($e*Ce/ge.data.BYTES_PER_ELEMENT,($e+1)*Ce/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,$e,ge.width,ge.height,1,pe,_t)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,ge.width,ge.height,oe.depth,pe,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Te,ge.width,ge.height,oe.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,ge.width,ge.height,oe.depth,pe,Ue,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Te,ge.width,ge.height,oe.depth,0,pe,Ue,ge.data)}else{k&&de&&t.texStorage2D(i.TEXTURE_2D,we,Te,We[0].width,We[0].height);for(let re=0,ie=We.length;re<ie;re++)ge=We[re],_.format!==En?pe!==null?k?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,ge.width,ge.height,pe,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Te,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?fe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ge.width,ge.height,pe,Ue,ge.data):t.texImage2D(i.TEXTURE_2D,re,Te,ge.width,ge.height,0,pe,Ue,ge.data)}else if(_.isDataArrayTexture)if(k){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Te,oe.width,oe.height,oe.depth),fe)if(_.layerUpdates.size>0){const re=gc(oe.width,oe.height,_.format,_.type);for(const ie of _.layerUpdates){const Ce=oe.data.subarray(ie*re/oe.data.BYTES_PER_ELEMENT,(ie+1)*re/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,oe.width,oe.height,1,pe,Ue,Ce)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,pe,Ue,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,oe.width,oe.height,oe.depth,0,pe,Ue,oe.data);else if(_.isData3DTexture)k?(de&&t.texStorage3D(i.TEXTURE_3D,we,Te,oe.width,oe.height,oe.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,pe,Ue,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Te,oe.width,oe.height,oe.depth,0,pe,Ue,oe.data);else if(_.isFramebufferTexture){if(de)if(k)t.texStorage2D(i.TEXTURE_2D,we,Te,oe.width,oe.height);else{let re=oe.width,ie=oe.height;for(let Ce=0;Ce<we;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Te,re,ie,0,pe,Ue,null),re>>=1,ie>>=1}}else if(We.length>0){if(k&&de){const re=te(We[0]);t.texStorage2D(i.TEXTURE_2D,we,Te,re.width,re.height)}for(let re=0,ie=We.length;re<ie;re++)ge=We[re],k?fe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,pe,Ue,ge):t.texImage2D(i.TEXTURE_2D,re,Te,pe,Ue,ge);_.generateMipmaps=!1}else if(k){if(de){const re=te(oe);t.texStorage2D(i.TEXTURE_2D,we,Te,re.width,re.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ue,oe)}else t.texImage2D(i.TEXTURE_2D,0,Te,pe,Ue,oe);g(_)&&h(Y),Pe.__version=Q.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function ee(S,_,F){if(_.image.length!==6)return;const Y=et(S,_),ne=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+F);const Q=n.get(ne);if(ne.version!==Q.__version||Y===!0){t.activeTexture(i.TEXTURE0+F);const Pe=nt.getPrimaries(nt.workingColorSpace),he=_.colorSpace===di?null:nt.getPrimaries(_.colorSpace),be=_.colorSpace===di||Pe===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Ee=_.isCompressedTexture||_.image[0].isCompressedTexture,oe=_.image[0]&&_.image[0].isDataTexture,pe=[];for(let ie=0;ie<6;ie++)!Ee&&!oe?pe[ie]=v(_.image[ie],!0,s.maxCubemapSize):pe[ie]=oe?_.image[ie].image:_.image[ie],pe[ie]=J(_,pe[ie]);const Ue=pe[0],Te=a.convert(_.format,_.colorSpace),ge=a.convert(_.type),We=b(_.internalFormat,Te,ge,_.colorSpace),k=_.isVideoTexture!==!0,de=Q.__version===void 0||Y===!0,fe=ne.dataReady;let we=A(_,Ue);Ve(i.TEXTURE_CUBE_MAP,_);let re;if(Ee){k&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,We,Ue.width,Ue.height);for(let ie=0;ie<6;ie++){re=pe[ie].mipmaps;for(let Ce=0;Ce<re.length;Ce++){const $e=re[Ce];_.format!==En?Te!==null?k?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,0,0,$e.width,$e.height,Te,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,We,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,0,0,$e.width,$e.height,Te,ge,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,We,$e.width,$e.height,0,Te,ge,$e.data)}}}else{if(re=_.mipmaps,k&&de){re.length>0&&we++;const ie=te(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,We,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(oe){k?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,pe[ie].width,pe[ie].height,Te,ge,pe[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,We,pe[ie].width,pe[ie].height,0,Te,ge,pe[ie].data);for(let Ce=0;Ce<re.length;Ce++){const _t=re[Ce].image[ie].image;k?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,0,0,_t.width,_t.height,Te,ge,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,We,_t.width,_t.height,0,Te,ge,_t.data)}}else{k?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Te,ge,pe[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,We,Te,ge,pe[ie]);for(let Ce=0;Ce<re.length;Ce++){const $e=re[Ce];k?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,0,0,Te,ge,$e.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,We,Te,ge,$e.image[ie])}}}g(_)&&h(i.TEXTURE_CUBE_MAP),Q.__version=ne.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function me(S,_,F,Y,ne,Q){const Pe=a.convert(F.format,F.colorSpace),he=a.convert(F.type),be=b(F.internalFormat,Pe,he,F.colorSpace),Ee=n.get(_),oe=n.get(F);if(oe.__renderTarget=_,!Ee.__hasExternalTextures){const pe=Math.max(1,_.width>>Q),Ue=Math.max(1,_.height>>Q);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,Q,be,pe,Ue,_.depth,0,Pe,he,null):t.texImage2D(ne,Q,be,pe,Ue,0,Pe,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),P(_)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ne,oe.__webglTexture,0,D(_)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ne,oe.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(S,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,S),_.depthBuffer){const Y=_.depthTexture,ne=Y&&Y.isDepthTexture?Y.type:null,Q=x(_.stencilBuffer,ne),Pe=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=D(_);P(_)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,Q,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,Q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Q,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,S)}else{const Y=_.textures;for(let ne=0;ne<Y.length;ne++){const Q=Y[ne],Pe=a.convert(Q.format,Q.colorSpace),he=a.convert(Q.type),be=b(Q.internalFormat,Pe,he,Q.colorSpace),Ee=D(_);F&&P(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,be,_.width,_.height):P(_)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,be,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,be,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(S,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(_.depthTexture);Y.__renderTarget=_,(!Y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),K(_.depthTexture,0);const ne=Y.__webglTexture,Q=D(_);if(_.depthTexture.format===Hs)P(_)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(_.depthTexture.format===zs)P(_)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function qe(S){const _=n.get(S),F=S.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==S.depthTexture){const Y=S.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Y){const ne=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Y.removeEventListener("dispose",ne)};Y.addEventListener("dispose",ne),_.__depthDisposeCallback=ne}_.__boundDepthTexture=Y}if(S.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");const Y=S.texture.mipmaps;Y&&Y.length>0?Me(_.__webglFramebuffer[0],S):Me(_.__webglFramebuffer,S)}else if(F){_.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Y]),_.__webglDepthbuffer[Y]===void 0)_.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ie(_.__webglDepthbuffer[Y],S,!1);else{const ne=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Q)}}else{const Y=S.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ie(_.__webglDepthbuffer,S,!1);else{const ne=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(S,_,F){const Y=n.get(S);_!==void 0&&me(Y.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&qe(S)}function I(S){const _=S.texture,F=n.get(S),Y=n.get(_);S.addEventListener("dispose",L);const ne=S.textures,Q=S.isWebGLCubeRenderTarget===!0,Pe=ne.length>1;if(Pe||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=_.version,o.memory.textures++),Q){F.__webglFramebuffer=[];for(let he=0;he<6;he++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[he]=[];for(let be=0;be<_.mipmaps.length;be++)F.__webglFramebuffer[he][be]=i.createFramebuffer()}else F.__webglFramebuffer[he]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let he=0;he<_.mipmaps.length;he++)F.__webglFramebuffer[he]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let he=0,be=ne.length;he<be;he++){const Ee=n.get(ne[he]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&P(S)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let he=0;he<ne.length;he++){const be=ne[he];F.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[he]);const Ee=a.convert(be.format,be.colorSpace),oe=a.convert(be.type),pe=b(be.internalFormat,Ee,oe,be.colorSpace,S.isXRRenderTarget===!0),Ue=D(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,pe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,F.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(F.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,_);for(let he=0;he<6;he++)if(_.mipmaps&&_.mipmaps.length>0)for(let be=0;be<_.mipmaps.length;be++)me(F.__webglFramebuffer[he][be],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,be);else me(F.__webglFramebuffer[he],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);g(_)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let he=0,be=ne.length;he<be;he++){const Ee=ne[he],oe=n.get(Ee);let pe=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(pe=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,oe.__webglTexture),Ve(pe,Ee),me(F.__webglFramebuffer,S,Ee,i.COLOR_ATTACHMENT0+he,pe,0),g(Ee)&&h(pe)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(he=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,Y.__webglTexture),Ve(he,_),_.mipmaps&&_.mipmaps.length>0)for(let be=0;be<_.mipmaps.length;be++)me(F.__webglFramebuffer[be],S,_,i.COLOR_ATTACHMENT0,he,be);else me(F.__webglFramebuffer,S,_,i.COLOR_ATTACHMENT0,he,0);g(_)&&h(he),t.unbindTexture()}S.depthBuffer&&qe(S)}function ot(S){const _=S.textures;for(let F=0,Y=_.length;F<Y;F++){const ne=_[F];if(g(ne)){const Q=y(S),Pe=n.get(ne).__webglTexture;t.bindTexture(Q,Pe),h(Q),t.unbindTexture()}}}const Be=[],w=[];function O(S){if(S.samples>0){if(P(S)===!1){const _=S.textures,F=S.width,Y=S.height;let ne=i.COLOR_BUFFER_BIT;const Q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(S),he=_.length>1;if(he)for(let Ee=0;Ee<_.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const be=S.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ee=0;Ee<_.length;Ee++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ee]);const oe=n.get(_[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,F,Y,0,0,F,Y,ne,i.NEAREST),l===!0&&(Be.length=0,w.length=0,Be.push(i.COLOR_ATTACHMENT0+Ee),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Be.push(Q),w.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,w)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Ee=0;Ee<_.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ee]);const oe=n.get(_[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){const _=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function D(S){return Math.min(s.maxSamples,S.samples)}function P(S){const _=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function q(S){const _=o.render.frame;d.get(S)!==_&&(d.set(S,_),S.update())}function J(S,_){const F=S.colorSpace,Y=S.format,ne=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||F!==us&&F!==di&&(nt.getTransfer(F)===ut?(Y!==En||ne!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function te(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=$,this.setTexture3D=se,this.setTextureCube=j,this.rebindTextures=St,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=P}function gg(i,e){function t(n,s=di){let a;const o=nt.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hd)return i.BYTE;if(n===ud)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Xs)return i.HALF_FLOAT;if(n===md)return i.ALPHA;if(n===gd)return i.RGB;if(n===En)return i.RGBA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===il)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===vd)return i.RG;if(n===al)return i.RG_INTEGER;if(n===ol)return i.RGBA_INTEGER;if(n===Oa||n===ka||n===Fa||n===Ba)if(o===ut)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Oa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Oa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gr||n===vr||n===_r||n===yr)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===gr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_r)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xr||n===br||n===Sr)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===xr||n===br)return o===ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Sr)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mr||n===Er||n===Tr||n===wr||n===Ar||n===Rr||n===Cr||n===Pr||n===Lr||n===Ir||n===Dr||n===Nr||n===Ur||n===Or)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Mr)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Er)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tr)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wr)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ar)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rr)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cr)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pr)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lr)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ir)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dr)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nr)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ur)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Or)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kr||n===Fr||n===Br)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===kr)return o===ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Br)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hr||n===zr||n===Gr||n===Vr)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Hr)return a.COMPRESSED_RED_RGTC1_EXT;if(n===zr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_g=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class yg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Cd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new gi({vertexShader:vg,fragmentShader:_g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ce(new jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xg extends Ii{constructor(e,t){super();const n=this;let s=null,a=1,o=null,r="local-floor",l=1,c=null,d=null,f=null,u=null,p=null,m=null;const v=typeof XRWebGLBinding<"u",g=new yg,h={},y=t.getContextAttributes();let b=null,x=null;const A=[],R=[],L=new Le;let U=null;const E=new tn;E.viewport=new pt;const T=new tn;T.viewport=new pt;const N=[E,T],z=new ku;let V=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ee=A[G];return ee===void 0&&(ee=new Lo,A[G]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(G){let ee=A[G];return ee===void 0&&(ee=new Lo,A[G]=ee),ee.getGripSpace()},this.getHand=function(G){let ee=A[G];return ee===void 0&&(ee=new Lo,A[G]=ee),ee.getHandSpace()};function K(G){const ee=R.indexOf(G.inputSource);if(ee===-1)return;const me=A[ee];me!==void 0&&(me.update(G.inputSource,G.frame,c||o),me.dispatchEvent({type:G.type,data:G.inputSource}))}function $(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",se);for(let G=0;G<A.length;G++){const ee=R[G];ee!==null&&(R[G]=null,A[G].disconnect(ee))}V=null,Z=null,g.reset();for(const G in h)delete h[G];e.setRenderTarget(b),p=null,u=null,f=null,s=null,x=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",$),s.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(L),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ie=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=y.stencil?zs:Hs,Ie=y.stencil?Bs:Pi);const qe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:a};f=this.getBinding(),u=f.createProjectionLayer(qe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Li(u.textureWidth,u.textureHeight,{format:En,type:Bn,depthTexture:new Rd(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Li(p.framebufferWidth,p.framebufferHeight,{format:En,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(r),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function se(G){for(let ee=0;ee<G.removed.length;ee++){const me=G.removed[ee],Ie=R.indexOf(me);Ie>=0&&(R[Ie]=null,A[Ie].disconnect(me))}for(let ee=0;ee<G.added.length;ee++){const me=G.added[ee];let Ie=R.indexOf(me);if(Ie===-1){for(let qe=0;qe<A.length;qe++)if(qe>=R.length){R.push(me),Ie=qe;break}else if(R[qe]===null){R[qe]=me,Ie=qe;break}if(Ie===-1)break}const Me=A[Ie];Me&&Me.connect(me)}}const j=new C,ue=new C;function ye(G,ee,me){j.setFromMatrixPosition(ee.matrixWorld),ue.setFromMatrixPosition(me.matrixWorld);const Ie=j.distanceTo(ue),Me=ee.projectionMatrix.elements,qe=me.projectionMatrix.elements,St=Me[14]/(Me[10]-1),I=Me[14]/(Me[10]+1),ot=(Me[9]+1)/Me[5],Be=(Me[9]-1)/Me[5],w=(Me[8]-1)/Me[0],O=(qe[8]+1)/qe[0],D=St*w,P=St*O,q=Ie/(-w+O),J=q*-w;if(ee.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(J),G.translateZ(q),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Me[10]===-1)G.projectionMatrix.copy(ee.projectionMatrix),G.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const te=St+q,S=I+q,_=D-J,F=P+(Ie-J),Y=ot*I/S*te,ne=Be*I/S*te;G.projectionMatrix.makePerspective(_,F,Y,ne,te,S),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Ae(G,ee){ee===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ee.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ee=G.near,me=G.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(me=g.depthFar)),z.near=T.near=E.near=ee,z.far=T.far=E.far=me,(V!==z.near||Z!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),V=z.near,Z=z.far),z.layers.mask=G.layers.mask|6,E.layers.mask=z.layers.mask&3,T.layers.mask=z.layers.mask&5;const Ie=G.parent,Me=z.cameras;Ae(z,Ie);for(let qe=0;qe<Me.length;qe++)Ae(Me[qe],Ie);Me.length===2?ye(z,E,T):z.projectionMatrix.copy(E.projectionMatrix),Ve(G,z,Ie)};function Ve(G,ee,me){me===null?G.matrix.copy(ee.matrixWorld):(G.matrix.copy(me.matrixWorld),G.matrix.invert(),G.matrix.multiply(ee.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ee.projectionMatrix),G.projectionMatrixInverse.copy(ee.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Xa*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(G){return h[G]};let et=null;function st(G,ee){if(d=ee.getViewerPose(c||o),m=ee,d!==null){const me=d.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Ie=!1;me.length!==z.cameras.length&&(z.cameras.length=0,Ie=!0);for(let I=0;I<me.length;I++){const ot=me[I];let Be=null;if(p!==null)Be=p.getViewport(ot);else{const O=f.getViewSubImage(u,ot);Be=O.viewport,I===0&&(e.setRenderTargetTextures(x,O.colorTexture,O.depthStencilTexture),e.setRenderTarget(x))}let w=N[I];w===void 0&&(w=new tn,w.layers.enable(I),w.viewport=new pt,N[I]=w),w.matrix.fromArray(ot.transform.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale),w.projectionMatrix.fromArray(ot.projectionMatrix),w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),w.viewport.set(Be.x,Be.y,Be.width,Be.height),I===0&&(z.matrix.copy(w.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ie===!0&&z.cameras.push(w)}const Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const I=f.getDepthInformation(me[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let I=0;I<me.length;I++){const ot=me[I].camera;if(ot){let Be=h[ot];Be||(Be=new Cd,h[ot]=Be);const w=f.getCameraImage(ot);Be.sourceTexture=w}}}}for(let me=0;me<A.length;me++){const Ie=R[me],Me=A[me];Ie!==null&&Me!==void 0&&Me.update(Ie,ee,c||o)}et&&et(G,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),m=null}const Ze=new Dd;Ze.setAnimationLoop(st),this.setAnimationLoop=function(G){et=G},this.dispose=function(){}}}const Ti=new mn,bg=new gt;function Sg(i,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function n(g,h){h.color.getRGB(g.fogColor.value,Ed(i)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,y,b,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?a(g,h):h.isMeshToonMaterial?(a(g,h),f(g,h)):h.isMeshPhongMaterial?(a(g,h),d(g,h)):h.isMeshStandardMaterial?(a(g,h),u(g,h),h.isMeshPhysicalMaterial&&p(g,h,x)):h.isMeshMatcapMaterial?(a(g,h),m(g,h)):h.isMeshDepthMaterial?a(g,h):h.isMeshDistanceMaterial?(a(g,h),v(g,h)):h.isMeshNormalMaterial?a(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&r(g,h)):h.isPointsMaterial?l(g,h,y,b):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Kt&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Kt&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);const y=e.get(h),b=y.envMap,x=y.envMapRotation;b&&(g.envMap.value=b,Ti.copy(x),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),g.envMapRotation.value.setFromMatrix4(bg.makeRotationFromEuler(Ti)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function r(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,y,b){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*y,g.scale.value=b*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function d(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function f(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function u(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,y){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Kt&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,h){h.matcap&&(g.matcap.value=h.matcap)}function v(g,h){const y=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mg(i,e,t,n){let s={},a={},o=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const x=b.program;n.uniformBlockBinding(y,x)}function c(y,b){let x=s[y.id];x===void 0&&(m(y),x=d(y),s[y.id]=x,y.addEventListener("dispose",g));const A=b.program;n.updateUBOMapping(y,A);const R=e.render.frame;a[y.id]!==R&&(u(y),a[y.id]=R)}function d(y){const b=f();y.__bindingPointIndex=b;const x=i.createBuffer(),A=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,x),x}function f(){for(let y=0;y<r;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const b=s[y.id],x=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,L=x.length;R<L;R++){const U=Array.isArray(x[R])?x[R]:[x[R]];for(let E=0,T=U.length;E<T;E++){const N=U[E];if(p(N,R,E,A)===!0){const z=N.__offset,V=Array.isArray(N.value)?N.value:[N.value];let Z=0;for(let K=0;K<V.length;K++){const $=V[K],se=v($);typeof $=="number"||typeof $=="boolean"?(N.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,z+Z,N.__data)):$.isMatrix3?(N.__data[0]=$.elements[0],N.__data[1]=$.elements[1],N.__data[2]=$.elements[2],N.__data[3]=0,N.__data[4]=$.elements[3],N.__data[5]=$.elements[4],N.__data[6]=$.elements[5],N.__data[7]=0,N.__data[8]=$.elements[6],N.__data[9]=$.elements[7],N.__data[10]=$.elements[8],N.__data[11]=0):($.toArray(N.__data,Z),Z+=se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,b,x,A){const R=y.value,L=b+"_"+x;if(A[L]===void 0)return typeof R=="number"||typeof R=="boolean"?A[L]=R:A[L]=R.clone(),!0;{const U=A[L];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return A[L]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function m(y){const b=y.uniforms;let x=0;const A=16;for(let L=0,U=b.length;L<U;L++){const E=Array.isArray(b[L])?b[L]:[b[L]];for(let T=0,N=E.length;T<N;T++){const z=E[T],V=Array.isArray(z.value)?z.value:[z.value];for(let Z=0,K=V.length;Z<K;Z++){const $=V[Z],se=v($),j=x%A,ue=j%se.boundary,ye=j+ue;x+=ue,ye!==0&&A-ye<se.storage&&(x+=A-ye),z.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=se.storage}}}const R=x%A;return R>0&&(x+=A-R),y.__size=x,y.__cache={},this}function v(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){const b=y.target;b.removeEventListener("dispose",g);const x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function h(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},a={}}return{bind:l,update:c,dispose:h}}class Eg{constructor(e={}){const{canvas:t=Kh(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,h=null;const y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let A=!1;this._outputColorSpace=Gt;let R=0,L=0,U=null,E=-1,T=null;const N=new pt,z=new pt;let V=null;const Z=new Xe(0);let K=0,$=t.width,se=t.height,j=1,ue=null,ye=null;const Ae=new pt(0,0,$,se),Ve=new pt(0,0,$,se);let et=!1;const st=new hl;let Ze=!1,G=!1;const ee=new gt,me=new C,Ie=new pt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function St(){return U===null?j:1}let I=n;function ot(M,B){return t.getContext(M,B)}try{const M={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jr}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",re,!1),I===null){const B="webgl2";if(I=ot(B,M),I===null)throw ot(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Be,w,O,D,P,q,J,te,S,_,F,Y,ne,Q,Pe,he,be,Ee,oe,pe,Ue,Te,ge,We;function k(){Be=new Nm(I),Be.init(),Te=new gg(I,Be),w=new Am(I,Be,e,Te),O=new pg(I,Be),w.reversedDepthBuffer&&u&&O.buffers.depth.setReversed(!0),D=new km(I),P=new tg,q=new mg(I,Be,O,P,w,Te,D),J=new Cm(x),te=new Dm(x),S=new Gu(I),ge=new Tm(I,S),_=new Um(I,S,D,ge),F=new Bm(I,_,S,D),oe=new Fm(I,w,q),he=new Rm(P),Y=new eg(x,J,te,Be,w,ge,he),ne=new Sg(x,P),Q=new ig,Pe=new cg(Be),Ee=new Em(x,J,te,O,F,p,l),be=new ug(x,F,w),We=new Mg(I,D,w,O),pe=new wm(I,Be,D),Ue=new Om(I,Be,D),D.programs=Y.programs,x.capabilities=w,x.extensions=Be,x.properties=P,x.renderLists=Q,x.shadowMap=be,x.state=O,x.info=D}k();const de=new xg(x,I);this.xr=de,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const M=Be.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Be.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(M){M!==void 0&&(j=M,this.setSize($,se,!1))},this.getSize=function(M){return M.set($,se)},this.setSize=function(M,B,W=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=M,se=B,t.width=Math.floor(M*j),t.height=Math.floor(B*j),W===!0&&(t.style.width=M+"px",t.style.height=B+"px"),this.setViewport(0,0,M,B)},this.getDrawingBufferSize=function(M){return M.set($*j,se*j).floor()},this.setDrawingBufferSize=function(M,B,W){$=M,se=B,j=W,t.width=Math.floor(M*W),t.height=Math.floor(B*W),this.setViewport(0,0,M,B)},this.getCurrentViewport=function(M){return M.copy(N)},this.getViewport=function(M){return M.copy(Ae)},this.setViewport=function(M,B,W,X){M.isVector4?Ae.set(M.x,M.y,M.z,M.w):Ae.set(M,B,W,X),O.viewport(N.copy(Ae).multiplyScalar(j).round())},this.getScissor=function(M){return M.copy(Ve)},this.setScissor=function(M,B,W,X){M.isVector4?Ve.set(M.x,M.y,M.z,M.w):Ve.set(M,B,W,X),O.scissor(z.copy(Ve).multiplyScalar(j).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(M){O.setScissorTest(et=M)},this.setOpaqueSort=function(M){ue=M},this.setTransparentSort=function(M){ye=M},this.getClearColor=function(M){return M.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(M=!0,B=!0,W=!0){let X=0;if(M){let H=!1;if(U!==null){const le=U.texture.format;H=le===ol||le===al||le===sl}if(H){const le=U.texture.type,xe=le===Bn||le===Pi||le===Fs||le===Bs||le===tl||le===nl,Re=Ee.getClearColor(),Se=Ee.getClearAlpha(),Oe=Re.r,He=Re.g,De=Re.b;xe?(m[0]=Oe,m[1]=He,m[2]=De,m[3]=Se,I.clearBufferuiv(I.COLOR,0,m)):(v[0]=Oe,v[1]=He,v[2]=De,v[3]=Se,I.clearBufferiv(I.COLOR,0,v))}else X|=I.COLOR_BUFFER_BIT}B&&(X|=I.DEPTH_BUFFER_BIT),W&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Ee.dispose(),Q.dispose(),Pe.dispose(),P.dispose(),J.dispose(),te.dispose(),F.dispose(),ge.dispose(),We.dispose(),Y.dispose(),de.dispose(),de.removeEventListener("sessionstart",Rn),de.removeEventListener("sessionend",Ml),_i.stop()};function fe(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const M=D.autoReset,B=be.enabled,W=be.autoUpdate,X=be.needsUpdate,H=be.type;k(),D.autoReset=M,be.enabled=B,be.autoUpdate=W,be.needsUpdate=X,be.type=H}function re(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ie(M){const B=M.target;B.removeEventListener("dispose",ie),Ce(B)}function Ce(M){$e(M),P.remove(M)}function $e(M){const B=P.get(M).programs;B!==void 0&&(B.forEach(function(W){Y.releaseProgram(W)}),M.isShaderMaterial&&Y.releaseShaderCache(M))}this.renderBufferDirect=function(M,B,W,X,H,le){B===null&&(B=Me);const xe=H.isMesh&&H.matrixWorld.determinant()<0,Re=zd(M,B,W,X,H);O.setMaterial(X,xe);let Se=W.index,Oe=1;if(X.wireframe===!0){if(Se=_.getWireframeAttribute(W),Se===void 0)return;Oe=2}const He=W.drawRange,De=W.attributes.position;let Je=He.start*Oe,lt=(He.start+He.count)*Oe;le!==null&&(Je=Math.max(Je,le.start*Oe),lt=Math.min(lt,(le.start+le.count)*Oe)),Se!==null?(Je=Math.max(Je,0),lt=Math.min(lt,Se.count)):De!=null&&(Je=Math.max(Je,0),lt=Math.min(lt,De.count));const Tt=lt-Je;if(Tt<0||Tt===1/0)return;ge.setup(H,X,Re,W,Se);let bt,mt=pe;if(Se!==null&&(bt=S.get(Se),mt=Ue,mt.setIndex(bt)),H.isMesh)X.wireframe===!0?(O.setLineWidth(X.wireframeLinewidth*St()),mt.setMode(I.LINES)):mt.setMode(I.TRIANGLES);else if(H.isLine){let Ne=X.linewidth;Ne===void 0&&(Ne=1),O.setLineWidth(Ne*St()),H.isLineSegments?mt.setMode(I.LINES):H.isLineLoop?mt.setMode(I.LINE_LOOP):mt.setMode(I.LINE_STRIP)}else H.isPoints?mt.setMode(I.POINTS):H.isSprite&&mt.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))mt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ne=H._multiDrawStarts,Mt=H._multiDrawCounts,tt=H._multiDrawCount,an=Se?S.get(Se).bytesPerElement:1,Ni=P.get(X).currentProgram.getUniforms();for(let on=0;on<tt;on++)Ni.setValue(I,"_gl_DrawID",on),mt.render(Ne[on]/an,Mt[on])}else if(H.isInstancedMesh)mt.renderInstances(Je,Tt,H.count);else if(W.isInstancedBufferGeometry){const Ne=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Mt=Math.min(W.instanceCount,Ne);mt.renderInstances(Je,Tt,Mt)}else mt.render(Je,Tt)};function _t(M,B,W){M.transparent===!0&&M.side===Dt&&M.forceSinglePass===!1?(M.side=Kt,M.needsUpdate=!0,Js(M,B,W),M.side=mi,M.needsUpdate=!0,Js(M,B,W),M.side=Dt):Js(M,B,W)}this.compile=function(M,B,W=null){W===null&&(W=M),h=Pe.get(W),h.init(B),b.push(h),W.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(h.pushLight(H),H.castShadow&&h.pushShadow(H))}),M!==W&&M.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(h.pushLight(H),H.castShadow&&h.pushShadow(H))}),h.setupLights();const X=new Set;return M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const le=H.material;if(le)if(Array.isArray(le))for(let xe=0;xe<le.length;xe++){const Re=le[xe];_t(Re,W,H),X.add(Re)}else _t(le,W,H),X.add(le)}),h=b.pop(),X},this.compileAsync=function(M,B,W=null){const X=this.compile(M,B,W);return new Promise(H=>{function le(){if(X.forEach(function(xe){P.get(xe).currentProgram.isReady()&&X.delete(xe)}),X.size===0){H(M);return}setTimeout(le,10)}Be.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let rt=null;function Gn(M){rt&&rt(M)}function Rn(){_i.stop()}function Ml(){_i.start()}const _i=new Dd;_i.setAnimationLoop(Gn),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(M){rt=M,de.setAnimationLoop(M),M===null?_i.stop():_i.start()},de.addEventListener("sessionstart",Rn),de.addEventListener("sessionend",Ml),this.render=function(M,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(B),B=de.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,B,U),h=Pe.get(M,b.length),h.init(B),b.push(h),ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),st.setFromProjectionMatrix(ee,On,B.reversedDepth),G=this.localClippingEnabled,Ze=he.init(this.clippingPlanes,G),g=Q.get(M,y.length),g.init(),y.push(g),de.enabled===!0&&de.isPresenting===!0){const le=x.xr.getDepthSensingMesh();le!==null&&ao(le,B,-1/0,x.sortObjects)}ao(M,B,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ue,ye),qe=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,qe&&Ee.addToRenderList(g,M),this.info.render.frame++,Ze===!0&&he.beginShadows();const W=h.state.shadowsArray;be.render(W,M,B),Ze===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,H=g.transmissive;if(h.setupLights(),B.isArrayCamera){const le=B.cameras;if(H.length>0)for(let xe=0,Re=le.length;xe<Re;xe++){const Se=le[xe];Tl(X,H,M,Se)}qe&&Ee.render(M);for(let xe=0,Re=le.length;xe<Re;xe++){const Se=le[xe];El(g,M,Se,Se.viewport)}}else H.length>0&&Tl(X,H,M,B),qe&&Ee.render(M),El(g,M,B);U!==null&&L===0&&(q.updateMultisampleRenderTarget(U),q.updateRenderTargetMipmap(U)),M.isScene===!0&&M.onAfterRender(x,M,B),ge.resetDefaultState(),E=-1,T=null,b.pop(),b.length>0?(h=b[b.length-1],Ze===!0&&he.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ao(M,B,W,X){if(M.visible===!1)return;if(M.layers.test(B.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(B);else if(M.isLight)h.pushLight(M),M.castShadow&&h.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||st.intersectsSprite(M)){X&&Ie.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ee);const xe=F.update(M),Re=M.material;Re.visible&&g.push(M,xe,Re,W,Ie.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||st.intersectsObject(M))){const xe=F.update(M),Re=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ie.copy(M.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ie.copy(xe.boundingSphere.center)),Ie.applyMatrix4(M.matrixWorld).applyMatrix4(ee)),Array.isArray(Re)){const Se=xe.groups;for(let Oe=0,He=Se.length;Oe<He;Oe++){const De=Se[Oe],Je=Re[De.materialIndex];Je&&Je.visible&&g.push(M,xe,Je,W,Ie.z,De)}}else Re.visible&&g.push(M,xe,Re,W,Ie.z,null)}}const le=M.children;for(let xe=0,Re=le.length;xe<Re;xe++)ao(le[xe],B,W,X)}function El(M,B,W,X){const H=M.opaque,le=M.transmissive,xe=M.transparent;h.setupLightsView(W),Ze===!0&&he.setGlobalState(x.clippingPlanes,W),X&&O.viewport(N.copy(X)),H.length>0&&Zs(H,B,W),le.length>0&&Zs(le,B,W),xe.length>0&&Zs(xe,B,W),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function Tl(M,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[X.id]===void 0&&(h.state.transmissionRenderTarget[X.id]=new Li(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Xs:Bn,minFilter:Ci,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const le=h.state.transmissionRenderTarget[X.id],xe=X.viewport||N;le.setSize(xe.z*x.transmissionResolutionScale,xe.w*x.transmissionResolutionScale);const Re=x.getRenderTarget(),Se=x.getActiveCubeFace(),Oe=x.getActiveMipmapLevel();x.setRenderTarget(le),x.getClearColor(Z),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),qe&&Ee.render(W);const He=x.toneMapping;x.toneMapping=fi;const De=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),h.setupLightsView(X),Ze===!0&&he.setGlobalState(x.clippingPlanes,X),Zs(M,W,X),q.updateMultisampleRenderTarget(le),q.updateRenderTargetMipmap(le),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let lt=0,Tt=B.length;lt<Tt;lt++){const bt=B[lt],mt=bt.object,Ne=bt.geometry,Mt=bt.material,tt=bt.group;if(Mt.side===Dt&&mt.layers.test(X.layers)){const an=Mt.side;Mt.side=Kt,Mt.needsUpdate=!0,wl(mt,W,X,Ne,Mt,tt),Mt.side=an,Mt.needsUpdate=!0,Je=!0}}Je===!0&&(q.updateMultisampleRenderTarget(le),q.updateRenderTargetMipmap(le))}x.setRenderTarget(Re,Se,Oe),x.setClearColor(Z,K),De!==void 0&&(X.viewport=De),x.toneMapping=He}function Zs(M,B,W){const X=B.isScene===!0?B.overrideMaterial:null;for(let H=0,le=M.length;H<le;H++){const xe=M[H],Re=xe.object,Se=xe.geometry,Oe=xe.group;let He=xe.material;He.allowOverride===!0&&X!==null&&(He=X),Re.layers.test(W.layers)&&wl(Re,B,W,Se,He,Oe)}}function wl(M,B,W,X,H,le){M.onBeforeRender(x,B,W,X,H,le),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(x,B,W,X,M,le),H.transparent===!0&&H.side===Dt&&H.forceSinglePass===!1?(H.side=Kt,H.needsUpdate=!0,x.renderBufferDirect(W,B,X,H,M,le),H.side=mi,H.needsUpdate=!0,x.renderBufferDirect(W,B,X,H,M,le),H.side=Dt):x.renderBufferDirect(W,B,X,H,M,le),M.onAfterRender(x,B,W,X,H,le)}function Js(M,B,W){B.isScene!==!0&&(B=Me);const X=P.get(M),H=h.state.lights,le=h.state.shadowsArray,xe=H.state.version,Re=Y.getParameters(M,H.state,le,B,W),Se=Y.getProgramCacheKey(Re);let Oe=X.programs;X.environment=M.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(M.isMeshStandardMaterial?te:J).get(M.envMap||X.environment),X.envMapRotation=X.environment!==null&&M.envMap===null?B.environmentRotation:M.envMapRotation,Oe===void 0&&(M.addEventListener("dispose",ie),Oe=new Map,X.programs=Oe);let He=Oe.get(Se);if(He!==void 0){if(X.currentProgram===He&&X.lightsStateVersion===xe)return Rl(M,Re),He}else Re.uniforms=Y.getUniforms(M),M.onBeforeCompile(Re,x),He=Y.acquireProgram(Re,Se),Oe.set(Se,He),X.uniforms=Re.uniforms;const De=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(De.clippingPlanes=he.uniform),Rl(M,Re),X.needsLights=Vd(M),X.lightsStateVersion=xe,X.needsLights&&(De.ambientLightColor.value=H.state.ambient,De.lightProbe.value=H.state.probe,De.directionalLights.value=H.state.directional,De.directionalLightShadows.value=H.state.directionalShadow,De.spotLights.value=H.state.spot,De.spotLightShadows.value=H.state.spotShadow,De.rectAreaLights.value=H.state.rectArea,De.ltc_1.value=H.state.rectAreaLTC1,De.ltc_2.value=H.state.rectAreaLTC2,De.pointLights.value=H.state.point,De.pointLightShadows.value=H.state.pointShadow,De.hemisphereLights.value=H.state.hemi,De.directionalShadowMap.value=H.state.directionalShadowMap,De.directionalShadowMatrix.value=H.state.directionalShadowMatrix,De.spotShadowMap.value=H.state.spotShadowMap,De.spotLightMatrix.value=H.state.spotLightMatrix,De.spotLightMap.value=H.state.spotLightMap,De.pointShadowMap.value=H.state.pointShadowMap,De.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=He,X.uniformsList=null,He}function Al(M){if(M.uniformsList===null){const B=M.currentProgram.getUniforms();M.uniformsList=Ha.seqWithValue(B.seq,M.uniforms)}return M.uniformsList}function Rl(M,B){const W=P.get(M);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function zd(M,B,W,X,H){B.isScene!==!0&&(B=Me),q.resetTextureUnits();const le=B.fog,xe=X.isMeshStandardMaterial?B.environment:null,Re=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:us,Se=(X.isMeshStandardMaterial?te:J).get(X.envMap||xe),Oe=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,He=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),De=!!W.morphAttributes.position,Je=!!W.morphAttributes.normal,lt=!!W.morphAttributes.color;let Tt=fi;X.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Tt=x.toneMapping);const bt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,mt=bt!==void 0?bt.length:0,Ne=P.get(X),Mt=h.state.lights;if(Ze===!0&&(G===!0||M!==T)){const $t=M===T&&X.id===E;he.setState(X,M,$t)}let tt=!1;X.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Mt.state.version||Ne.outputColorSpace!==Re||H.isBatchedMesh&&Ne.batching===!1||!H.isBatchedMesh&&Ne.batching===!0||H.isBatchedMesh&&Ne.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ne.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ne.instancing===!1||!H.isInstancedMesh&&Ne.instancing===!0||H.isSkinnedMesh&&Ne.skinning===!1||!H.isSkinnedMesh&&Ne.skinning===!0||H.isInstancedMesh&&Ne.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ne.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ne.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ne.instancingMorph===!1&&H.morphTexture!==null||Ne.envMap!==Se||X.fog===!0&&Ne.fog!==le||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==he.numPlanes||Ne.numIntersection!==he.numIntersection)||Ne.vertexAlphas!==Oe||Ne.vertexTangents!==He||Ne.morphTargets!==De||Ne.morphNormals!==Je||Ne.morphColors!==lt||Ne.toneMapping!==Tt||Ne.morphTargetsCount!==mt)&&(tt=!0):(tt=!0,Ne.__version=X.version);let an=Ne.currentProgram;tt===!0&&(an=Js(X,B,H));let Ni=!1,on=!1,_s=!1;const Et=an.getUniforms(),vn=Ne.uniforms;if(O.useProgram(an.program)&&(Ni=!0,on=!0,_s=!0),X.id!==E&&(E=X.id,on=!0),Ni||T!==M){O.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Et.setValue(I,"projectionMatrix",M.projectionMatrix),Et.setValue(I,"viewMatrix",M.matrixWorldInverse);const Zt=Et.map.cameraPosition;Zt!==void 0&&Zt.setValue(I,me.setFromMatrixPosition(M.matrixWorld)),w.logarithmicDepthBuffer&&Et.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Et.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),T!==M&&(T=M,on=!0,_s=!0)}if(H.isSkinnedMesh){Et.setOptional(I,H,"bindMatrix"),Et.setOptional(I,H,"bindMatrixInverse");const $t=H.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Et.setValue(I,"boneTexture",$t.boneTexture,q))}H.isBatchedMesh&&(Et.setOptional(I,H,"batchingTexture"),Et.setValue(I,"batchingTexture",H._matricesTexture,q),Et.setOptional(I,H,"batchingIdTexture"),Et.setValue(I,"batchingIdTexture",H._indirectTexture,q),Et.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&Et.setValue(I,"batchingColorTexture",H._colorsTexture,q));const _n=W.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&oe.update(H,W,an),(on||Ne.receiveShadow!==H.receiveShadow)&&(Ne.receiveShadow=H.receiveShadow,Et.setValue(I,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(vn.envMap.value=Se,vn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(vn.envMapIntensity.value=B.environmentIntensity),on&&(Et.setValue(I,"toneMappingExposure",x.toneMappingExposure),Ne.needsLights&&Gd(vn,_s),le&&X.fog===!0&&ne.refreshFogUniforms(vn,le),ne.refreshMaterialUniforms(vn,X,j,se,h.state.transmissionRenderTarget[M.id]),Ha.upload(I,Al(Ne),vn,q)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ha.upload(I,Al(Ne),vn,q),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Et.setValue(I,"center",H.center),Et.setValue(I,"modelViewMatrix",H.modelViewMatrix),Et.setValue(I,"normalMatrix",H.normalMatrix),Et.setValue(I,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const $t=X.uniformsGroups;for(let Zt=0,oo=$t.length;Zt<oo;Zt++){const yi=$t[Zt];We.update(yi,an),We.bind(yi,an)}}return an}function Gd(M,B){M.ambientLightColor.needsUpdate=B,M.lightProbe.needsUpdate=B,M.directionalLights.needsUpdate=B,M.directionalLightShadows.needsUpdate=B,M.pointLights.needsUpdate=B,M.pointLightShadows.needsUpdate=B,M.spotLights.needsUpdate=B,M.spotLightShadows.needsUpdate=B,M.rectAreaLights.needsUpdate=B,M.hemisphereLights.needsUpdate=B}function Vd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(M,B,W){const X=P.get(M);X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),P.get(M.texture).__webglTexture=B,P.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,B){const W=P.get(M);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};const Wd=I.createFramebuffer();this.setRenderTarget=function(M,B=0,W=0){U=M,R=B,L=W;let X=!0,H=null,le=!1,xe=!1;if(M){const Se=P.get(M);if(Se.__useDefaultFramebuffer!==void 0)O.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Se.__webglFramebuffer===void 0)q.setupRenderTarget(M);else if(Se.__hasExternalTextures)q.rebindTextures(M,P.get(M.texture).__webglTexture,P.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const De=M.depthTexture;if(Se.__boundDepthTexture!==De){if(De!==null&&P.has(De)&&(M.width!==De.image.width||M.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(M)}}const Oe=M.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(xe=!0);const He=P.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(He[B])?H=He[B][W]:H=He[B],le=!0):M.samples>0&&q.useMultisampledRTT(M)===!1?H=P.get(M).__webglMultisampledFramebuffer:Array.isArray(He)?H=He[W]:H=He,N.copy(M.viewport),z.copy(M.scissor),V=M.scissorTest}else N.copy(Ae).multiplyScalar(j).floor(),z.copy(Ve).multiplyScalar(j).floor(),V=et;if(W!==0&&(H=Wd),O.bindFramebuffer(I.FRAMEBUFFER,H)&&X&&O.drawBuffers(M,H),O.viewport(N),O.scissor(z),O.setScissorTest(V),le){const Se=P.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se.__webglTexture,W)}else if(xe){const Se=B;for(let Oe=0;Oe<M.textures.length;Oe++){const He=P.get(M.textures[Oe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Oe,He.__webglTexture,W,Se)}}else if(M!==null&&W!==0){const Se=P.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Se.__webglTexture,W)}E=-1},this.readRenderTargetPixels=function(M,B,W,X,H,le,xe,Re=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=P.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){O.bindFramebuffer(I.FRAMEBUFFER,Se);try{const Oe=M.textures[Re],He=Oe.format,De=Oe.type;if(!w.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!w.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=M.width-X&&W>=0&&W<=M.height-H&&(M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Re),I.readPixels(B,W,X,H,Te.convert(He),Te.convert(De),le))}finally{const Oe=U!==null?P.get(U).__webglFramebuffer:null;O.bindFramebuffer(I.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(M,B,W,X,H,le,xe,Re=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=P.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se)if(B>=0&&B<=M.width-X&&W>=0&&W<=M.height-H){O.bindFramebuffer(I.FRAMEBUFFER,Se);const Oe=M.textures[Re],He=Oe.format,De=Oe.type;if(!w.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!w.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.bufferData(I.PIXEL_PACK_BUFFER,le.byteLength,I.STREAM_READ),M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Re),I.readPixels(B,W,X,H,Te.convert(He),Te.convert(De),0);const lt=U!==null?P.get(U).__webglFramebuffer:null;O.bindFramebuffer(I.FRAMEBUFFER,lt);const Tt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Zh(I,Tt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,le),I.deleteBuffer(Je),I.deleteSync(Tt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,B=null,W=0){const X=Math.pow(2,-W),H=Math.floor(M.image.width*X),le=Math.floor(M.image.height*X),xe=B!==null?B.x:0,Re=B!==null?B.y:0;q.setTexture2D(M,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,xe,Re,H,le),O.unbindTexture()};const $d=I.createFramebuffer(),Xd=I.createFramebuffer();this.copyTextureToTexture=function(M,B,W=null,X=null,H=0,le=null){le===null&&(H!==0?(Gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=H,H=0):le=0);let xe,Re,Se,Oe,He,De,Je,lt,Tt;const bt=M.isCompressedTexture?M.mipmaps[le]:M.image;if(W!==null)xe=W.max.x-W.min.x,Re=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,Oe=W.min.x,He=W.min.y,De=W.isBox3?W.min.z:0;else{const _n=Math.pow(2,-H);xe=Math.floor(bt.width*_n),Re=Math.floor(bt.height*_n),M.isDataArrayTexture?Se=bt.depth:M.isData3DTexture?Se=Math.floor(bt.depth*_n):Se=1,Oe=0,He=0,De=0}X!==null?(Je=X.x,lt=X.y,Tt=X.z):(Je=0,lt=0,Tt=0);const mt=Te.convert(B.format),Ne=Te.convert(B.type);let Mt;B.isData3DTexture?(q.setTexture3D(B,0),Mt=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(q.setTexture2DArray(B,0),Mt=I.TEXTURE_2D_ARRAY):(q.setTexture2D(B,0),Mt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const tt=I.getParameter(I.UNPACK_ROW_LENGTH),an=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ni=I.getParameter(I.UNPACK_SKIP_PIXELS),on=I.getParameter(I.UNPACK_SKIP_ROWS),_s=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,bt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,bt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Oe),I.pixelStorei(I.UNPACK_SKIP_ROWS,He),I.pixelStorei(I.UNPACK_SKIP_IMAGES,De);const Et=M.isDataArrayTexture||M.isData3DTexture,vn=B.isDataArrayTexture||B.isData3DTexture;if(M.isDepthTexture){const _n=P.get(M),$t=P.get(B),Zt=P.get(_n.__renderTarget),oo=P.get($t.__renderTarget);O.bindFramebuffer(I.READ_FRAMEBUFFER,Zt.__webglFramebuffer),O.bindFramebuffer(I.DRAW_FRAMEBUFFER,oo.__webglFramebuffer);for(let yi=0;yi<Se;yi++)Et&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,P.get(M).__webglTexture,H,De+yi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,P.get(B).__webglTexture,le,Tt+yi)),I.blitFramebuffer(Oe,He,xe,Re,Je,lt,xe,Re,I.DEPTH_BUFFER_BIT,I.NEAREST);O.bindFramebuffer(I.READ_FRAMEBUFFER,null),O.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||M.isRenderTargetTexture||P.has(M)){const _n=P.get(M),$t=P.get(B);O.bindFramebuffer(I.READ_FRAMEBUFFER,$d),O.bindFramebuffer(I.DRAW_FRAMEBUFFER,Xd);for(let Zt=0;Zt<Se;Zt++)Et?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_n.__webglTexture,H,De+Zt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_n.__webglTexture,H),vn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,$t.__webglTexture,le,Tt+Zt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,$t.__webglTexture,le),H!==0?I.blitFramebuffer(Oe,He,xe,Re,Je,lt,xe,Re,I.COLOR_BUFFER_BIT,I.NEAREST):vn?I.copyTexSubImage3D(Mt,le,Je,lt,Tt+Zt,Oe,He,xe,Re):I.copyTexSubImage2D(Mt,le,Je,lt,Oe,He,xe,Re);O.bindFramebuffer(I.READ_FRAMEBUFFER,null),O.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else vn?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(Mt,le,Je,lt,Tt,xe,Re,Se,mt,Ne,bt.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Mt,le,Je,lt,Tt,xe,Re,Se,mt,bt.data):I.texSubImage3D(Mt,le,Je,lt,Tt,xe,Re,Se,mt,Ne,bt):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,le,Je,lt,xe,Re,mt,Ne,bt.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,le,Je,lt,bt.width,bt.height,mt,bt.data):I.texSubImage2D(I.TEXTURE_2D,le,Je,lt,xe,Re,mt,Ne,bt);I.pixelStorei(I.UNPACK_ROW_LENGTH,tt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,an),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ni),I.pixelStorei(I.UNPACK_SKIP_ROWS,on),I.pixelStorei(I.UNPACK_SKIP_IMAGES,_s),le===0&&B.generateMipmaps&&I.generateMipmap(Mt),O.unbindTexture()},this.initRenderTarget=function(M){P.get(M).__webglFramebuffer===void 0&&q.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?q.setTextureCube(M,0):M.isData3DTexture?q.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?q.setTexture2DArray(M,0):q.setTexture2D(M,0),O.unbindTexture()},this.resetState=function(){R=0,L=0,U=null,O.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}class Tg extends Ad{constructor(){super();const e=new Hn;e.deleteAttribute("uv");const t=new Ge({side:Kt}),n=new Ge,s=new Ls(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const a=new ce(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const o=new Eu(e,n,6),r=new Lt;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),o.setMatrixAt(0,r.matrix),r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),o.setMatrixAt(1,r.matrix),r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),o.setMatrixAt(2,r.matrix),r.position.set(-2.017,.018,6.124),r.rotation.set(0,.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),o.setMatrixAt(3,r.matrix),r.position.set(2.291,-.756,-2.621),r.rotation.set(0,-.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),o.setMatrixAt(4,r.matrix),r.position.set(-2.193,-.369,-5.547),r.rotation.set(0,.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),o.setMatrixAt(5,r.matrix),this.add(o);const l=new ce(e,Zi(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new ce(e,Zi(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const d=new ce(e,Zi(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const f=new ce(e,Zi(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const u=new ce(e,Zi(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const p=new ce(e,Zi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Zi(i){return new Pu({color:0,emissive:16777215,emissiveIntensity:i})}const Fe={glass:new dn({color:15924223,metalness:0,roughness:.04,transmission:1,thickness:.22,ior:1.47,transparent:!0,opacity:1,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.7,side:Dt,depthWrite:!1}),frost:new Ge({color:14542832,roughness:.92,metalness:0,transparent:!0,opacity:.93}),metal:new Ge({color:4937059,roughness:.32,metalness:.9}),darkMetal:new Ge({color:1909547,roughness:.48,metalness:.65}),black:new Ge({color:856342,roughness:.7,metalness:.2}),rubber:new Ge({color:1316893,roughness:.9,metalness:0}),brass:new Ge({color:11565612,roughness:.35,metalness:.9}),bubble:new Pt({color:16777215,transparent:!0,opacity:.55,depthWrite:!1}),kimbleGlass:new dn({color:15792383,metalness:0,roughness:.05,transmission:1,thickness:.22,ior:1.47,transparent:!0,opacity:1,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.7,side:Dt,depthWrite:!1}),schottGlass:new dn({color:15266040,metalness:0,roughness:.04,transmission:1,thickness:.22,ior:1.473,transparent:!0,opacity:1,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6,side:Dt,depthWrite:!1}),corningGlass:new dn({color:16119280,metalness:0,roughness:.04,transmission:1,thickness:.22,ior:1.49,transparent:!0,opacity:1,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.75,side:Dt,depthWrite:!1}),pyrexGlass:new dn({color:16444368,metalness:0,roughness:.05,transmission:1,thickness:.22,ior:1.49,transparent:!0,opacity:1,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,side:Dt,depthWrite:!1})},wg={"NS 29/32":Cl.NS2932,"NS 14/23":Cl.NS1423},Fd=new C(0,1,0),Ag=new C(0,0,1);function Ys(i,e,t=44){const n=i.map(([a,o])=>new Le(Math.max(6e-4,a),o));return new ce(new to(n,t),e)}function Yt(i,e,t,n,s=20){const a=new C().subVectors(e,i),o=a.length(),r=new ce(new xt(t,t,o,s,1,!1),n);return r.position.copy(i).add(e).multiplyScalar(.5),r.quaternion.setFromUnitVectors(Fd,a.normalize()),r}function hn(i,e,t,n,s=0,a=0,o=0){const r=new ce(new Hn(i,e,t),n);return r.position.set(s,a,o),r}function wn(i,e,t,n,s,a,o,r,l){return{id:i,type:e,size:t,localPos:new C(n,s,a),localDir:new C(o,r,l).normalize()}}function Fn(i,e){const t=wg[e.size],n=e.size==="NS 29/32"?.075:.062,s=e.type==="socket"?t.radius*1.04:t.cone,a=t.radius,o=new xt(s,a,n,28,1,!0),r=new ce(o,Fe.frost),l=e.localDir.clone();r.quaternion.setFromUnitVectors(Fd,l),r.position.copy(e.localPos).addScaledVector(l,-n/2),i.add(r);const c=new ce(new pn(s*1.03,.0065,8,28),Fe.frost);c.position.copy(e.localPos),c.quaternion.setFromUnitVectors(Ag,l),i.add(c)}function io(i){const e=new dn({color:10475775,transparent:!0,opacity:.35,roughness:.12,metalness:0,clearcoat:.6,side:Dt,depthWrite:!1}),t=new ce(new Ft,e);return t.renderOrder=1,t.visible=!1,i.add(t),t}function yl(i,e,t=12){const n=new ze,s=new ms(1,8,6),a=[];for(let o=0;o<t;o++){const r=new ce(s,Fe.bubble);r.userData.seed=Math.random(),r.userData.phase=Math.random(),r.userData.speed=.35+Math.random()*.45,r.userData.r=.012+Math.random()*.012,r.userData.ox=(Math.random()-.5)*2,r.userData.oz=(Math.random()-.5)*2,r.visible=!1,r.scale.setScalar(.01),r.raycast=()=>{},n.add(r),a.push(r)}return i.add(n),{group:n,region:e,spheres:a}}function Vt(i){switch(i){case"Kimble":return Fe.kimbleGlass;case"Schott":return Fe.schottGlass;case"Corning":return Fe.coringGlass;case"Pyrex":return Fe.pyrexGlass;case"Simax":return Fe.schottGlass;case"Sigma":return Fe.kimbleGlass;default:return Fe.glass}}function Rg(i){const e=i.scale||1,t=new ze,n=[[.001,0],[.07,.005],[.13,.03],[.185,.09],[.21,.17],[.21,.25],[.185,.33],[.13,.4],[.075,.45],[.068,.54]].map(([r,l])=>[r*e,l*e]);t.add(Ys(n,Vt(i.brand)));const s=wn("socket","socket","NS 29/32",0,.615*e,0,0,1,0);Fn(t,s);const a=io(t),o=yl(t,{y0:.07*e,y1:.35*e,radius:.145*e,centerY:.21*e});return{group:t,ports:[s],liquid:a,liquidSpec:{type:"sphere",radius:.2*e,centerY:.21*e,y0:.012*e,maxY:.41*e},bubbles:o}}function Cg(i){const e=i.scale||1,t=new ze,n=[[.001,0],[.155,.005],[.205,.025],[.19,.085],[.14,.25],[.09,.42],[.072,.48],[.068,.54]].map(([r,l])=>[r*e,l*e]);t.add(Ys(n,Vt(i.brand)));const s=wn("socket","socket","NS 29/32",0,.615*e,0,0,1,0);Fn(t,s);const a=io(t),o=yl(t,{y0:.06*e,y1:.32*e,radius:.1*e,centerY:.16*e});return{group:t,ports:[s],liquid:a,liquidSpec:{type:"frustum",y0:.02*e,y1:.46*e,r0:.185*e,r1:.08*e},bubbles:o}}function Pg(i={}){const e=i.scale||1,t=new ze,n=[[.001,0],[.1,.004],[.15,.02],[.13,.08],[.085,.22],[.058,.3],[.055,.325]].map(([r,l])=>[r*e,l]);t.add(Ys(n,Vt(i.brand)));const s=wn("socket","socket","NS 14/23",0,.385,0,0,1,0);Fn(t,s);const a=io(t),o=yl(t,{y0:.04,y1:.24,radius:.08*e,centerY:.12},8);return{group:t,ports:[s],liquid:a,liquidSpec:{type:"frustum",y0:.02,y1:.31,r0:.135*e,r1:.056*e},bubbles:o}}function Hc(i={}){const e=new ze,t=[[.001,0],[.16,0],[.17,.012],[.175,.42]];e.add(Ys(t,Vt(i.brand)));const n=new ce(new pn(.175,.008,8,40),Vt("Corning"));n.rotation.x=Math.PI/2,n.position.y=.42,e.add(n);for(let a=0;a<5;a++){const o=hn(.035,.004,.004,Fe.frost,.15,.1+a*.06,.07);o.rotation.y=.5,e.add(o)}const s=io(e);return{group:e,ports:[],liquid:s,liquidSpec:{type:"cylinder",y0:.015,y1:.385,r:.158},bubbles:null}}function Lg(){const i=new ze,e=wn("cone-bottom","cone","NS 29/32",0,.03,0,0,-1,0);Fn(i,e),i.add(Yt(new C(0,.085,0),new C(0,.34,0),.052,Vt("Schott")));const t=wn("socket-top","socket","NS 14/23",0,.395,0,0,1,0);Fn(i,t),i.add(Yt(new C(.04,.2,0),new C(.215,.115,0),.042,Vt("Schott")));const n=new C(.86,-.51,0),s=wn("cone-side","cone","NS 14/23",.275,.078,0,n.x,n.y,n.z);return Fn(i,s),{group:i,ports:[e,t,s],liquid:null,liquidSpec:null,bubbles:null}}function Ig(){const i=new ze,e=wn("socket-in","socket","NS 14/23",-.28,0,0,-1,0,0);Fn(i,e),i.add(Yt(new C(-.24,0,0),new C(.24,0,0),.03,Vt("Schott"))),i.add(Yt(new C(-.19,0,0),new C(.19,0,0),.086,Vt("Schott"),28));for(const n of[-.19,.19]){const s=new ce(new pn(.086,.011,8,28),Fe.frost);s.rotation.y=Math.PI/2,s.position.x=n,i.add(s)}i.add(Yt(new C(-.12,.075,0),new C(-.12,.135,0),.018,Fe.frost,12)),i.add(Yt(new C(.1,-.075,0),new C(.1,-.135,0),.018,Fe.frost,12)),i.add(Yt(new C(.225,0,0),new C(.28,-.1,0),.031,Vt("Schott"))),i.add(Yt(new C(.28,-.1,0),new C(.28,-.13,0),.031,Vt("Schott")));const t=wn("cone-out","cone","NS 14/23",.28,-.16,0,0,-1,0);return Fn(i,t),{group:i,ports:[e,t],liquid:null,liquidSpec:null,bubbles:null}}function Dg(){const i=new ze,e=wn("cone-bottom","cone","NS 29/32",0,.03,0,0,-1,0);Fn(i,e),i.add(Yt(new C(0,.085,0),new C(0,.335,0),.064,Vt("Schott")));const t=wn("socket-top","socket","NS 29/32",0,.37,0,0,1,0);Fn(i,t);const n=new pl(.03,.075,10);for(let s=0;s<5;s++){const a=.12+s*.04,o=new ce(n,Fe.frost);o.position.set(-.035,a,0),o.rotation.z=-Math.PI/2,i.add(o);const r=new ce(n,Fe.frost);r.position.set(.035,a+.02,0),r.rotation.z=Math.PI/2,i.add(r)}return{group:i,ports:[e,t],liquid:null,liquidSpec:null,bubbles:null}}function Ng(){const i=new ze,e=new ce(new xt(.105,.078,.095,28),Fe.frost);e.position.y=.05,i.add(e);const t=new ce(new xt(.055,.065,.04,20),Fe.frost);t.position.y=.11,i.add(t);const n=new ce(new ms(.035,16,12),Fe.frost);n.position.y=.14,i.add(n);const s=wn("cone","cone","NS 29/32",0,0,0,0,-1,0);return{group:i,ports:[s],liquid:null,liquidSpec:null,bubbles:null}}function Ug(){const i=new ze,e=new ce(new xt(.3,.32,.125,36),Fe.darkMetal);e.position.y=.0625,i.add(e);const t=new ce(new pn(.235,.03,12,36),Fe.metal);t.rotation.x=Math.PI/2,t.position.y=.135,i.add(t);const n=new Ge({color:2758152,emissive:16096779,emissiveIntensity:.05,roughness:.6,metalness:.2}),s=new ce(new xt(.225,.225,.02,36),n);s.position.y=.133,i.add(s);const a=hn(.2,.075,.05,Fe.black,0,.06,.315);i.add(a);const o=new ce(new xt(.028,.03,.035,20),Fe.brass);o.rotation.x=Math.PI/2,o.position.set(-.055,.06,.35),i.add(o);const r=new Ge({color:3348992,emissive:16096779,emissiveIntensity:0}),l=new ce(new ms(.014,12,10),r);l.position.set(.06,.06,.345),i.add(l);for(let c=0;c<4;c++){const d=c/4*Math.PI*2+Math.PI/4;i.add(hn(.05,.02,.05,Fe.rubber,Math.cos(d)*.25,0,Math.sin(d)*.25))}return{group:i,ports:[],liquid:null,liquidSpec:null,bubbles:null,glowMat:n,ledMat:r}}function Og(){const i=new ze;i.add(hn(.3,.028,.22,Fe.darkMetal,0,.014,0)),i.add(hn(.28,.006,.2,Fe.rubber,0,.001,0)),i.add(Yt(new C(-.105,.028,-.04),new C(-.105,1.08,-.04),.013,Fe.metal,14)),i.add(Yt(new C(-.105,.72,-.04),new C(0,.72,0),.011,Fe.metal,12));const e=new ce(new pn(.045,.011,8,20),Fe.metal);e.position.set(0,.72,0),e.rotation.x=Math.PI/2,i.add(e),i.add(Yt(new C(0,.3,0),new C(0,1.02,0),.03,Vt("Kimble"),20));const t=Ys([[.028,1.02],[.035,1.04],[.055,1.09]],Vt("Kimble"));i.add(t);for(let l=0;l<=10;l++){const c=.34+l*.065,d=new ce(new pn(.031,.0035,6,20),Fe.frost);d.rotation.x=Math.PI/2,d.position.y=c,i.add(d)}const n=new ce(new xt(.045,.045,.075,16),Vt("Kimble"));n.position.y=.285,i.add(n);const s=new ce(new xt(.014,.014,.17,12),Fe.frost);s.rotation.x=Math.PI/2,s.position.set(0,.285,0),i.add(s);const a=hn(.03,.05,.1,Fe.frost,0,.285,.085);i.add(a),i.add(Yt(new C(0,.25,0),new C(0,.19,0),.014,Vt("Kimble"),12));const o=new dn({color:10475775,transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),r=new ce(new xt(.021,.021,1,14),o);return r.visible=!1,r.position.y=.3,i.add(r),{group:i,ports:[],liquid:null,liquidSpec:null,bubbles:null,buretteLiquid:r}}function kg(){const i=new ze;i.add(hn(.52,.04,.34,Fe.darkMetal,0,.02,0)),i.add(Yt(new C(-.18,.04,-.06),new C(-.18,1.32,-.06),.02,Fe.metal,16));for(const[e,t]of[[.62,.34],[.96,.28]]){i.add(Yt(new C(-.18,e,-.06),new C(-.18+t,e,-.06),.012,Fe.metal,10));const n=hn(.06,.07,.06,Fe.black,-.18,e,-.06);i.add(n);const s=new ce(new pn(.055,.014,8,18,Math.PI*1.45),Fe.metal);s.position.set(-.18+t+.03,e,-.06),s.rotation.x=Math.PI/2,s.rotation.z=Math.PI*.25,i.add(s)}return{group:i,ports:[],liquid:null,liquidSpec:null,bubbles:null}}function Fg(){const t=new ze;t.add(hn(.36,.025,.3,Fe.darkMetal,0,.0125,0)),t.add(hn(.36,.025,.3,Fe.metal,0,.46-.0125,0)),t.add(hn(.34,.006,.28,Fe.rubber,0,.46-.003,0));for(const a of[-.1,.1]){const o=hn(.52,.014,.018,Fe.metal,0,.23,a);o.rotation.z=.9,t.add(o);const r=hn(.52,.014,.018,Fe.metal,0,.23,a);r.rotation.z=-.9,t.add(r)}const n=new ce(new xt(.012,.012,.28,12),Fe.brass);n.rotation.x=Math.PI/2,n.position.set(0,.23,.02),t.add(n);const s=new ce(new xt(.045,.045,.03,20),Fe.black);return s.rotation.x=Math.PI/2,s.position.set(0,.23,.19),t.add(s),{group:t,ports:[],liquid:null,liquidSpec:null,bubbles:null}}function os(i){switch(i.model){case"rbFlask":return Rg(i);case"erlenmeyer":return Cg(i);case"receivingFlask":return Pg(i);case"beaker":return Hc(i);case"stillHead":return Lg();case"condenser":return Ig();case"column":return Dg();case"stopper":return Ng();case"mantle":return Ug();case"burette":return Og();case"retortStand":return kg();case"labJack":return Fg();default:return Hc(i)}}function Bg(i){const e=i.liquidSpec,t=i.liquid;if(!e||!t||!i.contents)return;const n=i.contents,s=it(n),a=`${Math.round(n.volume*2)}|${s.color}|${n.indicator?1:0}|${Math.round((n.temp||0)/5)}`;if(i._liquidKey===a)return;i._liquidKey=a;const o=Math.min(1,Math.max(0,n.volume/(i.capacity||250)));if(n.volume<=.3||o<=.002){t.visible=!1;return}t.visible=!0;let r;if(e.type==="sphere"){const f=e.y0+o*(e.maxY-e.y0),u=[new Le(8e-4,e.y0)],p=16;for(let m=0;m<=p;m++){const v=e.y0+(f-e.y0)*m/p,g=v-e.centerY,h=Math.sqrt(Math.max(4e-4,e.radius*e.radius-g*g))*.95;u.push(new Le(h,v))}r=new to(u,36)}else if(e.type==="frustum"){const f=(e.y1-e.y0)*o,u=e.r0+(e.r1-e.r0)*o;r=new xt(u*.97,e.r0*.97,f,32,1,!1),r.translate(0,e.y0+f/2,0)}else{const f=(e.y1-e.y0)*o;r=new xt(e.r*.98,e.r*.98,f,32,1,!1),r.translate(0,e.y0+f/2,0)}t.geometry.dispose(),t.geometry=r;const l=t.material;l.color.set(s.color);const c=n.cuso4>1e-6,d=n.indicator&&s.pH>8.2;l.opacity=c?.86:d?.72:.32,l.roughness=c?.18:.08}const za=(i,e,t)=>i+(e-i)*t,at=(i,e,t,n)=>za(i,e,1-Math.exp(-t*n)),qt=(i,e,t)=>Math.min(t,Math.max(e,i)),_e={ghost:new Pt({color:2282478,transparent:!0,opacity:.38,depthWrite:!1,side:Dt}),ghostLine:new Vs({color:6809849,transparent:!0,opacity:.9}),outline:new Vs({color:2282478,transparent:!0,opacity:0,depthWrite:!1}),cardboard:new Ge({color:12160351,roughness:.88,metalness:.02}),cardboardDark:new Ge({color:9398853,roughness:.9,metalness:.02}),tape:new Ge({color:14272419,roughness:.35,metalness:.05,transparent:!0,opacity:.9}),paper:new Ge({color:15855074,roughness:.75,metalness:0}),shelfMetal:new Ge({color:2568508,roughness:.48,metalness:.75}),shelfBoard:new Ge({color:1844269,roughness:.62,metalness:.35}),deviceBody:new Ge({color:1909804,roughness:.42,metalness:.55}),deviceTrim:new Ge({color:3819092,roughness:.3,metalness:.85}),deviceAccent:new Ge({color:988960,roughness:.5,metalness:.3}),darkScreen:new Ge({color:329997,roughness:.25,metalness:.1}),glassShield:new dn({color:12577279,roughness:.04,metalness:0,transmission:.85,thickness:.03,transparent:!0,opacity:.35,depthWrite:!1,side:Dt}),bottleGlass:new dn({color:15267583,roughness:.06,metalness:0,transmission:.6,thickness:.04,transparent:!0,opacity:.55,depthWrite:!1,envMapIntensity:1.4}),amberGlass:new dn({color:11817737,roughness:.07,metalness:.05,transmission:.35,thickness:.05,transparent:!0,opacity:.82,clearcoat:.8,clearcoatRoughness:.06,envMapIntensity:1.5,depthWrite:!1}),capBlack:new Ge({color:1316893,roughness:.55,metalness:.1}),capBlue:new Ge({color:1920728,roughness:.45,metalness:.15}),capWhite:new Ge({color:14147302,roughness:.5,metalness:.05}),capAmber:new Ge({color:1710618,roughness:.4,metalness:.2}),padBody:new Ge({color:2831165,roughness:.6,metalness:.3}),padStripe:new Ge({color:16096779,roughness:.55,metalness:.1,emissive:16096779,emissiveIntensity:.25}),cyanEmissive:new Pt({color:440020}),amberEmissive:new Pt({color:16096779}),stream:new Pt({color:10479615,transparent:!0,opacity:.72,depthWrite:!1}),drop:new Pt({color:12579327,transparent:!0,opacity:.85,depthWrite:!1})},Wo=new Map;function Hg(i){return Wo.has(i)||Wo.set(i,new dn({color:i,transparent:!0,opacity:.82,roughness:.12,metalness:0,depthWrite:!1})),Wo.get(i)}const zg={water:11132149,ethanol60:12904186,ethanol96:14217471,hcl1m:15135999,naoh1m:13235683,cuso4:1920728,phenolphthalein:15976151},rs=new Map;function hi(i,e,t){const n=`b:${i}:${e}:${t}`;return rs.has(n)||rs.set(n,new Hn(i,e,t)),rs.get(n)}function kn(i,e,t,n=20,s=!1){const a=`c:${i}:${e}:${t}:${n}:${s?1:0}`;return rs.has(a)||rs.set(a,new xt(i,e,t,n,1,s)),rs.get(a)}function ae(i,e,t,n,s=0,a=0,o=0,r=!1){const l=new ce(hi(i,e,t),n);return l.position.set(s,a,o),r&&(l.castShadow=!0),l.receiveShadow=!0,l}function Cn(i,e,t,n=0){const s=new Cu(hi(i,e,t)),a=_e.outline.clone(),o=new ul(s,a);return o.position.y=n,o.userData.isOutline=!0,o}const $o=new Map;function ti(i,e,t,n,s={}){if($o.has(i))return $o.get(i);const a=document.createElement("canvas");a.width=e,a.height=t;const o=a.getContext("2d");n(o,e,t);const r=new fl(a);return r.colorSpace=Gt,r.anisotropy=s.anisotropy||4,r.wrapS=s.wrapS||Jn,r.wrapT=s.wrapT||Jn,r.needsUpdate=!0,$o.set(i,r),r}function Gg(){return ti("cardboard-tex",256,256,(i,e,t)=>{i.fillStyle="#b98d5f",i.fillRect(0,0,e,t);for(let n=0;n<1400;n++){const s=Math.random()*.08;i.fillStyle=Math.random()>.5?`rgba(70,45,20,${s})`:`rgba(255,235,200,${s})`,i.fillRect(Math.random()*e,Math.random()*t,1+Math.random()*10,1)}i.strokeStyle="rgba(80,52,24,0.18)",i.lineWidth=1;for(let n=0;n<6;n++){const s=Math.random()*t;i.beginPath(),i.moveTo(0,s),i.lineTo(e,s+(Math.random()-.5)*8),i.stroke()}})}let Xo=null;function Vg(){if(!Xo){const i=Gg();i.wrapS=ks,i.wrapT=ks,Xo=new Ge({map:i,color:16777215,roughness:.88,metalness:.02})}return Xo}function zc(i,e,t,n,s,a){let o=n;for(;o>s&&(i.font=a.replace("{px}",String(o)),!(i.measureText(e).width<=t));)o-=2;return o}function Wg(i,e,t,n=3){const s=String(e).split(/\s+/),a=[];let o="";for(const r of s){const l=o?`${o} ${r}`:r;if(i.measureText(l).width>t&&o){if(a.push(o),o=r,a.length>=n)break}else o=l}return o&&a.length<n&&a.push(o),a}function $g(i,e,t,n,s){const a=Os[s];i.save(),i.translate(e,t),i.rotate(Math.PI/4),i.fillStyle="#ffffff",i.strokeStyle="#dc2626",i.lineWidth=n*.14,i.beginPath(),i.rect(-n*.62,-n*.62,n*1.24,n*1.24),i.fill(),i.stroke(),i.restore(),a&&(i.save(),i.fillStyle="#0b0f13",i.font=`${Math.round(n*.82)}px "Segoe UI Symbol", "Segoe UI Emoji", sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText(a.icon,e,t+n*.04),i.restore())}function Xg(i,e,t,n){i.fillStyle="#f8fafc",i.fillRect(0,0,e,t),i.strokeStyle="#0b0f13",i.lineWidth=6,i.strokeRect(4,4,e-8,t-8),i.fillStyle="#0b0f13",i.textBaseline="alphabetic",i.textAlign="left",i.font='700 30px "Segoe UI", Arial, sans-serif',i.fillText(n.brand||"CHEMWORKS LABS",20,52),i.font="600 15px Consolas, monospace",i.fillStyle="#475569",i.textAlign="right",i.fillText("CERTIFIED REAGENT · GHS / CLP",e-20,36),i.fillText(`BATCH ${n.batchId||"—"}`,e-20,56),i.strokeStyle="#0b0f13",i.lineWidth=4,i.beginPath(),i.moveTo(20,68),i.lineTo(e-20,68),i.stroke(),i.textAlign="left",i.fillStyle="#0b0f13";const a=zc(i,n.name||"Chemical",e-40,50,26,'800 {px} "Segoe UI", Arial, sans-serif');i.font=`800 ${a}px "Segoe UI", Arial, sans-serif`,i.fillText(n.name||"Chemical",20,72+a),i.font="600 26px Consolas, monospace",i.fillStyle="#334155",i.fillText(n.formula||"",20,106+a);const o=134+a;i.strokeStyle="#cbd5e1",i.lineWidth=2,i.beginPath(),i.moveTo(20,o-12),i.lineTo(e-20,o-12),i.stroke();const r=2,l=(e-40)/r;[[String(n.field||"VALUE").toUpperCase(),`${n.value??"—"}${n.unit?" "+n.unit:""}`],["NET VOLUME",`${Number(n.volume||0).toFixed(1)} mL`],["BATCH ID",n.batchId||"—"],["BATCH DATE",n.date||"—"]].forEach(([h,y],b)=>{const x=20+b%r*l,A=o+Math.floor(b/r)*58;i.textAlign="left",i.fillStyle="#64748b",i.font="600 13px Consolas, monospace",i.fillText(h,x,A+16),i.fillStyle="#0b0f13";const R=zc(i,String(y),l-12,30,16,'700 {px} "Segoe UI", Arial, sans-serif');i.font=`700 ${R}px "Segoe UI", Arial, sans-serif`,i.fillText(String(y),x,A+46)});const d=o+128;i.strokeStyle="#cbd5e1",i.beginPath(),i.moveTo(20,d),i.lineTo(e-20,d),i.stroke();const f=n.hazards||[],u=46;f.length?f.slice(0,4).forEach((h,y)=>{const b=58+y*92,x=d+58;$g(i,b,x,u,h);const A=Os[h];A&&(i.fillStyle="#334155",i.font="600 11px Consolas, monospace",i.textAlign="center",i.fillText(A.name.toUpperCase(),b,x+64))}):(i.fillStyle="#64748b",i.font="600 18px Consolas, monospace",i.textAlign="left",i.fillText("NO GHS HAZARD PICTOGRAMS",20,d+54));const p=d+142,m=48;i.fillStyle="#ffedd5",i.strokeStyle="#fdba74",i.lineWidth=2,i.beginPath(),i.roundRect(20,p,e-40,m,5),i.fill(),i.stroke(),i.fillStyle="#7c2d12",i.font="600 12px Consolas, monospace",i.textAlign="left";const v=n.warning||"Read the safety data sheet before use.",g=Wg(i,v,e-40-20,2);i.fillText(g[0]||"",30,p+20),g[1]&&i.fillText(g[1],30,p+37),i.strokeStyle="#0b0f13",i.lineWidth=3,i.beginPath(),i.moveTo(20,t-46),i.lineTo(e-20,t-46),i.stroke(),i.fillStyle="#475569",i.font="600 11px Consolas, monospace",i.textAlign="left",i.fillText("CHEMWORKS CONTRACT LABORATORY",20,t-22),i.textAlign="right",i.fillText("KEEP OUT OF REACH OF CHILDREN",e-20,t-22)}function Bd(i){const e="ghs:"+JSON.stringify(i);return ti(e,512,640,(t,n,s)=>Xg(t,n,s,i))}const qo=new Map;function qg(i){if(qo.has(i.id))return qo.get(i.id);const e=i.specs&&i.specs[1]||`${i.pack} ${i.unit||"mL"}`,t=Bd({name:i.name,formula:i.formula||"",field:i.unit==="g"?"NET MASS":"CONCENTRATION",value:String(e).replace(/\s*(mL|g)$/i,""),unit:"",volume:i.unit==="mL"?i.pack:0,batchId:"STOCK",date:"SUPPLIER",hazards:i.ghs||[],warning:"Supplier stock reagent. Read the SDS and wear PPE before handling.",brand:i.brand?`CHEMWORKS · ${String(i.brand).toUpperCase()}`:"CHEMWORKS LABS"});return qo.set(i.id,t),t}function Yg(i){return zg[i.id]??10475775}function Ka(i,e=i.pack||500,t={}){const n=new ze;n.name=`reagent-${i.id}`;const s=t.ghost?_e.ghost:_e.bottleGlass,a=new ce(kn(.058,.058,.17,20),s);a.position.y=.085,n.add(a);const o=new ce(new xt(.026,.058,.045,20,1,!0),s);o.position.y=.1925,n.add(o);const r=new ce(kn(.024,.026,.045,16),s);r.position.y=.2375,n.add(r);const l=t.ghost?_e.ghost:i.unit==="g"?_e.capBlue:_e.capBlack,c=new ce(kn(.03,.03,.035,16),l);if(c.position.y=.2775,n.add(c),!t.ghost){const d=i.pack||500,f=Math.max(1e-4,Math.min(1,e/d)),u=.145,p=new ce(kn(.049,.049,u,18),Hg(Yg(i)));p.scale.y=f,p.position.y=.008+u*f/2,n.add(p),n.userData.liquid=p,n.userData.liquidFullH=u,n.userData.liquidPack=d;const m=new xt(.0595,.0595,.122,20,1,!0,-.95,1.9),v=new Ge({map:qg(i),roughness:.62,metalness:0,side:Dt,polygonOffset:!0,polygonOffsetFactor:-1}),g=new ce(m,v);g.position.y=.092,g.rotation.y=0,n.add(g)}return n.traverse(d=>{d.isMesh&&(d.castShadow=!t.ghost,d.receiveShadow=!1,t.ghost&&(d.material=_e.ghost))}),n}function jg(i,e){const t=i.label,n=i.contents?it(i.contents):null;return t?{name:t.name,formula:t.formula,field:(t.valueLabel||"VALUE").replace(/\s*\(.*\)/,""),value:t.value,unit:t.valueUnit||"",volume:n?.volume||0,batchId:t.batchId,date:t.date||"",hazards:t.hazards||[],warning:n?.product?.hazardStatement||"Handle according to the safety data sheet."}:{name:n?.product?.name||"Unlabelled solution",formula:n?.product?.formula||"—",field:"STATUS",value:"UNLABELLED",unit:"",volume:n?.volume||0,batchId:"—",date:"—",hazards:[],warning:"Print and apply a GHS label before shipping this bottle."}}function Za(i,e={}){const t=new ze;t.name=`bottle-${i.uid||"x"}`;const n=e.ghost?_e.ghost:_e.amberGlass,s=new ce(kn(.054,.054,.155,20),n);s.position.y=.0775,t.add(s);const a=new ce(new xt(.024,.054,.045,20,1,!0),n);a.position.y=.1775,t.add(a);const o=new ce(kn(.022,.024,.04,16),n);o.position.y=.22,t.add(o);const r=new ce(kn(.028,.028,.034,16),e.ghost?_e.ghost:_e.capAmber);if(r.position.y=.257,t.add(r),!e.ghost&&i.contents&&i.contents.volume>.2){const l=it(i.contents),d=.13*qt(i.contents.volume/250,.05,1),f=new dn({color:new Xe(l.color),transparent:!0,opacity:.86,roughness:.12,depthWrite:!1}),u=new ce(kn(.046,.046,d,18),f);u.position.y=.008+d/2,t.add(u)}if(!e.ghost&&i.label){const l=jg(i),c=Bd(l),d=new xt(.0555,.0555,.12,20,1,!0,-.95,1.9),f=new Ge({map:c,roughness:.6,metalness:0,side:Dt,polygonOffset:!0,polygonOffsetFactor:-1}),u=new ce(d,f);u.position.y=.08,t.add(u)}return t.traverse(l=>{l.isMesh&&(l.castShadow=!e.ghost,e.ghost&&(l.material=_e.ghost))}),t}function Kg(i,e){const t=`crlabel:${i?.id||"x"}`;return ti(t,384,240,(n,s,a)=>{n.fillStyle="#f1ede2",n.fillRect(0,0,s,a),n.strokeStyle="#0b0f13",n.lineWidth=6,n.strokeRect(4,4,s-8,a-8),n.fillStyle="#0b0f13",n.font='800 34px "Segoe UI", Arial, sans-serif',n.fillText("CHEMWORKS SUPPLY",20,50),n.font="600 20px Consolas, monospace",n.fillStyle="#334155",n.fillText("DELIVERY CRATE · LAB STOCK",20,82),n.strokeStyle="#0b0f13",n.lineWidth=3,n.strokeRect(20,100,s-40,78),n.fillStyle="#0b0f13",n.font="700 22px Consolas, monospace";const o=String(e||"LAB SUPPLIES").slice(0,30);n.fillText(o,32,132),n.font="600 16px Consolas, monospace",n.fillStyle="#475569",n.fillText(`ORDER ${i?.id||"—"}`,32,162);let r=22;for(let l=0;l<44&&r<s-24;l++){const c=2+l*7%4;n.fillStyle="#0b0f13",l%3!==0&&n.fillRect(r,190,c,32),r+=c+2}})}function qr({type:i="shipping",w:e=.4,h:t=.26,d:n=.32,delivery:s=null,text:a=""}={}){const o=new ze,r=Vg(),l=.012,c=ae(e,l,n,r,0,l/2,0);o.add(c),o.add(ae(e,t,l,r,0,t/2,n/2-l/2)),o.add(ae(e,t,l,r,0,t/2,-n/2+l/2)),o.add(ae(l,t,n,r,-e/2+l/2,t/2,0)),o.add(ae(l,t,n,r,e/2-l/2,t/2,0));const d=new ce(hi(e-.03,.004,n-.03),_e.cardboardDark);d.position.y=l+.002,o.add(d);const f=[],u=(h,y,b,x)=>{const A=new ze;if(h==="z"){A.position.set(0,t,y*(n/2-.004));const R=ae(x,.009,b,r,0,0,-y*b/2);A.add(R),A.userData.openRot=y*2.05,A.userData.axis="x"}else{A.position.set(y*(e/2-.004),t,0);const R=ae(b,.009,x,r,-y*b/2,0,0);A.add(R),A.userData.openRot=-y*2.05,A.userData.axis="z"}o.add(A),f.push(A)};u("z",1,n*.48,e-.01),u("z",-1,n*.48,e-.01),u("x",1,e*.48,n-.03),u("x",-1,e*.48,n-.03);const p=ae(.05,.004,n+.012,_e.tape,0,t+.016,0);p.visible=!1,o.add(p);const m=ae(.05,.07,.003,_e.tape,0,t-.028,n/2+.001);m.visible=!1,o.add(m);let v=null;if(i==="crate"){const h=Kg(s,a);v=new ce(new jt(Math.min(.26,e*.68),Math.min(.17,t*.66)),new Ge({map:h,roughness:.7})),v.position.set(-e*.08,t*.55,n/2+.008),o.add(v)}else{const h=new ce(new jt(e*.5,n*.42),_e.paper);h.rotation.x=-Math.PI/2,h.position.set(e*.18,l+.006,n*.2),o.add(h)}const g=h=>{for(const y of f)y.userData.axis==="x"?y.rotation.x=h?y.userData.openRot:0:y.rotation.z=h?y.userData.openRot:0};return g(i==="shipping"),{group:o,flaps:f,tape:p,tapeSide:m,labelMesh:v,W:e,H:t,D:n,setFlapOpen:g}}function Ga(i,e,t=1){for(const n of i.flaps){const s=n.userData.openRot*e;n.userData.axis==="x"?n.rotation.x=s:n.rotation.z=s}}function Ra({width:i=256,height:e=160,planeW:t=.24,planeH:n=.15,draw:s}){const a=document.createElement("canvas");a.width=i,a.height=e;const o=a.getContext("2d"),r=new fl(a);r.colorSpace=Gt,r.anisotropy=4;const l=new Ge({map:r,emissive:16777215,emissiveMap:r,emissiveIntensity:.55,roughness:.35,metalness:.1}),c=new ce(new jt(t,n),l);let d="";const f={canvas:a,ctx:o,texture:r,material:l,mesh:c,redraw(u,p=!1){const m=typeof u=="string"?u:JSON.stringify(u);!p&&m===d||(d=m,o.clearRect(0,0,i,e),s(o,i,e,u),r.needsUpdate=!0)}};return s&&(o.fillStyle="#05090d",o.fillRect(0,0,i,e),r.needsUpdate=!0),f}function en(i){if(!i)return"Item";const e=i.name;let t=e.match(/^(Round-bottom flask|Receiving flask|Erlenmeyer flask|Beaker),\s*(\d+)\s*mL/i);return t?`${`${t[2]} mL`} ${{"round-bottom flask":"RB Flask","receiving flask":"Receiving Flask","erlenmeyer flask":"Erlenmeyer",beaker:"Beaker"}[t[1].toLowerCase()]}`:(t=e.match(/^(.*?),\s*(\d+)\s*mL$/i),t?`${t[2]} mL ${t[1]}`:e.replace(/,.*$/,""))}const cn=-.92,Ji=2.35,Zg={minX:-4.15,maxX:4.15,minZ:-1.07,maxZ:4.45},Gc=1.62;let Yo=null;function Jg(){if(Yo)return Yo;const i=document.createElement("canvas");i.width=1024,i.height=512;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,1024,512);t.addColorStop(0,"#151b22"),t.addColorStop(.5,"#10151b"),t.addColorStop(1,"#141a21"),e.fillStyle=t,e.fillRect(0,0,1024,512);for(let s=0;s<11e3;s++){const a=Math.random()*.05;e.fillStyle=Math.random()>.5?`rgba(200,225,255,${a})`:`rgba(0,0,0,${a})`,e.fillRect(Math.random()*1024,Math.random()*512,1+Math.random()*2,1+Math.random()*2)}e.strokeStyle="rgba(120, 170, 200, 0.05)",e.lineWidth=1;for(let s=0;s<=1024;s+=64)e.beginPath(),e.moveTo(s,0),e.lineTo(s,512),e.stroke();for(let s=0;s<=512;s+=64)e.beginPath(),e.moveTo(0,s),e.lineTo(1024,s),e.stroke();const n=new fl(i);return n.colorSpace=Gt,n.anisotropy=8,Yo=n,n}function Qg(){return ti("pack-wood-tex",512,512,(i,e,t)=>{i.fillStyle="#2a2f36",i.fillRect(0,0,e,t);for(let n=0;n<60;n++){const s=Math.random()*t;i.strokeStyle=`rgba(${Math.random()>.5?"255,235,200":"0,0,0"},${.03+Math.random()*.05})`,i.lineWidth=1+Math.random()*2,i.beginPath(),i.moveTo(0,s),i.bezierCurveTo(e*.3,s+(Math.random()-.5)*18,e*.7,s+(Math.random()-.5)*18,e,s),i.stroke()}for(let n=0;n<6;n++){const s=n/6*e;i.strokeStyle="rgba(0,0,0,0.18)",i.lineWidth=2,i.beginPath(),i.moveTo(s+30,0),i.lineTo(s+30,t),i.stroke()}})}function ev(i,e,t="#f59e0b",n=1.5,s=.8){const a=ti(`floor:${i}:${e}`,512,256,(l,c,d)=>{l.clearRect(0,0,c,d),l.strokeStyle=t,l.globalAlpha=.55,l.lineWidth=8,l.setLineDash([26,16]),l.strokeRect(12,12,c-24,d-24),l.setLineDash([]),l.globalAlpha=.85,l.fillStyle=t,l.textAlign="center",l.textBaseline="middle",l.font='800 86px "Segoe UI", Arial, sans-serif',l.fillText(i,c/2,d/2-14),e&&(l.font="600 30px Consolas, monospace",l.globalAlpha=.7,l.fillText(e,c/2,d/2+54))});a.anisotropy=8;const o=new Pt({map:a,transparent:!0,depthWrite:!1,opacity:.72}),r=new ce(new jt(n,s),o);return r.rotation.x=-Math.PI/2,r.renderOrder=0,r}function tv(){return ti("wall-sign",1024,160,(i,e,t)=>{i.fillStyle="#0b1015",i.fillRect(0,0,e,t),i.strokeStyle="#1e2a35",i.lineWidth=6,i.strokeRect(4,4,e-8,t-8),i.textBaseline="middle",i.font='800 72px "Segoe UI", Arial, sans-serif',i.fillStyle="#e6eef6",i.fillText("CHEM",70,80),i.fillStyle="#f59e0b",i.fillText("WORKS",70+i.measureText("CHEM").width,80),i.fillStyle="#5b6a78",i.font="600 24px Consolas, monospace",i.fillText("CONTRACT ANALYTICAL LABORATORY · BAY 01",540,66),i.fillStyle="#06b6d4",i.fillRect(540,96,330,5),i.fillStyle="#22d3ee",i.beginPath(),i.arc(940,80,14,0,Math.PI*2),i.fill()})}class nv{constructor(e){this.container=e,this.clock=new Fu,this.FLOOR_Y=cn,this.EYE=Gc,this.roomBounds={...Zg},this.colliders=[],this.surfaces=[],this.interactables=[],this.controls=null,this.fp=null,this.hold=null,this.stations=null,this.renderer=new Eg({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=Gt,this.renderer.toneMapping=cd,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ld,this.renderer.domElement.setAttribute("aria-label","CHEMWORKS first-person 3D laboratory"),e.appendChild(this.renderer.domElement),this.scene=new Ad,this.scene.background=new Xe(658705),this.scene.fog=new dl(658705,8,20),this.camera=new tn(64,1,.03,60),this.camera.position.set(.25,cn+Gc,2.75),this.camera.rotation.order="YXZ",this.camera.rotation.set(-.12,0,0),this.scene.add(this.camera),this._setupEnvironment(),this._setupLights(),this._buildRoom(),this._onResize=()=>this.resize(),this._resizeObserver=new ResizeObserver(this._onResize),this._resizeObserver.observe(e),window.addEventListener("resize",this._onResize),this.resize()}_setupEnvironment(){const e=new $r(this.renderer),t=new Tg;this._envRT=e.fromScene(t,.04),this.scene.environment=this._envRT.texture,"environmentIntensity"in this.scene&&(this.scene.environmentIntensity=.8),t.dispose&&t.dispose(),e.dispose()}_setupLights(){this.scene.add(new Du(10276863,724498,.68));const e=new Oo(16773340,140,18,.82,.6,1.5);e.position.set(1.8,3.1,2.6),e.target.position.set(0,.2,.6),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.bias=-5e-4,e.shadow.camera.near=.4,e.shadow.camera.far=12,this.scene.add(e),this.scene.add(e.target);const t=new Oo(14216447,70,12,.95,.85,1.7);t.position.set(-2.9,2.9,1.9),t.target.position.set(-2.9,0,.8),this.scene.add(t),this.scene.add(t.target);const n=new Oo(6740462,55,12,.8,.65,1.7);n.position.set(-2.2,2.3,-1),n.target.position.set(0,.4,.4),this.scene.add(n),this.scene.add(n.target);const s=new Ls(13625599,10,8,2);s.position.set(.9,1.7,1.6),this.scene.add(s);const a=new Ls(16096779,5,5,2);a.position.set(-1.45,.8,-.35),this.scene.add(a);const o=new Ls(440020,5,5,2);o.position.set(1.6,.9,-.45),this.scene.add(o);const r=new Ls(440020,2.4,3.5,2);r.position.set(.5,-.45,.85),this.scene.add(r)}addCollider(e,t,n,s,a=""){const o={minX:e,maxX:t,minZ:n,maxZ:s,tag:a};return this.colliders.push(o),o}addSurface(e){return e.mesh&&(e.mesh.userData.surface=e),this.surfaces.push(e),e}surfaceById(e){return this.surfaces.find(t=>t.id===e)||null}_buildRoom(){const e=new ze;e.name="lab-room";const t=new Ge({color:856342,roughness:.86,metalness:.08}),n=new ce(new jt(24,24),t);n.rotation.x=-Math.PI/2,n.position.y=cn,n.receiveShadow=!0,e.add(n);const s=new Bu(24,60,1848384,1186337);s.position.y=cn+.005,s.material.transparent=!0,s.material.opacity=.4,e.add(s);const a=new Ge({color:922650,roughness:.88,metalness:.06}),o=Ji-cn,r=cn+o/2,l=new ce(hi(8.5,o,.1),a);l.position.set(0,r,-1.12),l.receiveShadow=!0,e.add(l);const c=new ce(hi(.1,o,5.72),a);c.position.set(-4.2,r,1.74),e.add(c);const d=c.clone();d.position.x=4.2,e.add(d);const f=1.4,u=-1.4,p=cn+2.12,m=new ce(hi(2.1,o,.1),a);m.position.set(-3.15,r,4.5),e.add(m);const v=new ce(hi(4.9,o,.1),a);v.position.set(1.75,r,4.5),e.add(v);const g=new ce(hi(f,Ji-p,.1),a);g.position.set(u,p+(Ji-p)/2,4.5),e.add(g);const h=new ce(new jt(8.5,5.72),new Ge({color:658962,roughness:.95}));h.rotation.x=Math.PI/2,h.position.set(0,Ji,1.74),e.add(h);const y=new Pt({color:16774367});for(const G of[-2.4,0,2.4]){const ee=ae(1.5,.06,.24,_e.deviceBody,G,Ji-.035,1.7);e.add(ee);const me=ae(1.36,.02,.14,y,G,Ji-.075,1.7);e.add(me)}const b=new Ge({color:1712683,roughness:.6,metalness:.4});for(const G of[.25,1,1.75])e.add(ae(8.46,.015,.02,b,0,G,-1.065));for(const G of[-3.2,-2.15,1.9,3.2])e.add(ae(.015,o-.1,.02,b,G,r,-1.065));for(const G of[.2,1.9,3.2])e.add(ae(.02,o-.1,.015,b,-4.145,r,G)),e.add(ae(.02,o-.1,.015,b,4.145,r,G));e.add(ae(7.8,.018,.02,_e.cyanEmissive,0,2.08,-1.06)),e.add(ae(4.6,.012,.02,_e.amberEmissive,-1.4,1.72,-1.06));const x=new ce(new jt(2.7,.42),new Pt({map:tv()}));x.position.set(-.1,1.82,-1.055),e.add(x);const A=new Ge({color:1712683,roughness:.5,metalness:.4}),R=ae(2.2,.04,.24,A,0,1.42,-.98,!0);e.add(R);for(const G of[-.9,.9])e.add(ae(.04,.24,.2,b,G,1.29,-1));const L=[9133302,959977,16096779,1096065,15680580,3718648,16498468,6583435].map(G=>new dn({color:G,roughness:.16,metalness:.05,transmission:.3,thickness:.1,transparent:!0,opacity:.85})),U=new xt(1,1,1,14),E=new xt(.45,.55,.05,12),T=new xt(.52,.52,.028,12);for(let G=0;G<8;G++){const ee=-.86+G*.245,me=.15+G%3*.03,Ie=.042+G%2*.007,Me=new ce(U,L[G]);Me.scale.set(Ie,me,Ie),Me.position.set(ee,1.442+me/2,-.96),Me.castShadow=!0,e.add(Me);const qe=new ce(E,Fe.frost);qe.position.set(ee,1.442+me+.025,-.96),qe.scale.set(Ie/.5,1,Ie/.5),e.add(qe);const St=new ce(T,Fe.black);St.position.set(ee,1.442+me+.064,-.96),St.scale.set(Ie*1.06/.52,1,Ie*1.06/.52),e.add(St)}const N=new Ge({map:Jg(),color:16777215,roughness:.34,metalness:.18,envMapIntensity:.7}),z=new ce(new Hn(2.95,.09,1.4),N);z.position.set(0,-.045,0),z.receiveShadow=!0,z.castShadow=!0,z.userData.benchTop=!0,e.add(z),this.addSurface({id:"bench",kind:"table",label:"Synthesis Workbench",mesh:z,y:0,bounds:{minX:-1.34,maxX:1.34,minZ:-.56,maxZ:.56}});const V=new Ge({color:2831165,roughness:.3,metalness:.9});e.add(ae(2.96,.02,.025,V,0,.004,.705)),e.add(ae(.025,.02,1.41,V,-1.48,.004,0)),e.add(ae(.025,.02,1.41,V,1.48,.004,0)),e.add(ae(2.9,.012,.012,_e.amberEmissive,0,-.062,.712));const Z=new Ge({color:1778218,roughness:.45,metalness:.8});for(const G of[-1.36,1.36])for(const ee of[-.58,.58])e.add(ae(.09,.82,.09,Z,G,-.5,ee));e.add(ae(2.82,.14,1.22,Z,0,-.16,0)),e.add(ae(2.7,.04,.06,Z,0,-.72,.58));for(const G of[-.72,.72])e.add(ae(1.25,.26,.02,new Ge({color:1514788,roughness:.4,metalness:.6}),G,-.32,.615)),e.add(ae(.42,.022,.03,V,G,-.27,.635));this.addCollider(-1.5,1.5,-.72,.72,"synthesis bench");const K=os(yt.retortStand);K.group.position.set(-1.24,0,-.34),K.group.rotation.y=.35,K.group.scale.setScalar(.86),e.add(K.group);const $=ae(1.7,.09,1.4,N,3.2,-.045,0,!0);$.userData.benchTop=!0,e.add($),this.addSurface({id:"analyticalBench",kind:"table",label:"Analytical Bench",mesh:$,y:0,bounds:{minX:2.44,maxX:3.98,minZ:-.58,maxZ:.58}}),e.add(ae(1.72,.02,.025,V,3.2,.004,.705)),e.add(ae(1.72,.012,.012,_e.cyanEmissive,3.2,-.062,.712));for(const G of[2.42,3.98])for(const ee of[-.58,.58])e.add(ae(.08,.82,.08,Z,G,-.5,ee));e.add(ae(1.56,.12,1.2,Z,3.2,-.17,0)),e.add(ae(1.4,.24,.02,new Ge({color:1514788,roughness:.4,metalness:.6}),3.2,-.34,.61)),this.addCollider(2.33,4.07,-.72,.72,"analytical bench");const se=Qg(),j=new Ge({map:se,color:16777215,roughness:.55,metalness:.22,envMapIntensity:.6}),ue=ae(1.55,.09,1.5,j,-3.32,-.045,1.45,!0);ue.userData.benchTop=!0,e.add(ue),this.addSurface({id:"packDesk",kind:"table",label:"Packaging Desk",mesh:ue,y:0,bounds:{minX:-4,maxX:-2.66,minZ:.78,maxZ:2.12}}),e.add(ae(1.57,.02,.025,V,-3.32,.004,2.205)),e.add(ae(1.57,.012,.012,_e.amberEmissive,-3.32,-.062,2.212));for(const G of[-4,-2.64])for(const ee of[.78,2.12])e.add(ae(.08,.82,.08,Z,G,-.5,ee));e.add(ae(1.4,.12,1.34,Z,-3.32,-.17,1.45)),this.addCollider(-4.1,-2.53,.68,2.23,"packaging desk");const ye=ae(.64,.08,.48,N,-1.85,-.04,-.82,!0);ye.userData.benchTop=!0,e.add(ye);for(const G of[-2.14,-1.56])for(const ee of[-1.04,-.6])e.add(ae(.055,.84,.055,Z,G,-.5,ee));e.add(ae(.5,.1,.36,Z,-1.85,-.16,-.82)),this.addCollider(-2.17,-1.53,-1.08,-.56,"terminal desk");const Ae=new Ge({color:1844527,roughness:.5,metalness:.55}),Ve=ae(f-.08,2.08,.06,Ae,u,cn+1.04,4.43);e.add(Ve),e.add(ae(f+.12,.08,.14,V,u,p+.03,4.44)),e.add(ae(.08,2.12,.14,V,u-f/2-.02,cn+1.06,4.44)),e.add(ae(.08,2.12,.14,V,u+f/2+.02,cn+1.06,4.44)),e.add(ae(.24,.045,.05,V,u+.48,cn+1.02,4.39));const et=ae(.55,.5,.02,new Ge({color:726560,roughness:.2,metalness:.4,emissive:402480,emissiveIntensity:.6}),u,cn+1.58,4.4);e.add(et);const st=new ce(new jt(.86,.2),new Pt({map:ti("exit-sign",512,128,(G,ee,me)=>{G.fillStyle="#0c1319",G.fillRect(0,0,ee,me),G.strokeStyle="#f59e0b",G.lineWidth=6,G.strokeRect(4,4,ee-8,me-8),G.fillStyle="#f59e0b",G.font="800 46px Consolas, monospace",G.textAlign="center",G.textBaseline="middle",G.fillText("DELIVERIES · EXIT",ee/2,me/2+2)})}));st.position.set(u,p+.24,4.44),st.rotation.y=Math.PI,e.add(st);const Ze=(G,ee,me,Ie,Me,qe,St,I=Math.PI)=>{const ot=ev(G,ee,me,qe,St);ot.position.set(Ie,cn+.008,Me),ot.rotation.z=I,e.add(ot)};Ze("DELIVERY","UNPACK ARRIVALS","#06b6d4",-1.45,3.7,1.7,.95),Ze("OUTGOING","DROP-OFF PAD","#f59e0b",.65,3.95,1.4,.72),Ze("PACKAGING","LABEL · BOX · SEAL","#f59e0b",-1.95,1.45,.9,1.55,Math.PI/2),Ze("ANALYTICAL","BALANCE · pH · UV-VIS","#06b6d4",3.05,1.18,1.6,.56,-Math.PI/2),Ze("STOCKROOM","GLASSWARE · REAGENTS","#94a3b8",-3.1,.18,1.7,.55,Math.PI/2),this.room=e,this.scene.add(e)}resize(){const e=this.container.clientWidth,t=this.container.clientHeight;e<2||t<2||(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}ndcFromEvent(e){const t=this.renderer.domElement.getBoundingClientRect();return new Le((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1)}start(e){this._onFrame=e;const t=()=>{this._raf=requestAnimationFrame(t);const n=Math.min(.05,this.clock.getDelta()),s=this.clock.elapsedTime;try{this._onFrame&&this._onFrame(n,s)}catch(a){console.error("[CHEMWORKS] frame error",a)}this.renderer.render(this.scene,this.camera)};this._raf=requestAnimationFrame(t)}dispose(){cancelAnimationFrame(this._raf),this._resizeObserver.disconnect(),window.removeEventListener("resize",this._onResize),this.renderer.dispose(),this.renderer.domElement.remove()}}let Vc=0;function jo(){return Vc+=1,`node-${Date.now().toString(36).slice(-4)}-${Vc}`}const iv=new C(0,0,1),Rs={mantle:.14,jack:.46};class sv{constructor(e,t,n={}){this.lab=e,this.game=t,this.hooks=n,this.scene=e.scene,this.root=new ze,this.root.name="apparatus",this.scene.add(this.root),this.nodes=new Map,this.connections=[],this.selectedUid=null,this.portHits=[],this.raycaster=new Ld,this._drag=null,this._emptyDown=null,this._dragPlane=new jn(new C(0,1,0),-.2),this._planeHit=new C,this.boxHelper=new Hu(new Lt,16096779),this.boxHelper.visible=!1,this.boxHelper.material.depthTest=!1,this.boxHelper.material.transparent=!0,this.boxHelper.material.opacity=.85,this.boxHelper.renderOrder=15,this.scene.add(this.boxHelper),this._onPointerDown=this._handlePointerDown.bind(this),this._onPointerMove=this._handlePointerMove.bind(this),this._onPointerUp=this._handlePointerUp.bind(this),this.lab.renderer.domElement.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerup",this._onPointerUp)}createNode(e,t={}){const n=yt[e];if(!n)return null;const s=os(n),a=t.uid||jo(),o=s.group;o.name=a,t.position&&o.position.fromArray(t.position),t.quaternion&&o.quaternion.fromArray(t.quaternion);const r={uid:a,itemId:e,def:n,group:o,ports:s.ports||[],kind:n.kind,capacity:n.capacity||0,contents:s.liquid?t.contents?Va(t.contents):$s():null,mantle:n.kind==="mantle"?{on:!1,power:.7,...t.mantle||{}}:null,burette:n.kind==="burette"?{volume:0}:null,liquid:s.liquid||null,liquidSpec:s.liquidSpec||null,bubbles:s.bubbles||null,glowMat:s.glowMat||null,ledMat:s.ledMat||null,buretteLiquid:s.buretteLiquid||null,assembly:new Set([a]),portRings:[],portHits:[],analysis:null,boiling:!1,condensing:!1};o.traverse(l=>{if(!l.isMesh)return;l.userData.nodeUid=a;const c=l.material===Fe.glass||l.material===Fe.bubble,d=l===r.liquid||l===r.buretteLiquid;l.castShadow=!c&&!d,l.receiveShadow=!1});for(const l of r.ports){const c=new Pt({color:16096779,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1}),d=new ce(new pn(.078,.0075,8,32),c);d.position.copy(l.localPos),d.quaternion.setFromUnitVectors(iv,l.localDir),d.renderOrder=20,d.visible=!1,d.userData.portRing=!0,d.userData.nodeUid=a,o.add(d),r.portRings.push(d);const f=new Pt({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}),u=new ce(new ms(.115,10,8),f);u.position.copy(l.localPos),u.userData.portHit={uid:a,portId:l.id},u.userData.nodeUid=a,u.userData.active=!1,o.add(u),r.portHits.push(u)}return this.nodes.set(a,r),this.root.add(o),this._refreshPortHits(),r.contents&&(r.analysis=it(r.contents)),r}_refreshPortHits(){this.portHits=[];for(const e of this.nodes.values())for(const t of e.portHits)this.portHits.push(t)}clear(){for(const e of this.nodes.values())this.root.remove(e.group);this.nodes.clear(),this.connections=[],this.portHits=[],this.select(null)}loadFromState(e=[],t=[]){this.clear();for(const n of e)this.createNode(n.itemId,{uid:n.uid,position:n.position,quaternion:n.quaternion,contents:n.contents,mantle:n.mantle});for(const n of t){const s=this.nodes.get(n.a.uid),a=this.nodes.get(n.b.uid);if(!s||!a)continue;const o=s.ports.find(l=>l.id===n.a.port),r=a.ports.find(l=>l.id===n.b.port);!o||!r||o.type===r.type||o.size!==r.size||this.connections.push({id:n.id||jo(),a:{...n.a},b:{...n.b}})}this._rebuildAssemblies(),this.updatePortHighlights(),this._refreshPortHits()}serialize(){return{placements:[...this.nodes.values()].map(e=>({uid:e.uid,itemId:e.itemId,position:e.group.position.toArray(),quaternion:e.group.quaternion.toArray(),contents:e.contents?Va(e.contents):null,mantle:e.mantle?{...e.mantle}:null})),connections:this.connections.map(e=>({id:e.id,a:{...e.a},b:{...e.b}}))}}syncToState(e=!0){const t=this.serialize();this.game.state.placements=t.placements,this.game.state.connections=t.connections,e&&this.game.save()}freeSpot(){const e=[[-.2,.12],[.28,-.12],[.66,.2],[.92,-.22],[.06,.36],[-.9,.28],[.5,.36],[-.12,-.3],[.95,.32],[.42,.06]];for(const[t,n]of e){let s=!0;for(const a of this.nodes.values()){if(a.kind==="mantle"||a.kind==="jack")continue;const o=a.group.position.x-t,r=a.group.position.z-n;if(Math.hypot(o,r)<.36){s=!1;break}}if(s)return[t,n]}return[(Math.random()-.5)*1.6,(Math.random()-.5)*.6]}placeFromInventory(e){if(this.game.inventoryQty(e)<1)return this.game.notify("None left in inventory.","amber","INVENTORY"),null;const t=yt[e],[n,s]=this.freeSpot();let a=0;if(t.kind==="vessel"){for(const r of this.nodes.values())if(!(r.kind!=="mantle"&&r.kind!=="jack")&&Math.hypot(r.group.position.x-n,r.group.position.z-s)<.42){a=Rs[r.kind];break}}const o=this.createNode(e,{position:[n,a,s]});return this.game.removeInventory(e,1),this.select(o.uid),this.syncToState(!0),this.game.emit("change"),this.game.notify(`${t.name} placed on the bench.`,"cyan","BENCH"),o}removeNode(e,{returnToInventory:t=!0,commit:n=!0}={}){const s=this.nodes.get(e);if(!s)return;const a=s.contents&&s.contents.volume>.5,o=a?s.contents.volume:0;this.connections=this.connections.filter(r=>r.a.uid!==e&&r.b.uid!==e),this.root.remove(s.group),this.nodes.delete(e),t&&this.game.addInventory(s.itemId,1),this.selectedUid===e&&this.select(null),this._rebuildAssemblies(),this.updatePortHighlights(),this._refreshPortHits(),a&&this.game.notify(`${o.toFixed(0)} mL of liquid was discarded with the glassware.`,"amber","BENCH"),n&&(this.syncToState(!0),this.game.emit("change"))}getSelected(){return this.selectedUid&&this.nodes.get(this.selectedUid)||null}portWorldPos(e,t){return t.localPos.clone().applyQuaternion(e.group.quaternion).add(e.group.position)}portWorldDir(e,t){return t.localDir.clone().applyQuaternion(e.group.quaternion).normalize()}isPortConnected(e,t){return this.connections.some(n=>n.a.uid===e&&n.a.port===t||n.b.uid===e&&n.b.port===t)}compatiblePorts(e,t){return e.type!==t.type&&e.size===t.size}canConnect(e,t,n,s){return!e||!n||e.uid===n.uid||this.isPortConnected(e.uid,t.id)||this.isPortConnected(n.uid,s.id)||!this.compatiblePorts(t,s)?!1:!e.assembly.has(n.uid)}_supportRank(e){if(!e)return 0;let t=0;for(const n of e.assembly){const s=this.nodes.get(n);if(!(!s||s.kind!=="vessel"))for(const a of this.nodes.values()){if(a.kind!=="mantle"&&a.kind!=="jack")continue;const o=a.group.position.x-s.group.position.x,r=a.group.position.z-s.group.position.z;if(Math.hypot(o,r)>.42)continue;const l=Rs[a.kind];Math.abs(s.group.position.y-l)<.06&&(t=Math.max(t,a.kind==="mantle"?2:1))}}return t}connect(e,t,n,s,{commit:a=!0}={}){let o=this.nodes.get(e),r=this.nodes.get(n),l=o?.ports.find(y=>y.id===t),c=r?.ports.find(y=>y.id===s);if(!o||!r||!l||!c||!this.canConnect(o,l,r,c))return null;this._supportRank(r)>this._supportRank(o)&&([o,r]=[r,o],[l,c]=[c,l]);const d=this.portWorldPos(o,l),f=this.portWorldDir(o,l),u=this.portWorldPos(r,c),p=this.portWorldDir(r,c),m=f.clone().negate(),v=new Tn().setFromUnitVectors(p,m),g=d.clone().sub(u).addScaledVector(f,-.02);for(const y of[...r.assembly]){const b=this.nodes.get(y);if(!b)continue;const x=b.group.position.clone().sub(u).applyQuaternion(v);b.group.position.copy(u).add(x).add(g),b.group.quaternion.premultiply(v)}const h={id:jo(),a:{uid:o.uid,port:l.id},b:{uid:r.uid,port:c.id}};return this.connections.push(h),this._rebuildAssemblies(),this.updatePortHighlights(),this._refreshPortHits(),a&&(this.syncToState(!0),this.game.emit("change"),this.game.notify(`${o.def.name} snapped to ${r.def.name}.`,"cyan","JOINT")),this.hooks.onChange&&this.hooks.onChange(),h}disconnect(e,{commit:t=!0}={}){const n=this.connections.findIndex(s=>s.id===e);n<0||(this.connections.splice(n,1),this._rebuildAssemblies(),this.updatePortHighlights(),this._refreshPortHits(),t&&(this.syncToState(!0),this.game.emit("change")),this.hooks.onChange&&this.hooks.onChange())}disconnectNode(e,{commit:t=!0}={}){const n=this.connections.length;this.connections=this.connections.filter(s=>s.a.uid!==e&&s.b.uid!==e),this.connections.length!==n&&(this._rebuildAssemblies(),this.updatePortHighlights(),this._refreshPortHits(),t&&(this.syncToState(!0),this.game.emit("change")),this.hooks.onChange&&this.hooks.onChange())}_rebuildAssemblies(){const e=new Map,t=s=>{for(;e.get(s)!==s;)e.set(s,e.get(e.get(s))),s=e.get(s);return s};for(const s of this.nodes.keys())e.set(s,s);for(const s of this.connections){if(!this.nodes.has(s.a.uid)||!this.nodes.has(s.b.uid))continue;const a=t(s.a.uid),o=t(s.b.uid);a!==o&&e.set(a,o)}const n=new Map;for(const s of this.nodes.keys()){const a=t(s);n.has(a)||n.set(a,new Set),n.get(a).add(s)}for(const s of this.nodes.values())s.assembly=n.get(t(s.uid))||new Set([s.uid])}updatePortHighlights(){const e=this.getSelected();for(const t of this.nodes.values())for(let n=0;n<t.ports.length;n++){const s=t.ports[n],a=t.portRings[n],o=t.portHits[n];let r=!1,l=16096779;e&&!this.isPortConnected(t.uid,s.id)&&(t.uid===e.uid?r=!0:e.ports.some(c=>this.canConnect(e,c,t,s))&&(r=!0,l=440020)),a.visible=r,a.material.color.setHex(l),o.userData.active=r}}select(e){e&&!this.nodes.has(e)&&(e=null),this.selectedUid=e||null,this.updatePortHighlights();const t=this.getSelected();t?(this.boxHelper.setFromObject(t.group),this.boxHelper.visible=!0):this.boxHelper.visible=!1,this.hooks.onSelect&&this.hooks.onSelect(t)}_activePortHit(e){this.raycaster.setFromCamera(e,this.lab.camera);const t=this.raycaster.intersectObjects(this.portHits,!1);for(const n of t)if(n.object.userData.active)return n.object.userData.portHit;return null}_nodeHit(e){this.raycaster.setFromCamera(e,this.lab.camera);const t=this.raycaster.intersectObjects(this.root.children,!0);for(const n of t){const s=n.object.userData;if(!(!s||!s.nodeUid)&&!(s.portRing||s.portHit))return this.nodes.get(s.nodeUid)||null}return null}_handlePortClick(e,t){const n=this.nodes.get(e),s=n?.ports.find(l=>l.id===t);if(!n||!s||this.isPortConnected(e,t))return;const a=this.getSelected();if(!a){this.select(e);return}if(a.uid===e)return;const o=a.ports.filter(l=>this.canConnect(a,l,n,s));if(!o.length){const l=a.ports.find(c=>!this.isPortConnected(a.uid,c.id));l&&!this.compatiblePorts(l,s)?this.game.notify(`Incompatible joints: ${a.def.name} offers ${l.size} ${l.type}; ${n.def.name} has ${s.size} ${s.type}. Cone must meet socket of the same size.`,"amber","JOINT MISMATCH"):this.game.notify("Those parts cannot be joined.","amber","JOINT MISMATCH");return}const r=this.portWorldPos(n,s);o.sort((l,c)=>this.portWorldPos(a,l).distanceTo(r)-this.portWorldPos(a,c).distanceTo(r)),this.connect(a.uid,o[0].id,e,t)}_handlePointerDown(e){if(e.button!==0||this.lab.fp?.blocksApparatus?.())return;const t=this.lab.ndcFromEvent(e),n=this._activePortHit(t);if(n){e.preventDefault(),this._handlePortClick(n.uid,n.portId);return}const s=this._nodeHit(t);if(s){this.lab.controls.enabled=!1;const a=this._dragMembers(s);this._drag={uid:s.uid,startX:e.clientX,startY:e.clientY,moved:!1,startPoint:this._planePoint(t),origins:new Map([...a].map(o=>[o,this.nodes.get(o).group.position.clone()]))},this.lab.renderer.domElement.style.cursor="grabbing"}else this._emptyDown={x:e.clientX,y:e.clientY}}_planePoint(e){this.raycaster.setFromCamera(e,this.lab.camera);const t=this.raycaster.ray.intersectPlane(this._dragPlane,this._planeHit);return t?t.clone():null}_handlePointerMove(e){if(this.lab.fp?.blocksApparatus?.())return;const t=this._drag;if(!t)return;const n=e.clientX-t.startX,s=e.clientY-t.startY;if(!t.moved){if(Math.hypot(n,s)<4)return;t.moved=!0,t.startPoint=this._planePoint(this.lab.ndcFromEvent(e))}if(!t.startPoint)return;const a=this._planePoint(this.lab.ndcFromEvent(e));if(!a)return;const o=a.clone().sub(t.startPoint);let r=1/0,l=-1/0,c=1/0,d=-1/0;for(const[f,u]of t.origins)this.nodes.get(f)&&(r=Math.min(r,u.x),l=Math.max(l,u.x),c=Math.min(c,u.z),d=Math.max(d,u.z));r+o.x<-1.22&&(o.x=-1.22-r),l+o.x>1.22&&(o.x=1.22-l),c+o.z<-.48&&(o.z=-.48-c),d+o.z>.56&&(o.z=.56-d);for(const[f,u]of t.origins){const p=this.nodes.get(f);p&&p.group.position.set(u.x+o.x,u.y,u.z+o.z)}this.selectedUid&&this.boxHelper.setFromObject(this.getSelected().group)}_handlePointerUp(e){if(this.lab.fp?.isLocked){this._drag=null,this._emptyDown=null;return}if(this._drag){const t=this._drag;this._drag=null,this.lab.controls.enabled=!0,this.lab.renderer.domElement.style.cursor="",t.moved?(this._settleAssembly(t.uid),this.syncToState(!0),this.game.emit("change")):this.select(t.uid);return}if(this._emptyDown){const t=Math.hypot(e.clientX-this._emptyDown.x,e.clientY-this._emptyDown.y);this._emptyDown=null,t<4&&this.selectedUid&&this.select(null)}}_dragMembers(e){const t=new Set(e.assembly);let n=!0;for(;n;){n=!1;for(const s of[...t]){const a=this.nodes.get(s);if(a){if(a.kind==="vessel"){const o=this._supportUnder(a);o&&!t.has(o.uid)&&(t.add(o.uid),n=!0)}else if(a.kind==="mantle"||a.kind==="jack"){for(const o of this.nodes.values())if(!(o.kind!=="vessel"||t.has(o.uid)||!this._vesselSeatedOn(o,a))){for(const r of o.assembly)t.add(r);n=!0}}}}}return t}_vesselSeatedOn(e,t){const n=t.group.position.x-e.group.position.x,s=t.group.position.z-e.group.position.z,a=e.group.position.y-t.group.position.y;return Math.hypot(n,s)<.42&&Math.abs(a-Rs[t.kind])<.05}_supportUnder(e){for(const t of this.nodes.values())if(!(t.kind!=="mantle"&&t.kind!=="jack")&&this._vesselSeatedOn(e,t))return t;return null}_settleAssembly(e){const t=this.nodes.get(e);if(!t)return;const n=[...t.assembly].map(o=>this.nodes.get(o)).filter(Boolean),s=n.filter(o=>o.kind==="vessel");if(!s.length){(t.kind==="mantle"||t.kind==="jack"||t.kind==="decor")&&(t.group.position.y=0);return}if(t.assembly.size===1&&t.kind==="vessel"){let o=!1;for(const r of this.nodes.values()){if(r.kind!=="mantle"&&r.kind!=="jack")continue;const l=r.group.position.x-t.group.position.x,c=r.group.position.z-t.group.position.z;if(Math.hypot(l,c)<.34){t.group.position.set(r.group.position.x,r.group.position.y+Rs[r.kind],r.group.position.z),o=!0;break}}o||(t.group.position.y=0);return}if(s.some(o=>this._supportUnder(o)))return;const a=Math.min(...s.map(o=>o.group.position.y));if(a>.001)for(const o of n)o.group.position.y-=a}vesselOnMantle(e){for(const t of this.nodes.values()){if(t.kind!=="vessel")continue;const n=e.group.position.x-t.group.position.x,s=e.group.position.z-t.group.position.z,a=t.group.position.y-e.group.position.y;if(Math.hypot(n,s)<.42&&a>.02&&a<.45)return t}return null}jackUnder(e){for(const t of this.nodes.values()){if(t.kind!=="jack")continue;const n=t.group.position.x-e.group.position.x,s=t.group.position.z-e.group.position.z;if(Math.hypot(n,s)<.42&&Math.abs(e.group.position.y-Rs.jack)<.08)return t}return null}tick(e,t){for(const s of this.nodes.values()){if(s.kind==="vessel"){if(Bg(s),s.bubbles){const a=!!s.boiling&&s.contents&&s.contents.volume>1;if(s.bubbles.group.visible=a,a){const o=s.bubbles.region;for(const r of s.bubbles.spheres){const l=r.userData,c=(t*l.speed+l.phase)%1,d=o.y0+c*(o.y1-o.y0),f=.25+.75*Math.sin(Math.PI*Math.min(1,c*1.15)),u=l.seed*Math.PI*2;r.position.set(Math.cos(u)*o.radius*f*Math.abs(l.ox),d,Math.sin(u)*o.radius*f*Math.abs(l.oz));const p=l.r*(1-c*.25);r.scale.setScalar(p)}}}}else if(s.kind==="mantle"&&s.glowMat){const a=s.mantle?.on,o=s.mantle?.power??.7,r=a?.9+.1*Math.sin(t*7+s.group.position.x*9):0;s.glowMat.emissiveIntensity=a?(.35+o*1.5)*r:.04,s.glowMat.color.setHex(a?5909509:2758152),s.ledMat&&(s.ledMat.emissiveIntensity=a?2.2:.05)}else if(s.kind==="burette"&&s.buretteLiquid){const o=.72*((s.burette?.volume||0)/50);s.buretteLiquid.visible=o>.004,s.buretteLiquid.scale.y=Math.max(.001,o),s.buretteLiquid.position.y=.3+o/2}for(const a of s.portRings)a.visible&&(a.material.opacity=.62+.38*Math.sin(t*6))}const n=this.getSelected();n?(this.boxHelper.visible=!0,this.boxHelper.setFromObject(n.group)):this.boxHelper.visible=!1}dispose(){this.lab.renderer.domElement.removeEventListener("pointerdown",this._onPointerDown),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp)}}const ct=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),kt=i=>Number(i||0).toFixed(1),Ln=i=>Number(i||0).toFixed(2),Kn=i=>Number(i||0).toFixed(3),av=i=>Number(i||0).toFixed(0);function Wc(i){const e=i.analysis||it(i.contents);return e?e.productKey==="ethanol"?{name:"Ethanol / water",detail:`${kt(e.purity)}% v/v`}:e.productKey==="cuso4"?{name:"Copper(II) sulfate",detail:`${Kn(e.cuso4Conc)} M`}:e.productKey==="hcl"?{name:"Hydrochloric acid",detail:`${Kn(e.hclConc)} M`}:e.productKey==="naoh"?{name:"Sodium hydroxide",detail:`${Kn(e.naohConc)} M`}:e.productKey==="nacl"?{name:"Sodium chloride (aq)",detail:"pH "+Ln(e.pH)}:e.productKey==="water"?{name:"Distilled water",detail:"pH 7.00"}:{name:"Empty",detail:""}:{name:"Empty",detail:""}}function $c(i){switch(i.kind){case"vessel":return i.def.role==="receiver"?"RECEIVER":"VESSEL";case"stillHead":return"STILL HEAD";case"condenser":return"CONDENSER";case"column":return"COLUMN";case"mantle":return"HEATER";case"burette":return"TITRANT";case"stopper":return"STOPPER";default:return i.kind.toUpperCase()}}class ov{constructor(e){this.ctx=e,this.el=document.getElementById("bench-panel"),this.hudStatus=document.getElementById("hud-status"),this.hudDot=document.querySelector("#bench-hud .dot"),this.refs={},this.signature="",this.tutSignature="",this._tutTimer=0,this._compKey="",this._bind(),this.refresh(!0)}_bind(){this.el.addEventListener("click",e=>{const t=e.target.closest("[data-action]");if(!t)return;const{game:n,apparatus:s,sim:a}=this.ctx,o=t.dataset.action,r=s.getSelected();if(o==="select")s.select(t.dataset.uid);else if(o==="place")s.placeFromInventory(t.dataset.item);else if(o==="empty"&&r?.contents){const l=Qd(r.contents);r.analysis=it(r.contents),n.notify(`${l.toFixed(0)} mL emptied to the waste carboy.`,"amber","BENCH"),s.syncToState(!0),n.commit()}else if(o==="remove"&&r)s.removeNode(r.uid);else if(o==="disconnect-all"&&r)s.disconnectNode(r.uid);else if(o==="disconnect")s.disconnect(t.dataset.conn);else if(o==="heater-toggle"&&r?.mantle)r.mantle.on=!r.mantle.on,s.syncToState(!0),n.commit(),r.mantle.on&&(s.vesselOnMantle(r)?n.notify(`Mantle ON at ${Math.round(r.mantle.power*100)}% power.`,"amber","HEATING"):n.notify("Mantle ON — place a flask in the nest.","amber","HEATING"));else if(o==="burette-fill"&&r)a.fillBurette(r);else if(o==="titrate"&&r){const l=this._vesselNearBurette(r);l?a.titrate(r,l,Number(t.dataset.ml)):n.notify("Place a beaker or flask within reach of the burette tip.","amber","TITRATION")}else o==="tutorial-toggle"&&(n.state.tutorialDismissed=!n.state.tutorialDismissed,n.save(),this.refresh(!0))}),this.el.addEventListener("input",e=>{const t=e.target;if(t.dataset.ref==="power"){const n=this.ctx.apparatus.getSelected();if(!n?.mantle)return;n.mantle.power=Number(t.value)/100;const s=this.el.querySelector('[data-ref="power-label"]');s&&(s.textContent=`${Math.round(n.mantle.power*100)}%`)}}),this.el.addEventListener("change",e=>{e.target.dataset.ref==="power"&&(this.ctx.apparatus.syncToState(!0),this.ctx.game.emit("change"))})}_vesselNearBurette(e){let t=null,n=1/0;for(const s of this.ctx.apparatus.nodes.values()){if(s.kind!=="vessel")continue;const a=Math.hypot(s.group.position.x-e.group.position.x,s.group.position.z-e.group.position.z);a<.78&&a<n&&(t=s,n=a)}return t}_signature(){const{apparatus:e,game:t}=this.ctx,n=e.getSelected(),s=[...e.nodes.values()].map(r=>r.uid+(r.mantle?.on?"1":"0")).join(","),a=e.connections.map(r=>r.id).join(","),o=t.state.inventory.map(r=>r.itemId+":"+r.qty).join(",");return[n?.uid||"-",s,a,o,t.state.tutorialDismissed?"1":"0"].join("|")}refresh(e=!1){const t=this._signature();!e&&t===this.signature||(this.signature=t,this._compKey="",this._render())}_render(){const{apparatus:e,game:t}=this.ctx,n=e.getSelected(),s=[],a=[...e.nodes.values()];s.push(`<div class="panel-block">
      <div class="panel-head"><span class="panel-title">APPARATUS ON BENCH</span><span class="mono tiny dim">${a.length} pcs</span></div>
      <div class="panel-body tight">
        ${a.length?`<div class="col" style="gap:4px">${a.map(r=>{const l=n&&n.uid===r.uid,c=r.analysis,d=r.kind==="vessel"?c&&c.volume>.3?`${av(c.volume)} mL · ${kt(c.temp)}°C`:"empty":r.kind==="mantle"?r.mantle?.on?"ON":"off":r.kind==="burette"?`${kt(r.burette?.volume||0)} mL`:"";return`<button class="btn small block" data-action="select" data-uid="${ct(r.uid)}" style="justify-content:space-between;${l?"border-color:var(--amber);background:var(--amber-soft);color:var(--amber)":""}">
            <span style="overflow:hidden;text-overflow:ellipsis">${ct(r.def.name)}</span><span class="tiny dim">${ct(d)}</span>
          </button>`}).join("")}</div>`:'<div class="empty-note">Nothing on the bench yet. Place equipment from your inventory below.</div>'}
      </div>
    </div>`);const o=t.state.inventory.filter(r=>{const l=yt[r.itemId];return l&&["glassware","hardware"].includes(l.category)&&r.qty>0});o.length&&s.push(`<div class="panel-block">
        <div class="panel-head"><span class="panel-title">PLACE FROM INVENTORY</span></div>
        <div class="panel-body tight"><div class="btn-row">${o.map(r=>{const l=yt[r.itemId];return`<button class="btn small" data-action="place" data-item="${ct(r.itemId)}" title="${ct(l.nameCs)}">+ ${ct(l.name.replace(/,.*/,""))} ×${r.qty}</button>`}).join("")}</div></div>
      </div>`),n?n.kind==="vessel"?s.push(this._vesselHTML(n)):n.kind==="mantle"?s.push(this._mantleHTML(n)):n.kind==="burette"?s.push(this._buretteHTML(n)):s.push(this._partHTML(n)):s.push(`<div class="panel-block"><div class="panel-head"><span class="panel-title">SELECTION</span></div>
        <div class="panel-body"><div class="small muted" style="line-height:1.6">Click a piece of glassware to select it. Its free NS joints light up <span class="amber">amber</span>; compatible ports on other pieces light up <span class="cyan">cyan</span>. Click a cyan port to snap the joint.</div></div></div>`),e.connections.length&&s.push(`<div class="panel-block">
        <div class="panel-head"><span class="panel-title">SNAPPED JOINTS</span><span class="mono tiny dim">${e.connections.length}</span></div>
        <div class="panel-body tight"><div class="col" style="gap:5px">${e.connections.map(r=>{const l=e.nodes.get(r.a.uid),c=e.nodes.get(r.b.uid),d=l?.ports.find(f=>f.id===r.a.port);return`<div class="row" style="gap:6px">
            <span class="mono tiny muted" style="flex:1;line-height:1.35">${ct(l?.def.name||"?")} <span class="cyan">${ct(d?.size||"")}</span> ↔ ${ct(c?.def.name||"?")}</span>
            <button class="btn tiny danger" data-action="disconnect" data-conn="${ct(r.id)}">UNSNAP</button>
          </div>`}).join("")}</div></div>
      </div>`),s.push('<div class="tutorial" id="tutorial-block"></div>'),this.el.innerHTML=s.join(""),this._cacheRefs(),this._tutTimer=999}_vesselHTML(e){const t=e.analysis||it(e.contents),n=Wc(e),s=t.productKey==="ethanol"?"PURITY":["hcl","cuso4","naoh"].includes(t.productKey)?"CONC.":"SALT",a=t.productKey==="ethanol"?`${kt(t.purity)}<small>% v/v</small>`:t.productKey==="cuso4"?`${Kn(t.cuso4Conc)}<small>M</small>`:t.productKey==="hcl"?`${Kn(t.hclConc)}<small>M</small>`:t.productKey==="naoh"?`${Kn(t.naohConc)}<small>M</small>`:`${kt(t.salt*1e3)}<small>mmol</small>`;return`<div class="panel-block">
      <div class="panel-head"><span class="panel-title">SELECTED VESSEL</span><span class="sel-tag ${e.def.role==="receiver"?"":"amber"}">${ct($c(e))}</span></div>
      <div class="panel-body">
        <div class="sel-title">${ct(e.def.name)}</div>
        <div class="sel-cs">${ct(e.def.nameCs)}</div>
        <div class="row" style="margin-top:9px;gap:5px;flex-wrap:wrap">
          ${e.def.joints?.length?e.def.joints.map(o=>`<span class="spec joint">${ct(o)}</span>`).join(""):'<span class="spec">open vessel</span>'}
          <span class="spec">cap. ${e.capacity} mL</span>
        </div>
        <div class="readout-grid" style="margin-top:11px">
          <div class="readout"><div class="rl">TEMPERATURE</div><div class="rv amber" data-ref="temp">${kt(t.temp)}<small>°C</small></div></div>
          <div class="readout"><div class="rl">VOLUME</div><div class="rv" data-ref="volume">${kt(t.volume)}<small>mL</small></div></div>
          <div class="readout"><div class="rl">pH</div><div class="rv cyan" data-ref="ph">${Ln(t.pH)}</div></div>
          <div class="readout"><div class="rl">${s}</div><div class="rv" data-ref="fourth">${a}</div></div>
        </div>
        <div class="meter"><i data-ref="fill" style="width:${Math.min(100,t.volume/e.capacity*100)}%"></i></div>
        <div class="row" style="justify-content:space-between;margin-top:6px">
          <span class="mono tiny dim" data-ref="product">${ct(n.name)} ${n.detail?"· "+ct(n.detail):""}</span>
          <span class="mono tiny" data-ref="pressure" style="color:var(--red)"></span>
        </div>
        <div style="margin-top:10px" data-ref="composition"></div>
        <div class="btn-row" style="margin-top:11px">
          <button class="btn small danger" data-action="empty" data-ref="empty-btn">EMPTY TO WASTE</button>
          <button class="btn small" data-action="remove">REMOVE TO INVENTORY</button>
        </div>
        <div class="mono tiny dim" style="margin-top:9px;line-height:1.5" data-ref="vessel-hint"></div>
      </div>
    </div>`}_mantleHTML(e){const t=this.ctx.apparatus.vesselOnMantle(e),n=Math.round((e.mantle?.power??.7)*100);return`<div class="panel-block">
      <div class="panel-head"><span class="panel-title">HEATING MANTLE</span><span class="sel-tag ${e.mantle?.on?"amber":""}" data-ref="heater-state">${e.mantle?.on?"ON":"OFF"}</span></div>
      <div class="panel-body">
        <div class="sel-title">${ct(e.def.name)}</div>
        <div class="sel-cs">${ct(e.def.nameCs)}</div>
        <div class="readout-grid" style="margin-top:11px">
          <div class="readout"><div class="rl">POWER</div><div class="rv amber" data-ref="power-label">${n}<small>%</small></div></div>
          <div class="readout"><div class="rl">VESSEL IN NEST</div><div class="rv" style="font-size:12px;line-height:1.35" data-ref="mantle-vessel">${t?ct(t.def.name.split(",")[0]):"—"}</div></div>
        </div>
        <div style="margin-top:12px">
          <label class="field">POWER DIAL <span class="dim">(target ≈ ${Math.round(22+150*(e.mantle?.power??.7))} °C)</span></label>
          <input type="range" min="0" max="100" step="5" value="${n}" data-ref="power" style="margin-top:8px" />
        </div>
        <div class="btn-row" style="margin-top:12px">
          <button class="btn ${e.mantle?.on?"danger":"primary"} small" data-action="heater-toggle" data-ref="heater-btn">${e.mantle?.on?"■ HEATER OFF":"▶ HEATER ON"}</button>
          <button class="btn small" data-action="remove">REMOVE</button>
        </div>
        <div class="mono tiny dim" style="margin-top:10px;line-height:1.55">A flask seated in the nest is heated automatically. 75% boils water; lower power is safer for ethanol. Never heat a stoppered flask.</div>
      </div>
    </div>`}_buretteHTML(e){const t=this._vesselNearBurette(e),n=e.burette?.volume||0;return`<div class="panel-block">
      <div class="panel-head"><span class="panel-title">BURETTE · TITRATION</span><span class="sel-tag">0.1 mL</span></div>
      <div class="panel-body">
        <div class="sel-title">${ct(e.def.name)}</div>
        <div class="sel-cs">${ct(e.def.nameCs)}</div>
        <div class="readout-grid" style="margin-top:11px">
          <div class="readout"><div class="rl">TITRANT (1.0 M NaOH)</div><div class="rv cyan" data-ref="burette-vol">${kt(n)}<small>mL</small></div></div>
          <div class="readout"><div class="rl">VESSEL IN REACH</div><div class="rv" style="font-size:12px;line-height:1.35" data-ref="burette-vessel">${t?ct(t.def.name.split(",")[0]):"—"}</div></div>
        </div>
        <div class="btn-row" style="margin-top:11px">
          <button class="btn cyan small" data-action="titrate" data-ml="0.5" data-ref="titrate-btn">+0.5 mL</button>
          <button class="btn cyan small" data-action="titrate" data-ml="1" data-ref="titrate-btn">+1.0 mL</button>
          <button class="btn cyan small" data-action="titrate" data-ml="2" data-ref="titrate-btn">+2.0 mL</button>
        </div>
        <div class="btn-row" style="margin-top:8px">
          <button class="btn small" data-action="burette-fill" data-ref="fill-btn">FILL FROM NaOH STOCK (50 mL)</button>
          <button class="btn small" data-action="remove">REMOVE</button>
        </div>
        <div class="mono tiny dim" style="margin-top:10px;line-height:1.55">Each 1.0 mL delivers 0.001 mol NaOH. Place the burette next to a beaker or flask and select the burette to titrate. Watch pH on the vessel — or add phenolphthalein for a pink endpoint.</div>
      </div>
    </div>`}_partHTML(e){const t=e.def.joints?.length?e.def.joints.map(n=>`<span class="spec joint">${ct(n)}</span>`).join(""):'<span class="spec">no joints</span>';return`<div class="panel-block">
      <div class="panel-head"><span class="panel-title">SELECTED PART</span><span class="sel-tag">${ct($c(e))}</span></div>
      <div class="panel-body">
        <div class="sel-title">${ct(e.def.name)}</div>
        <div class="sel-cs">${ct(e.def.nameCs)}</div>
        <div class="row" style="margin-top:9px;gap:5px;flex-wrap:wrap">${t}</div>
        <div class="small muted" style="margin-top:10px;line-height:1.55">${ct(e.def.desc)}</div>
        <div class="btn-row" style="margin-top:12px">
          <button class="btn small danger" data-action="remove">REMOVE TO INVENTORY</button>
          ${e.ports.length?'<button class="btn small" data-action="disconnect-all">UNSNAP ALL JOINTS</button>':""}
        </div>
      </div>
    </div>`}_cacheRefs(){const e=t=>this.el.querySelector(`[data-ref="${t}"]`);this.refs={temp:e("temp"),volume:e("volume"),ph:e("ph"),fourth:e("fourth"),fill:e("fill"),product:e("product"),pressure:e("pressure"),composition:e("composition"),vesselHint:e("vessel-hint"),emptyBtn:e("empty-btn"),powerLabel:e("power-label"),power:e("power"),heaterState:e("heater-state"),heaterBtn:e("heater-btn"),mantleVessel:e("mantle-vessel"),buretteVol:e("burette-vol"),buretteVessel:e("burette-vessel"),titrateBtns:[...this.el.querySelectorAll('[data-ref="titrate-btn"]')],fillBtn:e("fill-btn"),tutorial:document.getElementById("tutorial-block")}}update(e){const{apparatus:t,sim:n,game:s}=this.ctx,a=t.getSelected(),o=this.refs;if(a&&a.kind==="vessel"&&a.contents&&o.temp){const r=a.analysis=it(a.contents);o.temp.innerHTML=`${kt(r.temp)}<small>°C</small>`,o.volume.innerHTML=`${kt(r.volume)}<small>mL</small>`,o.ph.textContent=Ln(r.pH),o.ph.className="rv "+(r.pH<4?"red":r.pH>10?"amber":"cyan"),r.productKey==="ethanol"?o.fourth.innerHTML=`${kt(r.purity)}<small>% v/v</small>`:r.productKey==="cuso4"?o.fourth.innerHTML=`${Kn(r.cuso4Conc)}<small>M</small>`:r.productKey==="hcl"?o.fourth.innerHTML=`${Kn(r.hclConc)}<small>M</small>`:r.productKey==="naoh"?o.fourth.innerHTML=`${Kn(r.naohConc)}<small>M</small>`:o.fourth.innerHTML=`${kt(r.salt*1e3)}<small>mmol</small>`,o.fill.style.width=`${Math.min(100,r.volume/a.capacity*100)}%`;const l=Wc(a);o.product.textContent=`${l.name}${l.detail?" · "+l.detail:""}`,o.pressure.textContent=r.pressure>.05?`⚠ ${Ln(r.pressure)} bar`:"",o.pressure.style.color=r.pressure>.5?"var(--red)":"var(--amber)",o.emptyBtn.disabled=r.volume<=.01;const c=[Math.round(r.volume),Math.round(a.contents.ethanol),Math.round(a.contents.water),Math.round(a.contents.hcl*1e5),Math.round(a.contents.naoh*1e5),Math.round(a.contents.cuso4*1e5),Math.round(a.contents.salt*1e5),a.contents.indicator?1:0].join(",");if(c!==this._compKey){this._compKey=c;const u=a.contents,p=[];u.ethanol>.05&&p.push(`<div class="analysis-line"><span>Ethanol</span><b>${kt(u.ethanol)} mL</b></div>`),u.water>.05&&p.push(`<div class="analysis-line"><span>Water</span><b>${kt(u.water)} mL</b></div>`),u.hcl>1e-7&&p.push(`<div class="analysis-line"><span>HCl</span><b>${Ln(u.hcl*1e3)} mmol</b></div>`),u.naoh>1e-7&&p.push(`<div class="analysis-line"><span>NaOH</span><b>${Ln(u.naoh*1e3)} mmol</b></div>`),u.cuso4>1e-7&&p.push(`<div class="analysis-line"><span>CuSO₄</span><b>${Ln(u.cuso4*1e3)} mmol</b></div>`),u.salt>1e-7&&p.push(`<div class="analysis-line"><span>NaCl (formed)</span><b>${Ln(u.salt*1e3)} mmol</b></div>`),u.indicator&&p.push(`<div class="analysis-line"><span>Phenolphthalein</span><b>${r.pH>8.2?"pink":"colourless"}</b></div>`),p.push(`<div class="analysis-line"><span>Boiling point</span><b>${kt(r.boilingPoint)} °C</b></div>`),o.composition.innerHTML=p.join("")}const d=n.mantleUnder(a);let f="";a.boiling?f="● BOILING — vapour is travelling to the receiver.":d&&d.mantle.on?f=`Heating at ${Math.round(d.mantle.power*100)}% power.`:d?f="Seated on a mantle. Select the mantle to switch the heater on.":f="Not on a mantle. Drag it onto the heating mantle to heat.",r.pressure>.5&&(f="⚠ SEALED VESSEL — pressure rising! Remove the stopper or open a port."),o.vesselHint.textContent=f,o.vesselHint.style.color=r.pressure>.5||a.boiling?"var(--amber)":""}if(a&&a.kind==="mantle"){const r=t.vesselOnMantle(a),l=Math.round((a.mantle?.power??.7)*100);o.powerLabel&&(o.powerLabel.innerHTML=`${l}<small>%</small>`),o.heaterState&&(o.heaterState.textContent=a.mantle?.on?"ON":"OFF",o.heaterState.className="sel-tag "+(a.mantle?.on?"amber":"")),o.heaterBtn&&(o.heaterBtn.textContent=a.mantle?.on?"■ HEATER OFF":"▶ HEATER ON",o.heaterBtn.className="btn small "+(a.mantle?.on?"danger":"primary")),o.mantleVessel&&(o.mantleVessel.textContent=r?`${r.def.name.split(",")[0]} · ${kt(r.contents.temp)} °C`:"—")}if(a&&a.kind==="burette"){const r=this._vesselNearBurette(a),l=a.burette?.volume||0;o.buretteVol&&(o.buretteVol.innerHTML=`${kt(l)}<small>mL</small>`),o.buretteVessel&&(o.buretteVessel.textContent=r?`${r.def.name.split(",")[0]} · pH ${Ln(r.analysis?.pH??7)}`:"—");for(const c of o.titrateBtns)c.disabled=!r||l<=0;o.fillBtn&&(o.fillBtn.disabled=l>1||s.inventoryQty("naoh1m")<50)}if(this._tutTimer+=e,this._tutTimer>.4&&o.tutorial){this._tutTimer=0;const r=this.ctx.getTutorialSteps(),l=r.map(c=>(c.done?"1":"0")+c.label).join("|")+(s.state.tutorialDismissed?"D":"");l!==this.tutSignature&&(this.tutSignature=l,this._renderTutorial(r))}if(this.hudStatus){let r="BENCH IDLE",l="dot";const c=[...t.nodes.values()].filter(p=>p.kind==="vessel"),d=c.find(p=>(p.contents?.pressure||0)>.5),f=c.find(p=>p.boiling),u=[...t.nodes.values()].find(p=>p.kind==="mantle"&&p.mantle?.on);d?(r=`OVERPRESSURE · ${Ln(d.contents.pressure)} bar`,l="dot amber"):f?(r=`DISTILLING · ${kt(f.contents.temp)} °C`,l="dot amber"):u?(r=`HEATING · ${Math.round(u.mantle.power*100)}%`,l="dot amber"):(r="BENCH IDLE",l="dot cyan"),this.hudStatus.textContent=r,this.hudDot&&(this.hudDot.className=l)}}_renderTutorial(e){const t=this.refs.tutorial;if(!t)return;const n=e.filter(o=>o.done).length,s=this.ctx.game.state.tutorialDismissed,a=e.length?Math.round(n/e.length*100):0;t.innerHTML=`
      <div class="tut-head" data-action="tutorial-toggle">
        <span class="panel-title">LAB NOTEBOOK · CONTRACT #1</span>
        <span class="mono tiny ${n===e.length?"green":"amber"}">${n}/${e.length} ${s?"▸":"▾"}</span>
      </div>
      <div class="progress-line"><i style="width:${a}%"></i></div>
      ${s?"":`<div class="tut-list" style="padding-top:9px">${e.map((o,r)=>`
        <div class="tut-step ${o.done?"done":""}"><span class="ts ${o.done?"done":""}">${o.done?"✓":String(r+1).padStart(2,"0")}</span><span>${ct(o.label)}</span></div>
      `).join("")}</div>`}
    `}}const zt=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Xc=["glassware","hardware","reagents","consumables"],Ca=15;function rv(i,e){const t=document.getElementById("view-store");let n="glassware";function s(){let u=0;for(const[p,m]of Object.entries(i.state.cart)){const v=Na(p);v&&m>0&&(u+=v.price*m)}return u}function a(){return Object.values(i.state.cart).reduce((u,p)=>u+p,0)}function o(u,p=1){const m=Na(u);if(m){if(!i.isUnlocked(m)){i.notify(`${m.name} is locked. Complete the prerequisite contract first.`,"amber","SUPPLIER");return}i.state.cart[u]=(i.state.cart[u]||0)+p,i.commit()}}function r(u,p){p<=0?delete i.state.cart[u]:i.state.cart[u]=p,i.commit()}function l(){const u=Object.entries(i.state.cart).filter(([,m])=>m>0);if(!u.length){i.notify("Your cart is empty.","amber","SUPPLIER");return}const p=s();if(i.state.budget<p){i.notify(`Insufficient budget: order is ${wt(p)}, you have ${wt(i.state.budget)}.`,"red","SUPPLIER");return}i.spend(p),i.queueDelivery(u.map(([m,v])=>({itemId:m,qty:v})),Ca),i.state.cart={},i.notify(`Order placed (${wt(p)}). Delivery in ~${Ca} lab minutes.`,"green","SUPPLIER"),i.commit()}t.addEventListener("click",u=>{const p=u.target.closest("[data-store-action]");if(!p)return;const m=p.dataset.storeAction,v=p.dataset.id;m==="cat"?(n=v,f()):m==="add"?o(v,1):m==="inc"?r(v,(i.state.cart[v]||0)+1):m==="dec"?r(v,(i.state.cart[v]||0)-1):m==="remove"?r(v,0):m==="checkout"?l():m==="go-contracts"&&e.switchTab("contracts")});function c(u){const p=!i.isUnlocked(u),m=i.state.cart[u.id]||0,v=u.kind==="bottlePack"?i.state.bottles.length:i.inventoryQty(u.id),g=(u.joints||[]).map(b=>`<span class="spec joint">${zt(b)}</span>`).join(""),h=(u.ghs||[]).map(b=>`<span class="spec hazard">${zt(b)}</span>`).join(""),y=(u.specs||[]).slice(1).map(b=>`<span class="spec">${zt(b)}</span>`).join("");return u.unlock&&yt[`c-${u.unlock}`]?.name,`<div class="item-card ${p?"locked":""}" title="${zt(u.nameCs)}">
      <div class="item-top">
        <div>
          <div class="item-name">${zt(u.name)}</div>
          <div class="item-cs">${zt(u.nameCs)}</div>
        </div>
        <div class="item-price">${wt(u.price)}</div>
      </div>
      <div class="item-desc">${zt(u.desc)}</div>
      <div class="item-specs">${g}${y}${h}</div>
      <div class="item-foot">
        <span class="stock-note">${p?`LOCKED · complete contract #${u.unlock.slice(1)}`:`${zt(Yd(u))}${v?` · in lab: ${v}`:""}`}</span>
        ${p?'<button class="btn small" disabled>LOCKED</button>':`<button class="btn small ${m?"cyan":"primary"}" data-store-action="add" data-id="${zt(u.id)}">${m?`IN CART ×${m}`:"ADD TO CART"}</button>`}
      </div>
    </div>`}function d(){const u=Object.entries(i.state.cart).filter(([,m])=>m>0),p=s();return u.length?`<div class="panel-block cart-panel">
      <div class="panel-head"><span class="panel-title">PURCHASE ORDER</span><span class="mono tiny amber">${u.length} LINE${u.length>1?"S":""}</span></div>
      <div class="panel-body">
        <div class="cart-items">${u.map(([m,v])=>{const g=Na(m);return`<div class="cart-line">
            <span class="cn" title="${zt(g.name)}">${zt(g.name)}</span>
            <span class="qty-ctrl">
              <button data-store-action="dec" data-id="${zt(m)}">−</button>
              <span>${v}</span>
              <button data-store-action="inc" data-id="${zt(m)}">+</button>
            </span>
            <span style="width:52px;text-align:right">${wt(g.price*v)}</span>
          </div>`}).join("")}</div>
        <div class="cart-total"><span>TOTAL</span><b>${wt(p)}</b></div>
        <div class="row" style="justify-content:space-between;margin-top:6px">
          <span class="mono tiny dim">BUDGET AFTER ORDER</span>
          <span class="mono tiny ${i.state.budget-p<0?"red":"green"}">${wt(i.state.budget-p)}</span>
        </div>
        <button class="btn primary block" style="margin-top:12px" data-store-action="checkout" ${i.state.budget<p?"disabled":""}>PLACE ORDER · ${wt(p)}</button>
        ${i.state.budget<p?'<div class="mono tiny red" style="margin-top:7px;text-align:center">Budget too low — remove a line or ship a contract.</div>':`<div class="mono tiny dim" style="margin-top:7px;text-align:center">ETA ${Ca} lab minutes · unpack in Inventory</div>`}
      </div>
    </div>`:`<div class="panel-block cart-panel">
        <div class="panel-head"><span class="panel-title">PURCHASE ORDER</span><span class="mono tiny dim">CART</span></div>
        <div class="panel-body"><div class="empty-note">Cart is empty.<br/>Order glassware, hardware and reagents here. Deliveries arrive in ~${Ca} lab minutes and must be unpacked in the Inventory tab.</div></div>
      </div>`}function f(){const u=Pl(n),p=Object.fromEntries(Xc.map(m=>[m,Pl(m).length]));t.innerHTML=`<div class="scroll-view">
      <div class="page-head">
        <div>
          <h1 class="page-title">SUPPLIER <em>CATALOG</em></h1>
          <div class="page-sub">BOROSILICATE 3.3 · REAL NS GROUND JOINTS · NEXT-DAY LAB DELIVERY</div>
        </div>
        <div class="row">
          <span class="mono tiny dim">BUDGET</span>
          <span class="mono" style="font-size:16px;color:var(--amber)">${wt(i.state.budget)}</span>
          <button class="btn small" data-store-action="go-contracts">VIEW CONTRACTS →</button>
        </div>
      </div>
      <div class="layout-store">
        <div class="cat-list">
          ${Xc.map(m=>`<button class="cat-btn ${n===m?"active":""}" data-store-action="cat" data-id="${m}">${zt(ro[m].label)} <span>${p[m]}</span></button>`).join("")}
          <div class="mono tiny dim" style="padding:12px 10px;line-height:1.6">Joint rule: a cone only snaps into a socket of the same NS size. NS 29/32 is the large joint; NS 14/23 is the small one.</div>
        </div>
        <div>
          <div class="section-title">${zt(ro[n].label).toUpperCase()} <span class="dim" style="letter-spacing:0;text-transform:none">· ${zt(ro[n].cs)}</span></div>
          <div class="item-grid">${u.map(c).join("")}</div>
        </div>
        <div>${d()}</div>
      </div>
    </div>`}return{render:f,cartCount:a}}const dt=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ds=i=>Number(i||0).toFixed(1),Yr=i=>Number(i||0).toFixed(2),Ko=i=>Number(i||0).toFixed(3);function lv(i){return!i||!i.productKey?"—":i.productKey==="ethanol"?`${Ds(i.purity)}% v/v`:i.productKey==="cuso4"?`${Ko(i.cuso4Conc)} M`:i.productKey==="hcl"?`${Ko(i.hclConc)} M`:i.productKey==="naoh"?`${Ko(i.naohConc)} M`:i.productKey==="nacl"?`pH ${Yr(i.pH)}`:`pH ${Yr(i.pH)}`}function cv(i,e){const t=document.getElementById("view-inventory"),n={water:225,ethanol60:200,ethanol96:50,hcl1m:25,naoh1m:10,cuso4:18.7,phenolphthalein:2};t.addEventListener("click",a=>{const o=a.target.closest("[data-inv-action]");if(!o)return;const r=o.dataset.invAction,l=o.dataset.id;if(r==="unpack")i.unpackDelivery(l);else if(r==="place")e.placeItem(l);else if(r==="add"){yt[l];const c=Number(n[l]),d=e.addReagentToSelected(l,c);d&&!d.ok&&i.notify(d.reason||"Could not add reagent.","amber","REAGENT")}else if(r==="fill"){const c=e.fillBottle(l);c&&!c.ok&&i.notify(c.reason||"Could not fill bottle.","amber","BOTTLES")}else r==="label"?e.openLabeler(l):r==="discard"?e.discardBottle(l):r==="go-bench"&&e.switchTab("bench")}),t.addEventListener("input",a=>{const o=a.target;o.dataset&&o.dataset.amount&&(n[o.dataset.amount]=o.value)});function s(){const a=e.getSelectedVessel(),o=a?`<span class="cyan mono">${dt(a.def.name)}</span> · <span class="mono">${Ds(a.contents.volume)} mL · ${Ds(a.contents.temp)} °C · pH ${Yr(a.analysis?.pH??7)}</span>`:'<span class="muted">No vessel selected on the 3D bench.</span>',r=i.state.inventory.filter(m=>["glassware","hardware"].includes(yt[m.itemId]?.category)),l=i.state.inventory.filter(m=>yt[m.itemId]?.kind==="reagent"),c=[...i.state.deliveries].sort((m,v)=>m.eta-v.eta),d=c.length?c.map(m=>{const v=Math.max(0,m.eta-i.state.clock),g=i.state.clock>=m.eta,h=m.items.map(y=>`${yt[y.itemId]?.name||y.itemId} ×${y.qty}`).join(" · ");return`<div class="delivery-card ${g?"arrived":""}">
            <div>
              <div class="row" style="gap:8px"><span class="mono tiny ${g?"green":"amber"}">${g?"● ARRIVED AT DOCK":"◌ IN TRANSIT"}</span><span class="delivery-eta" data-eta="${m.eta}">${g?"ready to unpack":`ETA ${Math.ceil(v)} lab min`}</span></div>
              <div class="delivery-items">${dt(h)}</div>
            </div>
            <button class="btn small ${g?"primary":""}" data-inv-action="unpack" data-id="${dt(m.id)}" ${g?"":"disabled"}>${g?"UNPACK":"WAITING…"}</button>
          </div>`}).join(""):'<div class="empty-note" style="text-align:left;padding:4px 0">No deliveries in transit. Place an order in the Supplier Store.</div>',f=r.length?`<div class="inv-grid">${r.map(m=>{const v=yt[m.itemId],g=i.inventoryQty(m.itemId)>0;return`<div class="inv-card">
            <div class="inv-name"><span>${dt(v.name)}</span><span class="inv-qty">×${m.qty}</span></div>
            <div class="inv-meta">${dt(v.nameCs)}</div>
            <div class="inv-meta">${(v.joints||[]).map(h=>`<span class="spec joint">${dt(h)}</span>`).join(" ")||'<span class="spec">no ground joint</span>'}</div>
            <div class="inv-actions"><button class="btn small cyan" data-inv-action="place" data-id="${dt(m.itemId)}" ${g?"":"disabled"}>PLACE ON BENCH</button></div>
          </div>`}).join("")}</div>`:'<div class="empty-note" style="text-align:left;padding:4px 0">No loose equipment. Everything you own is already on the bench.</div>',u=l.length?`<div class="inv-grid">${l.map(m=>{const v=yt[m.itemId],g=v.unit||"mL",h=(v.ghs||[]).map(y=>`<span class="spec hazard">${dt(y)}</span>`).join(" ");return`<div class="inv-card">
            <div class="inv-name"><span>${dt(v.name)}</span><span class="inv-qty">${Ds(m.qty)} ${dt(g)}</span></div>
            <div class="inv-meta">${dt(v.nameCs)} · ${dt(v.formula||"")} ${h}</div>
            <div class="inv-actions">
              <input type="number" min="0" step="0.1" value="${dt(n[m.itemId]??"")}" data-amount="${dt(m.itemId)}" aria-label="Amount in ${dt(g)}" />
              <span class="mono tiny dim">${dt(g)}</span>
              <button class="btn small ${a?"primary":""}" data-inv-action="add" data-id="${dt(m.itemId)}" ${a&&m.qty>0?"":"disabled"}>ADD TO VESSEL</button>
            </div>
          </div>`}).join("")}</div>`:'<div class="empty-note" style="text-align:left;padding:4px 0">No reagents in stock. Order them from the Supplier Store.</div>',p=i.state.bottles.length?i.state.bottles.map((m,v)=>{if(!m.contents){const b=!!a&&a.contents.volume>.3;return`<div class="bottle-row">
              <div><div class="mono" style="font-size:12px">Bottle #${String(v+1).padStart(2,"0")}</div><div class="inv-meta">amber glass · 250 mL · empty</div></div>
              <div class="row"><span class="bottle-status">EMPTY</span><button class="btn small ${b?"cyan":""}" data-inv-action="fill" data-id="${dt(m.uid)}" ${b?"":"disabled"}>FILL FROM SELECTED VESSEL</button></div>
            </div>`}const g=it(m.contents),h=m.label,y=h?h.hazards.length?h.hazards.join(" + "):"no GHS hazard":"";return`<div class="bottle-row">
            <div>
              <div class="mono" style="font-size:12px">Bottle #${String(v+1).padStart(2,"0")} · <span class="cyan">${dt(g.product?.name||"Solution")}</span> · ${Ds(g.volume)} mL · ${dt(lv(g))}</div>
              <div class="inv-meta">${h?`Label: ${dt(h.name)} / ${dt(h.formula)} · ${dt(h.value)} ${dt(h.valueUnit||"")} · ${dt(h.batchId)} · ${dt(y)}`:"Unlabelled — print a GHS label before shipping."}</div>
            </div>
            <div class="row">
              <span class="bottle-status ${h?"labeled":"filled"}">${h?"LABELLED":"FILLED"}</span>
              <button class="btn small ${h?"":"primary"}" data-inv-action="label" data-id="${dt(m.uid)}">${h?"EDIT LABEL":"LABEL"}</button>
              <button class="btn small danger" data-inv-action="discard" data-id="${dt(m.uid)}" title="Discard this bottle">DISCARD</button>
            </div>
          </div>`}).join(""):'<div class="empty-note" style="text-align:left;padding:4px 0">No shipping bottles. Order an <b>Amber shipping bottle, 250 mL</b> pack from the Supplier Store (Consumables).</div>';t.innerHTML=`<div class="scroll-view">
      <div class="page-head">
        <div>
          <h1 class="page-title">LAB <em>INVENTORY</em></h1>
          <div class="page-sub">STOCK · DELIVERIES · SHIPPING BOTTLES</div>
        </div>
        <div class="row">
          <span class="mono tiny dim">BUDGET</span>
          <span class="mono" style="font-size:16px;color:var(--amber)">${wt(i.state.budget)}</span>
          <button class="btn small" data-inv-action="go-bench">OPEN 3D BENCH →</button>
        </div>
      </div>

      <div class="panel-block" style="margin-bottom:18px">
        <div class="panel-head"><span class="panel-title">ACTIVE VESSEL (FROM 3D BENCH)</span><span class="mono tiny dim">reagents are added here</span></div>
        <div class="panel-body" style="padding:10px 12px">${o}</div>
      </div>

      <div class="inv-section">
        <div class="section-title">DELIVERIES <span class="dim" style="letter-spacing:0;text-transform:none">· unpack arriving orders</span></div>
        ${d}
      </div>

      <div class="inv-section">
        <div class="section-title">GLASSWARE &amp; HARDWARE</div>
        ${f}
      </div>

      <div class="inv-section">
        <div class="section-title">REAGENTS <span class="dim" style="letter-spacing:0;text-transform:none">· ${a?"add to the selected vessel":"select a vessel on the 3D bench first"}</span></div>
        ${u}
      </div>

      <div class="inv-section">
        <div class="section-title">SHIPPING BOTTLES <span class="dim" style="letter-spacing:0;text-transform:none">· fill from a vessel, label, then ship</span></div>
        <div class="panel-block"><div class="panel-body" style="padding:4px 12px">${p}</div></div>
      </div>
    </div>`}return{render:s}}const ht=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),qc=i=>Number(i||0).toFixed(1);function dv(i){const e=it(i.contents),t=e.productKey==="ethanol"?`${qc(e.purity)}% v/v`:["hcl","cuso4","naoh"].includes(e.productKey)?`${e[`${e.productKey}Conc`].toFixed(3)} M`:`pH ${e.pH.toFixed(2)}`;return`${i.label?i.label.name:e.product?.name||"Solution"} · ${qc(e.volume)} mL · ${t}`}function hv(i,e){const t=document.getElementById("view-contracts"),n=document.getElementById("modal-root"),s={};function a(){n.innerHTML=""}function o(d){n.innerHTML=`<div class="modal-back"><div class="modal" role="dialog" aria-modal="true">${d}</div></div>`}n.addEventListener("click",d=>{const f=d.target.closest("[data-modal-action]");if(!f){d.target.classList.contains("modal-back")&&a();return}const u=f.dataset.modalAction;if(u==="close")a();else if(u==="confirm"){const p=Dn[f.dataset.contract],m=e.shipContract(f.dataset.contract,f.dataset.bottle);if(!m.ok){a(),i.notify(m.reason||"Shipment failed validation.","red","SHIPPING");return}const v=m.unlocked.length?`<div style="margin-top:12px"><div class="mono tiny amber" style="letter-spacing:.12em;margin-bottom:5px">NEW CATALOG ITEMS UNLOCKED</div><div class="mono small">${m.unlocked.map(h=>`▸ ${ht(h)}`).join("<br/>")}</div></div>`:"",g=m.newlyAvailable.length?`<div style="margin-top:12px"><div class="mono tiny cyan" style="letter-spacing:.12em;margin-bottom:5px">NEW CONTRACTS AVAILABLE</div><div class="mono small">${m.newlyAvailable.map(h=>`▸ #${h.id.slice(1)} ${ht(h.title)}`).join("<br/>")}</div></div>`:"";o(`<div class="modal-head"><span class="modal-title">SHIPMENT ACCEPTED</span><span class="mono tiny green">${ht(p.company)}</span></div>
        <div class="modal-body">
          <div class="big">+${wt(m.reward)}</div>
          <div style="margin-top:4px">Contract #${p.id.slice(1)} complete. Payment has been credited to the lab budget.</div>
          ${v}${g}
        </div>
        <div class="modal-foot"><button class="btn primary" data-modal-action="close">CONTINUE</button></div>`)}}),document.addEventListener("keydown",d=>{d.key==="Escape"&&a()}),t.addEventListener("change",d=>{const f=d.target.closest("[data-ship-select]");f&&(s[f.dataset.shipSelect]=f.value)}),t.addEventListener("click",d=>{const f=d.target.closest("[data-contract-action]");if(!f)return;const u=f.dataset.contractAction,p=f.dataset.id;if(u==="accept"){const m=i.state.contracts.failed.findIndex(v=>v.id===p);m>=0&&i.state.contracts.failed.splice(m,1),i.acceptContract(Dn[p])}else if(u==="validate"){const m=Dn[p],v=s[p]||(t.querySelector(`[data-ship-select="${p}"]`)?.value??""),g=i.getBottle(v);if(!g){i.notify("Select a labelled bottle first.","amber","SHIPPING");return}const h=Kr(m,g),y=h.checks.map(b=>`<div class="check ${b.pass?"":"fail"}"><span class="${b.pass?"ck":"cx"}">${b.pass?"✓":"✗"}</span><span><b>${ht(b.label)}</b> — ${ht(b.detail)}</span></div>`).join("");h.ok?o(`<div class="modal-head"><span class="modal-title">SHIPPING INSPECTION · PASSED</span><button class="btn tiny ghost" data-modal-action="close">✕</button></div>
          <div class="modal-body">
            <div class="check-list">${y}</div>
            <div style="margin-top:14px">All checks passed. Dispatch to <b>${ht(m.company)}</b> and collect <span class="amber mono">${wt(m.reward)}</span>?</div>
          </div>
          <div class="modal-foot"><button class="btn ghost" data-modal-action="close">CANCEL</button><button class="btn primary" data-modal-action="confirm" data-contract="${ht(p)}" data-bottle="${ht(g.uid)}">CONFIRM SHIPMENT · +${wt(m.reward)}</button></div>`):o(`<div class="modal-head"><span class="modal-title">SHIPPING INSPECTION · REJECTED</span><button class="btn tiny ghost" data-modal-action="close">✕</button></div>
          <div class="modal-body">
            <div class="check-list">${y}</div>
            <div style="margin-top:14px" class="muted">The client would reject this bottle. Fix the failing items and inspect again — nothing has been shipped.</div>
          </div>
          <div class="modal-foot"><button class="btn primary" data-modal-action="close">BACK TO LAB</button></div>`)}});function r(d){const f=Dn[d.id];if(!f)return"";const p=d.deadline-i.state.clock<360,m=i.state.bottles.filter(h=>h.contents&&h.label),v=m.some(h=>h.uid===s[d.id])?s[d.id]:m[0]?.uid||"";s[d.id]=v;const g=m.length?m.map(h=>`<option value="${ht(h.uid)}" ${h.uid===v?"selected":""}>${ht(dv(h))} · ${ht(h.label.batchId)}</option>`).join(""):'<option value="">— no labelled bottles —</option>';return`<div class="contract-card active">
      <div class="row" style="justify-content:space-between">
        <span class="contract-company">#${f.id.slice(1)} · ${ht(f.company)}</span>
        <span class="deadline ${p?"urgent":""}" data-deadline="${d.deadline}">${ht(i.deadlineLabel(d.deadline))}</span>
      </div>
      <div class="contract-title">${ht(f.title)}</div>
      <div class="contract-brief">${ht(f.brief)}</div>
      <div class="contract-req">${Il(f).map(h=>`<span class="req-chip">${ht(h)}</span>`).join("")}</div>
      <details>
        <summary class="mono tiny dim" style="cursor:pointer;letter-spacing:.08em">LAB NOTES (${f.steps.length} steps)</summary>
        <ol class="small muted" style="margin:8px 0 0;padding-left:18px;line-height:1.6">${f.steps.map(h=>`<li>${ht(h)}</li>`).join("")}</ol>
      </details>
      <div class="ship-box">
        <label class="field">SELECT LABELLED BOTTLE</label>
        <select data-ship-select="${ht(f.id)}" ${m.length?"":"disabled"}>${g}</select>
        <button class="btn primary block" data-contract-action="validate" data-id="${ht(f.id)}" ${m.length?"":"disabled"}>VALIDATE &amp; SHIP · +${wt(f.reward)}</button>
        ${m.length?"":'<div class="mono tiny dim" style="text-align:center">Fill a shipping bottle and apply a GHS label first.</div>'}
      </div>
    </div>`}function l(d){const f=i.state.contracts.failed.some(u=>u.id===d.id);return`<div class="contract-card">
      <div class="row" style="justify-content:space-between">
        <span class="contract-company">#${d.id.slice(1)} · ${ht(d.company)}</span>
        <span class="deadline">${d.deadlineHours} h deadline</span>
      </div>
      <div class="contract-title">${ht(d.title)}</div>
      <div class="contract-brief">${ht(d.brief)}</div>
      <div class="contract-req">${Il(d).map(u=>`<span class="req-chip">${ht(u)}</span>`).join("")}</div>
      ${f?'<div class="mono tiny red">Previous attempt expired. Re-accept for a fresh deadline.</div>':""}
      <div class="contract-foot">
        <span class="reward">+${wt(d.reward)}</span>
        <button class="btn ${f?"cyan":"primary"}" data-contract-action="accept" data-id="${ht(d.id)}">${f?"RE-ACCEPT CONTRACT":"ACCEPT CONTRACT"}</button>
      </div>
    </div>`}function c(){const d=i.state.contracts.completed.map(h=>h.id),f=i.state.contracts.active.map(h=>h.id),u=Zr.map(h=>Dn[h]),p=i.state.contracts.active.slice().sort((h,y)=>h.deadline-y.deadline).map(r).join(""),m=u.filter(h=>!d.includes(h.id)&&!f.includes(h.id)&&h.requires.every(y=>d.includes(y))).map(l).join(""),v=u.filter(h=>!d.includes(h.id)&&!f.includes(h.id)&&!h.requires.every(y=>d.includes(y))).map(h=>`<div class="contract-card" style="opacity:.55">
        <div class="contract-company">#${h.id.slice(1)} · ${ht(h.company)}</div>
        <div class="contract-title">${ht(h.title)}</div>
        <div class="contract-req"><span class="req-chip">LOCKED · complete ${h.requires.map(y=>"#"+y.slice(1)).join(" & ")}</span><span class="req-chip">reward <b>${wt(h.reward)}</b></span></div>
      </div>`).join(""),g=u.filter(h=>d.includes(h.id)).map(h=>`<div class="contract-card done" style="opacity:.8">
        <div class="row" style="justify-content:space-between"><span class="contract-company">#${h.id.slice(1)} · ${ht(h.company)}</span><span class="mono tiny green">✓ DELIVERED</span></div>
        <div class="contract-title">${ht(h.title)}</div>
        <div class="contract-foot"><span class="mono tiny dim">paid</span><span class="reward">+${wt(h.reward)}</span></div>
      </div>`).join("");t.innerHTML=`<div class="scroll-view">
      <div class="page-head">
        <div>
          <h1 class="page-title">WORK <em>ORDERS</em></h1>
          <div class="page-sub">${f.length} ACTIVE · ${d.length} COMPLETED · ${m?"NEW WORK AVAILABLE":"NO NEW WORK"}</div>
        </div>
        <div class="row">
          <span class="mono tiny dim">BUDGET</span>
          <span class="mono" style="font-size:16px;color:var(--amber)">${wt(i.state.budget)}</span>
        </div>
      </div>

      <div class="section-title">ACTIVE CONTRACTS</div>
      ${p?`<div class="contract-grid" style="margin-bottom:20px">${p}</div>`:'<div class="empty-note" style="text-align:left;padding:0 0 18px">No active contracts. Accept one below to start its deadline — the lab clock is always running (1 real second = 1 lab minute).</div>'}

      <div class="section-title">AVAILABLE CONTRACTS</div>
      ${m?`<div class="contract-grid" style="margin-bottom:20px">${m}</div>`:'<div class="empty-note" style="text-align:left;padding:0 0 18px">Nothing new right now. Complete active contracts to unlock follow-up work.</div>'}

      ${v?`<div class="section-title">LOCKED · FOLLOW-UP WORK</div><div class="contract-grid" style="margin-bottom:20px">${v}</div>`:""}

      ${g?`<div class="section-title">COMPLETED</div><div class="contract-grid">${g}</div>`:""}
    </div>`}return{render:c}}const Qe=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Zo=i=>Number(i||0).toFixed(1),uv=i=>Number(i||0).toFixed(2);function Pa(i){switch(i?.productKey){case"ethanol":return{field:"Purity (% v/v)",unit:"% v/v",measured:i.purity,decimals:1};case"hcl":return{field:"Concentration (M)",unit:"M",measured:i.hclConc,decimals:3};case"cuso4":return{field:"Concentration (M)",unit:"M",measured:i.cuso4Conc,decimals:3};case"naoh":return{field:"Concentration (M)",unit:"M",measured:i.naohConc,decimals:3};case"nacl":return{field:"pH",unit:"pH",measured:i.pH,decimals:2};default:return{field:"pH",unit:"pH",measured:i?.pH??7,decimals:2}}}function Yc(i){const e=Os[i];return e?`<span class="ghs-diamond"><span>${e.icon}</span></span>`:""}function Jo(){return new Date().toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}).toUpperCase()}function fv(i,e){const t=document.getElementById("view-labeler"),n={bottleUid:null,name:"",formula:"",value:"",batchId:"",hazards:new Set,loadedKey:null};function s(){return i.state.bottles.filter(m=>m.contents&&m.contents.volume>.01)}function a(){return i.getBottle(n.bottleUid)}function o(){const m=new Date,v=`${String(m.getFullYear()).slice(-2)}${String(m.getMonth()+1).padStart(2,"0")}${String(m.getDate()).padStart(2,"0")}`,g=new Set(i.state.bottles.map(b=>b.label?.batchId).filter(Boolean));let h=g.size+1,y=`CW-${v}-${String(h).padStart(2,"0")}`;for(;g.has(y);)h+=1,y=`CW-${v}-${String(h).padStart(2,"0")}`;return y}function r(m){m.label?(n.name=m.label.name,n.formula=m.label.formula,n.value=String(m.label.value),n.batchId=m.label.batchId,n.hazards=new Set(m.label.hazards||[])):(n.name="",n.formula="",n.value="",n.batchId=o(),n.hazards=new Set)}function l(){const m=s();if(!m.length)return n.bottleUid=null,n.loadedKey=null,null;let v=m.find(h=>h.uid===n.bottleUid);v||(v=m[0],n.bottleUid=v.uid,n.loadedKey=null);const g=v.uid+"|"+(v.label?JSON.stringify(v.label):"empty");return g!==n.loadedKey&&(n.loadedKey=g,r(v)),v}function c(m,v){const g=n.name.trim()||"Chemical name",h=n.formula.trim()||"Formula",y=n.value!==""?n.value:"—",b=n.batchId.trim()||"—",x=[...n.hazards].sort(),A=m.product||null,R=x.length?A?.hazardStatement||"Hazard pictograms as selected. Read the safety data sheet before use.":"No GHS hazard pictograms required.",L=x.length?x.map(U=>`<div class="lab-hazard">${Yc(U)}<small>${Qe(Os[U].name)}</small></div>`).join(""):'<span class="lab-none">No GHS hazard pictograms.</span>';return`<div class="ghs-label">
      <div class="lab-top">
        <div><div class="lab-brand">CHEMWORKS LABS</div><div style="font-family:var(--mono);font-size:7px;color:#64748b;letter-spacing:.08em;margin-top:2px">CERTIFIED REAGENT · GHS / CLP</div></div>
        <div class="lab-batch">BATCH ${Qe(b)}<br/>${Qe(Jo())}</div>
      </div>
      <div>
        <div class="lab-name">${Qe(g)}</div>
        <div class="lab-formula">${Qe(h)}</div>
      </div>
      <div class="lab-grid">
        <div><div class="k">${Qe(v.field.toUpperCase())}</div><div class="v">${Qe(y)} ${Qe(v.unit==="pH"?"":v.unit)}</div></div>
        <div><div class="k">NET VOLUME</div><div class="v">${Zo(m.volume)} mL</div></div>
        <div><div class="k">BATCH ID</div><div class="v">${Qe(b)}</div></div>
        <div><div class="k">BATCH DATE</div><div class="v">${Qe(Jo())}</div></div>
      </div>
      <div class="lab-hazards">${L}</div>
      <div class="lab-warn">${Qe(R)}</div>
      <div class="lab-foot"><span>CHEMWORKS CONTRACT LABORATORY</span><span>KEEP OUT OF REACH OF CHILDREN</span></div>
    </div>`}function d(){const m=a();if(!m||!m.contents)return;const v=it(m.contents),g=Pa(v),h=t.querySelector("#label-preview");h&&(h.innerHTML=c(v,g))}function f(){const m=a();if(!m||!m.contents){i.notify("Select a filled bottle first.","amber","LABEL PRINTER");return}const v=it(m.contents),g=Pa(v),h=[];n.name.trim()||h.push("chemical name"),n.formula.trim()||h.push("formula");const y=Number(String(n.value).replace(",","."));if((!Number.isFinite(y)||String(n.value).trim()==="")&&h.push(g.field.toLowerCase()),n.batchId.trim()||h.push("batch ID"),h.length){i.notify(`Label incomplete — fill in: ${h.join(", ")}.`,"amber","LABEL PRINTER");return}m.label={name:n.name.trim(),formula:n.formula.trim(),value:y,valueUnit:g.unit,valueLabel:g.field,hazards:[...n.hazards].sort(),batchId:n.batchId.trim(),date:Jo(),appliedAt:i.state.clock},i.notify(`GHS label applied to bottle (${m.label.batchId}).`,"green","LABEL PRINTER"),i.commit()}t.addEventListener("click",m=>{const v=m.target.closest("[data-label-action]");if(!v)return;const g=v.dataset.labelAction;if(g==="hazard"){const h=v.dataset.code;n.hazards.has(h)?n.hazards.delete(h):n.hazards.add(h),v.classList.toggle("on",n.hazards.has(h)),d()}else if(g==="use-measured"){const h=a();if(!h)return;const y=it(h.contents),b=Pa(y);n.value=b.measured.toFixed(b.decimals);const x=t.querySelector('[data-field="value"]');x&&(x.value=n.value),d()}else if(g==="apply")f();else if(g==="remove-label"){const h=a();h?.label&&(h.label=null,i.notify("Label removed from bottle.","amber","LABEL PRINTER"),i.commit())}else g==="go-bench"?e.switchTab("bench"):g==="go-inventory"&&e.switchTab("inventory")}),t.addEventListener("input",m=>{const v=m.target,g=v.dataset?.field;g&&(n[g]=v.value,d())}),t.addEventListener("change",m=>{const v=m.target.closest("[data-label-select]");v&&(n.bottleUid=v.value,n.loadedKey=null,u())});function u(){const m=l();if(!m){t.innerHTML=`<div class="scroll-view">
        <div class="page-head"><div><h1 class="page-title">GHS LABEL <em>PRINTER</em></h1><div class="page-sub">COMPOSE · VERIFY · APPLY</div></div></div>
        <div class="panel-block" style="max-width:620px"><div class="panel-body" style="padding:28px;text-align:center">
          <div class="mono amber" style="font-size:13px;letter-spacing:.1em;margin-bottom:8px">NO FILLED BOTTLES</div>
          <div class="small muted" style="line-height:1.7">Fill a shipping bottle from a vessel on the bench, then come back here to print its GHS label.<br/>1. Select a vessel with product on the 3D Bench.<br/>2. Fill an amber bottle in Inventory.<br/>3. Compose and apply the label.</div>
          <div class="btn-row" style="justify-content:center;margin-top:16px"><button class="btn cyan" data-label-action="go-bench">OPEN 3D BENCH</button><button class="btn" data-label-action="go-inventory">OPEN INVENTORY</button></div>
        </div></div>
      </div>`;return}const v=s(),g=it(m.contents),h=Pa(g),y=g.product,b=Zr.map(x=>Dn[x]).filter(x=>x.product.key===g.productKey&&i.state.contracts.active.some(A=>A.id===x.id));t.innerHTML=`<div class="scroll-view">
      <div class="page-head">
        <div>
          <h1 class="page-title">GHS LABEL <em>PRINTER</em></h1>
          <div class="page-sub">COMPOSE · VERIFY AGAINST BOTTLE CONTENTS · APPLY TO BOTTLE</div>
        </div>
        <div class="mono tiny dim">SHIPPING DESK VALIDATES NAME · FORMULA · VALUE · HAZARDS · BATCH ID</div>
      </div>

      <div class="label-layout">
        <!-- LEFT: FORM -->
        <div class="col" style="gap:12px">
          <div class="panel-block">
            <div class="panel-head"><span class="panel-title">BOTTLE</span><span class="mono tiny cyan">${v.length} FILLED</span></div>
            <div class="panel-body">
              <select data-label-select aria-label="Choose bottle">
                ${v.map(x=>{const A=it(x.contents);return`<option value="${Qe(x.uid)}" ${x.uid===m.uid?"selected":""}>${Qe(A.product?.name||"Solution")} · ${Zo(A.volume)} mL · ${x.label?"labelled "+Qe(x.label.batchId):"unlabelled"}</option>`}).join("")}
              </select>
              <div class="readout-grid" style="margin-top:11px">
                <div class="readout"><div class="rl">MEASURED ${Qe(h.field.toUpperCase())}</div><div class="rv amber">${h.measured.toFixed(h.decimals)}<small>${Qe(h.unit==="pH"?"":h.unit)}</small></div></div>
                <div class="readout"><div class="rl">NET VOLUME</div><div class="rv">${Zo(g.volume)}<small>mL</small></div></div>
                <div class="readout"><div class="rl">pH</div><div class="rv cyan">${uv(g.pH)}</div></div>
                <div class="readout"><div class="rl">IDENTIFIED AS</div><div class="rv" style="font-size:12px;line-height:1.3">${Qe(y?.name||"Unknown")}</div></div>
              </div>
            </div>
          </div>

          <div class="panel-block">
            <div class="panel-head"><span class="panel-title">LABEL FIELDS</span></div>
            <div class="panel-body col" style="gap:10px">
              <label class="field">CHEMICAL NAME
                <input type="text" data-field="name" value="${Qe(n.name)}" placeholder="e.g. Ethanol" autocomplete="off" />
              </label>
              <label class="field">FORMULA
                <input type="text" data-field="formula" value="${Qe(n.formula)}" placeholder="e.g. C2H5OH" autocomplete="off" />
              </label>
              <label class="field">${Qe(h.field.toUpperCase())}
                <div class="row" style="gap:6px">
                  <input type="text" inputmode="decimal" data-field="value" value="${Qe(n.value)}" placeholder="measured ${h.measured.toFixed(h.decimals)}" autocomplete="off" />
                  <button class="btn tiny cyan" data-label-action="use-measured" title="Copy the measured value from the bottle analysis">USE MEASURED</button>
                </div>
              </label>
              <label class="field">BATCH ID
                <input type="text" data-field="batchId" value="${Qe(n.batchId)}" placeholder="CW-000000-01" autocomplete="off" />
              </label>
            </div>
          </div>

          <div class="panel-block">
            <div class="panel-head"><span class="panel-title">GHS HAZARD PICTOGRAMS</span><span class="mono tiny dim">select all that apply</span></div>
            <div class="panel-body">
              <div class="hazard-grid">
                ${Object.values(Os).map(x=>`<button class="hazard-btn ${n.hazards.has(x.code)?"on":""}" data-label-action="hazard" data-code="${x.code}" title="${Qe(x.name)} · ${Qe(x.cs)}">
                  ${Yc(x.code)}<span class="hazard-name">${Qe(x.name)}</span>
                </button>`).join("")}
              </div>
              <div class="mono tiny dim" style="margin-top:10px;line-height:1.55">Supplier catalog cards list the hazards of each reagent. Only pictograms that truly apply belong on the label — extra diamonds fail inspection just like missing ones.</div>
            </div>
          </div>
        </div>

        <!-- MIDDLE: PREVIEW -->
        <div>
          <div class="section-title">LABEL PREVIEW</div>
          <div class="label-preview-wrap" id="label-preview">${c(g,h)}</div>
        </div>

        <!-- RIGHT: ACTIONS / CRITERIA -->
        <div class="col" style="gap:12px">
          <div class="panel-block">
            <div class="panel-head"><span class="panel-title">APPLY TO BOTTLE</span><span class="bottle-status ${m.label?"labeled":"filled"}">${m.label?"LABELLED":"NOT LABELLED"}</span></div>
            <div class="panel-body">
              ${m.label?`<div class="analysis-line"><span>Applied name</span><b>${Qe(m.label.name)}</b></div>
                   <div class="analysis-line"><span>Formula</span><b>${Qe(m.label.formula)}</b></div>
                   <div class="analysis-line"><span>${Qe(m.label.valueLabel||"Value")}</span><b>${Qe(m.label.value)} ${Qe(m.label.valueUnit==="pH"?"":m.label.valueUnit||"")}</b></div>
                   <div class="analysis-line"><span>Hazards</span><b>${m.label.hazards.length?Qe(m.label.hazards.join(" + ")):"none"}</b></div>
                   <div class="analysis-line"><span>Batch</span><b>${Qe(m.label.batchId)}</b></div>`:'<div class="small muted" style="line-height:1.6">This bottle has no label yet. Complete the fields on the left, then apply the label.</div>'}
              <button class="btn primary block" style="margin-top:12px" data-label-action="apply">APPLY LABEL TO BOTTLE</button>
              ${m.label?'<button class="btn danger block small" style="margin-top:7px" data-label-action="remove-label">REMOVE LABEL</button>':""}
            </div>
          </div>

          <div class="panel-block">
            <div class="panel-head"><span class="panel-title">INSPECTION CRITERIA</span></div>
            <div class="panel-body">
              <div class="check-list">
                <div class="check"><span class="ck">✓</span><span><b>Identity</b> — name and formula must match the product ordered.</span></div>
                <div class="check"><span class="ck">✓</span><span><b>Declared value</b> — must match the bottle's measured ${Qe(h.field.toLowerCase())} (${Qe(h.unit)}).</span></div>
                <div class="check"><span class="ck">✓</span><span><b>Hazard pictograms</b> — must be exactly the set required for this product.</span></div>
                <div class="check"><span class="ck">✓</span><span><b>Batch ID</b> — present and legible.</span></div>
              </div>
              ${b.length?`<div style="margin-top:12px"><div class="mono tiny amber" style="letter-spacing:.1em;margin-bottom:5px">ACTIVE ORDERS FOR THIS PRODUCT</div>${b.map(x=>{const A=x.product,R=A.minPurity!=null?`≥ ${A.minPurity}%`:A.concentration!=null?`${A.concentration.toFixed(2)} M`:A.pHRange?`pH ${A.pHRange[0]}–${A.pHRange[1]}`:"";return`<div class="mono tiny muted" style="line-height:1.6">#${x.id.slice(1)} ${Qe(x.company)} · ${Qe(A.name)} · ${R} · ${A.hazards.length?A.hazards.join(" + "):"no hazard diamonds"}</div>`}).join("")}</div>`:""}
            </div>
          </div>

          <div class="panel-block">
            <div class="panel-head"><span class="panel-title">NEXT STEP</span></div>
            <div class="panel-body">
              <div class="small muted" style="line-height:1.6">After applying the label, open <b>Contracts</b>, accept the matching work order and run <b>Validate &amp; Ship</b> on this bottle.</div>
              <div class="btn-row" style="margin-top:10px"><button class="btn small" data-label-action="go-inventory">INVENTORY</button><button class="btn small" data-label-action="go-bench">3D BENCH</button></div>
            </div>
          </div>
        </div>
      </div>
    </div>`}function p(m){m&&(n.bottleUid=m,n.loadedKey=null)}return{render:u,selectBottle:p}}const Pn=-.92;new C(0,1,0);function pv(i,e,t,n){i.fillStyle=n.on?"#03151b":"#04090c",i.fillRect(0,0,e,t),i.strokeStyle=n.on?"rgba(34,211,238,0.65)":"rgba(34,211,238,0.2)",i.lineWidth=4,i.strokeRect(4,4,e-8,t-8),i.textBaseline="alphabetic",i.textAlign="left",i.font="600 15px Consolas, monospace",i.fillStyle=n.on?"#22d3ee":"#155e75",i.fillText("ANALYTICAL · 0.1 mg",14,28),i.textAlign="right",i.font="700 54px Consolas, monospace",i.fillStyle=n.on?"#e0fbff":"#164e63",i.fillText(n.reading,e-34,t-36),i.font="600 18px Consolas, monospace",i.fillText("g",e-14,t-38),i.textAlign="left",i.fillStyle=n.on?"#34d399":"#334155",i.font="600 14px Consolas, monospace",i.fillText(n.status,14,t-16),i.fillStyle=n.on?"#f59e0b":"#3f2a08",i.fillText("TARE 0.0",132,t-16)}function mv(i,e,t,n){i.fillStyle=n.on?"#031318":"#04090c",i.fillRect(0,0,e,t),i.strokeStyle=n.on?"rgba(34,211,238,0.6)":"rgba(34,211,238,0.2)",i.lineWidth=4,i.strokeRect(4,4,e-8,t-8),i.textBaseline="alphabetic",i.font="600 14px Consolas, monospace",i.fillStyle=n.on?"#22d3ee":"#155e75",i.fillText("pH / mV BENCH METER",14,26),i.fillStyle=n.on?"#e0fbff":"#164e63",i.font="700 56px Consolas, monospace",i.textAlign="right",i.fillText(n.reading,e-16,t-38),i.font="600 15px Consolas, monospace",i.fillStyle=n.on?"#34d399":"#334155",i.textAlign="left",i.fillText(n.status,14,t-16),i.textAlign="right",i.fillStyle=n.on?"#fbbf24":"#3f2a08",i.fillText(n.mode,e-16,t-16)}function gv(i,e,t,n){i.fillStyle=n.on?"#03141a":"#04090c",i.fillRect(0,0,e,t),i.strokeStyle=n.on?"rgba(34,211,238,0.6)":"rgba(34,211,238,0.2)",i.lineWidth=4,i.strokeRect(4,4,e-8,t-8),i.textBaseline="alphabetic",i.font="600 14px Consolas, monospace",i.fillStyle=n.on?"#22d3ee":"#155e75",i.fillText("UV-VIS · 540 nm",14,26),i.fillStyle=n.on?"#e0fbff":"#164e63",i.font="700 46px Consolas, monospace",i.fillText(n.reading,14,t-42),i.font="600 14px Consolas, monospace",i.fillStyle=n.on?"#34d399":"#334155",i.fillText(n.status,14,t-16),i.fillStyle=n.on?"#f59e0b":"#3f2a08",i.textAlign="right",i.fillText(n.lid?"LID OPEN":"LID CLOSED",e-14,t-16)}function vv(i,e,t,n){i.fillStyle="#041016",i.fillRect(0,0,e,t);const s=i.createLinearGradient(0,0,0,t);s.addColorStop(0,"rgba(6,182,212,0.14)"),s.addColorStop(1,"rgba(6,182,212,0)"),i.fillStyle=s,i.fillRect(0,0,e,t),i.strokeStyle="rgba(34,211,238,0.45)",i.lineWidth=4,i.strokeRect(5,5,e-10,t-10),i.textBaseline="alphabetic",i.textAlign="left",i.font='800 24px "Segoe UI", Arial, sans-serif',i.fillStyle="#e6f6fb",i.fillText("CHEM",16,40),i.fillStyle="#f59e0b",i.fillText("WORKS",16+i.measureText("CHEM").width,40),i.font="600 11px Consolas, monospace",i.fillStyle="#22d3ee",i.textAlign="right",i.fillText(n.clock,e-16,24),i.fillStyle="#64818d",i.fillText("SUPPLIER NET · ONLINE",e-16,42),i.strokeStyle="rgba(34,211,238,0.25)",i.lineWidth=2,i.beginPath(),i.moveTo(16,58),i.lineTo(e-16,58),i.stroke(),[["BUDGET",n.budget,"#f59e0b"],["CONTRACTS",n.contracts,"#e2f4f8"],["DELIVERIES",n.deliveries,"#22d3ee"],["CART",n.cart,"#e2f4f8"]].forEach(([r,l,c],d)=>{const f=16+d%2*(e/2-8),u=84+Math.floor(d/2)*50;i.textAlign="left",i.font="600 11px Consolas, monospace",i.fillStyle="#5f7c88",i.fillText(r,f,u),i.font="700 24px Consolas, monospace",i.fillStyle=c,i.fillText(String(l),f,u+24)});const o=.55+.45*Math.sin(n.t*4);i.fillStyle=n.hovered?"#f59e0b":`rgba(245,158,11,${.45+o*.35})`,i.fillRect(16,t-36,e-32,22),i.fillStyle="#0b1015",i.font="700 13px Consolas, monospace",i.textAlign="center",i.fillText("[E] OPEN SUPPLIER STORE & CONTRACTS",e/2,t-21)}function _v(i,e,t,n,s,a="#22d3ee"){i.fillStyle="#e9eef2",i.fillRect(0,0,e,t),i.strokeStyle="#0b1015",i.lineWidth=4,i.strokeRect(2,2,e-4,t-4),i.fillStyle=a,i.fillRect(0,0,e,8),i.fillStyle="#0b1015",i.textAlign="center",i.textBaseline="middle",i.font='700 26px "Segoe UI", Arial, sans-serif',i.fillText(n,e/2,t/2-(s?8:0)),s&&(i.font="600 17px Consolas, monospace",i.fillStyle="#475569",i.fillText(s,e/2,t/2+18))}function yv(i,e,t,n){const s=new ze;s.name="stations",i.scene.add(s);const a={root:s,fp:null,boxState:null,bounce:{},placeReagentBottle:null,placeBottleInBox:null,returnBoxHome:null,placeBox:null,isOnPad:null,shipParcel:null,reset:null,update:null},o={x:2.78,z:-.16,panY:.155};{const w=new ze;w.name="analytical-balance",w.position.set(o.x,0,o.z),s.add(w),w.add(ae(.34,.12,.32,_e.deviceBody,0,.06,0,!0)),w.add(ae(.36,.014,.34,_e.deviceTrim,0,.007,0)),w.add(ae(.3,.01,.03,_e.deviceAccent,0,.125,.14));const O=Cn(.36,.12,.34,.06);w.add(O);const D=new ze;D.position.y=.12;const P=_e.glassShield;D.add(ae(.25,.15,.012,P,0,.075,.12)),D.add(ae(.25,.15,.012,P,0,.075,-.12)),D.add(ae(.012,.15,.24,P,.12,.075,0)),D.add(ae(.012,.15,.24,P,-.12,.075,0)),D.add(ae(.26,.012,.26,P,0,.15,0)),w.add(D);const q=new ce(kn(.082,.082,.012,24),_e.deviceTrim);q.position.set(0,o.panY-.006,0),q.castShadow=!0,q.receiveShadow=!0,w.add(q),w.add(ae(.05,.03,.05,_e.deviceAccent,0,.138,0));const J=new Pt({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}),te=ae(.36,.2,.34,J,0,.17,0);w.add(te),i.addSurface({id:"balancePan",kind:"pan",label:"Analytical Balance",mesh:te,y:o.panY,bounds:{minX:o.x-.07,maxX:o.x+.07,minZ:o.z-.07,maxZ:o.z+.07}});const S=Ra({width:256,height:128,planeW:.21,planeH:.105,draw:pv});S.mesh.position.set(0,.066,.163),w.add(S.mesh);const _=ae(.23,.12,.012,_e.deviceAccent,0,.066,.158);w.add(_);const F={id:"balance",kind:"balance",group:w,hovered:!1,getPrompt:()=>({key:"E",text:a._balVessel?"Tare Analytical Balance":"Zero Analytical Balance"}),use:()=>{if(a._balVessel){const Y=a._balRawMass;r.tare=-Y,e.notify("Analytical balance tared to 0.00 g.","cyan","BALANCE")}else r.tare=0,e.notify("Analytical balance zeroed — place a vessel on the pan.","cyan","BALANCE");r.force=!0}};w.userData.interact=F,a.balance={group:w,outline:O,desc:F,screen:S,tare:0,force:!0,glow:0,hover:0}}const r=a.balance,l={x:3.3,z:-.3};{const w=new ze;w.name="ph-meter",w.position.set(l.x,0,l.z),s.add(w),w.add(ae(.2,.15,.14,_e.deviceBody,0,.075,0,!0)),w.add(ae(.21,.012,.15,_e.deviceTrim,0,.006,0));const O=Cn(.21,.15,.15,.08);w.add(O),w.add(ae(.03,.26,.03,_e.deviceTrim,.06,.13,.03)),w.add(ae(.03,.025,.38,_e.deviceTrim,.06,.29,.2));const D=new ce(kn(.011,.006,.2,10),_e.deviceTrim);D.position.set(.06,.19,.36),w.add(D),w.add(ae(.028,.02,.028,_e.cyanEmissive,.06,.298,.3));const P=Ra({width:256,height:128,planeW:.165,planeH:.085,draw:mv});P.mesh.position.set(0,.09,.073),w.add(P.mesh),w.add(ae(.178,.098,.01,_e.deviceAccent,0,.09,.069));const q=new ce(new pn(.105,.004,6,36),_e.cyanEmissive);q.rotation.x=Math.PI/2,q.position.set(.06,.006,.36),w.add(q);const J={id:"phMeter",kind:"phMeter",group:w,hovered:!1,getPrompt:()=>({key:"E",text:"Calibrate pH Meter"}),use:()=>{c.calT>0||(c.calT=1.8,e.notify("pH meter calibrating against pH 7.00 and 4.01 buffers…","cyan","pH METER"))}};w.userData.interact=J,a.ph={group:w,outline:O,desc:J,screen:P,probePoint:new C(l.x+.06,0,l.z+.36),calT:0,force:!0,hover:0,calibrated:!1}}const c=a.ph,d={x:3.72,z:-.22};{const w=new ze;w.name="uv-vis",w.position.set(d.x,0,d.z),s.add(w),w.add(ae(.28,.14,.26,_e.deviceBody,0,.07,0,!0)),w.add(ae(.29,.012,.27,_e.deviceTrim,0,.006,0));const O=Cn(.29,.14,.27,.075);w.add(O),w.add(ae(.07,.02,.07,_e.deviceAccent,0,.142,.06)),w.add(ae(.05,.008,.05,_e.cyanEmissive,0,.15,.06));const D=new ze;D.position.set(0,.148,-.13);const P=ae(.29,.026,.25,_e.deviceTrim,0,.012,.125,!0);D.add(P),D.add(ae(.09,.02,.03,_e.deviceBody,0,.036,.23)),w.add(D);const q=Ra({width:256,height:128,planeW:.18,planeH:.09,draw:gv});q.mesh.position.set(0,.078,.134),w.add(q.mesh),w.add(ae(.194,.104,.01,_e.deviceAccent,0,.078,.13));const J=new ce(new pn(.095,.004,6,36),_e.cyanEmissive);J.rotation.x=Math.PI/2,J.position.set(0,.006,.28),w.add(J);const te={id:"uvVis",kind:"uvVis",group:w,hovered:!1,getPrompt:()=>({key:"E",text:f.lidOpen?"Close UV-Vis Sample Lid":"Open UV-Vis Sample Lid"}),use:()=>{f.lidOpen=!f.lidOpen,f.force=!0,f.lidOpen&&e.notify("UV-Vis sample lid open — position a vessel at the sample port.","cyan","UV-VIS")}};w.userData.interact=te,a.uv={group:w,outline:O,desc:te,screen:q,lidPivot:D,samplePoint:new C(d.x,0,d.z+.28),lidOpen:!1,lidAngle:0,force:!0,hover:0}}const f=a.uv,u=new ze;u.name="stockroom-shelves",s.add(u);const p=new ze;s.add(p);{const w=_e.shelfMetal,O=_e.shelfBoard;for(const te of[-.92,.64])s.add(ae(.34,2.12,.05,w,-3.94,.14,te,!0));s.add(ae(.03,2.12,1.52,O,-4.105,.14,-.14));const D=[1.02,.56,.1];for(const te of D)s.add(ae(.42,.035,1.56,O,-3.91,te,-.14,!0)),s.add(ae(.014,.014,1.5,_e.cyanEmissive,-3.7,te-.024,-.14)),s.add(ae(.02,.045,1.56,_e.shelfMetal,-3.7,te,-.14));const P=new ce(new jt(1.25,.15),new Pt({map:ti("station-sign-shelf",768,96,(te,S,_)=>{te.fillStyle="#0c1319",te.fillRect(0,0,S,_),te.strokeStyle="#22d3ee",te.lineWidth=4,te.strokeRect(3,3,S-6,_-6),te.fillStyle="#e6f4fa",te.font='800 40px "Segoe UI", Arial, sans-serif',te.textAlign="left",te.textBaseline="middle",te.fillText("STOCKROOM",24,_/2+2),te.fillStyle="#5f7c88",te.font="600 18px Consolas, monospace",te.textAlign="right",te.fillText("GLASSWARE · REAGENTS · [E]",S-24,_/2+2)})}));P.position.set(-3.715,1.26,-.14),P.rotation.y=Math.PI/2,s.add(P),i.addCollider(-4.15,-3.7,-.99,.71,"stock shelves");const q=new Pt({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}),J=new ce(new Hn(.05,1.22,1.56),q);J.position.set(-3.67,.64,-.14),s.add(J),i.addSurface({id:"stockShelf",kind:"shelf",label:"Stockroom Shelf",mesh:J,y:.5775,bounds:{minX:-3.8,maxX:-3.8,minZ:-.72,maxZ:.56}})}const m=[];{const w=[{top:1.0375},{top:.5775},{top:.1175}],O=[-.72,-.4,-.08,.24,.56];for(const D of w)for(const P of O)m.push({x:-3.8,y:D.top+.002,z:P})}let v=[],g=[];const h=new ze;s.add(h);function y(w){for(;w.children.length;){const O=w.children.pop();O.isLineSegments&&O.material&&O.material!==_e.outline&&O.material.dispose?.(),O.geometry&&O.userData&&O.userData.ownGeo&&O.geometry.dispose?.()}}function b(w,O,D){const P=ti(`tag:${w}:${O}:${D||""}`,256,128,(J,te,S)=>_v(J,te,S,O,D)),q=new ce(new jt(.175,.062),new Pt({map:P}));return q.rotation.y=Math.PI/2,q}function x(){y(p),v=[];const w=[],O=[];for(const J of e.state.inventory){const te=yt[J.itemId];!te||J.qty<=0||(te.category==="glassware"||te.category==="hardware"?w.push(J):te.kind==="reagent"&&O.push(J))}const D=[];for(let J=0;J<5;J++)D.push({slot:J,type:"equip"});for(let J=5;J<10;J++)D.push({slot:J,type:"reagent"});for(let J=10;J<15;J++)D.push({slot:J,type:"equip"});let P=0,q=0;for(const J of D){const te=J.type==="equip"?w[P++]:O[q++];if(!te)continue;const S=m[J.slot],_=yt[te.itemId];if(!_)continue;const F=J.type!=="equip",Y=F?"reagent":"equipment",ne=new ze;ne.position.set(S.x,S.y,S.z);let Q;if(F){const be=Ka(_,Math.min(te.qty,_.pack||500),{});be.rotation.y=Math.PI/2,be.scale.setScalar(.92),ne.add(be),Q=Cn(.15,.31,.15,.155),ne.add(b(_.id,en(_),`${te.qty.toFixed(0)} ${_.unit||"mL"}`))}else{const Ee=os(_).group,oe=new An().setFromObject(Ee),pe=oe.getSize(new C),Ue=Math.max(pe.x,pe.y,pe.z,.001),Te=Math.min(.68,.34/Ue);Ee.scale.setScalar(Te),Ee.position.y=-oe.min.y*Te,Ee.rotation.y=Math.PI/2,Ee.traverse(We=>{We.isMesh&&(We.castShadow=!0)}),ne.add(Ee);const ge=Math.max(.14,pe.y*Te+.05);Q=Cn(Math.max(.18,pe.z*Te+.07),ge,Math.max(.18,pe.x*Te+.07),ge/2),ne.add(b(_.id,en(_),`${te.qty} in stock`))}p.add(ne),p.add(A(_,te,S));const Pe=p.children[p.children.length-1];Pe.position.set(-3.692,S.y+.205,S.z),Pe.scale.setScalar(.78);const he={id:`shelf-${J.slot}-${te.itemId}`,kind:"shelfItem",itemKind:Y,itemId:te.itemId,group:ne,hovered:!1,getPrompt:()=>({key:"E",text:`Pick up ${_.name}`}),use:({fp:be})=>{Y==="reagent"?be.pickupShelfReagent(te.itemId):be.pickupInventoryItem(te.itemId)}};ne.userData.interact=he,Q.material.opacity=0,v.push({holder:ne,outline:Q,desc:he,baseY:ne.position.y,baseScale:1})}}function A(w,O,D){return b(`shelf-${D.z}`,en(w),O.qty>1||w.kind==="reagent"?`×${Math.round(O.qty)}`:"")}let R=null;{const w=new ze;w.name="supplier-terminal",w.position.set(-1.85,0,-.94),s.add(w),w.add(ae(.22,.018,.15,_e.deviceBody,0,.009,0,!0)),w.add(ae(.045,.1,.045,_e.deviceTrim,0,.065,-.02)),w.add(ae(.46,.3,.04,_e.deviceBody,0,.245,-.03,!0)),w.add(ae(.47,.025,.045,_e.deviceTrim,0,.39,-.03));const O=Ra({width:320,height:200,planeW:.4,planeH:.25,draw:vv});O.mesh.position.set(0,.245,-.008),w.add(O.mesh),w.add(ae(.36,.018,.12,_e.deviceBody,0,.011,.2,!0)),w.add(ae(.33,.006,.095,_e.deviceAccent,0,.022,.2)),w.add(ae(.05,.02,.075,_e.deviceBody,.24,.011,.2));const D=Cn(.47,.31,.055,.245);D.position.z=-.03,w.add(D);const P=ae(.16,.34,.36,_e.deviceBody,-2,Pn+.17,-.86,!0);s.add(P),s.add(ae(.006,.09,.012,_e.cyanEmissive,-1.917,Pn+.27,-.9)),s.add(ae(.006,.03,.04,_e.amberEmissive,-1.917,Pn+.19,-.86));const q={id:"terminal",kind:"terminal",group:w,hovered:!1,getPrompt:()=>({key:"E",text:"Open Supplier Terminal"}),use:({fp:J})=>{J?.unlock?.(),n.switchTab("store")}};w.userData.interact=q,R={group:w,outline:D,desc:q,screen:O,hover:0,force:!0}}const L=new ze;L.name="delivery-crates",s.add(L);const U=[{x:-1.92,z:3.6,yaw:.24},{x:-1.36,z:3.78,yaw:-.12},{x:-.8,z:3.62,yaw:.18},{x:-2.42,z:3.58,yaw:.62},{x:-.58,z:3.12,yaw:-.42},{x:-2.52,z:3.05,yaw:.95}];let E=[],T="";function N(w){return w.items.map(O=>`${en(yt[O.itemId])} ×${O.qty}`).join(" · ")}function z(){for(const O of E)L.remove(O.group);E=[],[...e.state.deliveries].forEach((O,D)=>{const P=U[D%U.length],q=new ze,J=qr({type:"crate",w:.42,h:.3,d:.34,delivery:O,text:N(O)});q.add(J.group),q.position.set(P.x,Pn,P.z),q.rotation.y=P.yaw,L.add(q);const te=Cn(.45,.33,.37,.15);te.material.opacity=0,J.group.add(te);const S=new ce(new gl(.045,0),new Pt({color:16096779}));S.position.set(0,.44,0),J.group.add(S);const _={delivery:O,group:q,box:J,marker:S,outline:te,slot:P,arrived:!1,pop:0,removing:!1,removeT:0,phase:D*1.7,hovered:!1},F={id:`crate-${O.id}`,kind:"crate",group:q,hovered:!1,getPrompt:()=>{if(_.removing)return null;const Y=O.eta-e.state.clock;return Y>0?{info:!0,text:`Delivery in transit · ${Math.ceil(Y)} lab min`}:{key:"E",text:"Open Delivery Crate"}},use:()=>{_.arrived&&!_.removing&&(_.removing=!0,_.removeT=0)}};q.userData.interact=F,_.desc=F,E.push(_)}),T=e.state.deliveries.map(O=>`${O.id}:${O.eta}:${O.items.map(D=>D.itemId+D.qty).join(",")}`).join("|")}const V={surface:null,pos:new C(.65,Pn+.0205,3.95),bounds:{minX:0,maxX:1.3,minZ:3.59,maxZ:4.31}};let Z=null;{const w=new Pt({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}),O=new ce(new jt(1.3,.72),w);O.rotation.x=-Math.PI/2,O.position.set(.65,Pn+.0205,3.95),s.add(O),O.userData.padHit=!0;const D=i.addSurface({id:"outgoingPad",kind:"pad",label:"Outgoing Drop-off Pad",mesh:O,y:Pn+.0205,bounds:{...V.bounds}});V.surface=D,Z=_e.padStripe.clone(),Z.emissiveIntensity=.25;const P=Pn+.011,q=3.95;s.add(ae(1.3,.02,.045,Z,.65,P,q-.36)),s.add(ae(1.3,.02,.045,Z,.65,P,q+.36)),s.add(ae(.045,.02,.72,Z,0,P,q)),s.add(ae(.045,.02,.72,Z,1.3,P,q));const J=_e.padStripe.clone();J.emissiveIntensity=.5;for(const[te,S]of[[.02,3.61],[1.28,3.61],[.02,4.29],[1.28,4.29]])s.add(ae(.14,.022,.04,J,te,P+.002,S)),s.add(ae(.04,.022,.14,J,te,P+.002,S));a.padCornerMat=J}{const w=new ce(new pn(.055,.022,10,24),_e.tape.clone());w.material.opacity=1,w.material.color.setHex(14206882),w.rotation.x=Math.PI/2,w.position.set(-3.82,.025,1.88),s.add(w),s.add(ae(.26,.012,.2,_e.paper,-3.72,.008,1.02)),s.add(ae(.2,.012,.16,_e.paper,-3.78,.021,1.06));const O=ae(.03,.012,.03,_e.cyanEmissive,-2.7,.008,2.05);s.add(O)}const K={x:-3.55,y:0,z:1.42,yaw:.22},$={group:null,built:null,bottleUid:null,bottleHolder:null,bottleSig:"",sealed:!1,sealing:0,flapProgress:1,tapeK:0,held:!1,onPad:!1,shipping:!1,shipT:0,hovered:!1,outline:null,side:"shipping"};{const w=qr({type:"shipping",w:.36,h:.26,d:.3}),O=w.group;O.position.set(K.x,K.y,K.z),O.rotation.y=K.yaw,s.add(O);const D=new ze;D.position.set(0,.02,0),O.add(D);const P=Cn(.385,.285,.325,.135);P.material.opacity=0,O.add(P),$.group=O,$.built=w,$.bottleHolder=D,$.outline=P;const q={id:"shippingBox",kind:"shippingBox",group:O,hovered:!1,getPrompt:()=>{const J=$;return J.held||J.shipping?null:J.sealing>0?{info:!0,text:"Sealing shipping box…"}:J.sealed?J.onPad?{key:"E",text:"Ship Parcel & Get Paid"}:{key:"E",text:"Lift Sealed Parcel"}:J.bottleUid?{key:"E",text:"Seal Shipping Box"}:{key:"E",text:J.onPad?"Lift Shipping Box":"Lift Empty Shipping Box"}},use:({fp:J})=>{const te=$;te.held||te.shipping||te.sealing>0||(te.sealed?te.onPad?ye():se(J):te.bottleUid?(te.sealing=.7,e.notify("Folding flaps and applying packing tape…","cyan","PACKAGING")):se(J))}};O.userData.interact=q,$.desc=q,a.boxState=$}function se(w){if(!w)return;const O=$;if(O.held||O.shipping)return;const D=O.group;s.remove(D),O.held=!0,O.onPad=!1,w.pickupBox(O)}function j(){const w=$;for(;w.bottleHolder.children.length;)w.bottleHolder.remove(w.bottleHolder.children[0]);if(w.bottleSig="",!w.bottleUid)return;const O=e.getBottle(w.bottleUid);if(!O||!O.contents||O.contents.volume<=.2){w.bottleUid=null;return}const D=Za(O,{});D.scale.setScalar(.7),w.bottleHolder.add(D);const P=it(O.contents);w.bottleSig=`${w.bottleUid}|${O.label?JSON.stringify(O.label):"none"}|${P.volume.toFixed(1)}`}a.placeBottleInBox=w=>{const O=$;if(!O||O.sealed||O.held||O.shipping||O.bottleUid)return!1;const D=e.getBottle(w);if(!D)return!1;O.bottleUid=w,j();const P=D.label?.name||(D.contents?it(D.contents).product?.name:"Bottle")||"Bottle";return e.notify(`${P} placed in the shipping box. Press [E] on the box to seal it.`,"cyan","PACKAGING"),!0},a.returnBoxHome=w=>{const O=w.group;O.parent&&O.parent.remove(O),s.add(O),w.held=!1,w.onPad=!1,O.scale.setScalar(1),O.position.set(K.x,K.y,K.z),O.rotation.set(0,K.yaw,0),w.desc.hovered=!1,w.outline.material.opacity=0},a.placeBox=(w,O)=>{const D=w.group;D.parent&&D.parent.remove(D),s.add(D),w.held=!1,w.shipping=!1,D.scale.setScalar(1),D.position.copy(O.position),D.rotation.set(0,O.yaw||0,0),w.onPad=O.surfaceId==="outgoingPad",w.desc.hovered=!1,w.outline.material.opacity=0,w.onPad&&e.notify(w.sealed?"Sealed parcel on the Outgoing Pad — press [E] to ship it.":"Shipping box placed on the Outgoing Pad.","amber","PACKAGING")},a.isOnPad=w=>{const O=V.bounds;return!!w&&w.x>O.minX-.28&&w.x<O.maxX+.28&&w.z>O.minZ-.28&&w.z<=O.maxZ+.3};function ue(){const w=$;w.bottleUid=null,w.sealed=!1,w.sealing=0,w.flapProgress=1,w.tapeK=0,w.held=!1,w.onPad=!1,w.shipping=!1,w.shipT=0,w.built.tape.visible=!1,w.built.tapeSide.visible=!1,w.built.tape.scale.set(1,1,1),Ga(w.built,1),j(),a.returnBoxHome(w)}function ye(){const w=$;if(!w.sealed||w.shipping)return!1;const O=e.getBottle(w.bottleUid);if(!O)return e.notify("The parcel has no shipping bottle inside.","amber","SHIPPING"),!1;const D=[...e.state.contracts.active].map(S=>Dn[S.id]).filter(Boolean),P=O.contents?it(O.contents).productKey:"";D.sort((S,_)=>(S.product.key===P?0:1)-(_.product.key===P?0:1));let q=null,J=null;for(const S of D){const _=Kr(S,O);if(_.ok){q=S;break}J||(J={contract:S,res:_})}if(!q){let S="Accept a matching contract in Contracts before shipping this parcel.";if(J){const _=J.res.checks.find(F=>!F.pass);S=`Contract #${J.contract.id.slice(1)} inspection failed — ${_?`${_.label}: ${_.detail}`:"bottle does not meet the specification"}`}return e.notify(S,"red","SHIPPING REJECTED"),!1}const te=n.shipContract(q.id,O.uid);if(!te||!te.ok)return e.notify(te?.reason||"Shipment failed validation.","red","SHIPPING"),!1;for(e.notify(`Parcel dispatched to ${q.company} — ${wt(te.reward)} credited to the lab budget.`,"green","PAYMENT"),te.unlocked&&te.unlocked.length&&e.notify(`New catalog items unlocked: ${te.unlocked.join(", ")}`,"cyan","CATALOG UNLOCKED"),w.bottleUid=null,w.bottleSig="";w.bottleHolder.children.length;)w.bottleHolder.remove(w.bottleHolder.children[0]);return w.shipping=!0,w.shipT=0,w.onPad=!0,!0}a.shipParcel=ye;const Ae=new ze;Ae.name="bottle-tray",s.add(Ae),s.add(ae(.26,.02,.92,_e.shelfBoard,-3.04,.01,1.5)),s.add(ae(.28,.045,.03,_e.shelfMetal,-3.04,.022,1.03)),s.add(ae(.28,.045,.03,_e.shelfMetal,-3.04,.022,1.97)),s.add(ae(.03,.045,.09,_e.paper,-2.73,.02,1.98));let Ve=[],et="";const st=[1.16,1.3,1.44,1.58,1.72,1.86];function Ze(){for(const P of Ve)Ae.remove(P.holder);Ve=[];const w=i.fp?.hold?.kind==="shippingBottle"?i.fp.hold.bottleUid:null,O=e.state.bottles.filter(P=>P.contents&&P.contents.volume>.2).filter(P=>P.uid!==$.bottleUid&&P.uid!==w);O.slice(0,st.length).forEach((P,q)=>{const J=new ze;J.position.set(-3.04,.022,st[q]);const te=Za(P,{});te.scale.setScalar(.86),te.rotation.y=Math.PI/2,J.add(te);const S=Cn(.16,.28,.16,.14);S.material.opacity=0,J.add(S),Ae.add(J);const _={id:`tray-bottle-${P.uid}`,kind:"trayBottle",group:J,hovered:!1,getPrompt:()=>{const F=e.getBottle(P.uid);if(!F)return null;const Y=it(F.contents);return{key:"E",text:`Pick up Bottle · ${F.label?`${F.label.name} · ${F.label.batchId}`:"Unlabelled"} · ${Y.volume.toFixed(1)} mL`}},use:({fp:F})=>F.pickupBottleFromWorld(P.uid)};J.userData.interact=_,Ve.push({holder:J,outline:S,desc:_,uid:P.uid,baseY:J.position.y})}),et=`${O.map(P=>`${P.uid}|${P.label?JSON.stringify(P.label):""}|${P.contents.volume.toFixed(1)}`).join("||")}##${$.bottleUid||""}##${w||""}`}a.placeReagentBottle=({itemId:w,amount:O,position:D,yaw:P=.5})=>{const q=yt[w];if(!q)return null;const J=new ze,te=Ka(q,O,{});te.rotation.y=P,J.add(te),J.position.copy(D),h.add(J);const S={itemId:w,amount:O,group:J,def:q},_=Cn(.17,.31,.17,.155);_.material.opacity=0,J.add(_);const F={id:`loose-reagent-${g.length}`,kind:"looseReagent",group:J,hovered:!1,getPrompt:()=>({key:"E",text:`Pick up ${q.name}`}),use:({fp:Y})=>Y.pickupLooseReagent(S)};return J.userData.interact=F,S.desc=F,S.outline=_,S.baseY=J.position.y,g.push(S),S},a.takeLooseReagent=w=>{const O=g.indexOf(w);O>=0&&g.splice(O,1),h.remove(w.group),w.outline?.material?.dispose?.()};function G(w,O){let D=null,P=1/0;for(const q of t.nodes.values()){if(q.kind!=="vessel")continue;const J=q.group.position.x-w.x,te=q.group.position.z-w.z,S=Math.hypot(J,te);S<=O&&S<P&&(D=q,P=S)}return D}function ee(){for(const w of t.nodes.values()){if(w.kind!=="vessel")continue;const O=w.group.position.x-o.x,D=w.group.position.z-o.z;if(Math.abs(O)<.1&&Math.abs(D)<.1&&Math.abs(w.group.position.y-o.panY)<.07)return w}return null}function me(w,O){const D=r,P=ee();a._balVessel=P;const q=P&&P.contents?P.contents.volume*.997:0;a._balRawMass=q,P||(D.tare=0);const J=q+D.tare,te=D.desc.hovered,S=te||!!P;D.hover=at(D.hover,S?1:0,8,w),D.outline.material.opacity=D.hover*.55;const _={on:D.hover>.2,reading:(Math.abs(J)<.005?0:J).toFixed(2),status:P?"STABLE":"NO VESSEL"};D.screen.redraw(_),D.screen.material.emissiveIntensity=.25+D.hover*.9,D.group.position.y=at(D.group.position.y,te?.006:0,10,w)}function Ie(w,O){const D=a.ph;D.calT>0&&(D.calT=Math.max(0,D.calT-w),D.calT===0&&(D.calibrated=!0,e.notify("pH meter calibrated. Probe slope 99.4% — ready for measurement.","green","pH METER")));const P=G(D.probePoint,.25),q=D.desc.hovered;D.hover=at(D.hover,q||P||D.calT>0?1:0,8,w),D.outline.material.opacity=D.hover*.55;let J="----",te="DIP PROBE IN SAMPLE",S=D.calibrated?"pH":"UNCAL";D.calT>0?(J=D.calT>1.2?"7.00":D.calT>.5?"4.01":"OK",te="CALIBRATING",S="CAL"):P&&P.contents&&(J=(P.analysis||it(P.contents)).pH.toFixed(2),te=en(P.def),S="pH"),D.screen.redraw({on:D.hover>.2,reading:J,status:te,mode:S}),D.screen.material.emissiveIntensity=.25+D.hover*.9}function Me(w,O){const D=f,P=G(D.samplePoint,.25),q=D.desc.hovered;D.hover=at(D.hover,q||D.lidOpen?1:0,8,w),D.outline.material.opacity=D.hover*.55;const J=(D.lidOpen?-1.15:0)+(q?-.16*(1-Math.abs(Math.sin(O*2.2))):0);D.lidAngle=at(D.lidAngle,J,9,w),D.lidPivot.rotation.x=D.lidAngle;let te="—",S="CLOSED · [E] OPEN LID";if(D.lidOpen)if(P&&P.contents){const _=P.analysis||it(P.contents);te=`ABS ${(_.productKey==="cuso4"?.12+.6*Math.min(1,_.volume/100):.02+_.cuso4Conc*8+(_.indicator?.14:0)).toFixed(3)}`,S=`READING ${en(P.def)}`}else te="—",S="INSERT SAMPLE AT PORT";D.screen.redraw({on:D.hover>.2||D.lidOpen,reading:te,status:S,lid:D.lidOpen}),D.screen.material.emissiveIntensity=.25+D.hover*.9}function qe(w,O){if(!R)return;const D=R.desc.hovered;R.hover=at(R.hover,D?1:.35,8,w),R.outline.material.opacity=R.hover*.5;const P=e.state,q=Object.values(P.cart||{}).reduce((J,te)=>J+(Number(te)||0),0);R.screen.redraw({clock:e.clockLabel(),budget:wt(P.budget),contracts:P.contracts.active.length,deliveries:P.deliveries.length,cart:q,hovered:D,t:Math.round(O*4)/4}),R.screen.material.emissiveIntensity=.45+R.hover*.9}function St(w,O){const D=e.state.inventory.filter(P=>P.qty>0).map(P=>`${P.itemId}:${P.qty}`).join("|");D!==a._invSig&&(a._invSig=D,x());for(const P of v){const q=P.desc.hovered?1:0;P.outline.material.opacity=at(P.outline.material.opacity,q*.62,12,w);const J=q?.012:0;P.holder.position.y=at(P.holder.position.y,P.baseY+J,10,w)}for(const P of g){const q=P.desc.hovered?1:0;P.outline.material.opacity=at(P.outline.material.opacity,q*.62,12,w),P.group.position.y=at(P.group.position.y,P.baseY+(q?.01:0),10,w)}for(const P of Ve){const q=P.desc.hovered?1:0;P.outline.material.opacity=at(P.outline.material.opacity,q*.62,12,w),P.holder.position.y=at(P.holder.position.y,P.baseY+(q?.01:0),10,w)}}function I(w,O){e.state.deliveries.map(P=>`${P.id}:${P.eta}:${P.items.map(q=>q.itemId+q.qty).join(",")}`).join("|")!==T&&z();for(const P of E){P.removing&&(P.removeT+=w,P.removed=!0);const q=P.delivery.eta-e.state.clock;if(!P.arrived&&q<=0&&!P.removing&&(P.arrived=!0,P.pop=1),P.removing){P.removeT+=0,P.box.setFlapOpen(!0),Ga(P.box,qt(P.removeT*5,0,1)),P.marker.visible=!1;const _=1-qt((P.removeT-.25)/.25,0,1);if(P.group.scale.setScalar(Math.max(.001,_)),P.group.position.y=Pn+(1-_)*.1,P.outline.material.opacity=0,P.desc.hovered=!1,P.removeT>=.5){const F=P.delivery.id;L.remove(P.group),E=E.filter(Y=>Y!==P),T=e.state.deliveries.map(Y=>`${Y.id}:${Y.eta}`).join("|"),e.unpackDelivery(F);return}continue}if(P.pop>0){P.pop=Math.max(0,P.pop-w*3.2);const _=1+Math.sin((1-P.pop)*Math.PI)*.14*P.pop;P.group.scale.setScalar(_)}else P.group.scale.setScalar(1);P.marker.visible=!P.arrived,P.arrived||(P.marker.rotation.y=O*1.6+P.phase,P.marker.position.y=.44+Math.sin(O*2.4+P.phase)*.025);const J=P.desc.hovered&&P.arrived,te=P.arrived?2282478:16096779;P.outline.material.color.setHex(te);const S=J?.8:P.arrived?.16+.06*Math.sin(O*2.5+P.phase):.08;P.outline.material.opacity=at(P.outline.material.opacity,S,10,w),P.group.position.y=at(P.group.position.y,Pn+(J?.012:0),10,w)}}function ot(w,O){const D=$;if(D.bottleUid&&!D.sealed){const q=e.getBottle(D.bottleUid);if(!q||!q.contents||q.contents.volume<=.2)D.bottleUid=null,j();else{const J=it(q.contents);`${D.bottleUid}|${q.label?JSON.stringify(q.label):"none"}|${J.volume.toFixed(1)}`!==D.bottleSig&&j()}}if(D.shipping){D.shipT+=w;const q=qt(D.shipT/.55,0,1);D.group.position.y=V.surface.y+q*.55,D.group.position.z=3.95+q*.42,D.group.scale.setScalar(Math.max(.001,1-q*.75)),D.outline.material.opacity=0,D.shipT>=.6&&ue();return}if(D.sealing>0){D.sealing=Math.max(0,D.sealing-w);const q=qt(D.sealing/.7,0,1);D.flapProgress=q,Ga(D.built,q);const J=qt((.3-q)/.25,0,1);D.tapeK=J,D.built.tape.visible=J>.01,D.built.tapeSide.visible=J>.01,D.built.tape.scale.z=Math.max(.001,J),D.built.tapeSide.scale.x=Math.max(.001,J),D.sealing===0&&(D.sealed=!0,D.flapProgress=0,D.tapeK=1,D.built.tape.visible=!0,D.built.tapeSide.visible=!0,D.built.tape.scale.z=1,D.built.tapeSide.scale.x=1,e.notify("Shipping box sealed. Carry it to the Outgoing Drop-off Pad.","green","PACKAGING"))}let P=0;D.held||(D.desc.hovered?P=.65:D.sealed&&D.onPad&&(P=.28+.1*Math.sin(O*3))),D.outline.material.opacity=at(D.outline.material.opacity,P,10,w),D.outline.material.color.setHex(D.sealed?3462041:2282478)}let Be=.25;return a.update=(w,O)=>{const D=a.fp;me(w),Ie(w),Me(w,O),qe(w,O),St(w),I(w,O),ot(w,O);const P=e.state.bottles.filter(S=>S.contents&&S.contents.volume>.2),q=D?.hold?.kind==="shippingBottle"?D.hold.bottleUid:null;`${P.map(S=>`${S.uid}|${S.label?JSON.stringify(S.label):""}|${S.contents.volume.toFixed(1)}`).join("||")}##${$.bottleUid||""}##${q||""}`!==et&&Ze();const te=D?.hold?.kind==="box"&&D.placeTarget?.surface?.kind==="pad"||D?.hoveredDesc?.kind==="shippingBox"&&$.sealed&&$.onPad;Be=at(Be,te?1.15:.28,8,w),Z.emissiveIntensity=Be+(te?.2*Math.sin(O*7):0),a.padCornerMat.emissiveIntensity=.4+Be*.5},a.reset=()=>{a._invSig="",T="",et="",T="__force__",z(),ue();for(const w of[...g])h.remove(w.group),w.outline?.material?.dispose?.();g=[];for(const w of E)L.remove(w.group);E=[],T="",et="",r.tare=0,c.calT=0,c.calibrated=!1,f.lidOpen=!1,a._balVessel=null,a._balRawMass=0},a._invSig=null,a}const Qi=new mn(0,0,0,"YXZ"),es=new C,xv={type:"change"},bv={type:"lock"},Sv={type:"unlock"},jc=.002,Kc=Math.PI/2;class Mv extends Id{constructor(e,t=null){super(e,t),this.isLocked=!1,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.pointerSpeed=1,this._onMouseMove=Ev.bind(this),this._onPointerlockChange=Tv.bind(this),this._onPointerlockError=wv.bind(this),this.domElement!==null&&this.connect(this.domElement)}connect(e){super.connect(e),this.domElement.ownerDocument.addEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.addEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.addEventListener("pointerlockerror",this._onPointerlockError)}disconnect(){this.domElement.ownerDocument.removeEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.removeEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.removeEventListener("pointerlockerror",this._onPointerlockError)}dispose(){this.disconnect()}getDirection(e){return e.set(0,0,-1).applyQuaternion(this.object.quaternion)}moveForward(e){if(this.enabled===!1)return;const t=this.object;es.setFromMatrixColumn(t.matrix,0),es.crossVectors(t.up,es),t.position.addScaledVector(es,e)}moveRight(e){if(this.enabled===!1)return;const t=this.object;es.setFromMatrixColumn(t.matrix,0),t.position.addScaledVector(es,e)}lock(e=!1){this.domElement.requestPointerLock({unadjustedMovement:e})}unlock(){this.domElement.ownerDocument.exitPointerLock()}}function Ev(i){if(this.enabled===!1||this.isLocked===!1)return;const e=this.object;Qi.setFromQuaternion(e.quaternion),Qi.y-=i.movementX*jc*this.pointerSpeed,Qi.x-=i.movementY*jc*this.pointerSpeed,Qi.x=Math.max(Kc-this.maxPolarAngle,Math.min(Kc-this.minPolarAngle,Qi.x)),e.quaternion.setFromEuler(Qi),this.dispatchEvent(xv)}function Tv(){this.domElement.ownerDocument.pointerLockElement===this.domElement?(this.dispatchEvent(bv),this.isLocked=!0):(this.dispatchEvent(Sv),this.isLocked=!1)}function wv(){console.error("THREE.PointerLockControls: Unable to use Pointer Lock API")}const Zc={type:"change"},xl={type:"start"},Hd={type:"end"},La=new eo,Jc=new jn,Av=Math.cos(70*jh.DEG2RAD),It=new C,Qt=2*Math.PI,ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qo=1e-6;class Rv extends Id{constructor(e,t=null){super(e,t),this.state=ft.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:is.ROTATE,MIDDLE:is.DOLLY,RIGHT:is.PAN},this.touches={ONE:ts.ROTATE,TWO:ts.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Tn,this._lastTargetPosition=new C,this._quat=new Tn().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mc,this._sphericalDelta=new mc,this._scale=1,this._panOffset=new C,this._rotateStart=new Le,this._rotateEnd=new Le,this._rotateDelta=new Le,this._panStart=new Le,this._panEnd=new Le,this._panDelta=new Le,this._dollyStart=new Le,this._dollyEnd=new Le,this._dollyDelta=new Le,this._dollyDirection=new C,this._mouse=new Le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Pv.bind(this),this._onPointerDown=Cv.bind(this),this._onPointerUp=Lv.bind(this),this._onContextMenu=Fv.bind(this),this._onMouseWheel=Nv.bind(this),this._onKeyDown=Uv.bind(this),this._onTouchStart=Ov.bind(this),this._onTouchMove=kv.bind(this),this._onMouseDown=Iv.bind(this),this._onMouseMove=Dv.bind(this),this._interceptControlDown=Bv.bind(this),this._interceptControlUp=Hv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zc),this.update(),this.state=ft.NONE}update(e=null){const t=this.object.position;It.copy(t).sub(this.target),It.applyQuaternion(this._quat),this._spherical.setFromVector3(It),this.autoRotate&&this.state===ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Qt:n>Math.PI&&(n-=Qt),s<-Math.PI?s+=Qt:s>Math.PI&&(s-=Qt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(It.setFromSpherical(this._spherical),It.applyQuaternion(this._quatInverse),t.copy(this.target).add(It),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=It.length();o=this._clampDistance(r*this._scale);const l=r-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const r=new C(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),o=It.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(La.origin.copy(this.object.position),La.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(La.direction))<Av?this.object.lookAt(this.target):(Jc.setFromNormalAndCoplanarPoint(this.object.up,this.target),La.intersectPlane(Jc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Qo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qo||this._lastTargetPosition.distanceToSquared(this.target)>Qo?(this.dispatchEvent(Zc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Qt/60*this.autoRotateSpeed*e:Qt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){It.setFromMatrixColumn(t,0),It.multiplyScalar(-e),this._panOffset.add(It)}_panUp(e,t){this.screenSpacePanning===!0?It.setFromMatrixColumn(t,1):(It.setFromMatrixColumn(t,0),It.crossVectors(this.object.up,It)),It.multiplyScalar(e),this._panOffset.add(It)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;It.copy(s).sub(this.target);let a=It.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,a=t-n.top,o=n.width,r=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(a/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,r=(e.pageY+t.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Cv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Pv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Lv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hd),this.state=ft.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Iv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case is.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ft.DOLLY;break;case is.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ft.ROTATE}break;case is.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ft.PAN}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(xl)}function Dv(i){switch(this.state){case ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Nv(i){this.enabled===!1||this.enableZoom===!1||this.state!==ft.NONE||(i.preventDefault(),this.dispatchEvent(xl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Hd))}function Uv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ov(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ts.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ft.TOUCH_ROTATE;break;case ts.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ft.TOUCH_PAN;break;default:this.state=ft.NONE}break;case 2:switch(this.touches.TWO){case ts.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ft.TOUCH_DOLLY_PAN;break;case ts.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ft.TOUCH_DOLLY_ROTATE;break;default:this.state=ft.NONE}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(xl)}function kv(i){switch(this._trackPointer(i),this.state){case ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ft.NONE}}function Fv(i){this.enabled!==!1&&i.preventDefault()}function Bv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Hv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const zv=new Le(0,0),Gv={mantle:.14,jack:.46},Cs=2.15,ci=.27,Qc=1.62,ed={x:.25,z:2.75},Vv="WASD move · MOUSE look · E use · LMB place / pour · RMB or G drop · TAB release cursor",Wv="Drag empty space to orbit · Click glassware to select · ENTER FIRST-PERSON to walk the lab",td=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function er(i){let e=i;for(;e;){if(e.visible===!1)return!1;e=e.parent}return!0}class $v{constructor(e,t,n,s){this.lab=e,this.game=t,this.ctx=n,this.stations=s,this.apparatus=n.apparatus,s.fp=this;const a=e.renderer.domElement,o=e.camera;this.dom=a,this.camera=o,this.isLocked=!1,this.keys={},this.mouseDown=!1,this.vel=new Le,this.bobPhase=0,this.moveAmt=0;const r=new Rv(o,a);r.target.set(0,.16,.42),r.enableDamping=!1,r.minDistance=.6,r.maxDistance=5.8,r.maxPolarAngle=Math.PI*.492,r.update(),this.orbit=r,e.controls=r,this.plc=new Mv(o,a),e.fp=this,e.hold=null,this.elLayer=document.getElementById("fp-layer"),this.elCross=document.getElementById("fp-crosshair"),this.elPrompt=document.getElementById("fp-prompt"),this.elHand=document.getElementById("fp-hand"),this.elHint=document.getElementById("fp-hint"),this.elEnter=document.getElementById("fp-enter"),this._promptKey="",this._handKey="",this._hintKey="",this.root=new ze,this.root.name="fp-helpers",e.scene.add(this.root),this.viewRoot=new ze,this.viewRoot.name="fp-viewmodel",o.add(this.viewRoot),this.ghost=new ze,this.ghost.name="fp-ghost",this.ghost.visible=!1,e.scene.add(this.ghost);const l=qr({type:"shipping",w:.36,h:.26,d:.3});l.group.traverse(d=>{d.isMesh&&(d.material=_e.ghost,d.castShadow=!1,d.receiveShadow=!1)}),this.ghostBox=l,this.ghost.add(l.group);const c=new xt(.005,.008,1,8,1,!0);this.stream=new ce(c,_e.stream),this.stream.visible=!1,this.stream.frustumCulled=!1,this.root.add(this.stream),this.raycaster=new Ld,this.raycaster.far=4.2,this._v1=new C,this._v2=new C,this._v3=new C,this._q1=new Tn,this._up=new C(0,1,0),this.hold=null,this.hoveredDesc=null,this.hoveredTarget=null,this.pourTarget=null,this.placeTarget=null,this.pourTopY=0,this.isPouring=!1,this._wasPouring=!1,this._pourSyncT=0,this._pourMsgT=0,this._placeDeniedT=0,this.equip=1,this._pourTilt=0,this._vmPos=new C,this._vmRot=new mn,this._onLock=()=>this._handleLock(),this._onUnlock=()=>this._handleUnlock(),this.plc.addEventListener("lock",this._onLock),this.plc.addEventListener("unlock",this._onUnlock),this._onKeyDown=d=>this._keyDown(d),this._onKeyUp=d=>this._keyUp(d),this._onMouseDown=d=>this._mouseDownHandler(d),this._onMouseUp=d=>{d.button===0&&(this.mouseDown=!1)},this._onContext=d=>{(this.isLocked||this.hold)&&d.preventDefault()},this._onBlur=()=>{this.keys={},this.mouseDown=!1},this._onDblClick=d=>{this.isLocked||d.target===a&&this.requestLock()},window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),a.addEventListener("mousedown",this._onMouseDown),window.addEventListener("mouseup",this._onMouseUp),a.addEventListener("contextmenu",this._onContext),window.addEventListener("blur",this._onBlur),a.addEventListener("dblclick",this._onDblClick),this.elEnter&&(this._onEnterClick=d=>{d.preventDefault(),this.elEnter.blur(),this.requestLock()},this.elEnter.addEventListener("click",this._onEnterClick)),this._refreshChrome()}blocksApparatus(){return this.isLocked||!!this.hold}requestLock(){try{const e=this.dom.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>{this._showPointerError()})}catch{this._showPointerError()}}_showPointerError(){this.game.notify("Pointer lock was blocked. Click ENTER FIRST-PERSON again or use the orbit view.","amber","FIRST PERSON")}unlock(){if(document.pointerLockElement===this.dom)try{document.exitPointerLock()}catch{}}_handleLock(){this.isLocked=!0,this.orbit.enabled=!1,this.keys={},this.mouseDown=!1,this.elLayer&&this.elLayer.classList.add("locked"),this._refreshChrome()}_handleUnlock(){this.isLocked=!1,this.orbit.enabled=!0,this.keys={},this.mouseDown=!1;const e=this.camera;e.getWorldDirection(this._v1),this._v1.y=Math.max(-.45,Math.min(.35,this._v1.y)),this._v1.normalize(),this.orbit.target.copy(e.position).addScaledVector(this._v1,1.9),this.orbit.update(),this.elLayer&&this.elLayer.classList.remove("locked"),this._setPrompt(null),this.hoveredDesc&&(this.hoveredDesc.hovered=!1,this.hoveredDesc=null),this.ghost.visible=!1,this._refreshChrome()}_refreshChrome(){const e=this.isLocked?Vv:Wv;e!==this._hintKey&&this.elHint&&(this._hintKey=e,this.elHint.textContent=e),this.elEnter&&(this.elEnter.hidden=this.isLocked),document.body.classList.toggle("fp-locked",this.isLocked),this.elLayer&&this.elLayer.classList.toggle("is-locked",this.isLocked),this.elLayer&&this.elLayer.classList.toggle("is-holding",!!this.hold)}_isTyping(e){const t=e.target;if(!t||!t.tagName)return!1;const n=t.tagName;return n==="INPUT"||n==="TEXTAREA"||n==="SELECT"||t.isContentEditable}_keyDown(e){if(!this._isTyping(e)){if(e.code==="Tab"){this.isLocked&&(e.preventDefault(),this.unlock());return}if(e.code==="Escape"){this.isLocked&&this.unlock();return}if(e.code==="KeyG"&&!e.repeat&&this.hold){e.preventDefault(),this.cancelHeld();return}if(this.isLocked){if(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)){this.keys[e.code]=!0,e.preventDefault();return}if(e.code==="KeyF"){this.keys.KeyF=!0,e.preventDefault();return}e.code==="KeyE"&&!e.repeat&&(e.preventDefault(),this._onUseKey())}}}_keyUp(e){this.keys[e.code]=!1}_mouseDownHandler(e){!this.isLocked||!this.hold||(e.button===0?(this.hold.kind==="reagent"?this.mouseDown=!0:(this.mouseDown=!0,this.tryPlaceHeld()),e.preventDefault()):e.button===2&&(this.cancelHeld(),e.preventDefault()))}_onUseKey(){if(this.hold){if(this.hold.kind==="box"){const t=this.hold.box;if(!(this.stations.isOnPad(this.camera.position)||this.placeTarget?.surface?.id==="outgoingPad")){this.game.notify(t.sealed?"Carry the sealed parcel to the amber Outgoing Drop-off Pad, then press [E].":"Seal this box at the Packaging Desk before shipping.","amber","PACKAGING");return}if(!t.sealed){this.game.notify("The box is still open — press [E] on the Packaging Desk to seal it.","amber","PACKAGING");return}this._placeBoxOnPadAndShip()}return}const e=this.hoveredTarget;if(e){if(e.type==="node"){const t=e.node;t&&this.apparatus.nodes.has(t.uid)&&this.pickupNode(t.uid)}else if(e.type==="station"){const t=e.desc;try{t.use?.({fp:this,game:this.game,apparatus:this.apparatus,stations:this.stations,ctx:this.ctx})}catch(n){console.error("[CHEMWORKS] station action failed",n)}}}}_ghostForItem(e){const t=os(e),n=t.group;return n.traverse(s=>{s.isMesh&&(s.material=_e.ghost,s.castShadow=!1,s.receiveShadow=!1)}),{group:n,ports:t.ports||[]}}_normalizeWrapper(e,t=.27,n=.72){const a=new An().setFromObject(e).getSize(new C),o=Math.max(a.x,a.y,a.z,.001);return Math.min(n,t/o)}_attachHeld(e){const t=e.viewmodel,n=e.wrapper;n.parent!==this.viewRoot&&this.viewRoot.add(n),this.hold=e,this.lab.hold=e,this.equip=0,this._pourTilt=0,this.mouseDown=!1,this.isPouring=!1,n.visible=!0,this._vmPos.set(t.base[0],t.base[1]-.24,t.base[2]),this._vmRot.set(t.rot[0],t.rot[1],t.rot[2]),n.position.copy(this._vmPos),n.rotation.copy(this._vmRot),n.scale.setScalar(t.scale*.55),this._refreshChrome()}_releaseHeld(){const e=this.hold;e&&(e.wrapper?.parent&&e.wrapper.parent.remove(e.wrapper),e.visual&&e.visual.parent===e.wrapper&&e.wrapper.remove(e.visual),e.ghostVisual&&e.ghostVisual.parent===this.ghost&&this.ghost.remove(e.ghostVisual)),this.hold=null,this.lab.hold=null,this.ghost.visible=!1,this.ghost.scale.setScalar(1),this.pourTarget=null,this.placeTarget=null,this.isPouring=!1,this._pourTilt=0,this.stream.visible=!1,this.mouseDown=!1,this._setPrompt(null),this._setHand(""),this._refreshChrome()}_makeHeldWrapper(e,t){const n=new ze;return n.add(e),e.position.set(0,0,0),e.rotation.set(0,0,0),e.scale.setScalar(1),e.traverse(s=>{s.isMesh&&(s.castShadow=!1)}),n}pickupInventoryItem(e){if(this.hold)return;const t=yt[e];if(!t||this.game.inventoryQty(e)<1){this.game.notify("None left in stock on the shelf.","amber","STOCKROOM");return}const n=os(t),s=n.group,a=this._ghostForItem(t),o=this._normalizeWrapper(s,.27,.68),r=this._makeHeldWrapper(s,o);this.game.removeInventory(e,1),this.game.commit();const l={kind:"apparatusItem",itemId:e,def:t,visual:s,wrapper:r,ghostVisual:a.group,ports:n.ports||[],contents:null,fromShelf:!0,viewmodel:{base:[.3,-.3,-.62],rot:[0,-.42,.08],scale:o}};this._attachHeld(l)}pickupShelfReagent(e){if(this.hold)return;const t=yt[e],n=this.game.inventoryQty(e);if(!t||n<.1)return;const s=Math.min(n,t.pack||500);this._pickupReagent(t,e,s)}pickupLooseReagent(e){if(this.hold||!e)return;const t=e.amount>.05?e.amount:Math.min(this.game.inventoryQty(e.itemId),e.def.pack||500);if(this.game.inventoryQty(e.itemId)<.05){this.game.notify("No stock left in inventory for this reagent.","amber","PACKAGING");return}this.stations.takeLooseReagent(e),this._pickupReagent(e.def,e.itemId,Math.min(t,this.game.inventoryQty(e.itemId)))}_pickupReagent(e,t,n){const s=Ka(e,n,{}),a=this._makeHeldWrapper(s,.95),o={kind:"reagent",itemId:t,def:e,amount:n,visual:s,wrapper:a,ghostVisual:Ka(e,n,{ghost:!0}),viewmodel:{base:[.33,-.25,-.6],rot:[-.08,-.35,.12],scale:.95}};this._attachHeld(o)}pickupBottleFromWorld(e){if(this.hold)return;const t=this.game.getBottle(e);if(!t||!t.contents||t.contents.volume<=.2){this.game.notify("That bottle is empty.","amber","PACKAGING");return}const n=Za(t,{}),s=this._makeHeldWrapper(n,.95),a={kind:"shippingBottle",bottleUid:e,bottle:t,visual:n,wrapper:s,ghostVisual:Za(t,{ghost:!0}),viewmodel:{base:[.33,-.25,-.58],rot:[-.08,-.45,.1],scale:.95}};this._attachHeld(a)}pickupBox(e){if(this.hold)return;const t=e.group;t.position.set(0,0,0),t.rotation.set(0,0,0),t.scale.setScalar(1);const n=new ze;n.add(t),t.traverse(a=>{a.isMesh&&(a.castShadow=!1)});const s={kind:"box",box:e,visual:t,wrapper:n,viewmodel:{base:[.34,-.36,-.8],rot:[-.3,.55,.04],scale:.9,bob:.6}};this._attachHeld(s)}pickupNode(e){if(this.hold)return;const t=this.apparatus.nodes.get(e);if(!t)return;const n=t.itemId,s=yt[n];if(!s)return;const a=t.contents?Va(t.contents):null,o=os(s),r=o.group,l=this._ghostForItem(s),c=this._normalizeWrapper(r,.27,.68),d=this._makeHeldWrapper(r,c);this.apparatus.removeNode(e,{returnToInventory:!1,commit:!1}),this.apparatus.syncToState(!0),this.game.emit("change");const f={kind:"apparatusItem",itemId:n,def:s,visual:r,wrapper:d,ghostVisual:l.group,ports:o.ports||[],contents:a,fromBench:!0,viewmodel:{base:[.3,-.3,-.62],rot:[0,-.42,.08],scale:c}};this._attachHeld(f)}cancelHeld(){const e=this.hold;e&&(e.kind==="apparatusItem"?(this.game.addInventory(e.itemId,1),e.contents&&e.contents.volume>.5&&this.game.notify(`${e.contents.volume.toFixed(0)} mL of liquid was discarded returning ${en(e.def)} to inventory.`,"amber","BENCH"),this.game.commit()):e.kind==="box"&&(e.visual.parent===e.wrapper&&e.wrapper.remove(e.visual),this.stations.returnBoxHome(e.box)),this._releaseHeld())}_denyPlacement(e){const t=performance.now();t-this._placeDeniedT<900||(this._placeDeniedT=t,this.game.notify(e,"amber","PLACEMENT"))}tryPlaceHeld(){const e=this.hold;if(!e)return;const t=this.placeTarget;if(e.kind==="apparatusItem"){if(!t){this._denyPlacement("Aim at a workbench, the analytical balance, or a compatible ground-glass socket.");return}const n=e.contents?Va(e.contents):void 0;if(t.type==="snap"){const s=this.apparatus.createNode(e.itemId,{position:t.position.toArray(),quaternion:t.quaternion.toArray(),contents:n});if(!s){this._denyPlacement("Could not place that part.");return}const a=this.apparatus.connect(t.node.uid,t.port.id,s.uid,t.myPort.id,{commit:!1});this.apparatus.syncToState(!0),this.game.emit("change"),a?this.game.notify(`${e.def.name} snapped to ${t.node.def.name} (${t.port.size} joint).`,"cyan","JOINT"):this.game.notify(`${e.def.name} placed on the bench.`,"cyan","BENCH"),this._releaseHeld();return}if(t.type==="surface"){if(t.surface.kind==="shelf"){this.cancelHeld();return}if(!this.apparatus.createNode(e.itemId,{position:t.position.toArray(),contents:n})){this._denyPlacement("Could not place that part.");return}this.apparatus.syncToState(!0),this.game.emit("change");const a=t.onSupport?t.onSupport.def.name:t.surface.label;this.game.notify(`${e.def.name} placed on ${a}.`,"cyan","BENCH"),this._releaseHeld();return}return}if(e.kind==="reagent"){if(t?.type==="surface"){if(t.surface.kind==="shelf"){this.game.notify(`${e.def.name} returned to stockroom stock.`,"cyan","STOCKROOM"),this._releaseHeld();return}this.stations.placeReagentBottle({itemId:e.itemId,amount:e.amount,position:t.position.clone(),yaw:.55+t.position.x*.7%1}),this.game.notify(`${e.def.name} set down on ${t.surface.label}.`,"cyan","REAGENTS"),this._releaseHeld()}else this._denyPlacement("Aim at a workbench or shelf surface to set the bottle down, or at an open vessel to pour.");return}if(e.kind==="shippingBottle"){t?.type==="box"?this.stations.placeBottleInBox(e.bottleUid)&&this._releaseHeld():this._denyPlacement("Aim at the open shipping box on the Packaging Desk to place the bottle inside.");return}e.kind==="box"&&(t?.type==="box"?(e.visual.parent===e.wrapper&&e.wrapper.remove(e.visual),this.stations.placeBox(e.box,{surfaceId:t.surface.id,surface:t.surface,position:t.position.clone(),yaw:t.yaw}),this._releaseHeld()):this._denyPlacement("Aim at the Packaging Desk or the glowing Outgoing Drop-off Pad to set the box down."))}_placeBoxOnPadAndShip(){const e=this.hold;if(!e||e.kind!=="box")return;const t=this.lab.surfaceById("outgoingPad");t&&(e.visual.parent===e.wrapper&&e.wrapper.remove(e.visual),this.stations.placeBox(e.box,{surfaceId:"outgoingPad",surface:t,position:new C(.65,t.y,3.95),yaw:.05}),this._releaseHeld(),this.stations.shipParcel())}_canPourInto(e){if(!e||e.kind!=="vessel"||!e.contents)return!1;const t=this.hold;return!(!t||t.kind!=="reagent"||t.amount<=.05||this.game.inventoryQty(t.itemId)<=.05||(t.def.unit||"mL")==="mL"&&e.capacity-e.contents.volume<=.25)}_doPour(e){const t=this.hold,n=this.pourTarget;if(!t||t.kind!=="reagent"||!n)return;const s=this.game.inventoryQty(t.itemId);if(s<=.01||t.amount<=.01)return;const a=(t.def.unit||"mL")==="mL";let o=Math.min((a?24:5)*e,t.amount,s);if(a&&(o=Math.min(o,Math.max(0,n.capacity-n.contents.volume))),o<=1e-4){this._pourMsgT-=e,this._pourMsgT<=0&&(this._pourMsgT=1.2,this.game.notify(`${en(n.def)} is full.`,"amber","POUR"));return}const r=jr(n.contents,t.itemId,o,n.capacity);if(!r.ok){this._pourMsgT-=e,this._pourMsgT<=0&&(this._pourMsgT=1.2,this.game.notify(r.reason||"Cannot pour into that vessel.","amber","POUR"));return}this.game.removeInventory(t.itemId,r.added),t.amount-=r.added,n.analysis=it(n.contents);const l=t.visual.userData.liquid;if(l){const c=t.visual.userData.liquidPack||t.def.pack||500,d=qt(t.amount/c,.001,1);l.scale.y=d,l.position.y=.008+(t.visual.userData.liquidFullH||.145)*d/2}this._pourDirty=!0,this._pourSyncT+=e,this._pourSyncT>=.22&&(this._pourSyncT=0,this.apparatus.syncToState(!1),this.game.emit("change"))}_beginPourStream(){const e=this.hold,t=this.pourTarget;if(!e||!t)return;const n=new An().setFromObject(t.group);this.pourTopY=n.max.y-.015}_updateStream(e){if(!(this.isPouring&&this.hold?.kind==="reagent"&&this.pourTarget)){this.stream.visible=!1;return}const n=this.hold,s=this.pourTarget;this.camera.updateMatrixWorld(!0),n.visual.updateWorldMatrix(!0,!1);const a=this._v1.set(0,.283,0).applyMatrix4(n.visual.matrixWorld),o=this._v2.set(s.group.position.x,this.pourTopY,s.group.position.z),r=this._v3.copy(o).sub(a),l=r.length();if(l<.015){this.stream.visible=!1;return}r.multiplyScalar(1/l),this.stream.visible=!0,this.stream.position.copy(a).addScaledVector(r,l*.5),this.stream.quaternion.setFromUnitVectors(this._up,r);const c=1+Math.sin(e*28)*.12;this.stream.scale.set(c,l,c),_e.stream.opacity=.62+.16*Math.sin(e*22)}_apparatusHit(){const e=this.raycaster.intersectObject(this.apparatus.root,!0);for(const t of e){const n=t.object;if(t.distance>2.9)break;if(n.isLine||n.isLineSegments||!er(n))continue;const s=n.userData;if(s.portRing||s.portHit)continue;const a=s.nodeUid;if(!a)continue;const o=this.apparatus.nodes.get(a);if(o)return{node:o,hit:t}}return null}_surfaceHit(e,t=3.4){let n=null;for(const s of this.lab.surfaces){if(!s.mesh||!s.mesh.visible||e&&!e(s))continue;s.mesh.updateWorldMatrix(!0,!1);const a=this.raycaster.intersectObject(s.mesh,!1);if(!a.length)continue;const o=a[0];o.distance>t||(!n||o.distance<n.distance)&&(n={surface:s,point:o.point.clone(),distance:o.distance})}return n}_computePortSnap(e){if(!e.ports||!e.ports.length)return null;const t=this._apparatusHit();if(!t)return null;const n=t.node;let s=null;for(const f of n.ports)if(!this.apparatus.isPortConnected(n.uid,f.id))for(const u of e.ports){if(!this.apparatus.compatiblePorts(u,f))continue;const m=this.apparatus.portWorldPos(n,f).distanceTo(t.hit.point);(!s||m<s.dist)&&(s={tp:f,hp:u,dist:m})}if(!s)return null;const a=this.apparatus.portWorldPos(n,s.tp),o=this.apparatus.portWorldDir(n,s.tp),r=s.hp.localDir.clone().normalize(),l=new Tn().setFromUnitVectors(r,o.clone().negate()),c=s.hp.localPos.clone().applyQuaternion(l),d=a.clone().sub(c).addScaledVector(o,-.02);return{type:"snap",node:n,port:s.tp,myPort:s.hp,position:d,quaternion:l}}_computeSurfaceTarget(e){const t=e.def,n=u=>u.kind==="table"||u.kind==="shelf"?!0:u.kind==="pan"?t?.kind==="vessel":!1,s=this._surfaceHit(n,3.2);if(!s)return null;const a=s.surface,o=a.bounds;if(a.kind==="shelf"){let u=.5775,p=1/0;for(const v of[.1175,.5775,1.0375]){const g=Math.abs(v-s.point.y);g<p&&(p=g,u=v)}const m=qt(s.point.z,o.minZ+.06,o.maxZ-.06);return{type:"surface",surface:a,position:new C(-3.8,u,m),onSupport:null}}const r=a.kind==="pan"?.012:.07;let l=qt(s.point.x,o.minX+r,o.maxX-r),c=qt(s.point.z,o.minZ+r,o.maxZ-r),d=a.y,f=null;if(a.kind==="table"&&t?.kind==="vessel"){let u=null;for(const p of this.apparatus.nodes.values()){if(p.kind!=="mantle"&&p.kind!=="jack")continue;const m=Math.hypot(p.group.position.x-l,p.group.position.z-c);m<.36&&(!u||m<u.d)&&(u={s:p,d:m})}u&&(f=u.s,l=u.s.group.position.x,c=u.s.group.position.z,d=u.s.group.position.y+Gv[u.s.kind])}return{type:"surface",surface:a,position:new C(l,d,c),onSupport:f}}_boxRayHit(){const e=this.stations.boxState;if(!e||e.held||e.shipping||!e.group||!e.group.parent)return null;e.group.updateWorldMatrix(!0,!0);const t=this.raycaster.intersectObject(e.group,!0);for(const n of t)if(!(n.object.isLine||n.object.isLineSegments)&&er(n.object)){if(n.distance>2.75)break;return n}return null}_setGhost(e,t,n,s=1){if(!e){this.ghost.visible=!1;return}if(e.parent!==this.ghost){for(;this.ghost.children.length;)this.ghost.remove(this.ghost.children[0]);this.ghost.add(e)}this.ghost.visible=!0,this.ghost.position.copy(t),n?this.ghost.quaternion.copy(n):this.ghost.quaternion.identity(),this.ghost.scale.setScalar(s)}_updateHeldHover(){const e=this.hold;if(e.kind==="reagent"){const t=this._apparatusHit();if(t&&this._canPourInto(t.node)){this.pourTarget=t.node,this.ghost.visible=!1,this._setPrompt({key:"HOLD LMB / F",text:`Pour ${e.def.name} into ${en(t.node.def)}`});return}const n=this._computeSurfaceTarget(e);if(n){this.placeTarget=n,this._setGhost(e.ghostVisual,n.position,null,1);const s=n.surface.kind==="shelf";e.ghostVisual.rotation.set(0,s?Math.PI/2:.55,0),s&&this.ghost.scale.setScalar(.85),this._setPrompt({key:"LMB",text:`Place ${e.def.name} on ${n.surface.label}`})}else this.ghost.visible=!1,this._setPrompt({info:!0,text:"Aim at an open vessel to pour, or at a bench surface to set the bottle down · G put away"});return}if(e.kind==="apparatusItem"){const t=this._computePortSnap(e);if(t){this.placeTarget=t,this._setGhost(e.ghostVisual,t.position,t.quaternion,1),e.ghostVisual.rotation.set(0,0,0),this._setPrompt({key:"LMB",text:`Snap ${en(e.def)} onto ${en(t.node.def)} · ${t.port.size} ${t.port.type}`});return}const n=this._computeSurfaceTarget(e);if(n){this.placeTarget=n;const s=n.surface.kind==="shelf";this._setGhost(e.ghostVisual,n.position,null,s?.85:1),e.ghostVisual.rotation.set(0,s?Math.PI/2:0,0);const a=n.onSupport?n.onSupport.def.name:n.surface.label;this._setPrompt({key:"LMB",text:`Place ${en(e.def)} on ${a}`})}else this.ghost.visible=!1,this._setPrompt({info:!0,text:"Aim at a workbench, the analytical balance, or a compatible ground-glass socket · G drop"});return}if(e.kind==="shippingBottle"){const t=this._boxRayHit(),n=this.stations.boxState;if(t&&n)if(n.sealed||n.sealing>0)this.ghost.visible=!1,this._setPrompt({info:!0,text:"Shipping box is sealed — lift it to the Outgoing Pad when ready"});else if(n.bottleUid)this.ghost.visible=!1,this._setPrompt({info:!0,text:"Shipping box already holds a bottle"});else{n.group.updateWorldMatrix(!0,!1);const s=new C(0,.02,0).applyMatrix4(n.group.matrixWorld),a=n.group.getWorldQuaternion(new Tn);this.placeTarget={type:"box",box:n},this._setGhost(e.ghostVisual,s,a,.7);const o=e.bottle.label?.name||it(e.bottle.contents)?.product?.name||"bottle";this._setPrompt({key:"LMB",text:`Place ${o} bottle in Shipping Box`})}else this.ghost.visible=!1,this._setPrompt({info:!0,text:"Carry the bottle to the open Shipping Box on the Packaging Desk (see PACKAGING) · G put back"});return}if(e.kind==="box"){const t=this._surfaceHit(n=>n.id==="packDesk"||n.kind==="pad",3.4);if(t){const n=t.surface,s=n.bounds,a=n.kind==="pad"?.22:.2,o=qt(t.point.x,s.minX+a,s.maxX-a),r=qt(t.point.z,s.minZ+a,s.maxZ-a),l=n.kind==="pad"?.05:.22;this.placeTarget={type:"box",surface:n,position:new C(o,n.y,r),yaw:l},Ga(this.ghostBox,e.box.flapProgress),this.ghostBox.tape.visible=e.box.built.tape.visible,this.ghostBox.tapeSide.visible=e.box.built.tapeSide.visible,this._setGhost(this.ghostBox.group,this.placeTarget.position,null,1),this.ghost.rotation.y=l;const c=e.box.sealed?"Sealed Parcel":"Shipping Box";this._setPrompt({key:"LMB",text:`Place ${c} on ${n.label}`})}else this.ghost.visible=!1,this._setPrompt({info:!0,text:e.box.sealed?"Carry the sealed parcel to the amber Outgoing Drop-off Pad · LMB place or [E] ship when standing on the pad":"Set the box on the Packaging Desk · Place a labelled bottle inside, then [E] on the box seals it"})}}_updateFreeHover(){const e=this.raycaster.intersectObjects([this.apparatus.root,this.stations.root],!0);for(const t of e){if(t.distance>3)break;const n=t.object;if(n.isLine||n.isLineSegments||n.isPoints||!er(n))continue;const s=n.userData;if(s&&s.nodeUid&&!s.portRing&&!s.portHit){const o=this.apparatus.nodes.get(s.nodeUid);if(o){const r={key:"E",text:`Pick up ${en(o.def)}`};this._setPrompt(r),this.hoveredTarget={type:"node",node:o};return}}let a=n;for(;a&&a!==this.stations.root&&a!==this.lab.scene;){const o=a.userData?.interact;if(o){const r=o.getPrompt?o.getPrompt(this):o.prompt;if(!r)break;o.hovered=!0,this.hoveredDesc=o,this._setPrompt(r),this.hoveredTarget={type:"station",desc:o};return}a=a.parent}}this._setPrompt(null)}_setPrompt(e){const t=this.elPrompt;if(!t)return;if(!this.isLocked||!e){this._promptKey!==""&&(this._promptKey="",t.classList.remove("show","info"),t.innerHTML="");return}const n=`${e.key||""}|${e.text||""}`;n!==this._promptKey&&(this._promptKey=n,t.classList.add("show"),t.classList.toggle("info",!e.key),t.innerHTML=`${e.key?`<span class="fp-key">${td(e.key)}</span>`:""}<span>${td(e.text)}</span>`)}_setHand(e){this.elHand&&e!==this._handKey&&(this._handKey=e,this.elHand.textContent=e||"",this.elHand.classList.toggle("show",!!e))}_blockedAt(e,t){const n=this.lab.colliders;for(let s=0;s<n.length;s++){const a=n[s];if(e>a.minX-ci&&e<a.maxX+ci&&t>a.minZ-ci&&t<a.maxZ+ci)return!0}return!1}_updateMovement(e){const t=this.camera,n=this.keys;if(this.isLocked){const r=(n.KeyW||n.ArrowUp?1:0)-(n.KeyS||n.ArrowDown?1:0),l=(n.KeyD||n.ArrowRight?1:0)-(n.KeyA||n.ArrowLeft?1:0),c=this._v1.set(0,0,-1).applyQuaternion(t.quaternion);c.y=0,c.lengthSq()<1e-5&&c.set(0,0,-1),c.normalize();const d=this._v2.set(1,0,0).applyQuaternion(t.quaternion);d.y=0,d.normalize();const f=(c.x*r+d.x*l)*Cs,u=(c.z*r+d.z*l)*Cs;if(Math.abs(r)+Math.abs(l)>0){const y=Math.hypot(f,u)||1,b=f/y*Cs,x=u/y*Cs;this.vel.x=at(this.vel.x,b,9,e),this.vel.y=at(this.vel.y,x,9,e)}else this.vel.x=at(this.vel.x,0,12,e),this.vel.y=at(this.vel.y,0,12,e),Math.abs(this.vel.x)<.002&&(this.vel.x=0),Math.abs(this.vel.y)<.002&&(this.vel.y=0);const m=this.lab.roomBounds;let v=qt(t.position.x+this.vel.x*e,m.minX+ci,m.maxX-ci);this._blockedAt(v,t.position.z)&&(v=t.position.x,this.vel.x=0);let g=qt(t.position.z+this.vel.y*e,m.minZ+ci,m.maxZ-ci);this._blockedAt(v,g)&&(g=t.position.z,this.vel.y=0),t.position.x=v,t.position.z=g;const h=Math.hypot(this.vel.x,this.vel.y);this.moveAmt=at(this.moveAmt,h>.2?qt(h/Cs,0,1):0,8,e),h>.2&&(this.bobPhase+=e*(7.2+h*1.4))}else this.vel.x=0,this.vel.y=0,this.moveAmt=at(this.moveAmt,0,8,e);if(!this.isLocked){this.moveAmt=at(this.moveAmt,0,8,e);return}const s=Math.sin(this.bobPhase*2)*.016*this.moveAmt,a=Math.cos(this.bobPhase)*.01*this.moveAmt;t.position.y=this.lab.FLOOR_Y+Qc+s;const o=t.rotation;o.z=at(o.z,a,12,e)}_updateHoverState(){const e=document.getElementById("view-bench"),t=(!e||e.classList.contains("active"))&&this.lab.container.offsetParent!==null;if(this.hoveredDesc&&(this.hoveredDesc.hovered=!1,this.hoveredDesc=null),this.hoveredTarget=null,this.pourTarget=null,this.placeTarget=null,!this.isLocked||!t){this.ghost.visible=!1,this._setPrompt(null);return}this.camera.updateMatrixWorld(!0),this.raycaster.setFromCamera(zv,this.camera),this.hold?this._updateHeldHover():this._updateFreeHover()}_updateHandHint(){const e=this.hold;if(!e){this._setHand("");return}if(e.kind==="reagent"){const t=this.game.inventoryQty(e.itemId),n=e.def.unit||"mL";this._setHand(`${e.def.name} · ${e.amount.toFixed(0)} ${n} held · LMB pour / place · G put away${t<.1?" · out of stock":""}`)}else if(e.kind==="apparatusItem")this._setHand(`${en(e.def)} in hand · LMB place / snap · G drop`);else if(e.kind==="shippingBottle"){const t=e.bottle.label?.name||it(e.bottle.contents)?.product?.name||"Bottle";this._setHand(`${t} bottle in hand · LMB place in Shipping Box · G put back`)}else e.kind==="box"&&this._setHand(`${e.box.sealed?"Sealed parcel":"Shipping box"} in hand · LMB place · G put back`)}_updateViewmodel(e,t){const n=this.hold;if(!n)return;const s=n.viewmodel;this.equip=Math.min(1,this.equip+e*4.8);const a=1-Math.pow(1-this.equip,3),o=(s.bob??1)*this.moveAmt,r=Math.sin(this.bobPhase)*.02*o+Math.sin(t*1.35)*.004,l=-Math.abs(Math.cos(this.bobPhase))*.017*o+Math.sin(t*1.7)*.0035,c=n.kind==="reagent"&&this.isPouring?1:0;this._pourTilt=at(this._pourTilt,c,11,e);const d=this._pourTilt;let f=s.base[0]+r,u=s.base[1]+l-(1-a)*.26,p=s.base[2],m=s.rot[0],v=s.rot[1],g=s.rot[2];n.kind==="reagent"&&(f=za(f,.17,d),u=za(u,-.095,d),p=za(p,-.5,d),g+=d*1.12+Math.sin(t*9.5)*.02*d,m+=d*.22),this._vmPos.x=at(this._vmPos.x,f,18,e),this._vmPos.y=at(this._vmPos.y,u,18,e),this._vmPos.z=at(this._vmPos.z,p,18,e),this._vmRot.x=at(this._vmRot.x,m,16,e),this._vmRot.y=at(this._vmRot.y,v,16,e),this._vmRot.z=at(this._vmRot.z,g,16,e);const h=n.wrapper;h.position.copy(this._vmPos),h.rotation.copy(this._vmRot),h.scale.setScalar(s.scale*(.55+.45*a)),this.elCross&&this.elCross.classList.toggle("holding",!!this.hold)}update(e,t){e=Math.min(e,.05),this._updateMovement(e),this._updateHoverState();const n=this.hold,s=this.isLocked&&n?.kind==="reagent"&&!!this.pourTarget&&(this.keys.KeyF||this.mouseDown);s&&!this.isPouring&&this._beginPourStream(),this.isPouring=!!s,this.isPouring?(this._doPour(e),this._wasPouring=!0):this._wasPouring&&(this._wasPouring=!1,this.game.inventoryQty&&this.hold?.kind==="reagent"&&(this.apparatus.syncToState(!0),this.game.emit("change"))),this._updateViewmodel(e,t),this._updateStream(t),this._updateHandHint(),this.elCross&&(this.elCross.classList.toggle("active",this._promptKey!==""),this.elCross.classList.toggle("holding",!!this.hold&&this.hold.kind==="reagent"&&this.isPouring))}reset(){if(document.pointerLockElement===this.dom)try{document.exitPointerLock()}catch{}this.hold&&(this.hold.wrapper?.parent&&this.hold.wrapper.parent.remove(this.hold.wrapper),this.hold.ghostVisual?.parent===this.ghost&&this.ghost.remove(this.hold.ghostVisual)),this.hold=null,this.lab.hold=null,this.ghost.visible=!1,this.stream.visible=!1,this.mouseDown=!1,this.keys={},this.vel.set(0,0),this.bobPhase=0,this.moveAmt=0,this.hoveredDesc=null,this.hoveredTarget=null,this.pourTarget=null,this.placeTarget=null,this.isPouring=!1,this._wasPouring=!1,this._setPrompt(null),this._setHand("");const e=this.camera;e.position.set(ed.x,this.lab.FLOOR_Y+Qc,ed.z),e.rotation.set(-.12,0,0),e.rotation.order="YXZ",this.orbit.target.set(0,.16,.42),this.orbit.update(),this._refreshChrome()}dispose(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),this.dom.removeEventListener("mousedown",this._onMouseDown),window.removeEventListener("mouseup",this._onMouseUp),this.dom.removeEventListener("contextmenu",this._onContext),window.removeEventListener("blur",this._onBlur),this.dom.removeEventListener("dblclick",this._onDblClick),this.elEnter&&this._onEnterClick&&this.elEnter.removeEventListener("click",this._onEnterClick),this.plc.removeEventListener("lock",this._onLock),this.plc.removeEventListener("unlock",this._onUnlock),this.plc.dispose?.(),this.orbit.dispose?.()}}const gn=i=>document.getElementById(i),Xv=gn("stat-budget"),qv=gn("stat-clock"),Yv=gn("stat-deliveries"),jv=gn("stat-contracts"),nd=gn("badge-cart"),Ia=gn("badge-deliveries"),id=gn("badge-contracts"),Kv=gn("tab-hint"),Zv=gn("tabs"),Da=gn("toasts"),Ws=gn("modal-root"),ke=new lh(rh()),ni=new nv(gn("canvas-wrap"));let vi=null;const Jv={onSelect:()=>vi?.refresh(!0),onChange:()=>vi?.refresh()},sn=new sv(ni,ke,Jv);sn.loadFromState(ke.state.placements,ke.state.connections);const js=new th(sn,ke),Qv={bench:"Walk with WASD · [E] use stations · [LMB] place / pour · [TAB] free cursor",store:"Checkout queues a delivery · unpack its crate at the Delivery Zone after ~15 lab min",inventory:"Select a vessel on the bench to add reagents · unpack arrivals here",contracts:"Accept a contract to start its deadline · ship only labelled, validated bottles",labeler:"Declared values are checked against the bottle's measured contents when shipping"},nn={},Qn={view:"bench"};function pi(i){["bench","store","inventory","contracts","labeler"].includes(i)&&(Qn.view=i,document.querySelectorAll("#tabs .tab").forEach(e=>e.classList.toggle("active",e.dataset.view===i)),document.querySelectorAll("#views .view").forEach(e=>e.classList.toggle("active",e.id===`view-${i}`)),Kv.textContent=Qv[i]||"",i==="bench"?requestAnimationFrame(()=>{ni.resize(),vi?.refresh(!0)}):i==="store"?nn.store?.render():i==="inventory"?nn.inventory?.render():i==="contracts"?nn.contracts?.render():i==="labeler"&&nn.labeler?.render())}function bl(){const i=sn.getSelected();return i?i.kind==="vessel"?i:i.kind==="mantle"?sn.vesselOnMantle(i):null:null}function e_(i,e){const t=Na(i);if(!t||t.kind!=="reagent")return{ok:!1,reason:"Unknown reagent."};const n=bl();if(!n)return{ok:!1,reason:"Select a vessel on the 3D bench first."};const s=Number(e);if(!Number.isFinite(s)||s<=0)return{ok:!1,reason:"Enter a positive amount."};const a=ke.inventoryQty(i);if(s>a+1e-9)return{ok:!1,reason:`Only ${a.toFixed(1)} ${t.unit||"mL"} of ${t.name} in stock.`};const o=jr(n.contents,i,s,n.capacity);return o.ok&&(ke.removeInventory(i,o.added),n.analysis=it(n.contents),ke.notify(`Added ${o.added.toFixed(1)} ${t.unit||"mL"} of ${t.name} to ${n.def.name}.`,"cyan","REAGENT ADDED"),sn.syncToState(!0),ke.commit()),o}function t_(i){const e=ke.getBottle(i);if(!e)return{ok:!1,reason:"Bottle no longer exists."};if(e.contents)return{ok:!1,reason:"Bottle is already filled."};const t=bl();if(!t)return{ok:!1,reason:"Select the vessel containing your product on the 3D bench first."};const n=eh(t.contents,e,250);if(n<=.05)return{ok:!1,reason:`${t.def.name} is empty — nothing to bottle.`};e.filledAt=ke.state.clock,t.analysis=it(t.contents);const s=it(e.contents);return ke.notify(`Filled bottle with ${n.toFixed(1)} mL of ${s.product?.name||"solution"}.`,"green","BOTTLES"),sn.syncToState(!0),ke.commit(),{ok:!0,amount:n}}function n_(i){const e=ke.getBottle(i);e&&(ke.removeBottle(i),ke.notify(e.contents?"Bottle and its contents discarded into the waste drum.":"Empty bottle discarded.","amber","BOTTLES"),ke.commit())}function i_(i,e){const t=Dn[i];if(!t)return{ok:!1,reason:"Unknown contract."};if(!ke.activeContract(i))return{ok:!1,reason:"Contract is not active."};const s=ke.getBottle(e);if(!s)return{ok:!1,reason:"Selected bottle no longer exists."};if(!Kr(t,s).ok)return{ok:!1,reason:"Shipment failed inspection."};const o=ke.state.contracts.completed.map(f=>f.id),r=Ll(o).map(f=>f.id),l=Object.values(yt).filter(f=>f.unlock===i).map(f=>f.name);ke.removeBottle(e),ke.completeContract(i,t.reward);const c=ke.state.contracts.completed.map(f=>f.id),d=Ll(c).filter(f=>!r.includes(f.id));return ke.notify(`Contract #${i.slice(1)} shipped — ${wt(t.reward)} credited.`,"green","PAYMENT"),{ok:!0,reward:t.reward,unlocked:l,newlyAvailable:d}}function s_(){const i=[...sn.nodes.values()],e=d=>i.some(f=>f.itemId===d)||ke.inventoryQty(d)>0||ke.state.deliveries.some(f=>f.items.some(u=>u.itemId===d)),t=ke.hasCompleted("c1"),n=["stillHead","liebigCondenser","receivingFlask100","ethanol60","bottlePack"].every(e)||t,s=i.find(d=>d.itemId==="rbFlask250"||d.itemId==="rbFlask500")||null,a=s?js.findDistillPath(s.uid):null,o=!!(a&&a.receiver&&a.hasCondenser),r=i.some(d=>d.kind==="vessel"&&d.contents&&d.contents.volume>=150&&d.contents.ethanol>=10),l=i.some(d=>d.def.role==="receiver"&&d.contents&&d.contents.volume>=100)||ke.state.bottles.some(d=>d.contents&&d.contents.volume>=100&&d.contents.ethanol>.5),c=ke.state.bottles.some(d=>d.label)||t;return[{label:"Seat the 250 mL flask on the heating mantle",done:!!s},{label:"Order still head, condenser, receiver, ethanol wash & bottle pack",done:n},{label:"Unpack an arriving delivery in Inventory",done:ke.state.stats.unpacked>0||t},{label:"Snap flask → still head → condenser → receiver",done:o||t},{label:"Charge the flask with ≥150 mL ethanol wash",done:r||t},{label:"Heat the mantle and collect ≥100 mL distillate",done:l||t},{label:"Fill a shipping bottle and apply a GHS label",done:c},{label:"Ship Contract #1 and get paid",done:t}]}const zn={game:ke,lab:ni,apparatus:sn,sim:js,switchTab:pi,placeItem(i){sn.placeFromInventory(i)&&pi("bench")},getSelectedVessel:bl,addReagentToSelected:e_,fillBottle:t_,discardBottle:n_,openLabeler(i){nn.labeler?.selectBottle(i),pi("labeler")},shipContract:i_,getTutorialSteps:s_};vi=new ov(zn);const vs=yv(ni,ke,sn,zn),so=new $v(ni,ke,zn,vs);ni.stations=vs;ni.interactables=[];zn.stations=vs;zn.fp=so;nn.store=rv(ke,zn);nn.inventory=cv(ke,zn);nn.contracts=hv(ke,zn);nn.labeler=fv(ke,zn);const a_={info:"LAB",amber:"NOTICE",red:"ALERT",green:"OK",cyan:"LAB"};function o_({message:i,kind:e="info",title:t=""}){if(!Da)return;const n=document.createElement("div");n.className=`toast ${e}`;const s=document.createElement("div");s.className="toast-title",s.textContent=t||a_[e]||"LAB";const a=document.createElement("div");for(a.className="toast-msg",a.textContent=i,n.append(s,a),Da.appendChild(n);Da.children.length>3;)Da.firstElementChild.remove();setTimeout(()=>{n.classList.add("out"),setTimeout(()=>n.remove(),350)},4200)}function Ks(){const i=ke.state;Xv.textContent=wt(i.budget),qv.textContent=ke.clockLabel(),Yv.textContent=String(i.deliveries.length),jv.textContent=`${i.contracts.completed.length} DONE`;const e=Object.values(i.cart||{}).reduce((n,s)=>n+(Number(s)||0),0);nd.hidden=e<=0,nd.textContent=String(e);const t=i.deliveries.filter(n=>i.clock>=n.eta).length;Ia.hidden=i.deliveries.length<=0,Ia.textContent=t>0?String(t):String(i.deliveries.length),Ia.classList.toggle("amber",t===0&&i.deliveries.length>0),Ia.classList.toggle("cyan",t>0),id.hidden=i.contracts.active.length<=0,id.textContent=String(i.contracts.active.length)}function Sl(){const i=ke.state.clock;document.querySelectorAll("[data-eta]").forEach(e=>{const n=Number(e.dataset.eta)-i;e.textContent=n<=0?"ready to unpack":`ETA ${Math.ceil(n)} lab min`}),document.querySelectorAll("[data-deadline]").forEach(e=>{const t=Number(e.dataset.deadline);e.textContent=ke.deadlineLabel(t);const n=t-i;e.classList.toggle("urgent",n>0&&n<360)})}ke.subscribe((i,e)=>{if(i==="toast"){o_(e);return}i==="change"&&(Ks(),vi?.refresh(),Qn.view==="store"?nn.store?.render():Qn.view==="inventory"?nn.inventory?.render():Qn.view==="contracts"?nn.contracts?.render():Qn.view==="labeler"&&nn.labeler?.render())});Zv.addEventListener("click",i=>{const e=i.target.closest(".tab[data-view]");e&&pi(e.dataset.view)});function r_(){Ws.innerHTML=`<div class="modal-back"><div class="modal" role="dialog" aria-modal="true">
    <div class="modal-head"><span class="modal-title">START A NEW LAB?</span><span class="mono tiny red">DESTRUCTIVE</span></div>
    <div class="modal-body">
      <div class="big">Wipe save &amp; reset</div>
      <div style="margin-top:4px">This erases your budget, inventory, bottles, deliveries, contracts and assembled apparatus, then restores the starter kit and $500 budget.</div>
    </div>
    <div class="modal-foot">
      <button class="btn ghost" data-reset-action="cancel">CANCEL</button>
      <button class="btn danger" data-reset-action="confirm">RESET LAB</button>
    </div>
  </div></div>`}function Ja(){Ws.innerHTML=""}function l_(){Ja(),ke.reset(),so.reset(),sn.loadFromState(ke.state.placements,ke.state.connections),vs.reset(),js._lastWarn=0,vi?.refresh(!0),Ks(),Sl(),Qn.view!=="bench"&&pi(Qn.view),ke.notify("Fresh lab initialized. Starter kit restored and budget reset to $500.","amber","NEW LAB")}gn("btn-reset").addEventListener("click",r_);Ws.addEventListener("click",i=>{if(i.target.classList.contains("modal-back")){Ws.querySelector("[data-reset-action]")&&Ja();return}const e=i.target.closest("[data-reset-action]");e&&(e.dataset.resetAction==="cancel"?Ja():e.dataset.resetAction==="confirm"&&l_())});document.addEventListener("keydown",i=>{i.key==="Escape"&&Ws.querySelector("[data-reset-action]")&&Ja()});Ks();pi("bench");let tr=0,nr=0;ni.start((i,e)=>{ke.tickClock(i),js.tick(i),sn.tick(i,e),so.update(i,e),vs.update(i,e),vi?.update(i),tr+=i,nr+=i,tr>=.25&&(tr=0,Ks(),Sl()),nr>=8&&(nr=0,ke.save())});window.addEventListener("beforeunload",()=>{try{sn.syncToState(!1),ke.save()}catch(i){console.warn("[CHEMWORKS] save on unload failed",i)}});window.CHEMWORKS={version:"0.1.0",game:ke,lab:ni,apparatus:sn,sim:js,ctx:zn,ui:nn,fp:so,stations:vs,ITEMS:yt,CONTRACTS:Dn,switchTab:pi,refresh(){Ks(),Sl(),vi?.refresh(!0),Qn.view!=="bench"&&pi(Qn.view)}};
