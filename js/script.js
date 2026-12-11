// inicialiar para los iconos de lucide //
         // testimonio activo del carrusel

document.addEventListener("DOMContentLoaded", () => {
  // inicializar íconos de Lucide
  if (window.lucide) {
    lucide.createIcons();
  }});
  // reproducir video
// Selecciona todas las tarjetas que contienen un video.
const videoCards = document.querySelectorAll('[data-video-card]');

// Detecta si el dispositivo dispone de ratón/trackpad y puede usar hover.
const hoverAvailable = window.matchMedia('(hover: hover) and (pointer: fine)');

/**
Actualiza el texto, el icono y los atributos accesibles del botón.
@param {HTMLElement} card - Tarjeta que contiene el video.
@param {boolean} isPlaying - Indica si el video se está reproduciendo.
 */
function updateVideoButton(card, isPlaying) {
  const toggleButton = card.querySelector('[data-video-toggle]');
  const toggleText = card.querySelector('[data-toggle-text]');
  const toggleIcon = card.querySelector('[data-toggle-icon]');

  if (!toggleButton || !toggleText || !toggleIcon) return;

  toggleButton.setAttribute('aria-pressed', String(isPlaying));
  toggleButton.setAttribute(
    'aria-label',
    isPlaying ? 'Pausar video' : 'Reproducir video'
  );

  toggleText.textContent = isPlaying ? 'Pausar video' : 'Reproducir video';
  toggleIcon.textContent = isPlaying ? 'Ⅱ' : '▶️';
}

/**
Reproduce el video de una tarjeta.
play() devuelve una promesa; se captura el error por si el navegador
bloquea la reproducción automática.
@param {HTMLElement} card - Tarjeta del video.
 */
async function playCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;

  try {
    // El video está silenciado para permitir la reproducción automática.
    video.muted = true;
    await video.play();
    card.classList.add('is-playing');
    updateVideoButton(card, true);
  } catch (error) {
    // Si el navegador no permite reproducirlo, se conserva el estado visual.
    console.warn('No se pudo iniciar el video:', error);
    updateVideoButton(card, false);
  }
}

/**
Pausa el video y lo devuelve al primer fotograma.
@param {HTMLElement} card - Tarjeta del video.
 */
function pauseCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;

  video.pause();

  // Volver al inicio permite que el video arranque desde el principio
  // cada vez que el usuario vuelva a pasar el cursor por encima.
  try {
    video.currentTime = 0;
  } catch (error) {
    // Algunos navegadores pueden no permitir cambiar currentTime antes
    // de que los metadatos del video estén disponibles.
  }

  card.classList.remove('is-playing');
  updateVideoButton(card, false);
}

// Configuración individual de cada tarjeta de video.
videoCards.forEach((card) => {
  const video = card.querySelector('[data-hover-video]');
  const toggleButton = card.querySelector('[data-video-toggle]');

  if (!video) return;

  // Estado inicial del botón.
  updateVideoButton(card, false);

  // En computadoras: comenzar al entrar con el cursor.
  card.addEventListener('pointerenter', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      playCardVideo(card);
    }
  });

  // En computadoras: pausar al salir de la tarjeta.
  card.addEventListener('pointerleave', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      pauseCardVideo(card);
    }
  });

  // En celular/tablet: el botón permite iniciar y pausar el video con un toque.
  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      if (video.paused) {
        playCardVideo(card);
      } else {
        video.pause();
        card.classList.remove('is-playing');
        updateVideoButton(card, false);
      }
    });
  }

  // Si el video termina por alguna razón, sincroniza el control.
  video.addEventListener('pause', () => {
    if (video.currentTime > 0 && !hoverAvailable.matches) {
      card.classList.remove('is-playing');
      updateVideoButton(card, false);
    }
  });
});

