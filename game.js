// Juego completo en una primera versión prototipo. Editá textos, acertijos y escenas aquí.
const rooms=[
 {name:'Cuarto de los padres',icon:'🛏️',clue:'Encontraste una llave antigua bajo la almohada.'},
 {name:'Cuarto de los hijos',icon:'🧸',clue:'Un osito guarda una llave cosida en su bolsillo.'},
 {name:'Sala de juegos',icon:'🎲',clue:'Al ordenar los juguetes aparece una llave.'},
 {name:'Cocina',icon:'🍳',clue:'El microondas muestra el número 4 y libera una llave.'},
 {name:'Biblioteca',icon:'📚',clue:'Un libro indica el orden de las seis llaves y esconde otra.'},
 {name:'Baño',icon:'🪞',clue:'El espejo empañado revela la última llave.'}
];
let hero='',stage='select',found=new Set(),keys=new Set(),flash=false,lantern=true,scare=0;
const story=document.querySelector('#story'),scene=document.querySelector('#scene'),actions=document.querySelector('#actions'),status=document.querySelector('#status');
function button(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;actions.append(b)}
function render(msg=''){actions.replaceChildren();status.textContent=msg;
 if(stage==='select'){story.textContent='Una tormenta cubre la mansión. Elegí quién entra a investigar.';scene.innerHTML='<div><div class="art">🏚️ ⚡</div><small>Primera versión jugable · terror y acertijos</small></div>';button('Elegir Seba · medidor',()=>choose('Seba'));button('Elegir Luis · linterna',()=>choose('Luis'));return}
 if(stage==='gate'){story.textContent=`${hero} llega al portón cerrado. Encontrá tres símbolos con la linterna y apagá el farol para descubrir uno de ellos.`;scene.innerHTML=`<div><div class="art">⛩️ 🔒</div><small>Tormenta · portón de la mansión</small><p>Linterna: ${flash?'encendida':'apagada'} · Farol: ${lantern?'encendido':'apagado'} · Símbolos: ${found.size}/3</p></div>`;button('🔦 Linterna',()=>{flash=!flash;render()});button('💡 Farol de entrada',()=>{lantern=!lantern;render()});button('🗿 Examinar estatua',()=>symbol('estatua'));button('🧱 Examinar baldosa',()=>symbol('baldosa'));button('🏮 Examinar vidrio del farol',()=>symbol('farol'));button('🔒 Tocar candado',()=>{if(found.size===3){stage='hall';render('La llave gira sola. El candado cae y el portón se abre.')}else render('El candado no abre. Faltan símbolos.')});return}
 if(stage==='hall'){story.textContent=`${hero} entra a la mansión. Hay tres puertas abajo y tres arriba. Buscá seis llaves para abrir el sótano.`;scene.innerHTML=`<div><div class="art">🏰 🕯️</div><small>Vestíbulo: ventanales, alfombra, estufa y trofeo de caza</small><p>Llaves reunidas: ${keys.size}/6</p></div>`;rooms.forEach((r,i)=>button(`${i<3?'Planta baja':'Planta alta'} · ${r.name}`,()=>{stage='room';roomIndex=i;render()}));button('🚪 Puerta del sótano',()=>{if(keys.size===6){stage='basement';render()}else render(`Necesitás seis llaves. Tenés ${keys.size}.`)});return}
 if(stage==='room'){const r=rooms[roomIndex];story.textContent=r.name;scene.innerHTML=`<div><div class="art">${r.icon}</div><p>${keys.has(roomIndex)?'Ya investigaste esta habitación.':'Hay algo escondido en esta habitación.'}</p></div>`;button('🔎 Investigar',()=>{keys.add(roomIndex);scare++;render(scare===2||scare===5?'Una figura con máscara aparece un instante en la ventana... ¡Chasky!':r.clue)});button('↩ Volver al vestíbulo',()=>{stage='hall';render()});return}
 if(stage==='basement'){story.textContent='Las seis llaves abren el sótano. Chasky espera en la oscuridad.';scene.innerHTML='<div><div class="art">🎭 🚔</div><p>¡La policía llega y detiene a Chasky!</p></div>';button('Ver final',()=>{stage='end';render()});return}
 if(stage==='end'){story.textContent='Chasky por fin fue arrestado.';scene.innerHTML='<div><div class="art">🚓 🔦</div><p>Los Cazadores: cerramos el primer caso. ¡Vamos por el segundo!</p></div>';button('Volver a jugar',()=>{found=new Set();keys=new Set();flash=false;lantern=true;scare=0;stage='select';render()})}
}
let roomIndex=0;
function choose(name){hero=name;stage='gate';render(`¡${name.toUpperCase()}! Un relámpago ilumina la mansión.`)}
function symbol(which){if(!flash)return render('Encendé la linterna para buscar símbolos.');if(which==='farol'&&lantern)return render('El brillo del farol impide ver el símbolo. Apagalo.');found.add(which);render(`Símbolo encontrado: ${which}. ${found.size} de 3.`)}
render();
