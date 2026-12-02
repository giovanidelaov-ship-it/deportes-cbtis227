const deportes = [
 {id:"futbol",nombre:"Fútbol",categoria:"equipo",imagen:"https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1000",descripcion:"Deporte de equipo en el que los participantes buscan marcar goles en la portería contraria.",actividades:["Pases y control del balón","Entrenamiento físico","Coordinación y estrategia","Partidos de práctica"],requisitos:["Ropa deportiva","Ser estudiante del CBTis 227","Respetar las reglas y al entrenador"],horario:"Lunes y miércoles, 14:00 a 15:00"},
 {id:"basquetbol",nombre:"Básquetbol",categoria:"equipo",imagen:"https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1000",descripcion:"Deporte en el que dos equipos intentan introducir el balón en la canasta contraria.",actividades:["Bote y control del balón","Pases y lanzamientos","Técnicas defensivas y ofensivas","Partidos de práctica"],requisitos:["Ropa y calzado deportivo","Disposición para aprender","Respetar a los compañeros"],horario:"Martes y jueves, 14:00 a 15:00"},
 {id:"voleibol",nombre:"Voleibol",categoria:"equipo",imagen:"https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=1000",descripcion:"Deporte en el que dos equipos separados por una red intentan enviar el balón al campo contrario.",actividades:["Saque y recepción","Colocación del balón","Remates y bloqueos","Partidos de práctica"],requisitos:["Ropa deportiva","Trabajo en equipo","Seguir las indicaciones del entrenador"],horario:"Lunes y miércoles, 15:00 a 16:00"},
 {id:"ajedrez",nombre:"Ajedrez",categoria:"individual",imagen:"https://images.unsplash.com/photo-1586165368502-1bad197a6461?w=1000",descripcion:"Juego de estrategia entre dos participantes que desarrolla la lógica, la concentración y la toma de decisiones.",actividades:["Aprender reglas y movimientos","Resolver problemas","Practicar aperturas y finales","Partidas y análisis"],requisitos:["Disposición para aprender","Respetar turnos y reglas","No se necesita experiencia previa"],horario:"Martes, 13:00 a 14:00"},
 {id:"atletismo",nombre:"Atletismo",categoria:"individual",imagen:"https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1000",descripcion:"Disciplina deportiva que reúne carreras, saltos y lanzamientos.",actividades:["Calentamiento","Ejercicios de velocidad","Prácticas de resistencia","Coordinación y técnica"],requisitos:["Ropa y calzado adecuados","Llevar agua","Seguir las indicaciones del entrenador"],horario:"Martes y jueves, 15:00 a 16:00"},
 {id:"tocho",nombre:"Tocho bandera",categoria:"equipo",imagen:"https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=1000",descripcion:"Deporte inspirado en el fútbol americano. Para detener una jugada se retira una bandera que lleva el jugador.",actividades:["Pases y recepciones","Desplazamientos y coordinación","Estrategias de juego","Partidos de práctica"],requisitos:["Ropa deportiva","Trabajo en equipo","Respetar las reglas y al entrenador"],horario:"Miércoles y viernes, 14:00 a 15:00"}
];

const documentos = [
 "Credencial escolar","CURP","Comprobante de seguro médico pagado","Prealta del seguro",
 "Historial académico","Dos fotografías tamaño infantil en blanco y negro",
 "Identificación oficial del padre, madre o tutor","Examen médico con antigüedad máxima de 15 días"
];

