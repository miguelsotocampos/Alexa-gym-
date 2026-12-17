const KEY="mirutina-v1", DN=["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"], LONG=["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];
const base=()=>({meta:"hipertrofia",dias:4,min:60,unidad:"kg",alt:{},hecho:{},log:[]});
let st=base(), tab="hoy", aviso="";
try{const s=JSON.parse(localStorage.getItem(KEY));if(s)st=Object.assign(base(),s)}catch(e){aviso="No se pudo leer lo guardado."}
const hoy=()=>(new Date().getDay()+6)%7;
let dia=hoy();
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
const semana=()=>{const d=new Date();d.setDate(d.getDate()-hoy());return iso(d)};
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){alert("No se pudo guardar. Revisa que no estés en navegación privada.")}}
function h(tag,props,...kids){const e=Object.assign(document.createElement(tag),props);e.append(...kids.filter(k=>k!=null&&k!==false));return e}
const p=(t,c)=>h("p",{textContent:t,className:c||""});
function btn(text,fn,pressed){const b=h("button",{type:"button",textContent:text,onclick:fn});if(pressed!==undefined)b.setAttribute("aria-pressed",pressed);return b}
const change=fn=>{fn();save();render()};

/* Arma el día según objetivo y tiempo disponible */
function plan(key){
 const m=METAS[st.meta],[titulo,ids]=DIAS[key],suave=key==="suave";
 const cardio=suave?Math.min(30,st.min-20):m.cardio, corta=st.min<60; // sesión corta: una serie menos
 let usado=8+cardio; // calentamiento + cardio, en minutos
 const lista=[];
 for(const id of ids.split(" ")){
  const [series,r,d]=EX[id][0]?m.b:m.a, s=series-(corta?1:0);
  const t=s*(40+d)/60+1;
  if(lista.length>=2&&usado+t>st.min)continue;
  usado+=t;
  lista.push({id,s,r:id==="plancha"?"30–45 s":r,d});
 }
 return {titulo,lista,cardio,total:Math.round(usado)};
}

function vistaHoy(v){
 const wk=SPLITS[st.dias];
 v.append(h("div",{className:"week"},...DN.map((n,i)=>{const b=btn(n,()=>{dia=i;render()},i===dia);if(!wk[i])b.className="rest";return b})));
 if(!wk[dia]){v.append(h("h2",{textContent:LONG[dia]+": descanso"}),p("Elige otro día para ver sus ejercicios.","mut"));return}
 const {titulo,lista,cardio,total}=plan(wk[dia]);
 const pref=[semana(),st.meta,st.dias,dia].join("|")+"|";
 const items=lista.map(x=>x.id).concat(cardio?["cardio"]:[]);
 const listos=items.filter(id=>st.hecho[pref+id]).length;
 v.append(h("h2",{textContent:LONG[dia]+": "+titulo}),p("Aprox. "+total+" min con calentamiento","mut"),
  h("progress",{max:items.length,value:listos}),p(listos===items.length?"Día completado":listos+" de "+items.length+" completados","mut"));
 const check=(id,nombre)=>h("input",{type:"checkbox",checked:!!st.hecho[pref+id],ariaLabel:"Completado: "+nombre,onchange:e=>change(()=>{if(e.target.checked)st.hecho[pref+id]=1;else delete st.hecho[pref+id]})});
 for(const {id,s,r,d} of lista){
  const opts=EX[id].slice(1),i=(st.alt[id]||0)%opts.length,nombre=opts[i];
  const ult=[...st.log].reverse().find(l=>l.ex===nombre);
  const peso=h("input",{type:"text",inputMode:"decimal",placeholder:"Peso ("+st.unidad+")",ariaLabel:"Peso de "+nombre});
  const reps=h("input",{type:"text",inputMode:"numeric",placeholder:"Reps",ariaLabel:"Repeticiones de "+nombre});
  const guardar=btn("Guardar",()=>{
   const w=Number(peso.value.replace(",",".")),n=Number(reps.value);
   if(peso.value.trim()===""||!(w>=0)||!(n>0)){alert("Escribe el peso (0 si es sin peso) y las repeticiones.");return}
   change(()=>st.log.push({f:iso(new Date()),ex:nombre,peso:w,u:st.unidad,reps:n}))});
  v.append(h("div",{className:"card"+(st.hecho[pref+id]?" done":"")},
   h("div",{className:"head"},check(id,nombre),h("div",{},p(nombre,"name"),i?p("Variante de "+opts[0],"alt"):null,h("div",{className:"dose",textContent:s+" × "+r}),p("Descanso "+d+" s","mut"))),
   ult?p("Último: "+ult.peso+" "+ult.u+" × "+ult.reps+" ("+ult.f+")","mut"):null,
   h("div",{className:"log"},peso,reps,guardar),
   h("div",{className:"row"},btn("No está la máquina, cambiar",()=>change(()=>st.alt[id]=(i+1)%opts.length)),i?btn("Volver al original",()=>change(()=>delete st.alt[id])):null)));
 }
 if(cardio)v.append(h("div",{className:"card"+(st.hecho[pref+"cardio"]?" done":"")},h("div",{className:"head"},check("cardio","cardio"),h("div",{},p("Cardio suave: caminadora, bici o elíptica","name"),h("div",{className:"dose",textContent:cardio+" min"})))));
}

