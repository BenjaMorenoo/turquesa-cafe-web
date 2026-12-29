const TELEFONO = '56991643200';
const ABRE = 9;
const CIERRA = { 1: 17, 2: 17, 3: 17, 4: 17, 5: 17, 6: 13 }; // domingo (0) cerrado
const NOMBRES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

// Festivos de fecha fija (mes-día).
const FESTIVOS_FIJOS = ['1-1', '5-1', '5-21', '7-16', '8-15', '9-18', '9-19', '11-1', '12-8', '12-25'];
// Festivos que cambian cada año (Semana Santa y otros), en formato 'año-mes-día'.
const FESTIVOS_VARIABLES = [];

const $ = (id) => document.getElementById(id);

// Hora de Chile, sin importar dónde esté el visitante.
const ahora = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Santiago' }));

function cerrado(fecha) {
  const mesDia = `${fecha.getMonth() + 1}-${fecha.getDate()}`;
  return !CIERRA[fecha.getDay()]
    || FESTIVOS_FIJOS.includes(mesDia)
    || FESTIVOS_VARIABLES.includes(`${fecha.getFullYear()}-${mesDia}`);
}

function proximosDias(cantidad) {
  const dias = [];
  for (let i = 1; dias.length < cantidad; i++) {
    const fecha = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() + i);
    if (!cerrado(fecha)) dias.push(fecha);
  }
  return dias;
}

const dias = proximosDias(5);
const texto = (fecha) => `${NOMBRES[fecha.getDay()]} ${fecha.getDate()}`;
let personas = 2;

function mostrarEstado() {
  const hora = ahora.getHours();
  const cierre = CIERRA[ahora.getDay()];
  const abierto = !cerrado(ahora) && hora >= ABRE && hora < cierre;
  let mensaje = `Cerrado ahora, abrimos el ${NOMBRES[dias[0].getDay()]} a las ${ABRE}:00`;
  if (abierto) mensaje = `Abierto ahora, hasta las ${cierre}:00`;
  else if (!cerrado(ahora) && hora < ABRE) mensaje = `Cerrado ahora, abrimos hoy a las ${ABRE}:00`;
  $('estado').textContent = mensaje;
  $('estado').classList.toggle('abierto', abierto);

  const hoy = cerrado(ahora) ? '0' : String(ahora.getDay());
  document.querySelectorAll('[data-dias]').forEach((fila) => {
    fila.classList.toggle('hoy', fila.dataset.dias.split(' ').includes(hoy));
  });
}

function mostrarDias() {
  dias.forEach((fecha, i) => {
    const opcion = document.createElement('label');
    opcion.className = 'opcion';
    const radio = Object.assign(document.createElement('input'), { type: 'radio', name: 'dia', value: i, checked: i === 0 });
    const nombre = document.createElement('span');
    nombre.textContent = texto(fecha)[0].toUpperCase() + texto(fecha).slice(1);
    opcion.append(radio, nombre);
    $('dias').append(opcion);
  });
}

function actualizar() {
  const datos = new FormData($('formulario'));
  const fecha = dias[Number(datos.get('dia'))];
  const esMesa = datos.get('tipo') === 'mesa';

  const horas = [];
  for (let h = ABRE; h < CIERRA[fecha.getDay()]; h++) horas.push(`${h}:00`, `${h}:30`);
  const elegida = $('hora').value || '10:00';
  $('hora').replaceChildren(...horas.map((h) => new Option(h, h)));
  $('hora').value = horas.includes(elegida) ? elegida : horas[0];

  $('personas').hidden = !esMesa;
  $('cantidad').textContent = personas;

  const cuando = `el ${texto(fecha)} a las ${$('hora').value}`;
  const mensaje = esMesa
    ? `Hola, quiero reservar una mesa para ${personas} ${personas === 1 ? 'persona' : 'personas'} ${cuando}.`
    : `Hola, quiero hacer un pedido para retirar ${cuando}. ¿Qué tienen disponible?`;
  $('mensaje').textContent = mensaje;
  $('enviar').href = `https://wa.me/${TELEFONO}?text=${encodeURIComponent(mensaje)}`;
}

$('formulario').addEventListener('change', actualizar);
$('formulario').addEventListener('submit', (e) => e.preventDefault());
document.querySelectorAll('[data-suma]').forEach((boton) => {
  boton.addEventListener('click', () => {
    personas = Math.min(20, Math.max(1, personas + Number(boton.dataset.suma)));
    actualizar();
  });
});

mostrarDias();
mostrarEstado();
actualizar();
