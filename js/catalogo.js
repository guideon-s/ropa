const INSTA_URL = "https://www.instagram.com/d.r_club/";

export const CATALOGO_DR = [
  {
    id: "solo-camino-hoodie",
    nombre: "Solo hay un camino",
    categoria: "hoodies",
    precio: 600,
    imgGris: "../img/sueter7.jpeg",
    imgNegro: "../img/sueter8.jpeg"
  },
  {
    id: "vatos-locos-hoodie",
    nombre: "Vatos Locos",
    categoria: "hoodies",
    precio: 600,
    imgGris: "../img/sueter6.jpeg",
    imgNegro: "../img/sueter5.jpeg"
  },
  {
    id: "king-of-kings-hoodie",
    nombre: "King Of Kings",
    categoria: "hoodies",
    precio: 600,
    imgGris: "../img/sueter4.jpeg",
    imgNegro: "../img/sueter3.jpeg"
  },
  {
    id: "scarface-hoodie",
    nombre: "Scarface",
    categoria: "hoodies",
    precio: 600,
    imgGris: "../img/sueter2.jpeg",
    imgNegro: "../img/sueter1.jpeg"
  },
  {
    id: "solo-camino-playera",
    nombre: "Solo hay un camino",
    categoria: "camisas",
    precio: 600,
    imgGris: "../img/camisas1.jpeg",
    imgNegro: "../img/camisas2.jpeg"
  },
  {
    id: "vatos-locos-playera",
    nombre: "Vatos Locos",
    categoria: "camisas",
    precio: 600,
    imgGris: "../img/camisas3.jpeg",
    imgNegro: "../img/camisas4.jpeg"
  }
];