function vistaHistorial(v){
 if(!st.log.length){v.append(p("Aquí aparecerán los pesos y repeticiones que guardes en cada ejercicio.","mut"));return}
 const nombres=[...new Set(st.log.map(l=>l.ex))].sort();
 for(const n of nombres){
  const filas=st.log.map((l,i)=>[l,i]).filter(([l])=>l.ex===n).reverse();
  v.append(h("details",{className:"card"},h("summary",{textContent:n+" ("+filas.length+")"}),
   ...filas.map(([l,i])=>h("div",{className:"row"},p(l.f+": "+l.peso+" "+l.u+" × "+l.reps),
    btn("Borrar",()=>{if(confirm("¿Borrar este registro?"))change(()=>st.log.splice(i,1))})))));
 }
}

async function exportar(){
 const file=new File([JSON.stringify(st)],"respaldo-rutina-"+iso(new Date())+".json",{type:"application/json"});
 if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]})}catch(e){}return}
 const a=h("a",{href:URL.createObjectURL(file),download:file.name});a.click();
}
async function importar(e){
 const f=e.target.files[0];if(!f)return;
 try{
  const d=JSON.parse(await f.text());
  if(!METAS[d.meta]||!SPLITS[d.dias]||!Array.isArray(d.log))throw 0;
  if(confirm("Esto reemplaza lo guardado en la app. ¿Continuar?"))change(()=>st=Object.assign(base(),d));
 }catch(x){alert("Ese archivo no es un respaldo válido.")}
}

function vistaAjustes(v){
 const sel=(label,key,opts)=>{
  const s=h("select",{onchange:e=>change(()=>st[key]=typeof st[key]==="number"?Number(e.target.value):e.target.value)},...opts.map(([val,t])=>h("option",{value:val,textContent:t})));
  s.value=st[key];return h("label",{className:"field"},label,s)};
 v.append(sel("Objetivo","meta",Object.entries(METAS).map(([k,m])=>[k,m.n])),
  sel("Días por semana","dias",[3,4,5,6,7].map(n=>[n,n+" días"+(n===7?" (6 de pesas + 1 suave)":"")])),
  sel("Tiempo por sesión","min",[45,60,75,90].map(n=>[n,n+" minutos"])),
  sel("Unidad de peso","unidad",[["kg","Kilogramos"],["lb","Libras"]]),
  h("h2",{textContent:"Respaldo"}),p("Todo se guarda en este teléfono. Exporta un respaldo de vez en cuando.","mut"));
 const file=h("input",{type:"file",accept:".json,application/json",hidden:true,onchange:importar});
 v.append(h("div",{className:"row"},btn("Exportar respaldo",exportar),btn("Importar respaldo",()=>file.click()),file));
}

function render(){
 const v=document.getElementById("view");v.replaceChildren();
 document.getElementById("sub").textContent=aviso||METAS[st.meta].n+", "+st.dias+" días, "+st.min+" min";
 ({hoy:vistaHoy,historial:vistaHistorial,ajustes:vistaAjustes})[tab](v);
 document.getElementById("tabs").replaceChildren(...[["hoy","Rutina"],["historial","Historial"],["ajustes","Ajustes"]].map(([k,t])=>btn(t,()=>{tab=k;render();scrollTo(0,0)},tab===k)));
}
render();
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&tab==="hoy")render()});
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js");
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