// catálogo de joyas de CASTULO JEWELS //
const productosjewels = [
    {
      id: 1,
      nombre: "Cadena cubana 22 iced out",
      categoria: "cadenas",
      etiqueta: "Cadenas",
      image: "img/1.jpeg",
      descripcion: "Cadena cubana de 14 mm con diamantes baguette y broche reforzado.",
      precio: 18500
    },
    {
      id: 2,
      nombre: "Dije número personalizado",
      categoria: "dijes",
      etiqueta: "Dijes",
      image: "img/2.jpeg",
      descripcion: "Dije con el número que tú elijas, cubierto de diamantes baguette.",
      precio: 9800
    },
    {
      id: 3,
      nombre: "Cadena tenis de diamantes",
      categoria: "cadenas",
      etiqueta: "Cadenas",
      image: "img/3.jpeg",
      descripcion: "Cadena tenis de 5 mm con piedras redondas, ideal para usar diario.",
      precio: 12400
    },
    {
      id: 4,
      nombre: "Anillo sello CJ",
      categoria: "anillos",
      etiqueta: "Anillos",
      image: "img/4.jpeg",
      descripcion: "Anillo tipo sello con el monograma CJ grabado y acabado plateado.",
      precio: 4200
    },
    {
      id: 5,
      nombre: "Pulsera cubana iced out",
      categoria: "extras",
      etiqueta: "Pulseras & Relojes",
      image: "img/5.jpeg",
      descripcion: "Pulsera cubana a juego con la cadena 22, con diamantes baguette.",
      precio: 7600
    },
    {
      id: 6,
      nombre: "Dije cruz de diamantes",
      categoria: "dijes",
      etiqueta: "Dijes",
      image: "img/6.jpeg",
      descripcion: "Dije en forma de cruz con piedras redondas y argolla reforzada.",
      precio: 5900
    },
    {
      id: 7,
      nombre: "Anillo iced out de campeón",
      categoria: "anillos",
      etiqueta: "Anillos",
      image: "img/7.jpeg",
      descripcion: "Anillo grueso estilo campeonato cubierto de diamantes.",
      precio: 6300
    },
    {
      id: 8,
      nombre: "Reloj full iced",
      categoria: "extras",
      etiqueta: "Pulseras & Relojes",
      image: "img/8.jpeg",
      descripcion: "Reloj con bisel y extensible cubiertos de diamantes, maquinaria de cuarzo.",
      precio: 21000
    }
  ];

// MOSTRAR LAS JOYAS EN LA PÁGINA //
const jewelsGrid = document.getElementById('jewels-grid');
const categoryPills = document.querySelectorAll('.category-pill');

// Da formato de pesos mexicanos al precio.
function formatoPrecio(precio) {
  return '$' + precio.toLocaleString('es-MX') + ' MXN';
}

// Dibuja las tarjetas de las joyas según la categoría elegida.
function mostrarJoyas(categoria) {
  if (!jewelsGrid) return;

  const lista = categoria === 'todos'
    ? productosjewels
    : productosjewels.filter((joya) => joya.categoria === categoria);

  jewelsGrid.innerHTML = lista.map((joya) => `
    <article class="jewel-card">
      <img class="jewel-card__image" src="${joya.image}" alt="${joya.nombre}" loading="lazy">
      <div class="jewel-card__body">
        <p class="jewel-card__tag">${joya.etiqueta}</p>
        <h3 class="jewel-card__title">${joya.nombre}</h3>
        <p class="jewel-card__desc">${joya.descripcion}</p>
        <div class="jewel-card__footer">
          <span class="jewel-card__price">${formatoPrecio(joya.precio)}</span>
          <button class="btn-add" type="button" data-id="${joya.id}">Agregar</button>
        </div>
      </div>
    </article>
  `).join('');
}

// Botones de categorías: cambian el filtro activo.
categoryPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    categoryPills.forEach((p) => {
      p.classList.remove('is-active');
      p.setAttribute('aria-selected', 'false');
    });
    pill.classList.add('is-active');
    pill.setAttribute('aria-selected', 'true');
    mostrarJoyas(pill.dataset.category);
  });
});

mostrarJoyas('todos');

// CARRITO DE COMPRAS //
const carrito = [];
const cartTrigger = document.getElementById('cart-trigger');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-jewels');
const cartClose = document.getElementById('cart-close');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const cartClear = document.getElementById('cart-clear');
const cartCheckout = document.getElementById('cart-checkout');

