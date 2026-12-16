const RUTA_DATOS = 'servicios.json';

function mostrarEstado(elemento, tipo, mensaje) {
  elemento.className = `estado ${tipo}`.trim();
  elemento.textContent = mensaje;
}

function crearTarjeta(servicio) {
  const articulo = document.createElement('article');
  articulo.className = 'card';
  articulo.tabIndex = 0;

  const modelo = document.createElement('small');
  modelo.textContent = servicio.modelo || 'Servicio';

  const nombre = document.createElement('h2');
  nombre.textContent = servicio.nombre || 'Sin título';

  const descripcion = document.createElement('p');
  descripcion.textContent = servicio.descripcion || 'Sin descripción disponible.';

  const uso = document.createElement('p');
  uso.className = 'uso';
  uso.textContent = `Aplicación: ${servicio.uso || 'Uso general'}`;

  articulo.append(modelo, nombre, descripcion, uso);
  return articulo;
}

async function cargar() {
  const estadoEl = document.querySelector('#estado');
  const contenedorEl = document.querySelector('#servicios');

  mostrarEstado(estadoEl, '', 'Cargando servicios…');
  contenedorEl.replaceChildren();

  try {
    const respuesta = await fetch(RUTA_DATOS, { cache: 'no-store' });

    if (!respuesta.ok) {
      throw new Error(`HTTP_${respuesta.status}`);
    }

    const datos = await respuesta.json();

    if (!Array.isArray(datos)) {
      throw new Error('JSON_NO_ES_ARREGLO');
    }

    if (datos.length === 0) {
      mostrarEstado(estadoEl, 'vacio', 'No hay servicios disponibles por el momento.');
      return;
    }

    const fragmento = document.createDocumentFragment();
    datos.forEach((servicio) => {
      fragmento.appendChild(crearTarjeta(servicio));
    });

    contenedorEl.appendChild(fragmento);
    mostrarEstado(
      estadoEl,
      'ok',
      `Catálogo cargado correctamente: ${datos.length} servicios disponibles.`
    );
  } catch (error) {
    console.error('[Catálogo Cloud] Error controlado:', error.message);
    mostrarEstado(
      estadoEl,
      'error',
      'No fue posible cargar los servicios. Verifica tu conexión e intenta nuevamente.'
    );
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const btnRecargar = document.querySelector('#btn-recargar');
  if (btnRecargar) {
    btnRecargar.addEventListener('click', cargar);
  }
  cargar();
});