export function initCatalogoDR() {
  const grid = document.getElementById("dr-grid");
  const chips = document.querySelectorAll("[data-filtro]");
  const drawer = document.getElementById("dr-drawer");
  const drawerBackdrop = document.getElementById("dr-drawer-backdrop");
  const openDrawer = document.getElementById("dr-open-drawer");
  const closeDrawer = document.getElementById("dr-close-drawer");

  const modalFicha = document.getElementById("modal-ficha");
  const modalAdquirir = document.getElementById("modal-adquirir");
  const cerrarFicha = document.getElementById("cerrar-ficha");
  const cerrarAdquirir = document.getElementById("cerrar-adquirir");

  const fichaGris = document.getElementById("ficha-gris");
  const fichaNegro = document.getElementById("ficha-negro");
  const fichaTitulo = document.getElementById("ficha-titulo");
  const fichaPrecio = document.getElementById("ficha-precio");
  const fichaAdquirir = document.getElementById("ficha-adquirir");

  const adqResumen = document.getElementById("adq-resumen");
  const adqMsg = document.getElementById("adq-msg");
  const copiarMsg = document.getElementById("copiar-msg");
  const irInsta = document.getElementById("ir-insta");
  const adqStatus = document.getElementById("adq-status");

  let filtroActual = "todos";
  let seleccion = { item: null, tono: null };
  const tonosPorId = {};

  function setDrawer(open) {
    drawer?.classList.toggle("abierto", open);
    drawerBackdrop?.classList.toggle("abierto", open);
  }

  function render() {
    const lista = CATALOGO_DR.filter((p) =>
      filtroActual === "todos" ? true : p.categoria === filtroActual
    );

    grid.innerHTML = lista
      .map((p) => {
        const tono = tonosPorId[p.id] || null;
        const claseGris = tono === "gris" ? "activa" : tono ? "inactiva" : "";
        const claseNegro = tono === "negro" ? "activa" : tono ? "inactiva" : "";

        return `
          <article class="dr-card" data-id="${p.id}">
            <div class="dr-pair">
              <figure class="dr-shot ${claseGris}">
                <img src="${p.imgGris}" alt="${p.nombre} gris" loading="lazy" />
                <span>GRIS</span>
              </figure>
              <figure class="dr-shot ${claseNegro}">
                <img src="${p.imgNegro}" alt="${p.nombre} negro" loading="lazy" />
                <span>NEGRO</span>
              </figure>
            </div>
            <div class="dr-card-body">
              <div>
                <div class="dr-meta-top">
                  <span class="dr-cat">${p.categoria === "hoodies" ? "Suéter / Hoodie" : "Camisa / Playera"}</span>
                  <span class="dr-price">$${p.precio}</span>
                </div>
                <h3>${p.nombre}</h3>
              </div>
              <div class="dr-swatches" aria-label="Variante de color">
                <button class="dr-swatch ${tono === "gris" ? "activo" : ""}" data-tono="gris" data-id="${p.id}" type="button" title="Gris"></button>
                <button class="dr-swatch ${tono === "negro" ? "activo" : ""}" data-tono="negro" data-id="${p.id}" type="button" title="Negro"></button>
              </div>
              <div class="dr-actions">
                <button class="dr-btn-ghost" type="button" data-ver="${p.id}">Ver ficha</button>
                <button class="dr-btn" type="button" data-adquirir="${p.id}">Adquirir</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function abrirFicha(item) {
    const tono = tonosPorId[item.id] || null;
    seleccion = { item, tono };
    fichaGris.src = item.imgGris;
    fichaNegro.src = item.imgNegro;
    fichaTitulo.textContent = `${item.nombre} (${item.categoria === "hoodies" ? "Suéter" : "Playera"})`;
    fichaPrecio.textContent = `$${item.precio}`;
    modalFicha.classList.add("abierto");
  }

  function abrirAdquirir(item, tono) {
    const etiquetaTono = tono ? tono.toUpperCase() : "GRIS / NEGRO";
    seleccion = { item, tono };
    const tipo = item.categoria === "hoodies" ? "Suéter" : "Playera";
    const texto = `Hola DR club, quiero adquirir: ${item.nombre} [${tipo}] en tono ${etiquetaTono} — $${item.precio}. ¿En qué parte de Tijuana me lo podrías entregar?`;
    adqResumen.textContent = `${item.nombre} · ${etiquetaTono} · $${item.precio}`;
    adqMsg.textContent = texto;
    adqStatus.textContent = "";
    irInsta.href = INSTA_URL;
    modalFicha.classList.remove("abierto");
    modalAdquirir.classList.add("abierto");
  }

  async function copiarTexto(texto) {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch {
      return false;
    }
  }

  openDrawer?.addEventListener("click", () => setDrawer(true));
  closeDrawer?.addEventListener("click", () => setDrawer(false));
  drawerBackdrop?.addEventListener("click", () => setDrawer(false));

  chips.forEach((btn) => {
    btn.addEventListener("click", () => {
      filtroActual = btn.dataset.filtro;
      chips.forEach((el) =>
        el.classList.toggle("activo", el.dataset.filtro === filtroActual)
      );
      setDrawer(false);
      render();
    });
  });

  grid.addEventListener("click", (e) => {
    const swatch = e.target.closest(".dr-swatch");
    if (swatch) {
      const id = swatch.dataset.id;
      const tono = swatch.dataset.tono;
      if (tonosPorId[id] === tono) {
        delete tonosPorId[id];
      } else {
        tonosPorId[id] = tono;
      }
      render();
      return;
    }

    const verId = e.target.closest("[data-ver]")?.dataset.ver;
    if (verId) {
      const item = CATALOGO_DR.find((x) => x.id === verId);
      if (item) abrirFicha(item);
      return;
    }

    const adqId = e.target.closest("[data-adquirir]")?.dataset.adquirir;
    if (adqId) {
      const item = CATALOGO_DR.find((x) => x.id === adqId);
      if (item) abrirAdquirir(item, tonosPorId[item.id] || null);
    }
  });

  fichaAdquirir?.addEventListener("click", () => {
    if (seleccion.item) abrirAdquirir(seleccion.item, seleccion.tono);
  });

  copiarMsg?.addEventListener("click", async () => {
    const ok = await copiarTexto(adqMsg.textContent);
    adqStatus.textContent = ok
      ? "Mensaje copiado. Pégalo en el DM de DR club."
      : "Cópialo manualmente y abre Instagram.";
  });

  irInsta?.addEventListener("click", async () => {
    await copiarTexto(adqMsg.textContent);
  });

  cerrarFicha?.addEventListener("click", () => modalFicha.classList.remove("abierto"));
  cerrarAdquirir?.addEventListener("click", () => modalAdquirir.classList.remove("abierto"));
  [modalFicha, modalAdquirir].forEach((m) =>
    m?.addEventListener("click", (e) => {
      if (e.target === m) m.classList.remove("abierto");
    })
  );

  render();
}