// Abre el panel lateral del carrito.
function abrirCarrito() {
  cartDrawer.classList.add('is-open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  cartOverlay.hidden = false;
}

// Cierra el panel lateral del carrito.
function cerrarCarrito() {
  cartDrawer.classList.remove('is-open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  cartOverlay.hidden = true;
}

// Vuelve a dibujar los productos, el total y el contador.
function actualizarCarrito() {
  if (carrito.length === 0) {
    cartItems.innerHTML = '<p class="cart-empty">Tu carrito está vacío. Agrega joyas desde las colecciones.</p>';
  } else {
    cartItems.innerHTML = carrito.map((item) => `
      <div class="cart-item">
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>${formatoPrecio(item.precio)}</p>
        </div>
        <div class="cart-item__controls">
          <button class="qty-btn" type="button" data-accion="restar" data-id="${item.id}">−</button>
          <span>${item.cantidad}</span>
          <button class="qty-btn" type="button" data-accion="sumar" data-id="${item.id}">+</button>
        </div>
      </div>
    `).join('');
  }

  const total = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
  const piezas = carrito.reduce((suma, item) => suma + item.cantidad, 0);
  cartTotal.textContent = formatoPrecio(total);
  cartCount.textContent = piezas;
}

// Agrega una joya al carrito o suma una pieza si ya estaba.
function agregarAlCarrito(id) {
  const joya = productosjewels.find((p) => p.id === id);
  const enCarrito = carrito.find((item) => item.id === id);

  if (enCarrito) {
    enCarrito.cantidad++;
  } else {
    carrito.push({ ...joya, cantidad: 1 });
  }
  actualizarCarrito();
}

// Botón "Agregar" de cada tarjeta.
if (jewelsGrid) {
  jewelsGrid.addEventListener('click', (event) => {
    const boton = event.target.closest('.btn-add');
    if (!boton) return;
    agregarAlCarrito(Number(boton.dataset.id));
  });
}

// Botones + y − dentro del carrito.
cartItems.addEventListener('click', (event) => {
  const boton = event.target.closest('.qty-btn');
  if (!boton) return;

  const id = Number(boton.dataset.id);
  const item = carrito.find((p) => p.id === id);
  if (!item) return;

  if (boton.dataset.accion === 'sumar') {
    item.cantidad++;
  } else {
    item.cantidad--;
    if (item.cantidad === 0) {
      carrito.splice(carrito.indexOf(item), 1);
    }
  }
  actualizarCarrito();
});

cartTrigger.addEventListener('click', abrirCarrito);
cartClose.addEventListener('click', cerrarCarrito);
cartOverlay.addEventListener('click', cerrarCarrito);

// Vaciar el carrito.
cartClear.addEventListener('click', () => {
  carrito.length = 0;
  actualizarCarrito();
});

// Finalizar pedido.
cartCheckout.addEventListener('click', () => {
  if (carrito.length === 0) return;
  cartItems.innerHTML = '<p class="cart-empty">¡Gracias por tu compra! Te contactaremos para confirmar tu pedido.</p>';
  carrito.length = 0;
  cartTotal.textContent = formatoPrecio(0);
  cartCount.textContent = 0;
});

// MENÚ MÓVIL (HAMBURGUESA) //
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.getElementById('menu-principal');

if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    const abierto = menuToggle.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(abierto));
    mobileNav.hidden = !abierto;
  });

  // Cierra el menú al elegir una opción.
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });
}

// FORMULARIO DE PROMOCIONES //
const subscribeForm = document.getElementById('subscribeForm');
const formMessage = document.getElementById('formMessage');

if (subscribeForm) {
  subscribeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('email').value.trim();

    if (!email.includes('@') || !email.includes('.')) {
      formMessage.textContent = 'Escribe un correo válido.';
      return;
    }
    formMessage.textContent = '¡Listo! Te enviamos tu cupón de descuento a ' + email;
    subscribeForm.reset();
  });
}

// AÑO AUTOMÁTICO EN EL FOOTER //
const anio = document.getElementById('anio');
if (anio) {
  anio.textContent = new Date().getFullYear();
}