function tarjetaDeporte(d){
 return `<article class="sport-card"><img src="${d.imagen}" alt="Imagen de ${d.nombre}" loading="lazy"><div class="card-body"><span class="tag">${d.categoria==="equipo"?"Deporte de equipo":"Individual"}</span><h3>${d.nombre}</h3><p>${d.descripcion}</p><a class="card-link" href="${d.id}.html">Conocer más →</a></div></article>`;
}
function iniciarInicio(){
 const grid=document.getElementById("sports-grid");
 if(!grid)return;
 const search=document.getElementById("sport-search");
 let filtro="todos";
 function render(){
  const q=(search?.value||"").toLowerCase();
  grid.innerHTML=deportes.filter(d=>(filtro==="todos"||d.categoria===filtro)&&(`${d.nombre} ${d.descripcion}`).toLowerCase().includes(q)).map(tarjetaDeporte).join("");
  if(!grid.innerHTML)grid.innerHTML="<p>No se encontraron deportes.</p>";
 }
 document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll("[data-filter]").forEach(x=>x.classList.remove("active"));
  b.classList.add("active");filtro=b.dataset.filter;render();
 }));
 search?.addEventListener("input",render);render();
}
function iniciarDetalle(){
 const id=document.body.dataset.sport;
 if(!id)return;
 const d=deportes.find(x=>x.id===id);
 const root=document.getElementById("sport-detail");
 if(!d||!root)return;
 document.title=`${d.nombre} | Deportes CBTis 227`;
 root.innerHTML=`<section class="detail-hero"><div class="container detail-layout"><div><span class="eyebrow">Actividad deportiva CBTis 227</span><h1>${d.nombre}</h1><p class="lead">${d.descripcion}</p><a class="btn" href="index.html#deportes">Ver todos los deportes</a></div><img src="${d.imagen}" alt="${d.nombre}"></div></section><section class="section"><div class="container info-grid"><article class="info-card"><h3>🏃 Actividades</h3><ul>${d.actividades.map(x=>`<li>${x}</li>`).join("")}</ul></article><article class="info-card"><h3>🎒 Requisitos orientativos</h3><ul>${d.requisitos.map(x=>`<li>${x}</li>`).join("")}</ul></article><article class="info-card"><h3>🕒 Horario propuesto</h3><p>${d.horario}</p></article></div><div class="container"><p class="notice">La información y los horarios son orientativos para este proyecto escolar. Confirma los datos vigentes directamente con el CBTis 227.</p></div></section>`;
}
function iniciarDocumentos(){
 const list=document.getElementById("documents-list");if(!list)return;
 const key="cbtis227_documentos_v2";
 let estado=[];
 try{const guardado=JSON.parse(localStorage.getItem(key));estado=Array.isArray(guardado)&&guardado.length===documentos.length?guardado.map(Boolean):documentos.map(()=>false)}catch(e){estado=documentos.map(()=>false)}
 const fill=document.getElementById("progress-fill"),number=document.getElementById("progress-number"),caption=document.getElementById("progress-caption"),summary=document.getElementById("doc-summary");
 function render(){
  list.innerHTML=documentos.map((d,i)=>`<label class="document-item ${estado[i]?"done":""}"><input type="checkbox" data-index="${i}" ${estado[i]?"checked":""}><span>📄 ${d}</span><small class="doc-status">${estado[i]?"Listo":"Pendiente"}</small></label>`).join("");
  const done=estado.filter(Boolean).length,pct=Math.round(done/documentos.length*100);
  fill.style.width=pct+"%";number.textContent=`${done}/${documentos.length}`;caption.textContent=`Has completado el ${pct}% de tu lista.`;summary.textContent=`${done} listos · ${documentos.length-done} pendientes`;
  try{localStorage.setItem(key,JSON.stringify(estado))}catch(e){}
 }
 list.addEventListener("change",e=>{if(e.target.matches("input[type=checkbox]")){estado[Number(e.target.dataset.index)]=e.target.checked;render()}});
 document.getElementById("reset-documents")?.addEventListener("click",()=>{estado=documentos.map(()=>false);render()});
 render();
}
document.querySelectorAll(".menu-toggle").forEach(btn=>btn.addEventListener("click",()=>document.querySelector(".main-nav")?.classList.toggle("open")));
iniciarInicio();iniciarDetalle();iniciarDocumentos();
