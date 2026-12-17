document.addEventListener("DOMContentLoaded", () => {
    // =========================================
    // 1. REFERENCIAS DEL DOM Y RESPALDO DE NODOS
    // =========================================
    const visor = document.getElementById("visor");
    const camara = document.getElementById("camara");
    const turbulenciaAgua = document.getElementById("turbulencia-agua");
    const turbulenciaMiel = document.getElementById("turbulencia-miel");
    const turbulenciaLuz = document.getElementById("turbulencia-luz");

    // Pantalla de carga inicial
    const pantallaCarga = document.getElementById("pantalla-carga");
    const cargaTexto = document.getElementById("carga-texto");
    const cargaBarraProgreso = document.getElementById("carga-barra-progreso");

    // Controles VHS y capas de Pausa / Transición
    const controlesVhs = document.getElementById("controles-vhs");
    const btnRebobinar = document.getElementById("btn-rebobinar");
    const btnPausa = document.getElementById("btn-pausa");
    const btnAdelantar = document.getElementById("btn-adelantar");
    const iconoPausa = document.getElementById("icono-pausa");
    const iconoPlay = document.getElementById("icono-play");
    const capaPausaRuido = document.getElementById("capa-pausa-ruido");
    const capaVhsGlitch = document.getElementById("capa-vhs-glitch");
    const vhsEtiqueta = document.getElementById("vhs-etiqueta");

    function configurarSuavizadoCanvas(ctx) {
        if (!ctx) return;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
    }

    // Escenarios (0..7)
    const escenarioHabitacion = document.getElementById("escenario-habitacion");
    const escenarioBanos = document.getElementById("escenario-banos");
    const escenarioBosque = document.getElementById("escenario-bosque");
    const escenarioColmena = document.getElementById("escenario-colmena");
    const escenarioMiel = document.getElementById("escenario-miel");
    const escenarioLinterna = document.getElementById("escenario-linterna");
    const escenarioCalor = document.getElementById("escenario-calor");
    const escenarioDeus = document.getElementById("escenario-deus");

    const listaEscenarios = [
        escenarioHabitacion,
        escenarioBanos,
        escenarioBosque,
        escenarioColmena,
        escenarioMiel,
        escenarioLinterna,
        escenarioCalor,
        escenarioDeus
    ];

    // Escenario 1: Habitación
    const cuartoFondo1 = document.getElementById("cuarto-fondo-1");
    const cuartoFondo2 = document.getElementById("cuarto-fondo-2");
    const cuartoFondo3 = document.getElementById("cuarto-fondo-3");
    const cuartoFondo4 = document.getElementById("cuarto-fondo-4");
    const canvasBrillos = document.getElementById("canvas-brillos");
    const ctxBrillos = canvasBrillos.getContext("2d");
    configurarSuavizadoCanvas(ctxBrillos);
    const veloOscuro = document.getElementById("velo-oscuro");

    const cobija = document.getElementById("cobija");
    const sombra = document.getElementById("sombra");
    const sombraAcostada = document.getElementById("sombra-acostada");
    const cajaTextoHabitacion = document.getElementById("caja-texto-habitacion");

    const nube = document.getElementById("nube");
    const palabraBendita = document.getElementById("palabra-bendita");
    const palabraIlusion = document.getElementById("palabra-ilusion");
    const textoBenditaIlusion = document.getElementById("texto-bendita-ilusion");

    // Ojos, cascadas y agua
    const capaOjos = document.getElementById("capa-ojos");
    const ojos = document.querySelectorAll(".ojo");
    const capaCascadas = document.getElementById("capa-cascadas");
    const cascadas = document.querySelectorAll(".cascada");
    const canvasGotasCascada = document.getElementById("canvas-gotas-cascada");
    const ctxGotasCascada = canvasGotasCascada.getContext("2d");
    configurarSuavizadoCanvas(ctxGotasCascada);
    const capaTextosOjos = document.getElementById("capa-textos-ojos");
    const aguaSubiendo = document.getElementById("agua-subiendo");

    // Escenario 2: Baños
    const contenedorCristal = document.getElementById("contenedor-cristal");
    const canvasEmpanado = document.getElementById("canvas-empanado");
    const ctxEmpanado = canvasEmpanado.getContext("2d");
    configurarSuavizadoCanvas(ctxEmpanado);
    const canvasGotas = document.getElementById("canvas-gotas");
    const ctxGotas = canvasGotas.getContext("2d");
    configurarSuavizadoCanvas(ctxGotas);
    const canvasGrietas = document.getElementById("canvas-grietas");
    const ctxGrietas = canvasGrietas.getContext("2d");
    configurarSuavizadoCanvas(ctxGrietas);
    const capaFragmentos = document.getElementById("capa-fragmentos");

    // Escenarios 3, 4 y 5: Bosque, Colmena y Miel
    const puerta = document.getElementById("puerta");
    const corazon = document.getElementById("corazon");
    const textoPoema = document.getElementById("texto-poema");
    const canvasAbejas = document.getElementById("canvas-abejas");
    const ctxAbejas = canvasAbejas.getContext("2d");
    configurarSuavizadoCanvas(ctxAbejas);

    const fondoNegroMiel = document.getElementById("fondo-negro-miel");
    const textoMielFinal = document.getElementById("texto-miel-final");
    const contenedorCuencas = document.getElementById("contenedor-cuencas");
    const cuencasItems = document.querySelectorAll(".cuenca-item");
    const canvasMielViscosa = document.getElementById("canvas-miel-viscosa");
    const ctxMielViscosa = canvasMielViscosa.getContext("2d");
    configurarSuavizadoCanvas(ctxMielViscosa);
    const canvasAbejasMiel = document.getElementById("canvas-abejas-miel");
    const ctxAbejasMiel = canvasAbejasMiel.getContext("2d");
    configurarSuavizadoCanvas(ctxAbejasMiel);

    // Abeja caminante en miel
    let abejaMielExploradora = document.getElementById("abeja-miel-exploradora");
    if (!abejaMielExploradora) {
        abejaMielExploradora = document.createElement("img");
        abejaMielExploradora.id = "abeja-miel-exploradora";
        abejaMielExploradora.className = "abeja-miel-exploradora";
        abejaMielExploradora.alt = "Abeja";
        abejaMielExploradora.tabIndex = 0;
        abejaMielExploradora.draggable = false;
        escenarioMiel.appendChild(abejaMielExploradora);
    }
    abejaMielExploradora.onerror = () => {
        if (!abejaMielExploradora.dataset.fallbackUsado) {
            abejaMielExploradora.dataset.fallbackUsado = "1";
            abejaMielExploradora.src = "miel/abeja.png";
        }
    };
    abejaMielExploradora.src = "linterna/abeja.png";

    // Escenario 6: Linterna (iris debajo -> pupila encima -> ojo linterna encima)
    const contenedorOjoLinterna = document.getElementById("contenedor-ojo-linterna");
    let irisLinterna = document.getElementById("iris-linterna");
    if (!irisLinterna) {
        irisLinterna = document.createElement("div");
        irisLinterna.id = "iris-linterna";
        irisLinterna.className = "iris-linterna";
        contenedorOjoLinterna.appendChild(irisLinterna);
    }
    let pupilaLinterna = document.getElementById("pupila-linterna");
    if (!pupilaLinterna) {
        pupilaLinterna = document.createElement("div");
        pupilaLinterna.id = "pupila-linterna";
        pupilaLinterna.className = "pupila-linterna";
        contenedorOjoLinterna.appendChild(pupilaLinterna);
    }
    const ojoLinternaParpado = document.getElementById("ojo-linterna-parpado");

    const imgPupilaCheck = new Image();
    imgPupilaCheck.onload = () => {
        pupilaLinterna.style.backgroundImage = "url('linterna/pupila.png')";
    };
    imgPupilaCheck.onerror = () => {
        const imgPupilaAlt = new Image();
        imgPupilaAlt.onload = () => {
            pupilaLinterna.style.backgroundImage = "url('linterna/pupila(linterna).png')";
        };
        imgPupilaAlt.onerror = () => {
            pupilaLinterna.style.backgroundImage = "radial-gradient(circle, #000000 58%, rgba(0, 0, 0, 0.85) 68%, transparent 72%)";
        };
        imgPupilaAlt.src = "linterna/pupila(linterna).png";
    };
    imgPupilaCheck.src = "linterna/pupila.png";

    contenedorOjoLinterna.appendChild(irisLinterna);
    contenedorOjoLinterna.appendChild(pupilaLinterna);
    contenedorOjoLinterna.appendChild(ojoLinternaParpado);

    const canvasLuzLinterna = document.getElementById("canvas-luz-linterna");
    const ctxLuzLinterna = canvasLuzLinterna.getContext("2d");
    configurarSuavizadoCanvas(ctxLuzLinterna);

    // Escenarios 7 y 8: Calor, Deus y Créditos
    const destelloBlancoCalor = document.getElementById("destello-blanco-calor");
    const checkGalaxia = new Image();
    checkGalaxia.onerror = () => {
        const altJpg = new Image();
        altJpg.onload = () => { escenarioDeus.style.backgroundImage = "url('deus/fondo galaxia.jpg')"; };
        altJpg.src = "deus/fondo galaxia.jpg";
    };
    checkGalaxia.src = "deus/fondo galaxia.png";

    const textoCalor = document.getElementById("texto-calor");
    const ojosCalor = document.querySelectorAll(".ojo-calor-wrap");
    const capaFuegoBordes = document.getElementById("capa-fuego-bordes");
    const canvasEstrellasDeus = document.getElementById("canvas-estrellas-deus");
    const ctxEstrellasDeus = canvasEstrellasDeus.getContext("2d");
    configurarSuavizadoCanvas(ctxEstrellasDeus);
    const manoAdan = document.getElementById("mano-adan");
    const manoDios = document.getElementById("mano-dios");
    const hitboxAdan = document.getElementById("hitbox-adan");
    const hitboxDios = document.getElementById("hitbox-dios");
    const anclaAdan = document.getElementById("ancla-adan");
    const anclaDios = document.getElementById("ancla-dios");
    const destelloDeus = document.getElementById("destello-deus");
    const cajaTextoDeus = document.getElementById("caja-texto-deus");
    const pantallaFinalEstatica = document.getElementById("pantalla-final-estatica");

    // =========================================
    // 1B. DETECCIÓN EXACTA POR SILUETA (IGNORA TRANSPARENCIA DE IMÁGENES)
    // =========================================
    const cacheSiluetas = new Map();
    const canvasHitTest = document.createElement("canvas");
    const ctxHitTest = canvasHitTest.getContext("2d", { willReadFrequently: true });

    function extraerUrlImagen(elemento) {
        if (elemento.tagName === "IMG" && elemento.src) {
            return elemento.currentSrc || elemento.src;
        }
        const bgInline = elemento.style.backgroundImage;
        const bgComputado = bgInline && bgInline !== "none"
            ? bgInline
            : getComputedStyle(elemento).backgroundImage;
        const coincidencia = bgComputado.match(/url\(["']?(.*?)["']?\)/);
        return coincidencia ? coincidencia[1] : null;
    }

    function obtenerDatosSilueta(url) {
        if (!url) return null;
        if (cacheSiluetas.has(url)) {
            return cacheSiluetas.get(url);
        }

        const registro = { lista: false, width: 0, height: 0, data: null };
        cacheSiluetas.set(url, registro);

        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
            const w = img.naturalWidth;
            const h = img.naturalHeight;
            if (!w || !h) return;
            canvasHitTest.width = w;
            canvasHitTest.height = h;
            ctxHitTest.clearRect(0, 0, w, h);
            ctxHitTest.drawImage(img, 0, 0, w, h);
            try {
                const imgData = ctxHitTest.getImageData(0, 0, w, h);
                registro.width = w;
                registro.height = h;
                registro.data = imgData.data;
                registro.lista = true;
            } catch (err) {
                registro.lista = false;
            }
        };
        img.src = url;
        return registro;
    }

    function puntoSobreFormaImagen(elemento, clientX, clientY, fuenteElemento = elemento, anguloDeg = 0) {
        const url = extraerUrlImagen(fuenteElemento);
        const silueta = obtenerDatosSilueta(url);

        if (!silueta || !silueta.lista) return true;

        const rect = elemento.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return false;

        let nx = (clientX - rect.left) / rect.width;
        let ny = (clientY - rect.top) / rect.height;

        if (anguloDeg !== 0) {
            const rad = (-anguloDeg * Math.PI) / 180;
            const dx = nx - 0.5;
            const dy = ny - 0.5;
            nx = 0.5 + dx * Math.cos(rad) - dy * Math.sin(rad);
            ny = 0.5 + dx * Math.sin(rad) + dy * Math.cos(rad);
        }

        if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return false;

        const px = Math.min(silueta.width - 1, Math.max(0, Math.floor(nx * silueta.width)));
        const py = Math.min(silueta.height - 1, Math.max(0, Math.floor(ny * silueta.height)));
        const alpha = silueta.data[(py * silueta.width + px) * 4 + 3];

        return alpha > 20;
    }

    function vincularHoverForma(elemento, opciones = {}) {
        const {
            fuente = () => elemento,
            esInteractivo = () => true,
            obtenerAngulo = () => 0
        } = opciones;

        elemento.addEventListener("mousemove", (e) => {
            if (estado.pausado || !esInteractivo()) {
                elemento.style.cursor = "default";
                elemento.classList.remove("forma-hover");
                return;
            }
            const sobreForma = puntoSobreFormaImagen(
                elemento,
                e.clientX,
                e.clientY,
                fuente(),
                obtenerAngulo()
            );
            elemento.style.cursor = sobreForma ? "pointer" : "default";
            elemento.classList.toggle("forma-hover", sobreForma);
        });

        elemento.addEventListener("mouseleave", () => {
            elemento.style.cursor = "default";
            elemento.classList.remove("forma-hover");
        });
    }

    // =========================================
    // 2. GESTOR DE TEMPORIZADORES PAUSABLES Y ESTADOS
    // =========================================
    const temporizadoresActivos = new Set();

    function programarPausable(callback, delay) {
        const tarea = {
            callback,
            restante: delay,
            inicio: performance.now(),
            id: null
        };

        tarea.ejecutar = () => {
            tarea.id = setTimeout(() => {
                temporizadoresActivos.delete(tarea);
                callback();
            }, tarea.restante);
            tarea.inicio = performance.now();
        };

        temporizadoresActivos.add(tarea);
        if (!estado.pausado) {
            tarea.ejecutar();
        }
        return tarea;
    }

    function limpiarTodosLosTemporizadores() {
        for (const t of temporizadoresActivos) {
            clearTimeout(t.id);
        }
        temporizadoresActivos.clear();
    }

    const estado = {
        cargando: true,
        pausado: false,
        enTransicionVhs: false,
        escenaActual: 0,
        escenaMaximaAlcanzada: 0,
        // Habitación
        sombraListaParaClick: false,
        sombraAcostadaActiva: false,
        sabanaListaParaClick: false,
        enCuartoFondo2: false,
        enCuartoFondo3: false,
        benditaClickeada: false,
        ilusionClickeada: false,
        ojosActivos: false,
        clicsEnOjos: 0,
        ojosClicados: new Set(),
        ondaAcuosaIniciada: false,
        brillosActivos: false,
        gotasCascadaActivas: false,
        // Baños, Bosque, Colmena y Miel
        estaBorrando: false,
        temporizadorIniciado: false,
        empanadoDesaparecido: false,
        listoParaRomper: false,
        clicsCristal: 0,
        cristalRoto: false,
        gotasBanoIniciadas: false,
        transicionColmenaIniciada: false,
        animacionAbejasActiva: false,
        corazonListoParaClick: false,
        transicionMielIniciada: false,
        animacionCuencasIniciada: false,
        cuencasExplotadas: 0,
        mielCoberturaTotal: false,
        canvasMielIniciado: false,
        ruidoMielIniciado: false,
        abejaExploradoraActiva: false,
        abejaExploradoraClicada: false,
        enjambreLimpiadorActivo: false,
        mielLimpiaPorAbejas: false,
        // Escenario 6: Linterna
        linternaActiva: false,
        ojoLinternaListoParaClick: false,
        ojoLinternaAbierto: false,
        luzLinternaVisible: false,
        // Escenario 7: Calor
        calorActivo: false,
        ojosCalorEncendidos: 0,
        quemaduraCalorIniciada: false
    };

    function actualizarControlesVhs() {
        btnRebobinar.disabled = estado.escenaActual <= 0 || estado.enTransicionVhs;
        btnAdelantar.disabled =
            estado.escenaActual >= estado.escenaMaximaAlcanzada ||
            estado.escenaActual >= listaEscenarios.length - 1 ||
            estado.enTransicionVhs;
    }

    function registrarEscenaAlcanzada(indice) {
        estado.escenaActual = indice;
        if (indice > estado.escenaMaximaAlcanzada) {
            estado.escenaMaximaAlcanzada = indice;
        }
        actualizarControlesVhs();
    }

    actualizarControlesVhs();

    // =========================================
    // 2B. PANTALLA DE CARGA FUNCIONAL
    // =========================================
    const assetsAPrecargar = [
        "habitacion/cuarto(fondo 1).png",
        "habitacion/cuarto(fondo 2).png",
        "habitacion/cuarto(fondo 3).png",
        "habitacion/cuarto(fondo 4).png",
        "habitacion/cobija.png",
        "habitacion/sombra(gif).gif",
        "habitacion/sombra acostada.png",
        "habitacion/nube 1.png",
        "habitacion/nube 2.png",
        "habitacion/nube 3.png",
        "habitacion/nube 4.png",
        "habitacion/nube.png",
        "Lagrimas/ojo 1.png",
        "Lagrimas/ojo 2.png",
        "Lagrimas/ojo 3.png",
        "Lagrimas/ojo 4.png",
        "Lagrimas/ojo 5.png",
        "Lagrimas/cascada.png",
        "Lagrimas/agua.png",
        "baños/baldosas.png",
        "baños/empañado(1).png",
        "bosque/bosque(fondo).png",
        "bosque/Puerta(cerrada).png",
        "bosque/Puerta(abierta).png",
        "colmena/colmena(fondo).png",
        "colmena/corazon(gif 2).gif",
        "miel/panal(fondo).png",
        "miel/cuenca (1).png",
        "miel/cuenca (2).png",
        "miel/cuenca (3).png",
        "miel/abeja.png",
        "miel/miel efecto.png",
        "linterna/abeja.png",
        "linterna/ojo linterna (cerrado).png",
        "linterna/ojo linterna (semiabierto).png",
        "linterna/ojo linterna (abierto).png",
        "linterna/iris(linterna).png",
        "linterna/pupila.png"
    ];

    function precargarAsset(url) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                obtenerDatosSilueta(url);
                resolve();
            };
            img.onerror = () => resolve();
            img.src = url;
        });
    }

    async function iniciarCargaTotal() {
        const totalTareas = assetsAPrecargar.length + 2;
        let completadas = 0;

        const actualizarProgreso = () => {
            completadas++;
            const porcentaje = Math.min(100, Math.round((completadas / totalTareas) * 100));
            if (cargaBarraProgreso) cargaBarraProgreso.style.width = `${porcentaje}%`;
            if (cargaTexto) cargaTexto.textContent = `CARGANDO... ${porcentaje}%`;
        };

        await Promise.all(
            assetsAPrecargar.map((url) => precargarAsset(url).then(actualizarProgreso))
        );

        if (document.fonts && document.fonts.ready) {
            await document.fonts.ready;
        }
        actualizarProgreso();

        await new Promise((resolve) => {
            requestAnimationFrame(() => {
                const canvasWarmup = document.createElement("canvas");
                canvasWarmup.width = 64;
                canvasWarmup.height = 64;
                const ctxWarmup = canvasWarmup.getContext("2d");
                if (ctxWarmup) {
                    ctxWarmup.filter = "blur(4px)";
                    ctxWarmup.fillStyle = "rgba(255,255,255,0.5)";
                    ctxWarmup.fillRect(0, 0, 64, 64);
                }
                actualizarProgreso();
                resolve();
            });
        });

        setTimeout(() => {
            estado.cargando = false;
            if (pantallaCarga) {
                pantallaCarga.classList.add("oculta");
                setTimeout(() => {
                    if (pantallaCarga.parentNode) pantallaCarga.remove();
                }, 850);
            }
            iniciarSecuenciaHabitacion();
        }, 350);
    }

    // =========================================
    // 3. CÁMARA INTERACTIVA SUAVE
    // =========================================
    let objetivoX = 0;
    let objetivoY = 0;
    let actualX = 0;
    let actualY = 0;

    const rangoMovimiento = 35;
    const suavizado = 0.06;
    const zoomBase = 1.08;

    visor.addEventListener("mousemove", (e) => {
        if (
            estado.cargando ||
            estado.pausado ||
            estado.enTransicionVhs ||
            estado.estaBorrando ||
            estado.mielCoberturaTotal ||
            estado.linternaActiva
        ) return;

        const rect = visor.getBoundingClientRect();
        const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;

        objetivoX = -normX * rangoMovimiento;
        objetivoY = -normY * rangoMovimiento;
    });

    function animarCamara() {
        if (!estado.pausado && !estado.estaBorrando) {
            if (estado.mielCoberturaTotal || estado.enTransicionVhs || estado.linternaActiva) {
                objetivoX = 0;
                objetivoY = 0;
            }
            actualX += (objetivoX - actualX) * suavizado;
            actualY += (objetivoY - actualY) * suavizado;
        }

        camara.style.transform = `scale(${zoomBase}) translate3d(${actualX.toFixed(2)}px, ${actualY.toFixed(2)}px, 0)`;
        requestAnimationFrame(animarCamara);
    }

    animarCamara();

    // =========================================
    // 4. FILTRO DE ONDA ACUOSA LÍQUIDA (SVG)
    // =========================================
    function iniciarOndaAcuosa() {
        if (estado.ondaAcuosaIniciada || !turbulenciaAgua) return;
        estado.ondaAcuosaIniciada = true;

        let tiempoAgua = 0;
        function bucleOndaAcuosa() {
            if (!aguaSubiendo.classList.contains("visible") && !capaCascadas.classList.contains("activo")) {
                estado.ondaAcuosaIniciada = false;
                return;
            }
            if (!estado.pausado) {
                tiempoAgua += 0.025;
                const freqX = 0.014 + Math.sin(tiempoAgua) * 0.004;
                const freqY = 0.038 + Math.cos(tiempoAgua * 0.8) * 0.007;
                turbulenciaAgua.setAttribute("baseFrequency", `${freqX.toFixed(4)} ${freqY.toFixed(4)}`);
            }
            requestAnimationFrame(bucleOndaAcuosa);
        }
        bucleOndaAcuosa();
    }

    // =========================================
    // 5. SISTEMA DE BRILLOS (CUARTO FONDO 4)
    // =========================================
    let particulasBrillo = [];

    class Destello {
        constructor() {
            this.reiniciar();
        }

        reiniciar() {
            this.x = Math.random() * canvasBrillos.width;
            this.y = Math.random() * canvasBrillos.height;
            this.tamano = Math.random() * 6 + 3;
            this.fase = Math.random() * Math.PI * 2;
            this.velocidadFase = Math.random() * 0.04 + 0.02;
            this.vx = (Math.random() - 0.5) * 0.25;
            this.vy = -Math.random() * 0.3 - 0.1;
        }

        actualizar() {
            this.fase += this.velocidadFase;
            this.x += this.vx;
            this.y += this.vy;

            if (this.y < -15 || this.x < -15 || this.x > canvasBrillos.width + 15) {
                this.reiniciar();
                this.y = canvasBrillos.height + 10;
            }
        }

        dibujar() {
            const alfa = Math.max(0, Math.sin(this.fase));
            if (alfa <= 0.02) return;

            ctxBrillos.save();
            ctxBrillos.translate(this.x, this.y);
            ctxBrillos.globalAlpha = alfa * 0.85;

            const grad = ctxBrillos.createRadialGradient(0, 0, 0, 0, 0, this.tamano * 2.2);
            grad.addColorStop(0, "rgba(255, 250, 220, 0.95)");
            grad.addColorStop(0.4, "rgba(210, 225, 255, 0.45)");
            grad.addColorStop(1, "rgba(255, 255, 255, 0)");
            ctxBrillos.fillStyle = grad;
            ctxBrillos.beginPath();
            ctxBrillos.arc(0, 0, this.tamano * 2.2, 0, Math.PI * 2);
            ctxBrillos.fill();

            ctxBrillos.strokeStyle = "rgba(255, 255, 255, 0.9)";
            ctxBrillos.lineWidth = 1.2;
            ctxBrillos.beginPath();
            ctxBrillos.moveTo(-this.tamano * 1.8, 0);
            ctxBrillos.lineTo(this.tamano * 1.8, 0);
            ctxBrillos.moveTo(0, -this.tamano * 1.8);
            ctxBrillos.lineTo(0, this.tamano * 1.8);
            ctxBrillos.stroke();

            ctxBrillos.restore();
        }
    }

    function iniciarBrillos() {
        if (estado.brillosActivos) return;
        estado.brillosActivos = true;
        canvasBrillos.classList.add("activo");
        canvasBrillos.width = visor.clientWidth;
        canvasBrillos.height = visor.clientHeight;
        configurarSuavizadoCanvas(ctxBrillos);

        particulasBrillo = Array.from({ length: 42 }, () => new Destello());

        function bucleBrillos() {
            if (!escenarioHabitacion.classList.contains("activo")) {
                estado.brillosActivos = false;
                return;
            }
            if (!estado.pausado) {
                ctxBrillos.clearRect(0, 0, canvasBrillos.width, canvasBrillos.height);
                for (const d of particulasBrillo) {
                    d.actualizar();
                    d.dibujar();
                }
            }
            requestAnimationFrame(bucleBrillos);
        }
        bucleBrillos();
    }

    // =========================================
    // 6. SECUENCIA DEL ESCENARIO 1: HABITACIÓN
    // =========================================
    function reproducirAnimacionNube(alTerminar) {
        const secuencia = [
            "habitacion/nube 1.png",
            "habitacion/nube 2.png",
            "habitacion/nube 3.png",
            "habitacion/nube 4.png",
            "habitacion/nube.png"
        ];

        nube.classList.add("visible");
        const intervalo = 250;

        secuencia.forEach((ruta, idx) => {
            programarPausable(() => {
                nube.style.backgroundImage = `url('${ruta}')`;
                if (idx === secuencia.length - 1 && typeof alTerminar === "function") {
                    alTerminar();
                }
            }, idx * intervalo);
        });
    }

    function iniciarSecuenciaHabitacion() {
        programarPausable(() => {
            sombra.classList.add("caminando");

            programarPausable(() => {
                cajaTextoHabitacion.classList.add("mostrando");
                requestAnimationFrame(() => cajaTextoHabitacion.classList.add("visible"));

                programarPausable(() => {
                    cajaTextoHabitacion.classList.remove("visible");

                    programarPausable(() => {
                        cajaTextoHabitacion.classList.remove("mostrando");
                        sombra.classList.remove("caminando");
                        sombra.classList.add("temblando");
                        estado.sombraListaParaClick = true;
                    }, 600);
                }, 5000);

            }, 6200);
        }, 3500);
    }

    iniciarCargaTotal();

    vincularHoverForma(sombra, {
        esInteractivo: () => estado.sombraListaParaClick && !estado.sombraAcostadaActiva
    });

    sombra.addEventListener("click", (e) => {
        if (estado.pausado || !estado.sombraListaParaClick || estado.sombraAcostadaActiva) return;
        if (!puntoSobreFormaImagen(sombra, e.clientX, e.clientY)) return;
        e.stopPropagation();

        estado.sombraAcostadaActiva = true;
        sombra.style.display = "none";
        sombra.classList.remove("forma-hover");
        sombraAcostada.classList.add("visible");

        programarPausable(() => {
            cobija.classList.add("brillando");
            estado.sabanaListaParaClick = true;
        }, 400);
    });

    vincularHoverForma(cobija, {
        esInteractivo: () => estado.sabanaListaParaClick && !estado.enCuartoFondo2
    });

    cobija.addEventListener("click", (e) => {
        if (estado.pausado || !estado.sabanaListaParaClick || estado.enCuartoFondo2) return;
        if (!puntoSobreFormaImagen(cobija, e.clientX, e.clientY)) return;
        e.stopPropagation();

        estado.enCuartoFondo2 = true;
        cuartoFondo2.classList.add("visible");
        cobija.classList.remove("brillando", "forma-hover");

        requestAnimationFrame(() => {
            cobija.classList.add("desvanecer-simultaneo");
            sombraAcostada.classList.add("desvanecer-simultaneo");
            cuartoFondo1.classList.add("desvanecer-simultaneo");
        });

        programarPausable(() => {
            cobija.style.display = "none";
            sombraAcostada.style.display = "none";
            cuartoFondo1.classList.remove("visible");
            escenarioHabitacion.style.cursor = "pointer";
        }, 1650);
    });

    escenarioHabitacion.addEventListener("click", () => {
        if (estado.pausado || !estado.enCuartoFondo2 || estado.enCuartoFondo3) return;
        estado.enCuartoFondo3 = true;
        escenarioHabitacion.style.cursor = "default";

        cuartoFondo3.classList.add("visible");
        requestAnimationFrame(() => {
            cuartoFondo2.style.opacity = "0";
        });
        programarPausable(() => {
            cuartoFondo2.classList.remove("visible");
        }, 1600);

        programarPausable(() => {
            cuartoFondo4.classList.add("visible", "iluminando");
            iniciarBrillos();

            requestAnimationFrame(() => {
                cuartoFondo3.style.opacity = "0";
            });
            programarPausable(() => {
                cuartoFondo3.classList.remove("visible");
            }, 1600);

            programarPausable(() => {
                reproducirAnimacionNube(() => {
                    palabraBendita.classList.add("visible");
                });
            }, 3000);

        }, 2000);
    });

    palabraBendita.addEventListener("click", (e) => {
        e.stopPropagation();
        if (estado.pausado || estado.benditaClickeada) return;
        estado.benditaClickeada = true;

        palabraBendita.classList.add("flotando");

        programarPausable(() => {
            reproducirAnimacionNube(() => {
                palabraIlusion.classList.add("visible");
            });
        }, 600);
    });

    palabraIlusion.addEventListener("click", (e) => {
        e.stopPropagation();
        if (estado.pausado || estado.ilusionClickeada) return;
        estado.ilusionClickeada = true;

        veloOscuro.classList.add("activo");
        palabraBendita.style.display = "none";
        palabraIlusion.style.display = "none";
        textoBenditaIlusion.classList.add("visible");

        programarPausable(() => {
            textoBenditaIlusion.classList.remove("visible");
            veloOscuro.classList.remove("activo");
            nube.classList.remove("visible");

            escenarioHabitacion.classList.add("glitch-activo");
            programarPausable(() => {
                escenarioHabitacion.classList.remove("glitch-activo");
            }, 600);

            capaOjos.classList.add("activo");
            estado.ojosActivos = true;
        }, 3200);
    });

    // =========================================
    // 7. OJOS, CASCADAS Y AGUA
    // =========================================
    let gotasCascada = [];

    class GotaCascada {
        constructor() {
            this.reiniciar(true);
        }

        reiniciar(inicioAleatorio = false) {
            const activas = Array.from(cascadas).filter(c => c.classList.contains("activa"));
            if (activas.length === 0) {
                this.x = Math.random() * canvasGotasCascada.width;
                this.y = -20;
            } else {
                const elegida = activas[Math.floor(Math.random() * activas.length)];
                const estilos = getComputedStyle(elegida);
                const leftPct = parseFloat(estilos.left) / visor.clientWidth;
                const widthPct = parseFloat(estilos.width) / visor.clientWidth;
                const topPct = parseFloat(estilos.top) / visor.clientHeight;

                this.x = (leftPct + Math.random() * widthPct) * canvasGotasCascada.width;
                this.y = inicioAleatorio
                    ? (topPct + Math.random() * 0.6) * canvasGotasCascada.height
                    : topPct * canvasGotasCascada.height;
            }

            this.radio = Math.random() * 2.2 + 1.2;
            this.vy = Math.random() * 2.8 + 2.2;
            this.vx = (Math.random() - 0.5) * 0.6;
        }

        actualizar() {
            this.x += this.vx;
            this.y += this.vy;
            this.vy += 0.08;

            if (this.y > canvasGotasCascada.height + 10) {
                this.reiniciar(false);
            }
        }

        dibujar() {
            ctxGotasCascada.beginPath();
            ctxGotasCascada.ellipse(this.x, this.y, this.radio * 0.7, this.radio * 1.8, 0, 0, Math.PI * 2);
            ctxGotasCascada.fillStyle = "rgba(210, 242, 255, 0.65)";
            ctxGotasCascada.fill();
        }
    }

    function iniciarGotasCascada() {
        if (estado.gotasCascadaActivas) return;
        estado.gotasCascadaActivas = true;
        canvasGotasCascada.classList.add("activo");
        canvasGotasCascada.width = visor.clientWidth;
        canvasGotasCascada.height = visor.clientHeight;
        configurarSuavizadoCanvas(ctxGotasCascada);

        gotasCascada = Array.from({ length: 55 }, () => new GotaCascada());

        function bucleGotasCascada() {
            if (!escenarioHabitacion.classList.contains("activo")) {
                estado.gotasCascadaActivas = false;
                return;
            }
            if (!estado.pausado) {
                ctxGotasCascada.clearRect(0, 0, canvasGotasCascada.width, canvasGotasCascada.height);
                for (const g of gotasCascada) {
                    g.actualizar();
                    g.dibujar();
                }
            }
            requestAnimationFrame(bucleGotasCascada);
        }
        bucleGotasCascada();
    }

    const frasesOjos = [
        "Que una.",
        "fontana fluía.",
        "dentro de.",
        "De mi corazón."
    ];

    const nivelesDeslizamientoAgua = ["74%", "50%", "26%"];

    function activarCascadaIndividual(cascadaEl) {
        if (!cascadaEl || cascadaEl.classList.contains("activa")) return;
        cascadaEl.classList.add("preparada");
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                cascadaEl.classList.add("activa");
            });
        });
    }

    function lanzarTextoDesdeOjo(ojoElemento, frase) {
        const spanTexto = document.createElement("div");
        spanTexto.className = "texto-ojo-flotante";
        spanTexto.textContent = frase;

        const centroX = ojoElemento.offsetLeft + ojoElemento.offsetWidth / 2;
        const centroY = ojoElemento.offsetTop + ojoElemento.offsetHeight / 2;
        let pctX = (centroX / visor.clientWidth) * 100;
        let pctY = (centroY / visor.clientHeight) * 100;

        pctX = Math.max(18, Math.min(82, pctX));
        pctY = Math.max(16, Math.min(86, pctY));

        spanTexto.style.left = `${pctX.toFixed(1)}%`;
        spanTexto.style.top = `${pctY.toFixed(1)}%`;

        capaTextosOjos.appendChild(spanTexto);

        programarPausable(() => {
            spanTexto.remove();
        }, 3200);
    }

    ojos.forEach((ojo) => {
        const indiceOjo = parseInt(ojo.dataset.index, 10);

        vincularHoverForma(ojo, {
            esInteractivo: () => estado.ojosActivos && estado.clicsEnOjos < 4 && !estado.ojosClicados.has(indiceOjo)
        });

        ojo.addEventListener("click", (e) => {
            if (estado.pausado || !estado.ojosActivos || estado.clicsEnOjos >= 4) return;
            if (estado.ojosClicados.has(indiceOjo)) return;
            if (!puntoSobreFormaImagen(ojo, e.clientX, e.clientY)) return;
            e.stopPropagation();

            estado.ojosClicados.add(indiceOjo);
            ojo.classList.add("llorando");
            ojo.classList.remove("forma-hover");
            ojo.style.cursor = "default";
            estado.clicsEnOjos++;

            lanzarTextoDesdeOjo(ojo, frasesOjos[estado.clicsEnOjos - 1]);

            capaCascadas.classList.add("activo");
            activarCascadaIndividual(cascadas[indiceOjo]);
            iniciarOndaAcuosa();
            iniciarGotasCascada();

            if (estado.clicsEnOjos === 1) {
                aguaSubiendo.classList.add("preparada");
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        aguaSubiendo.classList.add("visible");
                        aguaSubiendo.style.transform = `translate3d(0, ${nivelesDeslizamientoAgua[0]}, 0)`;
                    });
                });
            } else if (estado.clicsEnOjos < 4) {
                const desplazamientoY = nivelesDeslizamientoAgua[estado.clicsEnOjos - 1];
                aguaSubiendo.style.transform = `translate3d(0, ${desplazamientoY}, 0)`;
            } else {
                cascadas.forEach((c, idx) => {
                    programarPausable(() => activarCascadaIndividual(c), idx * 90);
                });

                programarPausable(() => {
                    aguaSubiendo.classList.add("llenando-pantalla");

                    programarPausable(() => {
                        escenarioBanos.classList.add("activo");
                        registrarEscenaAlcanzada(1);
                        iniciarGotas();
                        inicializarEmpanado();
                        escenarioHabitacion.classList.remove("activo");
                        capaCascadas.classList.remove("activo");

                        requestAnimationFrame(() => {
                            aguaSubiendo.classList.remove("llenando-pantalla");
                            aguaSubiendo.classList.add("secandose-en-bano");
                        });

                        programarPausable(() => {
                            aguaSubiendo.classList.remove("visible", "preparada", "secandose-en-bano");
                        }, 2400);

                    }, 1750);
                }, 2200);
            }
        });
    });

    // =========================================
    // 8. ESCENARIO 2: BAÑOS (GOTAS, EMPAÑADO Y VIDRIO)
    // =========================================
    let gotas = [];
    const cantidadGotas = 34;

    class Gota {
        constructor() {
            this.reiniciar(true);
        }

        reiniciar(inicioAleatorio = false) {
            this.x = Math.random() * canvasGotas.width;
            this.y = inicioAleatorio ? Math.random() * canvasGotas.height : -10;
            this.radio = Math.random() * 2.2 + 1.5;
            this.velocidadY = Math.random() * 0.45 + 0.15;
            this.aceleracion = Math.random() * 0.015 + 0.005;
            this.wobble = Math.random() * Math.PI * 2;
            this.estela = [];
        }

        actualizar() {
            if (Math.random() < 0.03) {
                this.velocidadY *= 0.4;
            } else {
                this.velocidadY = Math.min(this.velocidadY + this.aceleracion, 2.4);
            }

            this.wobble += 0.08;
            this.x += Math.sin(this.wobble) * 0.22;
            this.y += this.velocidadY;

            this.estela.push({ x: this.x, y: this.y, r: this.radio * 0.45 });
            if (this.estela.length > 28) {
                this.estela.shift();
            }

            if (this.y > canvasGotas.height + 20) {
                this.reiniciar(false);
            }
        }

        dibujar() {
            for (let i = 0; i < this.estela.length; i++) {
                const punto = this.estela[i];
                const alfa = (i / this.estela.length) * 0.22;
                ctxGotas.beginPath();
                ctxGotas.arc(punto.x, punto.y, punto.r, 0, Math.PI * 2);
                ctxGotas.fillStyle = `rgba(220, 240, 255, ${alfa})`;
                ctxGotas.fill();
            }

            ctxGotas.save();
            ctxGotas.beginPath();
            ctxGotas.ellipse(this.x, this.y, this.radio * 0.85, this.radio * 1.25, 0, 0, Math.PI * 2);
            ctxGotas.fillStyle = "rgba(210, 235, 255, 0.35)";
            ctxGotas.strokeStyle = "rgba(255, 255, 255, 0.55)";
            ctxGotas.lineWidth = 0.8;
            ctxGotas.fill();
            ctxGotas.stroke();

            ctxGotas.beginPath();
            ctxGotas.arc(this.x - this.radio * 0.25, this.y - this.radio * 0.35, this.radio * 0.3, 0, Math.PI * 2);
            ctxGotas.fillStyle = "rgba(255, 255, 255, 0.85)";
            ctxGotas.fill();
            ctxGotas.restore();
        }
    }

    function iniciarGotas() {
        if (estado.gotasBanoIniciadas) return;
        estado.gotasBanoIniciadas = true;

        canvasGotas.width = visor.clientWidth;
        canvasGotas.height = visor.clientHeight;
        configurarSuavizadoCanvas(ctxGotas);
        gotas = Array.from({ length: cantidadGotas }, () => new Gota());

        function bucleGotas() {
            if (estado.cristalRoto || !escenarioBanos.classList.contains("activo")) {
                estado.gotasBanoIniciadas = false;
                return;
            }
            if (!estado.pausado) {
                ctxGotas.clearRect(0, 0, canvasGotas.width, canvasGotas.height);
                for (const g of gotas) {
                    g.actualizar();
                    g.dibujar();
                }
            }
            requestAnimationFrame(bucleGotas);
        }
        bucleGotas();
    }

    const imgEmpanado = new Image();
    imgEmpanado.src = "baños/empañado(1).png";

    let ultimoPuntoX = null;
    let ultimoPuntoY = null;
    let trazosLimpieza = 0;

    function inicializarEmpanado() {
        canvasEmpanado.width = visor.clientWidth;
        canvasEmpanado.height = visor.clientHeight;
        canvasGrietas.width = visor.clientWidth;
        canvasGrietas.height = visor.clientHeight;
        configurarSuavizadoCanvas(ctxEmpanado);
        configurarSuavizadoCanvas(ctxGrietas);

        ctxEmpanado.globalCompositeOperation = "source-over";
        if (imgEmpanado.complete && imgEmpanado.naturalWidth > 0) {
            ctxEmpanado.drawImage(imgEmpanado, 0, 0, canvasEmpanado.width, canvasEmpanado.height);
        }

        const gradienteVaho = ctxEmpanado.createRadialGradient(
            canvasEmpanado.width * 0.5, canvasEmpanado.height * 0.5, canvasEmpanado.width * 0.08,
            canvasEmpanado.width * 0.5, canvasEmpanado.height * 0.5, canvasEmpanado.width * 0.72
        );
        gradienteVaho.addColorStop(0, "rgba(225, 238, 250, 0.68)");
        gradienteVaho.addColorStop(1, "rgba(195, 218, 238, 0.85)");
        ctxEmpanado.fillStyle = gradienteVaho;
        ctxEmpanado.fillRect(0, 0, canvasEmpanado.width, canvasEmpanado.height);
    }

    function borrarEmpanadoEnPunto(e) {
        const rect = canvasEmpanado.getBoundingClientRect();
        const scaleX = canvasEmpanado.width / rect.width;
        const scaleY = canvasEmpanado.height / rect.height;

        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;

        ctxEmpanado.globalCompositeOperation = "destination-out";
        const radioPincel = canvasEmpanado.width * 0.07;

        const gradienteBorrado = ctxEmpanado.createRadialGradient(x, y, radioPincel * 0.25, x, y, radioPincel);
        gradienteBorrado.addColorStop(0, "rgba(0, 0, 0, 1)");
        gradienteBorrado.addColorStop(0.65, "rgba(0, 0, 0, 0.8)");
        gradienteBorrado.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctxEmpanado.fillStyle = gradienteBorrado;
        ctxEmpanado.beginPath();
        ctxEmpanado.arc(x, y, radioPincel, 0, Math.PI * 2);
        ctxEmpanado.fill();

        if (ultimoPuntoX !== null && ultimoPuntoY !== null) {
            ctxEmpanado.lineWidth = radioPincel * 1.35;
            ctxEmpanado.lineCap = "round";
            ctxEmpanado.strokeStyle = "rgba(0, 0, 0, 0.7)";
            ctxEmpanado.beginPath();
            ctxEmpanado.moveTo(ultimoPuntoX, ultimoPuntoY);
            ctxEmpanado.lineTo(x, y);
            ctxEmpanado.stroke();
        }

        ultimoPuntoX = x;
        ultimoPuntoY = y;
        trazosLimpieza++;

        const blurRestante = Math.max(0, 11 - trazosLimpieza * 0.22);
        canvasEmpanado.style.backdropFilter = `blur(${blurRestante.toFixed(1)}px)`;
        canvasEmpanado.style.webkitBackdropFilter = `blur(${blurRestante.toFixed(1)}px)`;

        if (!estado.temporizadorIniciado) {
            estado.temporizadorIniciado = true;
            programarPausable(() => {
                canvasEmpanado.classList.add("desvanecido");
                canvasEmpanado.style.backdropFilter = "blur(0px)";
                canvasEmpanado.style.webkitBackdropFilter = "blur(0px)";
                estado.empanadoDesaparecido = true;
                estado.estaBorrando = false;

                escenarioBosque.classList.add("visible-debajo");

                programarPausable(() => {
                    estado.listoParaRomper = true;
                    escenarioBanos.classList.add("listo-para-romper");
                }, 3000);

            }, 5000);
        }
    }

    canvasEmpanado.addEventListener("mousedown", (e) => {
        if (estado.pausado || !escenarioBanos.classList.contains("activo") || estado.empanadoDesaparecido) return;
        estado.estaBorrando = true;
        ultimoPuntoX = null;
        ultimoPuntoY = null;
        borrarEmpanadoEnPunto(e);
    });

    canvasEmpanado.addEventListener("mousemove", (e) => {
        if (estado.pausado || !estado.estaBorrando || estado.empanadoDesaparecido) return;
        borrarEmpanadoEnPunto(e);
    });

    window.addEventListener("mouseup", () => {
        if (estado.estaBorrando) {
            estado.estaBorrando = false;
            ultimoPuntoX = null;
            ultimoPuntoY = null;
        }
    });

    function dibujarGrietaOscura(x, y, intensidad) {
        ctxGrietas.save();

        const ramas = 10 + intensidad * 4;
        for (let i = 0; i < ramas; i++) {
            let cx = x;
            let cy = y;
            let angulo = (Math.PI * 2 * i) / ramas + (Math.random() - 0.5) * 0.4;
            const segmentos = 5 + Math.floor(Math.random() * 4);

            const puntos = [{ x: cx, y: cy }];
            for (let s = 0; s < segmentos; s++) {
                const largo = (Math.random() * 38 + 22) * (1 + intensidad * 0.35);
                angulo += (Math.random() - 0.5) * 0.55;
                cx += Math.cos(angulo) * largo;
                cy += Math.sin(angulo) * largo;
                puntos.push({ x: cx, y: cy });
            }

            ctxGrietas.beginPath();
            ctxGrietas.moveTo(puntos[0].x + 1, puntos[0].y + 1);
            for (let p = 1; p < puntos.length; p++) {
                ctxGrietas.lineTo(puntos[p].x + 1, puntos[p].y + 1);
            }
            ctxGrietas.strokeStyle = "rgba(210, 230, 245, 0.45)";
            ctxGrietas.lineWidth = 1.2;
            ctxGrietas.stroke();

            ctxGrietas.beginPath();
            ctxGrietas.moveTo(puntos[0].x, puntos[0].y);
            for (let p = 1; p < puntos.length; p++) {
                ctxGrietas.lineTo(puntos[p].x, puntos[p].y);
            }
            ctxGrietas.strokeStyle = "rgba(12, 18, 28, 0.92)";
            ctxGrietas.lineWidth = Math.random() * 1.8 + 0.9;
            ctxGrietas.stroke();
        }
        ctxGrietas.restore();
    }

    function quebrarDesdeUltimoClic(impactoX, impactoY) {
        estado.cristalRoto = true;

        escenarioBosque.classList.add("activo");
        escenarioBosque.classList.remove("visible-debajo");
        registrarEscenaAlcanzada(2);

        const ox = (impactoX / canvasGrietas.width) * 100;
        const oy = (impactoY / canvasGrietas.height) * 100;

        const puntosBorde = [];
        const divisiones = 7;

        for (let i = 0; i < divisiones; i++) puntosBorde.push({ x: (i / divisiones) * 100, y: 0 });
        for (let i = 0; i < divisiones; i++) puntosBorde.push({ x: 100, y: (i / divisiones) * 100 });
        for (let i = 0; i < divisiones; i++) puntosBorde.push({ x: 100 - (i / divisiones) * 100, y: 100 });
        for (let i = 0; i < divisiones; i++) puntosBorde.push({ x: 0, y: 100 - (i / divisiones) * 100 });

        contenedorCristal.style.opacity = "0";

        for (let i = 0; i < puntosBorde.length; i++) {
            const p1 = puntosBorde[i];
            const p2 = puntosBorde[(i + 1) % puntosBorde.length];

            const factorAnillo = 0.32 + Math.random() * 0.22;
            const m1x = ox + (p1.x - ox) * factorAnillo;
            const m1y = oy + (p1.y - oy) * factorAnillo;
            const m2x = ox + (p2.x - ox) * factorAnillo;
            const m2y = oy + (p2.y - oy) * factorAnillo;

            crearEsquirlaVidrio(
                `${ox}% ${oy}%, ${m1x}% ${m1y}%, ${m2x}% ${m2y}%`,
                (m1x + m2x) / 2 - ox,
                (m1y + m2y) / 2 - oy,
                true
            );

            crearEsquirlaVidrio(
                `${m1x}% ${m1y}%, ${p1.x}% ${p1.y}%, ${p2.x}% ${p2.y}%, ${m2x}% ${m2y}%`,
                (p1.x + p2.x) / 2 - ox,
                (p1.y + p2.y) / 2 - oy,
                false
            );
        }

        programarPausable(() => {
            escenarioBanos.classList.remove("activo");
            capaFragmentos.innerHTML = "";
        }, 1450);
    }

    function crearEsquirlaVidrio(poligonoClip, dirX, dirY, esCentral) {
        const esquirla = document.createElement("div");
        esquirla.className = "esquirla-vidrio";
        esquirla.style.clipPath = `polygon(${poligonoClip})`;

        const brilloAngulo = Math.floor(Math.random() * 360);
        esquirla.style.backgroundImage = `
            linear-gradient(${brilloAngulo}deg, rgba(255,255,255,0.28) 0%, rgba(180,220,245,0.08) 45%, rgba(10,20,35,0.22) 100%),
            url('baños/baldosas.png')
        `;
        esquirla.style.backgroundSize = "100% 100%, 100% 100%";

        capaFragmentos.appendChild(esquirla);

        requestAnimationFrame(() => {
            const impulso = esCentral ? 2.4 : 1.3;
            const despX = dirX * impulso + (Math.random() - 0.5) * 90;
            const despY = 340 + Math.abs(dirY) * 1.6 + Math.random() * 280;
            const rotZ = (Math.random() - 0.5) * 110;
            const rotX = (Math.random() - 0.5) * 85;
            const rotY = (Math.random() - 0.5) * 85;
            const escala = esCentral ? 0.92 : 0.98;

            esquirla.style.transform = `translate3d(${despX}px, ${despY}px, 40px) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${escala})`;
            esquirla.style.opacity = "0";
        });
    }

    escenarioBanos.addEventListener("click", (e) => {
        if (estado.pausado || !estado.listoParaRomper || estado.cristalRoto) return;

        estado.clicsCristal++;

        const rect = canvasGrietas.getBoundingClientRect();
        const x = (e.clientX - rect.left) * (canvasGrietas.width / rect.width);
        const y = (e.clientY - rect.top) * (canvasGrietas.height / rect.height);

        contenedorCristal.classList.remove("sacudida");
        void contenedorCristal.offsetWidth;
        contenedorCristal.classList.add("sacudida");

        if (estado.clicsCristal === 1 || estado.clicsCristal === 2) {
            dibujarGrietaOscura(x, y, estado.clicsCristal);
        } else if (estado.clicsCristal >= 3) {
            dibujarGrietaOscura(x, y, 3);
            quebrarDesdeUltimoClic(x, y);
        }
    });

    // =========================================
    // 9. ESCENARIO 3 Y 4: BOSQUE -> COLMENA
    // =========================================
    const mensajeColmena = "que una colmena tenia\ndentro de mi corazon.";

    function iniciarMaquinaEscribir() {
        let indice = 0;
        textoPoema.textContent = "";
        textoPoema.classList.add("escribiendo");

        function escribirCaracter() {
            if (!escenarioColmena.classList.contains("activo")) return;
            if (indice < mensajeColmena.length) {
                textoPoema.textContent += mensajeColmena.charAt(indice);
                indice++;

                const retraso = mensajeColmena.charAt(indice - 1) === "\n"
                    ? 350
                    : Math.random() * 45 + 55;

                programarPausable(escribirCaracter, retraso);
            } else {
                programarPausable(() => {
                    textoPoema.classList.remove("escribiendo");
                    estado.corazonListoParaClick = true;
                    corazon.classList.add("interactivo");
                }, 900);
            }
        }
        escribirCaracter();
    }

    const imgAbeja = new Image();
    imgAbeja.src = "miel/abeja.png";

    const imgAbejaLinterna = new Image();
    imgAbejaLinterna.onerror = () => {
        if (!imgAbejaLinterna.dataset.fallbackUsado) {
            imgAbejaLinterna.dataset.fallbackUsado = "1";
            imgAbejaLinterna.src = "miel/abeja.png";
        }
    };
    imgAbejaLinterna.src = "linterna/abeja.png";

    let abejas = [];
    const cantidadAbejas = 34;

    class Abeja {
        constructor() {
            this.reiniciar(true);
        }

        reiniciar(inicioAleatorio = false) {
            this.x = inicioAleatorio
                ? Math.random() * canvasAbejas.width
                : (Math.random() < 0.5 ? -20 : canvasAbejas.width + 20);
            this.y = Math.random() * canvasAbejas.height;
            this.prevX = this.x;
            this.prevY = this.y;
            this.tamano = Math.random() * 14 + 14;
            this.velocidadBase = Math.random() * 1.45 + 0.85;
            this.angulo = Math.random() * Math.PI * 2;
            this.cambioAngulo = 0;
            this.faseAleteo = Math.random() * Math.PI * 2;
        }

        actualizar() {
            this.cambioAngulo += (Math.random() - 0.5) * 0.18;
            this.cambioAngulo *= 0.9;
            this.angulo += this.cambioAngulo;

            const centroX = canvasAbejas.width / 2;
            const centroY = canvasAbejas.height / 2;
            const distCentro = Math.hypot(centroX - this.x, centroY - this.y);

            if (distCentro > canvasAbejas.width * 0.48) {
                const anguloAlCentro = Math.atan2(centroY - this.y, centroX - this.x);
                this.angulo += Math.sin(anguloAlCentro - this.angulo) * 0.05;
            }

            const vx = Math.cos(this.angulo) * this.velocidadBase;
            const vy = Math.sin(this.angulo) * this.velocidadBase;

            this.prevX = this.x;
            this.prevY = this.y;

            this.x += vx;
            this.y += vy;
            this.faseAleteo += 0.55;
        }

        dibujar() {
            ctxAbejas.beginPath();
            ctxAbejas.moveTo(this.prevX, this.prevY);
            ctxAbejas.lineTo(this.x, this.y);
            ctxAbejas.strokeStyle = "rgba(255, 205, 65, 0.28)";
            ctxAbejas.lineWidth = 1.4;
            ctxAbejas.stroke();

            ctxAbejas.save();
            ctxAbejas.translate(this.x, this.y);
            ctxAbejas.rotate(this.angulo + Math.PI / 2);

            const vibracionAleteo = 1 + Math.sin(this.faseAleteo) * 0.07;
            ctxAbejas.scale(vibracionAleteo, 1 / vibracionAleteo);

            if (imgAbeja.complete && imgAbeja.naturalWidth > 0) {
                const proporcion = imgAbeja.naturalHeight / imgAbeja.naturalWidth;
                const ancho = this.tamano;
                const alto = ancho * proporcion;
                ctxAbejas.drawImage(imgAbeja, -ancho / 2, -alto / 2, ancho, alto);
            } else {
                ctxAbejas.beginPath();
                ctxAbejas.arc(0, 0, 2.5, 0, Math.PI * 2);
                ctxAbejas.fillStyle = "#FFBF17";
                ctxAbejas.fill();
            }

            ctxAbejas.restore();
        }
    }

    function iniciarAbejas() {
        if (estado.animacionAbejasActiva) return;
        estado.animacionAbejasActiva = true;
        canvasAbejas.width = visor.clientWidth;
        canvasAbejas.height = visor.clientHeight;
        configurarSuavizadoCanvas(ctxAbejas);

        abejas = Array.from({ length: cantidadAbejas }, () => new Abeja());

        function bucleAbejas() {
            if (!escenarioColmena.classList.contains("activo")) {
                estado.animacionAbejasActiva = false;
                return;
            }
            if (!estado.pausado) {
                ctxAbejas.clearRect(0, 0, canvasAbejas.width, canvasAbejas.height);
                for (const abeja of abejas) {
                    abeja.actualizar();
                    abeja.dibujar();
                }
            }
            requestAnimationFrame(bucleAbejas);
        }
        bucleAbejas();
    }

    const entrarALaColmena = () => {
        if (estado.pausado || estado.transicionColmenaIniciada || !estado.cristalRoto) return;
        estado.transicionColmenaIniciada = true;

        puerta.classList.add("abierta");
        puerta.classList.remove("forma-hover");
        puerta.style.cursor = "default";
        escenarioBosque.classList.add("acercando");

        programarPausable(() => {
            escenarioBosque.classList.remove("activo");
            escenarioColmena.classList.add("activo");
            registrarEscenaAlcanzada(3);
            iniciarAbejas();

            programarPausable(iniciarMaquinaEscribir, 600);
        }, 1100);
    };

    vincularHoverForma(puerta, {
        esInteractivo: () => estado.cristalRoto && !estado.transicionColmenaIniciada
    });

    puerta.addEventListener("click", (e) => {
        if (!puntoSobreFormaImagen(puerta, e.clientX, e.clientY)) return;
        entrarALaColmena();
    });
    puerta.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            entrarALaColmena();
        }
    });

    // =========================================
    // 10. EXPLOSIÓN DE CUENCAS, MIEL VISCOSA Y ABEJAS CAMINANTES
    // =========================================
    function iniciarRuidoMiel() {
        if (estado.ruidoMielIniciado || !turbulenciaMiel) return;
        estado.ruidoMielIniciado = true;

        let semilla = 1;
        function bucleRuidoMiel() {
            if (!escenarioMiel.classList.contains("fondo-oscuro")) {
                estado.ruidoMielIniciado = false;
                return;
            }
            if (!estado.pausado) {
                semilla = (semilla % 60) + 1;
                turbulenciaMiel.setAttribute("seed", semilla.toString());
            }
            setTimeout(() => requestAnimationFrame(bucleRuidoMiel), 90);
        }
        bucleRuidoMiel();
    }

    const imgMielEfecto = new Image();
    imgMielEfecto.src = "miel/miel efecto.png";

    let patronMiel = null;
    imgMielEfecto.onload = () => {
        patronMiel = ctxMielViscosa.createPattern(imgMielEfecto, "repeat");
    };

    const canvasCrudoMascara = document.createElement("canvas");
    const ctxCrudoMascara = canvasCrudoMascara.getContext("2d");
    configurarSuavizadoCanvas(ctxCrudoMascara);

    const canvasMascaraMetaball = document.createElement("canvas");
    const ctxMascaraMetaball = canvasMascaraMetaball.getContext("2d");
    configurarSuavizadoCanvas(ctxMascaraMetaball);

    const canvasCapaTexturaMiel = document.createElement("canvas");
    const ctxCapaTexturaMiel = canvasCapaTexturaMiel.getContext("2d");
    configurarSuavizadoCanvas(ctxCapaTexturaMiel);

    const manchasViscosas = [];
    const gotasMetaball = [];
    const burbujasMiel = [];
    const nodosBarridoAbejas = [];

    const nodosReveladoCursor = [];
    let cursorMielX = -999;
    let cursorMielY = -999;
    let cursorMielActivo = false;

    let abejaExpX = 0.715;
    let abejaExpY = 0.017;
    let abejaExpAnguloDeg = -18;
    let abejaExpFase = 0;

    class ManchaMielViscosa {
        constructor(x, y, esCoberturaFinal = false) {
            this.x = x;
            this.y = y;
            this.esCoberturaFinal = esCoberturaFinal;

            this.radioActual = esCoberturaFinal ? 18 : 10;
            this.radioObjetivo = esCoberturaFinal
                ? Math.max(canvasMielViscosa.width, canvasMielViscosa.height) * 0.48
                : canvasMielViscosa.width * (0.105 + Math.random() * 0.04);

            this.velocidadExpansion = esCoberturaFinal
                ? 0.016
                : (0.0034 + Math.random() * 0.002);
            this.velocidadEscurrimiento = esCoberturaFinal
                ? 0.05
                : (0.07 + Math.random() * 0.055);

            this.satelites = Array.from({ length: 7 }, (_, i) => {
                const ang = (Math.PI * 2 * i) / 7;
                return {
                    angulo: ang,
                    distanciaFactor: 0.48 + Math.random() * 0.26,
                    radioFactor: 0.45 + Math.random() * 0.24,
                    fase: Math.random() * Math.PI * 2,
                    velFase: 0.012 + Math.random() * 0.014,
                    estiramientoSur: Math.sin(ang) > 0 ? (0.16 + Math.random() * 0.2) : 0
                };
            });
        }

        actualizar() {
            if (estado.mielLimpiaPorAbejas) {
                this.radioActual *= 0.90;
                return;
            }
            if (this.radioActual < this.radioObjetivo) {
                this.radioActual += (this.radioObjetivo - this.radioActual) * this.velocidadExpansion;
            }
            if (this.y < canvasMielViscosa.height * 0.96) {
                this.y += this.velocidadEscurrimiento;
                this.velocidadEscurrimiento *= 0.997;
            }
            for (const s of this.satelites) {
                s.fase += s.velFase;
            }
        }

        dibujarBlobCrudo(ctx) {
            if (this.radioActual < 1.5) return;
            const gradNuc = ctx.createRadialGradient(
                this.x, this.y, this.radioActual * 0.15,
                this.x, this.y, this.radioActual
            );
            gradNuc.addColorStop(0, "rgba(255, 255, 255, 1)");
            gradNuc.addColorStop(0.76, "rgba(255, 255, 255, 0.95)");
            gradNuc.addColorStop(1, "rgba(255, 255, 255, 0)");

            ctx.fillStyle = gradNuc;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radioActual, 0, Math.PI * 2);
            ctx.fill();

            for (const s of this.satelites) {
                const pulso = Math.sin(s.fase) * 0.12;
                const dist = this.radioActual * (s.distanciaFactor + pulso + s.estiramientoSur);
                const rSat = this.radioActual * (s.radioFactor + pulso * 0.5);
                const sx = this.x + Math.cos(s.angulo) * dist;
                const sy = this.y + Math.sin(s.angulo) * dist;

                const gradSat = ctx.createRadialGradient(sx, sy, rSat * 0.1, sx, sy, rSat);
                gradSat.addColorStop(0, "rgba(255, 255, 255, 1)");
                gradSat.addColorStop(0.72, "rgba(255, 255, 255, 0.9)");
                gradSat.addColorStop(1, "rgba(255, 255, 255, 0)");

                ctx.fillStyle = gradSat;
                ctx.beginPath();
                ctx.arc(sx, sy, rSat, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    class GotaMetaball {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            const angulo = Math.random() * Math.PI * 2;
            const fuerza = Math.random() * 4.2 + 1.8;
            this.vx = Math.cos(angulo) * fuerza;
            this.vy = Math.sin(angulo) * fuerza - 1.0;
            this.radio = Math.random() * 11 + 7;
            this.vida = 1;
            this.escurriendo = false;
            this.velocidadCaida = Math.random() * 0.24 + 0.14;
        }

        actualizar() {
            if (!this.escurriendo) {
                this.x += this.vx;
                this.y += this.vy;
                this.vx *= 0.86;
                this.vy = this.vy * 0.86 + 0.22;
                if (Math.hypot(this.vx, this.vy) < 0.45) {
                    this.escurriendo = true;
                }
            } else {
                this.y += this.velocidadCaida;
                this.vida -= 0.0038;
            }
        }

        dibujarBlobCrudo(ctx) {
            if (this.vida <= 0) return;
            const r = this.radio * Math.min(1, this.vida * 1.3);
            const grad = ctx.createRadialGradient(this.x, this.y, r * 0.15, this.x, this.y, r);
            grad.addColorStop(0, `rgba(255, 255, 255, ${this.vida})`);
            grad.addColorStop(0.7, `rgba(255, 255, 255, ${this.vida * 0.85})`);
            grad.addColorStop(1, "rgba(255, 255, 255, 0)");

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    class BurbujaMiel {
        constructor() {
            this.reiniciar(true);
        }

        reiniciar(aleatoria = false) {
            this.x = Math.random() * canvasMielViscosa.width;
            this.y = aleatoria
                ? Math.random() * canvasMielViscosa.height
                : canvasMielViscosa.height + 15;
            this.radioMax = Math.random() * 10 + 3.5;
            this.radio = aleatoria ? Math.random() * this.radioMax : 1;
            this.vy = -(Math.random() * 0.2 + 0.05);
            this.vx = (Math.random() - 0.5) * 0.09;
            this.faseBrillo = Math.random() * Math.PI * 2;
            this.creciendo = true;
        }

        actualizar() {
            this.x += this.vx;
            this.y += this.vy;
            this.faseBrillo += 0.04;

            if (this.creciendo && this.radio < this.radioMax) {
                this.radio += 0.045;
            }

            if (cursorMielActivo) {
                const dx = this.x - cursorMielX;
                const dy = this.y - cursorMielY;
                const dist = Math.hypot(dx, dy);
                const radioEmpuje = canvasMielViscosa.width * 0.15;
                if (dist < radioEmpuje && dist > 0.1) {
                    const fuerza = (1 - dist / radioEmpuje) * 3.4;
                    this.x += (dx / dist) * fuerza;
                    this.y += (dy / dist) * fuerza;
                }
            }

            if (this.y < -20) {
                this.reiniciar(false);
            }
        }

        dibujar(ctx) {
            const brillo = 0.55 + Math.sin(this.faseBrillo) * 0.25;
            ctx.save();
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radio, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 204, 70, ${0.18 * brillo})`;
            ctx.strokeStyle = `rgba(255, 232, 145, ${0.65 * brillo})`;
            ctx.lineWidth = 1.1;
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(
                this.x - this.radio * 0.32,
                this.y - this.radio * 0.32,
                this.radio * 0.26,
                0,
                Math.PI * 2
            );
            ctx.fillStyle = `rgba(255, 250, 220, ${0.85 * brillo})`;
            ctx.fill();
            ctx.restore();
        }
    }

    function iniciarCanvasMielViscosa() {
        if (estado.canvasMielIniciado) return;
        estado.canvasMielIniciado = true;

        const w = visor.clientWidth;
        const h = visor.clientHeight;
        canvasMielViscosa.width = w;
        canvasMielViscosa.height = h;
        canvasCrudoMascara.width = w;
        canvasCrudoMascara.height = h;
        canvasMascaraMetaball.width = w;
        canvasMascaraMetaball.height = h;
        canvasCapaTexturaMiel.width = w;
        canvasCapaTexturaMiel.height = h;

        configurarSuavizadoCanvas(ctxMielViscosa);
        configurarSuavizadoCanvas(ctxCrudoMascara);
        configurarSuavizadoCanvas(ctxMascaraMetaball);
        configurarSuavizadoCanvas(ctxCapaTexturaMiel);

        burbujasMiel.length = 0;
        for (let i = 0; i < 48; i++) {
            burbujasMiel.push(new BurbujaMiel());
        }

        function bucleMielViscosa() {
            if (!escenarioMiel.classList.contains("activo")) {
                estado.canvasMielIniciado = false;
                return;
            }

            if (!estado.pausado) {
                const cw = canvasMielViscosa.width;
                const ch = canvasMielViscosa.height;

                ctxCrudoMascara.globalCompositeOperation = "source-over";
                ctxCrudoMascara.clearRect(0, 0, cw, ch);

                for (const m of manchasViscosas) {
                    m.actualizar();
                    m.dibujarBlobCrudo(ctxCrudoMascara);
                }

                for (let i = gotasMetaball.length - 1; i >= 0; i--) {
                    const g = gotasMetaball[i];
                    g.actualizar();
                    g.dibujarBlobCrudo(ctxCrudoMascara);
                    if (g.vida <= 0) gotasMetaball.splice(i, 1);
                }

                if (estado.mielCoberturaTotal) {
                    ctxCrudoMascara.globalCompositeOperation = "destination-out";

                    for (let i = nodosReveladoCursor.length - 1; i >= 0; i--) {
                        const p = nodosReveladoCursor[i];
                        p.x += p.vx;
                        p.y += p.vy;
                        p.vida -= 0.0072;

                        if (p.vida <= 0) {
                            nodosReveladoCursor.splice(i, 1);
                            continue;
                        }

                        const rActual = p.radio * (0.28 + p.vida * 0.72);
                        const grad = ctxCrudoMascara.createRadialGradient(p.x, p.y, rActual * 0.15, p.x, p.y, rActual);
                        grad.addColorStop(0, `rgba(0, 0, 0, ${Math.min(1, p.vida * 1.35)})`);
                        grad.addColorStop(0.74, `rgba(0, 0, 0, ${p.vida * 0.9})`);
                        grad.addColorStop(1, "rgba(0, 0, 0, 0)");

                        ctxCrudoMascara.fillStyle = grad;
                        ctxCrudoMascara.beginPath();
                        ctxCrudoMascara.arc(p.x, p.y, rActual, 0, Math.PI * 2);
                        ctxCrudoMascara.fill();
                    }

                    for (let i = nodosBarridoAbejas.length - 1; i >= 0; i--) {
                        const nb = nodosBarridoAbejas[i];
                        const gradAb = ctxCrudoMascara.createRadialGradient(nb.x, nb.y, nb.radio * 0.25, nb.x, nb.y, nb.radio);
                        gradAb.addColorStop(0, `rgba(0, 0, 0, ${nb.vida})`);
                        gradAb.addColorStop(0.78, `rgba(0, 0, 0, ${nb.vida * 0.92})`);
                        gradAb.addColorStop(1, "rgba(0, 0, 0, 0)");

                        ctxCrudoMascara.fillStyle = gradAb;
                        ctxCrudoMascara.beginPath();
                        ctxCrudoMascara.arc(nb.x, nb.y, nb.radio, 0, Math.PI * 2);
                        ctxCrudoMascara.fill();
                    }

                    if (cursorMielActivo && !estado.enjambreLimpiadorActivo) {
                        const rCursor = cw * 0.088;
                        const gradCursor = ctxCrudoMascara.createRadialGradient(
                            cursorMielX, cursorMielY, rCursor * 0.2,
                            cursorMielX, cursorMielY, rCursor
                        );
                        gradCursor.addColorStop(0, "rgba(0, 0, 0, 1)");
                        gradCursor.addColorStop(0.75, "rgba(0, 0, 0, 0.92)");
                        gradCursor.addColorStop(1, "rgba(0, 0, 0, 0)");

                        ctxCrudoMascara.fillStyle = gradCursor;
                        ctxCrudoMascara.beginPath();
                        ctxCrudoMascara.arc(cursorMielX, cursorMielY, rCursor, 0, Math.PI * 2);
                        ctxCrudoMascara.fill();
                    }
                }

                ctxMascaraMetaball.clearRect(0, 0, cw, ch);
                ctxMascaraMetaball.save();
                ctxMascaraMetaball.filter = "url(#filtro-metaball-miel)";
                ctxMascaraMetaball.drawImage(canvasCrudoMascara, 0, 0);
                ctxMascaraMetaball.restore();

                ctxCapaTexturaMiel.globalCompositeOperation = "source-over";
                ctxCapaTexturaMiel.clearRect(0, 0, cw, ch);

                const desplTexX = cursorMielActivo && estado.mielCoberturaTotal ? (cursorMielX - cw / 2) * -0.025 : 0;
                const desplTexY = cursorMielActivo && estado.mielCoberturaTotal ? (cursorMielY - ch / 2) * -0.025 : 0;

                if (imgMielEfecto.complete && imgMielEfecto.naturalWidth > 0) {
                    ctxCapaTexturaMiel.drawImage(
                        imgMielEfecto,
                        -20 + desplTexX,
                        -20 + desplTexY,
                        cw + 40,
                        ch + 40
                    );
                } else if (patronMiel) {
                    ctxCapaTexturaMiel.fillStyle = patronMiel;
                    ctxCapaTexturaMiel.fillRect(0, 0, cw, ch);
                } else {
                    ctxCapaTexturaMiel.fillStyle = "#D8890A";
                    ctxCapaTexturaMiel.fillRect(0, 0, cw, ch);
                }

                if (manchasViscosas.length > 0 && !estado.mielLimpiaPorAbejas) {
                    for (const b of burbujasMiel) {
                        b.actualizar();
                        b.dibujar(ctxCapaTexturaMiel);
                    }
                }

                ctxCapaTexturaMiel.globalCompositeOperation = "destination-in";
                ctxCapaTexturaMiel.drawImage(canvasMascaraMetaball, 0, 0);

                ctxMielViscosa.clearRect(0, 0, cw, ch);
                ctxMielViscosa.drawImage(canvasCapaTexturaMiel, 0, 0);
            }

            requestAnimationFrame(bucleMielViscosa);
        }

        bucleMielViscosa();
    }

    function iniciarAbejaExploradoraMiel() {
        if (estado.abejaExploradoraActiva || !escenarioMiel.classList.contains("activo")) return;
        estado.abejaExploradoraActiva = true;
        estado.abejaExploradoraClicada = false;

        abejaExpX = 0.86;
        abejaExpY = 0.017;
        abejaExpAnguloDeg = -18;
        abejaExpFase = 0;

        abejaMielExploradora.style.left = `${(abejaExpX * 100).toFixed(2)}%`;
        abejaMielExploradora.style.top = `${(abejaExpY * 100).toFixed(2)}%`;
        abejaMielExploradora.classList.add("visible");

        function bucleAbejaExploradora() {
            if (!estado.abejaExploradoraActiva || estado.abejaExploradoraClicada || !escenarioMiel.classList.contains("activo")) {
                return;
            }
            if (!estado.pausado) {
                abejaExpFase += 0.0085;
                const destinoX = 0.715 + Math.sin(abejaExpFase * 0.65) * 0.018;
                const destinoY = 0.017 + Math.cos(abejaExpFase * 0.52) * 0.014;

                const prevX = abejaExpX;
                const prevY = abejaExpY;

                abejaExpX += (destinoX - abejaExpX) * 0.014;
                abejaExpY += (destinoY - abejaExpY) * 0.014;

                const dx = abejaExpX - prevX;
                const dy = abejaExpY - prevY;
                if (Math.hypot(dx, dy) > 0.00008) {
                    const angObj = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
                    const diff = diferenciaAngularCorta(abejaExpAnguloDeg, angObj);
                    abejaExpAnguloDeg = (abejaExpAnguloDeg + diff * 0.04 + 360) % 360;
                }

                const balanceoPaso = Math.sin(abejaExpFase * 4.5) * 1.4;
                abejaMielExploradora.style.left = `${(abejaExpX * 100).toFixed(2)}%`;
                abejaMielExploradora.style.top = `${(abejaExpY * 100).toFixed(2)}%`;
                abejaMielExploradora.style.transform = `rotate(${(abejaExpAnguloDeg + balanceoPaso).toFixed(2)}deg)`;
            }
            requestAnimationFrame(bucleAbejaExploradora);
        }

        requestAnimationFrame(bucleAbejaExploradora);
    }

    class AbejaCaminanteLimpiadora {
        constructor(indice, total) {
            const cw = canvasAbejasMiel.width;
            const ch = canvasAbejasMiel.height;
            this.ancho = cw * 0.264;
            this.alto = ch * 0.376;

            const cols = 4;
            const filas = 4;
            const col = indice % cols;
            const fila = Math.floor(indice / cols) % filas;

            this.objetivoX = ((col + 0.5) / cols) * cw + (Math.random() - 0.5) * 35;
            this.objetivoY = ((fila + 0.5) / filas) * ch + (Math.random() - 0.5) * 35;

            const anguloEntrada = (Math.PI * 2 * indice) / total + (Math.random() - 0.5) * 0.35;
            const radioExterior = Math.hypot(cw, ch) * 0.72 + (indice % 3) * 45;
            const centroX = cw * 0.5;
            const centroY = ch * 0.5;

            this.x = centroX + Math.cos(anguloEntrada) * radioExterior;
            this.y = centroY + Math.sin(anguloEntrada) * radioExterior;

            const anguloSalida = anguloEntrada + Math.PI + (Math.random() - 0.5) * 0.45;
            this.salidaX = centroX + Math.cos(anguloSalida) * (radioExterior + 90);
            this.salidaY = centroY + Math.sin(anguloSalida) * (radioExterior + 90);

            this.faseSalida = false;
            this.velocidadPaso = 3.5 + Math.random() * 1.2;
            this.angulo = Math.atan2(this.objetivoY - this.y, this.objetivoX - this.x);
            this.fasePaso = Math.random() * Math.PI * 2;
            this.ultimoBarrido = 0;
        }

        actualizar(ahora) {
            const tx = this.faseSalida ? this.salidaX : this.objetivoX;
            const ty = this.faseSalida ? this.salidaY : this.objetivoY;

            const dx = tx - this.x;
            const dy = ty - this.y;
            const dist = Math.hypot(dx, dy);

            if (!this.faseSalida && dist < 28) {
                this.faseSalida = true;
            }

            const angDeseado = Math.atan2(dy, dx);
            const diffAng = Math.atan2(Math.sin(angDeseado - this.angulo), Math.cos(angDeseado - this.angulo));
            this.angulo += diffAng * 0.09;

            this.x += Math.cos(this.angulo) * this.velocidadPaso;
            this.y += Math.sin(this.angulo) * this.velocidadPaso;
            this.fasePaso += 0.14;

            if (ahora - this.ultimoBarrido > 36) {
                this.ultimoBarrido = ahora;
                nodosBarridoAbejas.push({
                    x: this.x,
                    y: this.y,
                    radio: canvasMielViscosa.width * 0.185,
                    vida: 1.0,
                    permanente: true
                });
            }
        }

        dibujar() {
            ctxAbejasMiel.save();
            ctxAbejasMiel.translate(this.x, this.y);
            const balanceo = Math.sin(this.fasePaso) * 0.032;
            ctxAbejasMiel.rotate(this.angulo + Math.PI / 2 + balanceo);

            const spriteAbeja = (imgAbejaLinterna.complete && imgAbejaLinterna.naturalWidth > 0)
                ? imgAbejaLinterna
                : imgAbeja;

            if (spriteAbeja.complete && spriteAbeja.naturalWidth > 0) {
                const ratioImg = spriteAbeja.naturalWidth / spriteAbeja.naturalHeight;
                let drawW = this.ancho;
                let drawH = drawW / ratioImg;
                if (drawH > this.alto) {
                    drawH = this.alto;
                    drawW = drawH * ratioImg;
                }
                ctxAbejasMiel.drawImage(spriteAbeja, -drawW / 2, -drawH / 2, drawW, drawH);
            }
            ctxAbejasMiel.restore();
        }
    }

    function activarEnjambreLimpiadorMiel() {
        if (estado.abejaExploradoraClicada || estado.enjambreLimpiadorActivo) return;
        estado.abejaExploradoraClicada = true;
        estado.enjambreLimpiadorActivo = true;

        abejaMielExploradora.classList.remove("visible", "forma-hover");
        abejaMielExploradora.style.cursor = "default";

        textoMielFinal.classList.add("oculto");

        canvasAbejasMiel.width = visor.clientWidth;
        canvasAbejasMiel.height = visor.clientHeight;
        configurarSuavizadoCanvas(ctxAbejasMiel);

        const grupoAbejas = Array.from({ length: 16 }, (_, i) => new AbejaCaminanteLimpiadora(i, 16));

        function bucleGrupoAbejas(ahora) {
            if (!estado.enjambreLimpiadorActivo || !escenarioMiel.classList.contains("activo")) {
                return;
            }
            if (!estado.pausado) {
                ctxAbejasMiel.clearRect(0, 0, canvasAbejasMiel.width, canvasAbejasMiel.height);
                for (const ab of grupoAbejas) {
                    ab.actualizar(ahora);
                    ab.dibujar();
                }
            }
            requestAnimationFrame(bucleGrupoAbejas);
        }
        requestAnimationFrame(bucleGrupoAbejas);

        programarPausable(() => {
            estado.mielLimpiaPorAbejas = true;
            manchasViscosas.length = 0;
            gotasMetaball.length = 0;
        }, 2100);

        programarPausable(() => {
            estado.enjambreLimpiadorActivo = false;
            ctxAbejasMiel.clearRect(0, 0, canvasAbejasMiel.width, canvasAbejasMiel.height);
        }, 3600);

        programarPausable(() => {
            iniciarEscenarioLinterna();
        }, 5100);
    }

    vincularHoverForma(abejaMielExploradora, {
        esInteractivo: () => estado.abejaExploradoraActiva && !estado.abejaExploradoraClicada,
        obtenerAngulo: () => abejaExpAnguloDeg
    });

    abejaMielExploradora.addEventListener("click", (e) => {
        if (estado.pausado || !estado.abejaExploradoraActiva || estado.abejaExploradoraClicada) return;
        if (!puntoSobreFormaImagen(abejaMielExploradora, e.clientX, e.clientY, abejaMielExploradora, abejaExpAnguloDeg)) return;
        e.stopPropagation();
        activarEnjambreLimpiadorMiel();
    });

    abejaMielExploradora.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            activarEnjambreLimpiadorMiel();
        }
    });

    escenarioMiel.addEventListener("mousemove", (e) => {
        if (estado.pausado || !escenarioMiel.classList.contains("activo")) return;
        const rect = visor.getBoundingClientRect();
        cursorMielX = ((e.clientX - rect.left) / rect.width) * canvasMielViscosa.width;
        cursorMielY = ((e.clientY - rect.top) / rect.height) * canvasMielViscosa.height;
        cursorMielActivo = true;

        if (estado.mielCoberturaTotal && !estado.enjambreLimpiadorActivo && !estado.mielLimpiaPorAbejas) {
            const baseR = canvasMielViscosa.width * (0.068 + Math.random() * 0.032);
            nodosReveladoCursor.push({
                x: cursorMielX,
                y: cursorMielY,
                vx: (Math.random() - 0.5) * 0.35,
                vy: 0.12 + Math.random() * 0.18,
                radio: baseR,
                vida: 1.0
            });

            const angSat = Math.random() * Math.PI * 2;
            const distSat = baseR * (0.75 + Math.random() * 0.45);
            nodosReveladoCursor.push({
                x: cursorMielX + Math.cos(angSat) * distSat,
                y: cursorMielY + Math.sin(angSat) * distSat,
                vx: Math.cos(angSat) * 0.25,
                vy: Math.sin(angSat) * 0.25 + 0.12,
                radio: baseR * (0.58 + Math.random() * 0.25),
                vida: 0.92
            });

            if (nodosReveladoCursor.length > 44) {
                nodosReveladoCursor.splice(0, nodosReveladoCursor.length - 44);
            }
        }
    });

    escenarioMiel.addEventListener("mouseleave", () => {
        cursorMielActivo = false;
    });

    function explotarCuenca(controlador) {
        if (estado.pausado || controlador.explotada) return;
        controlador.explotada = true;
        controlador.mirandoAlFrente = false;
        controlador.item.classList.remove("mirando-frente", "forma-hover");
        controlador.item.classList.add("explotada");
        controlador.item.style.cursor = "default";

        iniciarCanvasMielViscosa();

        const cx = ((controlador.item.offsetLeft + controlador.item.offsetWidth / 2) / visor.clientWidth) * canvasMielViscosa.width;
        const cy = ((controlador.item.offsetTop + controlador.item.offsetHeight / 2) / visor.clientHeight) * canvasMielViscosa.height;

        manchasViscosas.push(new ManchaMielViscosa(cx, cy, false));

        for (let i = 0; i < 9; i++) {
            gotasMetaball.push(new GotaMetaball(cx, cy));
        }

        estado.cuencasExplotadas++;

        if (estado.cuencasExplotadas >= cuencasItems.length && !estado.mielCoberturaTotal) {
            const cw = canvasMielViscosa.width;
            const ch = canvasMielViscosa.height;
            const puntosSello = [
                [0.2, 0.2], [0.5, 0.2], [0.8, 0.2],
                [0.2, 0.5], [0.5, 0.5], [0.8, 0.5],
                [0.2, 0.8], [0.5, 0.8], [0.8, 0.8]
            ];
            puntosSello.forEach(([px, py]) => {
                manchasViscosas.push(new ManchaMielViscosa(cw * px, ch * py, true));
            });

            programarPausable(() => {
                estado.mielCoberturaTotal = true;
                escenarioMiel.classList.add("fondo-oscuro");
                contenedorCuencas.classList.add("oculto");
                fondoNegroMiel.classList.add("visible");
                iniciarRuidoMiel();

                programarPausable(() => {
                    iniciarAbejaExploradoraMiel();
                }, 7000);
            }, 2200);
        }
    }

    // =========================================
    // 11. MOVIMIENTO OCULAR ORGÁNICO DE LAS CUENCAS
    // =========================================
    const controladoresCuencas = [];

    function diferenciaAngularCorta(actual, objetivo) {
        return ((objetivo - actual + 540) % 360) - 180;
    }

    function elegirNuevoAnguloMirada(controlador) {
        if (controlador.mirandoAlFrente || controlador.explotada) return;
        const salto = (Math.random() * 130 + 35) * (Math.random() < 0.5 ? 1 : -1);
        controlador.anguloObjetivo = (controlador.anguloActual + salto + 360) % 360;
        controlador.tiempoProximaSacada = performance.now() + (Math.random() * 2300 + 1100);
    }

    function iniciarAnimacionCuencas() {
        if (estado.animacionCuencasIniciada) return;
        estado.animacionCuencasIniciada = true;

        if (controladoresCuencas.length === 0) {
            cuencasItems.forEach((item) => {
                const sprite = item.querySelector(".cuenca-sprite");
                const anguloInicial = Math.random() * 360;

                const controlador = {
                    item,
                    sprite,
                    anguloActual: anguloInicial,
                    anguloObjetivo: anguloInicial,
                    tiempoProximaSacada: performance.now() + Math.random() * 1800,
                    mirandoAlFrente: false,
                    enTransicionMirada: false,
                    explotada: false,
                    faseMicroTemblor: Math.random() * Math.PI * 2
                };

                vincularHoverForma(item, {
                    fuente: () => sprite,
                    esInteractivo: () => !controlador.explotada && !estado.mielCoberturaTotal,
                    obtenerAngulo: () => controlador.anguloActual
                });

                item.addEventListener("click", (e) => {
                    if (controlador.explotada) return;
                    if (!puntoSobreFormaImagen(item, e.clientX, e.clientY, sprite, controlador.anguloActual)) return;
                    e.stopPropagation();
                    explotarCuenca(controlador);
                });

                controladoresCuencas.push(controlador);
            });
        }

        controladoresCuencas.forEach((controlador) => {
            controlador.explotada = false;
            controlador.mirandoAlFrente = false;
            controlador.enTransicionMirada = false;
            controlador.item.classList.remove("explotada", "mirando-frente", "forma-hover");
            controlador.sprite.style.backgroundImage = "url('miel/cuenca (1).png')";
            elegirNuevoAnguloMirada(controlador);

            const programarMiradaAlFrente = () => {
                if (controlador.explotada || !escenarioMiel.classList.contains("activo")) return;
                const espera = Math.random() * 9000 + 2500;
                programarPausable(() => {
                    if (controlador.explotada || !escenarioMiel.classList.contains("activo")) return;
                    mirarAlFrente(controlador, programarMiradaAlFrente);
                }, espera);
            };
            programarMiradaAlFrente();
        });

        function bucleOcularCuencas(ahora) {
            if (!escenarioMiel.classList.contains("activo")) {
                estado.animacionCuencasIniciada = false;
                return;
            }
            if (!estado.pausado && !estado.mielCoberturaTotal) {
                for (const c of controladoresCuencas) {
                    if (c.explotada) continue;

                    if (c.mirandoAlFrente) {
                        c.faseMicroTemblor += 0.09;
                        const microGiro = Math.sin(c.faseMicroTemblor) * 1.1;
                        c.sprite.style.transform = `rotate(${(c.anguloActual + microGiro).toFixed(2)}deg)`;
                    } else {
                        if (!c.enTransicionMirada && ahora >= c.tiempoProximaSacada) {
                            elegirNuevoAnguloMirada(c);
                        }

                        const diff = diferenciaAngularCorta(c.anguloActual, c.anguloObjetivo);
                        if (Math.abs(diff) > 0.15) {
                            c.anguloActual = (c.anguloActual + diff * 0.16 + 360) % 360;
                        } else {
                            c.anguloActual = c.anguloObjetivo;
                        }
                        c.sprite.style.transform = `rotate(${c.anguloActual.toFixed(2)}deg)`;
                    }
                }
            }
            requestAnimationFrame(bucleOcularCuencas);
        }
        requestAnimationFrame(bucleOcularCuencas);
    }

    escenarioMiel.addEventListener("mousemove", (e) => {
        if (estado.pausado || !escenarioMiel.classList.contains("activo") || estado.mielCoberturaTotal) return;
        const rectVisor = visor.getBoundingClientRect();
        const mouseX = e.clientX - rectVisor.left;
        const mouseY = e.clientY - rectVisor.top;

        for (const c of controladoresCuencas) {
            if (c.explotada || c.mirandoAlFrente || c.enTransicionMirada) continue;
            const cx = c.item.offsetLeft + c.item.offsetWidth / 2;
            const cy = c.item.offsetTop + c.item.offsetHeight / 2;
            const dist = Math.hypot(mouseX - cx, mouseY - cy);

            if (dist < rectVisor.width * 0.22 && Math.random() < 0.08) {
                const rad = Math.atan2(mouseY - cy, mouseX - cx);
                c.anguloObjetivo = ((rad * 180) / Math.PI + 90 + 360) % 360;
                c.tiempoProximaSacada = performance.now() + 1400;
            }
        }
    });

    function mirarAlFrente(controlador, alFinalizar) {
        if (controlador.explotada || controlador.enTransicionMirada || controlador.mirandoAlFrente) return;
        controlador.enTransicionMirada = true;

        controlador.sprite.style.backgroundImage = "url('miel/cuenca (2).png')";

        programarPausable(() => {
            if (controlador.explotada) return;
            controlador.sprite.style.backgroundImage = "url('miel/cuenca (3).png')";
            controlador.mirandoAlFrente = true;
            controlador.item.classList.add("mirando-frente");

            programarPausable(() => {
                if (controlador.explotada) return;
                controlador.mirandoAlFrente = false;
                controlador.item.classList.remove("mirando-frente");
                controlador.sprite.style.backgroundImage = "url('miel/cuenca (2).png')";

                programarPausable(() => {
                    if (controlador.explotada) return;
                    controlador.sprite.style.backgroundImage = "url('miel/cuenca (1).png')";
                    controlador.enTransicionMirada = false;
                    elegirNuevoAnguloMirada(controlador);

                    if (typeof alFinalizar === "function") {
                        alFinalizar();
                    }
                }, 140);

            }, 2000);

        }, 140);
    }

    const entrarAMiel = () => {
        if (estado.pausado || estado.transicionMielIniciada || !estado.corazonListoParaClick) return;
        estado.transicionMielIniciada = true;

        corazon.classList.remove("interactivo", "forma-hover");
        corazon.style.cursor = "default";
        escenarioMiel.classList.add("activo");
        registrarEscenaAlcanzada(4);
        iniciarAnimacionCuencas();
        iniciarCanvasMielViscosa();
        escenarioColmena.classList.add("abriendo-corazon");

        programarPausable(() => {
            escenarioColmena.classList.remove("activo", "abriendo-corazon");
        }, 2100);
    };

    vincularHoverForma(corazon, {
        esInteractivo: () => estado.corazonListoParaClick && !estado.transicionMielIniciada,
        obtenerAngulo: () => 2.5
    });

    corazon.addEventListener("click", (e) => {
        if (!puntoSobreFormaImagen(corazon, e.clientX, e.clientY, corazon, 2.5)) return;
        entrarAMiel();
    });
    corazon.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            entrarAMiel();
        }
    });

    // =========================================
    // 11B. ESCENARIO 6: LINTERNA
    // =========================================
    const textoLinternaFinal = "Anoche cuando dormía\nsoñé, ¡bendita ilusión!,\nque un ardiente sol lucía\ndentro de mi corazón.";

    let cursorLinternaNormX = 0.5;
    let cursorLinternaNormY = 0.78;
    let irisDespX = 0;
    let irisDespY = 0;
    let pupilaDespX = 0;
    let pupilaDespY = 0;
    let pupilaEscalaActual = 1;
    let luzApuntandoNormX = 0.5;
    let luzApuntandoNormY = 0.78;

    const canvasMascaraLuz = document.createElement("canvas");
    const ctxMascaraLuz = canvasMascaraLuz.getContext("2d");
    configurarSuavizadoCanvas(ctxMascaraLuz);

    const canvasTextoLinterna = document.createElement("canvas");
    const ctxTextoLinterna = canvasTextoLinterna.getContext("2d");
    configurarSuavizadoCanvas(ctxTextoLinterna);

    visor.addEventListener("mousemove", (e) => {
        if (!estado.linternaActiva) return;
        const rect = visor.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        cursorLinternaNormX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        cursorLinternaNormY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    });

    vincularHoverForma(contenedorOjoLinterna, {
        fuente: () => ojoLinternaParpado,
        esInteractivo: () => estado.linternaActiva && estado.ojoLinternaListoParaClick && !estado.ojoLinternaAbierto
    });

    contenedorOjoLinterna.addEventListener("click", (e) => {
        if (estado.pausado || !estado.linternaActiva || !estado.ojoLinternaListoParaClick || estado.ojoLinternaAbierto) return;
        if (!puntoSobreFormaImagen(contenedorOjoLinterna, e.clientX, e.clientY, ojoLinternaParpado)) return;
        e.stopPropagation();

        estado.ojoLinternaAbierto = true;
        contenedorOjoLinterna.classList.add("abierto");
        contenedorOjoLinterna.classList.remove("forma-hover");
        contenedorOjoLinterna.style.cursor = "default";

        ojoLinternaParpado.style.backgroundImage = "url('linterna/ojo linterna (semiabierto).png')";
        irisLinterna.classList.add("visible");
        pupilaLinterna.classList.add("visible");

        programarPausable(() => {
            if (!estado.linternaActiva) return;
            ojoLinternaParpado.style.backgroundImage = "url('linterna/ojo linterna (abierto).png')";
            estado.luzLinternaVisible = true;
            canvasLuzLinterna.classList.add("visible");
            irisLinterna.classList.add("interactivo-calor");
            pupilaLinterna.classList.add("interactivo-calor");
        }, 320);
    });

    function dibujarTextoLinternaEnCanvas(ctx, cw, ch) {
        ctx.clearRect(0, 0, cw, ch);
        const lineas = textoLinternaFinal.split("\n");
        const fontSize = cw * 0.0255;
        ctx.font = `${fontSize}px 'SpecialElite', 'Courier New', monospace`;
        ctx.fillStyle = "#000000";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        const centroX = cw * 0.495;
        const centroY = ch * 0.795;
        const interlineado = fontSize * 1.48;
        const inicioY = centroY - ((lineas.length - 1) * interlineado) / 2;

        lineas.forEach((linea, idx) => {
            ctx.fillText(linea, centroX, inicioY + idx * interlineado);
        });
    }

    function iniciarBucleLinterna() {
        const w = visor.clientWidth;
        const h = visor.clientHeight;
        canvasLuzLinterna.width = w;
        canvasLuzLinterna.height = h;
        canvasMascaraLuz.width = w;
        canvasMascaraLuz.height = h;
        canvasTextoLinterna.width = w;
        canvasTextoLinterna.height = h;

        configurarSuavizadoCanvas(ctxLuzLinterna);
        configurarSuavizadoCanvas(ctxMascaraLuz);
        configurarSuavizadoCanvas(ctxTextoLinterna);

        function bucleLinterna() {
            if (!estado.linternaActiva || !escenarioLinterna.classList.contains("activo")) {
                return;
            }

            if (!estado.pausado) {
                const cw = canvasLuzLinterna.width;
                const ch = canvasLuzLinterna.height;

                const origenPupilaNormX = 0.494;
                const origenPupilaNormY = 0.304;

                const deltaX = cursorLinternaNormX - origenPupilaNormX;
                const deltaY = cursorLinternaNormY - origenPupilaNormY;

                const maxIrisX = cw * 0.036;
                const maxIrisY = ch * 0.028;
                const maxPupilaX = cw * 0.052;
                const maxPupilaY = ch * 0.040;

                const objIrisX = Math.max(-maxIrisX, Math.min(maxIrisX, deltaX * cw * 0.14));
                const objIrisY = Math.max(-maxIrisY, Math.min(maxIrisY, deltaY * ch * 0.14));
                const objPupilaX = Math.max(-maxPupilaX, Math.min(maxPupilaX, deltaX * cw * 0.21));
                const objPupilaY = Math.max(-maxPupilaY, Math.min(maxPupilaY, deltaY * ch * 0.21));

                irisDespX += (objIrisX - irisDespX) * 0.12;
                irisDespY += (objIrisY - irisDespY) * 0.12;
                pupilaDespX += (objPupilaX - pupilaDespX) * 0.14;
                pupilaDespY += (objPupilaY - pupilaDespY) * 0.14;

                const distanciaNorm = Math.hypot(deltaX, deltaY);
                const cercania = Math.max(0, Math.min(1, 1 - distanciaNorm / 0.55));
                const escalaPupilaObjetivo = 1.0 + cercania * 0.75;
                pupilaEscalaActual += (escalaPupilaObjetivo - pupilaEscalaActual) * 0.14;

                irisLinterna.style.transform = `translate3d(${irisDespX.toFixed(2)}px, ${irisDespY.toFixed(2)}px, 0)`;
                pupilaLinterna.style.transform = `translate3d(${pupilaDespX.toFixed(2)}px, ${pupilaDespY.toFixed(2)}px, 0) scale(${pupilaEscalaActual.toFixed(3)})`;

                luzApuntandoNormX += (cursorLinternaNormX - luzApuntandoNormX) * 0.14;
                luzApuntandoNormY += (cursorLinternaNormY - luzApuntandoNormY) * 0.14;

                const apexX = origenPupilaNormX * cw + pupilaDespX;
                const apexY = origenPupilaNormY * ch + pupilaDespY;

                const targetX = luzApuntandoNormX * cw;
                const targetY = luzApuntandoNormY * ch;

                let dirX = targetX - apexX;
                let dirY = targetY - apexY;
                const dist = Math.hypot(dirX, dirY);

                if (dist < 1) {
                    dirX = 0;
                    dirY = 1;
                } else {
                    dirX /= dist;
                    dirY /= dist;
                }

                const largoHaz = Math.hypot(cw, ch) * 1.35;
                const semiAngulo = 0.245;
                const angCentral = Math.atan2(dirY, dirX);

                const jitterGlitch = Math.random() < 0.24 ? (Math.random() - 0.5) * 0.014 : 0;
                const p1X = apexX + Math.cos(angCentral - semiAngulo + jitterGlitch) * largoHaz;
                const p1Y = apexY + Math.sin(angCentral - semiAngulo + jitterGlitch) * largoHaz;
                const p2X = apexX + Math.cos(angCentral + semiAngulo - jitterGlitch) * largoHaz;
                const p2Y = apexY + Math.sin(angCentral + semiAngulo - jitterGlitch) * largoHaz;

                ctxLuzLinterna.clearRect(0, 0, cw, ch);

                if (estado.luzLinternaVisible) {
                    ctxMascaraLuz.clearRect(0, 0, cw, ch);
                    ctxMascaraLuz.save();
                    ctxMascaraLuz.filter = `blur(${Math.max(4, cw * 0.0065).toFixed(1)}px)`;

                    const gradHaz = ctxMascaraLuz.createLinearGradient(
                        apexX,
                        apexY,
                        apexX + dirX * (ch * 0.92),
                        apexY + dirY * (ch * 0.92)
                    );
                    gradHaz.addColorStop(0, "rgba(255, 255, 255, 0.98)");
                    gradHaz.addColorStop(0.75, "rgba(255, 255, 255, 0.94)");
                    gradHaz.addColorStop(1, "rgba(255, 255, 255, 0.68)");

                    ctxMascaraLuz.fillStyle = gradHaz;
                    ctxMascaraLuz.beginPath();
                    ctxMascaraLuz.moveTo(apexX, apexY);
                    ctxMascaraLuz.lineTo(p1X, p1Y);
                    ctxMascaraLuz.lineTo(p2X, p2Y);
                    ctxMascaraLuz.closePath();
                    ctxMascaraLuz.fill();

                    if (Math.random() < 0.38) {
                        const franjaY = apexY + Math.random() * (ch - apexY);
                        const franjaH = Math.random() * 6 + 2;
                        const desplazamientoGlitch = (Math.random() - 0.5) * 14;
                        ctxMascaraLuz.drawImage(
                            canvasMascaraLuz,
                            0, franjaY, cw, franjaH,
                            desplazamientoGlitch, franjaY, cw, franjaH
                        );
                    }
                    ctxMascaraLuz.restore();

                    ctxLuzLinterna.save();
                    ctxLuzLinterna.globalCompositeOperation = "lighter";
                    ctxLuzLinterna.drawImage(canvasMascaraLuz, 0, 0);

                    if (Math.random() < 0.24 && turbulenciaLuz) {
                        turbulenciaLuz.setAttribute("seed", (Math.floor(Math.random() * 50) + 1).toString());
                        ctxLuzLinterna.save();
                        ctxLuzLinterna.globalAlpha = 0.24;
                        ctxLuzLinterna.filter = "url(#filtro-glitch-luz)";
                        ctxLuzLinterna.drawImage(canvasMascaraLuz, (Math.random() - 0.5) * 6, 0);
                        ctxLuzLinterna.restore();
                    }

                    ctxLuzLinterna.globalCompositeOperation = "source-over";
                    dibujarTextoLinternaEnCanvas(ctxTextoLinterna, cw, ch);
                    ctxTextoLinterna.globalCompositeOperation = "destination-in";
                    ctxTextoLinterna.drawImage(canvasMascaraLuz, 0, 0);
                    ctxTextoLinterna.globalCompositeOperation = "source-over";

                    ctxLuzLinterna.drawImage(canvasTextoLinterna, 0, 0);
                    ctxLuzLinterna.restore();
                }
            }

            requestAnimationFrame(bucleLinterna);
        }

        requestAnimationFrame(bucleLinterna);
    }

    function iniciarEscenarioLinterna() {
        escenarioMiel.classList.remove("activo");
        escenarioLinterna.classList.add("activo");
        registrarEscenaAlcanzada(5);

        estado.linternaActiva = true;
        estado.ojoLinternaListoParaClick = false;
        estado.ojoLinternaAbierto = false;
        estado.luzLinternaVisible = false;

        ojoLinternaParpado.style.backgroundImage = "url('linterna/ojo linterna (cerrado).png')";
        irisLinterna.classList.remove("visible", "interactivo-calor");
        pupilaLinterna.classList.remove("visible", "interactivo-calor");
        canvasLuzLinterna.classList.remove("visible");
        contenedorOjoLinterna.classList.remove("visible", "abierto", "forma-hover");

        iniciarBucleLinterna();

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                contenedorOjoLinterna.classList.add("visible");
            });
        });

        programarPausable(() => {
            if (!estado.linternaActiva) return;
            estado.ojoLinternaListoParaClick = true;
        }, 1200);
    }

    // =========================================
    // 11C. ESCENARIO 7: CALOR -> QUEMA -> DEUS -> CRÉDITOS
    // =========================================
    function dispararTransicionACalor() {
        if (estado.pausado || !estado.linternaActiva || !estado.ojoLinternaAbierto || estado.calorActivo) return;
        estado.calorActivo = true;
        irisLinterna.classList.remove("interactivo-calor");
        pupilaLinterna.classList.remove("interactivo-calor");
        destelloBlancoCalor.classList.add("activo");
        programarPausable(() => {
            estado.linternaActiva = false;
            estado.luzLinternaVisible = false;
            escenarioLinterna.classList.remove("activo");
            escenarioCalor.classList.add("activo");
            registrarEscenaAlcanzada(6);
            requestAnimationFrame(() => destelloBlancoCalor.classList.remove("activo"));
        }, 680);
    }

    irisLinterna.addEventListener("click", (e) => { e.stopPropagation(); dispararTransicionACalor(); });
    pupilaLinterna.addEventListener("click", (e) => { e.stopPropagation(); dispararTransicionACalor(); });

    const posicionesFuegoBorde = [
        { left: "-8%", bottom: "-12%", width: "55%", height: "55%", rot: "0deg" },
        { left: "53%", bottom: "-12%", width: "55%", height: "55%", rot: "0deg" },
        { left: "-15%", top: "-12%", width: "52%", height: "52%", rot: "180deg" },
        { left: "63%", top: "-12%", width: "52%", height: "52%", rot: "180deg" },
        { left: "-18%", top: "22%", width: "48%", height: "60%", rot: "90deg" },
        { left: "70%", top: "22%", width: "48%", height: "60%", rot: "-90deg" },
        { left: "22%", bottom: "-14%", width: "56%", height: "62%", rot: "0deg" },
        { left: "22%", top: "-14%", width: "56%", height: "62%", rot: "180deg" }
    ];

    function agregarFuegoEnBorde(indice) {
        const cfg = posicionesFuegoBorde[indice % posicionesFuegoBorde.length];
        const img = document.createElement("img");
        img.src = "calor/fuego (gif).gif";
        img.className = "fuego-borde-item";
        img.alt = "";
        if (cfg.left) img.style.left = cfg.left;
        if (cfg.top) img.style.top = cfg.top;
        if (cfg.bottom) img.style.bottom = cfg.bottom;
        img.style.width = cfg.width;
        img.style.height = cfg.height;
        img.style.transform = `rotate(${cfg.rot}) scale(1.15)`;
        capaFuegoBordes.appendChild(img);
        requestAnimationFrame(() => requestAnimationFrame(() => img.classList.add("visible")));
    }

    function dispararGlitchCalor() {
        escenarioCalor.classList.remove("glitch-fuego");
        void escenarioCalor.offsetWidth;
        escenarioCalor.classList.add("glitch-fuego");
        programarPausable(() => escenarioCalor.classList.remove("glitch-fuego"), 440);
    }

    ojosCalor.forEach((wrap) => {
        wrap.addEventListener("click", (e) => {
            if (estado.pausado || !estado.calorActivo || wrap.classList.contains("encendido")) return;
            e.stopPropagation();
            const num = wrap.dataset.ojo;
            const imgDiv = wrap.querySelector(".ojo-calor-img");
            wrap.classList.add("encendido", "temblando");
            dispararGlitchCalor();
            agregarFuegoEnBorde(estado.ojosCalorEncendidos);
            estado.ojosCalorEncendidos++;

            const testRojo = new Image();
            testRojo.onload = () => { imgDiv.style.backgroundImage = `url('calor/ojo ${num} (rojo).png')`; };
            testRojo.onerror = () => { imgDiv.style.backgroundImage = `url('calor/ojo ${num} (rojo).png')`; };
            testRojo.src = `calor/ojo ${num} (rojo).png`;

            if (!textoCalor.classList.contains("ardiendo")) {
                textoCalor.classList.add("ardiendo");
            }

            if (estado.ojosCalorEncendidos >= ojosCalor.length && !estado.quemaduraCalorIniciada) {
                estado.quemaduraCalorIniciada = true;
                programarPausable(() => {
                    iniciarQuemaduraADeus();
                }, 1400);
            }
        });
    });

    let estrellasDeusActivas = false;
    function iniciarEstrellasDeus() {
        if (estrellasDeusActivas) return;
        estrellasDeusActivas = true;
        const cw = visor.clientWidth;
        const ch = visor.clientHeight;
        canvasEstrellasDeus.width = cw;
        canvasEstrellasDeus.height = ch;

        const estrellas = Array.from({ length: 135 }, () => ({
            x: Math.random() * cw,
            y: Math.random() * ch,
            r: Math.random() * 1.9 + 0.4,
            fase: Math.random() * Math.PI * 2,
            vel: Math.random() * 0.035 + 0.008,
            cruz: Math.random() < 0.14
        }));

        function loopEstrellas() {
            if (!escenarioDeus.classList.contains("activo") && !escenarioDeus.classList.contains("visible-debajo")) {
                estrellasDeusActivas = false;
                return;
            }
            if (!estado.pausado) {
                ctxEstrellasDeus.clearRect(0, 0, cw, ch);
                for (const s of estrellas) {
                    s.fase += s.vel;
                    const alfa = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(s.fase));
                    ctxEstrellasDeus.save();
                    ctxEstrellasDeus.globalAlpha = alfa;
                    ctxEstrellasDeus.fillStyle = "#FFFFFF";
                    ctxEstrellasDeus.beginPath();
                    ctxEstrellasDeus.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                    ctxEstrellasDeus.fill();
                    if (s.cruz) {
                        const l = s.r * 4.5;
                        ctxEstrellasDeus.strokeStyle = "rgba(255, 255, 255, 0.75)";
                        ctxEstrellasDeus.lineWidth = 0.9;
                        ctxEstrellasDeus.beginPath();
                        ctxEstrellasDeus.moveTo(s.x - l, s.y);
                        ctxEstrellasDeus.lineTo(s.x + l, s.y);
                        ctxEstrellasDeus.moveTo(s.x, s.y - l);
                        ctxEstrellasDeus.lineTo(s.x, s.y + l);
                        ctxEstrellasDeus.stroke();
                    }
                    ctxEstrellasDeus.restore();
                }
            }
            requestAnimationFrame(loopEstrellas);
        }
        requestAnimationFrame(loopEstrellas);
    }

    function iniciarQuemaduraADeus() {
        if (!escenarioCalor.classList.contains("activo")) return;
        escenarioDeus.classList.add("visible-debajo");
        iniciarEstrellasDeus();
        dispararGlitchCalor();
        const fuegoCentral = document.createElement("img");
        fuegoCentral.src = "calor/fuego (gif).gif";
        fuegoCentral.className = "fuego-borde-item visible";
        fuegoCentral.style.left = "-10%";
        fuegoCentral.style.top = "-10%";
        fuegoCentral.style.width = "120%";
        fuegoCentral.style.height = "120%";
        capaFuegoBordes.appendChild(fuegoCentral);

        programarPausable(() => {
            escenarioCalor.classList.add("consumiendose");
            capaFuegoBordes.classList.add("desvanecer");
            programarPausable(() => {
                escenarioCalor.classList.remove("activo", "consumiendose", "glitch-fuego");
                capaFuegoBordes.innerHTML = "";
                capaFuegoBordes.classList.remove("desvanecer");
                escenarioDeus.classList.remove("visible-debajo");
                escenarioDeus.classList.add("activo");
                estado.calorActivo = false;
                registrarEscenaAlcanzada(7);
            }, 1150);
        }, 550);
    }

    let manosDeusVisibles = false;
    let manosDeusBloqueadas = false;

    function resetearManosDeus() {
        manosDeusVisibles = false;
        manosDeusBloqueadas = false;
        escenarioDeus.classList.remove("manos-visibles", "glitch-activo");
        destelloDeus.classList.remove("activo");
        cajaTextoDeus.classList.remove("activo");
        pantallaFinalEstatica.classList.remove("activo");
        manoAdan.classList.remove("sin-transicion", "bloqueada");
        manoDios.classList.remove("sin-transicion", "bloqueada");
        manoAdan.style.left = "-2%";
        manoAdan.style.top = "18%";
        manoDios.style.left = "53%";
        manoDios.style.top = "-4%";
    }

    escenarioDeus.addEventListener("click", () => {
        if (estado.pausado || !escenarioDeus.classList.contains("activo") || manosDeusVisibles) return;
        manosDeusVisibles = true;
        escenarioDeus.classList.add("manos-visibles");
    });

    function verificarContactoManos() {
        if (manosDeusBloqueadas) return;
        const rVisor = visor.getBoundingClientRect();
        const rA = hitboxAdan.getBoundingClientRect();
        const rD = hitboxDios.getBoundingClientRect();
        const ax = rA.left + rA.width / 2;
        const ay = rA.top + rA.height / 2;
        const dx = rD.left + rD.width / 2;
        const dy = rD.top + rD.height / 2;
        const dist = Math.hypot(ax - dx, ay - dy);
        const umbral = (rA.width + rD.width) * 0.65;

        if (dist <= umbral) {
            manosDeusBloqueadas = true;
            manoAdan.classList.add("bloqueada");
            manoDios.classList.add("bloqueada");
            const mx = (((ax + dx) / 2 - rVisor.left) / rVisor.width) * 100;
            const my = (((ay + dy) / 2 - rVisor.top) / rVisor.height) * 100;
            destelloDeus.style.setProperty("--fx", `${mx.toFixed(1)}%`);
            destelloDeus.style.setProperty("--fy", `${my.toFixed(1)}%`);
            destelloDeus.classList.add("activo");
            cajaTextoDeus.classList.add("activo");
        }
    }

    function hacerManoArrastrable(el, anclaEl, esIzquierda) {
        let arrastrando = false;
        let offsetX = 0;
        let offsetY = 0;

        el.addEventListener("pointerdown", (e) => {
            if (estado.pausado || !manosDeusVisibles || manosDeusBloqueadas) return;
            e.stopPropagation();
            arrastrando = true;
            el.classList.add("sin-transicion");
            el.setPointerCapture(e.pointerId);
            const rectEl = el.getBoundingClientRect();
            offsetX = e.clientX - rectEl.left;
            offsetY = e.clientY - rectEl.top;
        });

        el.addEventListener("pointermove", (e) => {
            if (!arrastrando || estado.pausado || manosDeusBloqueadas) return;
            const rectVisor = visor.getBoundingClientRect();
            const rectEl = el.getBoundingClientRect();
            let nuevoX = e.clientX - rectVisor.left - offsetX;
            let nuevoY = e.clientY - rectVisor.top - offsetY;

            // Usar la posición del ancla dentro de la mano para que no entre por completo en pantalla
            const rectAncla = anclaEl.getBoundingClientRect();
            const offsetAnclaX = (rectAncla.left + rectAncla.width / 2) - rectEl.left;

            const margenVisible = Math.min(rectEl.width * 0.25, 110);
            const minX = esIzquierda ? -rectEl.width + margenVisible : -offsetAnclaX + rectVisor.width * 0.05;
            const maxX = esIzquierda ? -offsetAnclaX : rectVisor.width - margenVisible;
            const minY = -rectEl.height * 0.35;
            const maxY = rectVisor.height - rectEl.height * 0.65;

            nuevoX = Math.max(minX, Math.min(maxX, nuevoX));
            nuevoY = Math.max(minY, Math.min(maxY, nuevoY));

            el.style.left = `${((nuevoX / rectVisor.width) * 100).toFixed(2)}%`;
            el.style.top = `${((nuevoY / rectVisor.height) * 100).toFixed(2)}%`;
            verificarContactoManos();
        });

        const soltar = (e) => {
            if (!arrastrando) return;
            arrastrando = false;
            try { el.releasePointerCapture(e.pointerId); } catch (_) {}
            verificarContactoManos();
        };
        el.addEventListener("pointerup", soltar);
        el.addEventListener("pointercancel", soltar);
    }

    hacerManoArrastrable(manoAdan, anclaAdan, true);
    hacerManoArrastrable(manoDios, anclaDios, false);

    cajaTextoDeus.addEventListener("click", (e) => {
        if (estado.pausado || !manosDeusBloqueadas || pantallaFinalEstatica.classList.contains("activo")) return;
        e.stopPropagation();
        escenarioDeus.classList.add("glitch-activo");
        vhsEtiqueta.textContent = "FIN";
        capaVhsGlitch.classList.add("activo");
        programarPausable(() => {
            escenarioDeus.classList.remove("glitch-activo");
            capaVhsGlitch.classList.remove("activo");
            pantallaFinalEstatica.classList.add("activo");
        }, 620);
    });

    // =========================================
    // 12. PREPARACIÓN LIMPIA DE ESCENAS Y NAVEGACIÓN VHS (REW / PAUSA / FF)
    // =========================================
    function prepararEscenaParaNavegacion(indice) {
        limpiarTodosLosTemporizadores();

        aguaSubiendo.classList.remove("visible", "preparada", "llenando-pantalla", "secandose-en-bano");
        aguaSubiendo.style.transform = "translate3d(0, 104%, 0)";
        capaTextosOjos.innerHTML = "";
        estado.linternaActiva = false;
        estado.ojoLinternaListoParaClick = false;
        estado.ojoLinternaAbierto = false;
        estado.luzLinternaVisible = false;

        if (indice === 0) {
            estado.sombraListaParaClick = false;
            estado.sombraAcostadaActiva = false;
            estado.sabanaListaParaClick = false;
            estado.enCuartoFondo2 = false;
            estado.enCuartoFondo3 = false;
            estado.benditaClickeada = false;
            estado.ilusionClickeada = false;
            estado.ojosActivos = false;
            estado.clicsEnOjos = 0;
            estado.ojosClicados.clear();

            cuartoFondo1.classList.add("visible");
            cuartoFondo1.classList.remove("desvanecer-simultaneo");
            cuartoFondo1.style.opacity = "1";

            [cuartoFondo2, cuartoFondo3, cuartoFondo4].forEach((f) => {
                f.classList.remove("visible", "iluminando", "desvanecer-simultaneo");
                f.style.opacity = "";
            });

            canvasBrillos.classList.remove("activo");
            veloOscuro.classList.remove("activo");
            escenarioHabitacion.style.cursor = "default";

            cobija.style.display = "block";
            cobija.classList.remove("brillando", "desvanecer-simultaneo", "forma-hover");

            sombra.style.display = "";
            sombra.classList.remove("caminando", "temblando", "forma-hover");

            sombraAcostada.style.display = "";
            sombraAcostada.classList.remove("visible", "desvanecer-simultaneo");

            cajaTextoHabitacion.classList.remove("mostrando", "visible");
            nube.classList.remove("visible");

            palabraBendita.style.display = "";
            palabraBendita.classList.remove("visible", "flotando");
            palabraIlusion.style.display = "";
            palabraIlusion.classList.remove("visible");
            textoBenditaIlusion.classList.remove("visible");

            capaOjos.classList.remove("activo");
            ojos.forEach((o) => o.classList.remove("llorando", "forma-hover"));
            capaCascadas.classList.remove("activo");
            cascadas.forEach((c) => c.classList.remove("preparada", "activa"));
            canvasGotasCascada.classList.remove("activo");

            iniciarSecuenciaHabitacion();
        } else if (indice === 1) {
            estado.estaBorrando = false;
            estado.temporizadorIniciado = false;
            estado.empanadoDesaparecido = false;
            estado.listoParaRomper = false;
            estado.clicsCristal = 0;
            estado.cristalRoto = false;
            trazosLimpieza = 0;

            contenedorCristal.style.opacity = "1";
            capaFragmentos.innerHTML = "";
            escenarioBanos.classList.remove("listo-para-romper");
            escenarioBosque.classList.remove("visible-debajo");

            canvasEmpanado.classList.remove("desvanecido");
            canvasEmpanado.style.backdropFilter = "blur(11px)";
            canvasEmpanado.style.webkitBackdropFilter = "blur(11px)";
            ctxGrietas.clearRect(0, 0, canvasGrietas.width, canvasGrietas.height);

            iniciarGotas();
            inicializarEmpanado();
        } else if (indice === 2) {
            estado.cristalRoto = true;
            estado.transicionColmenaIniciada = false;
            escenarioBosque.classList.remove("visible-debajo", "acercando");
            puerta.classList.remove("abierta", "forma-hover");
            puerta.style.cursor = "default";
        } else if (indice === 3) {
            estado.corazonListoParaClick = false;
            estado.transicionMielIniciada = false;
            escenarioColmena.classList.remove("abriendo-corazon");
            corazon.classList.remove("interactivo", "forma-hover");
            textoPoema.textContent = "";
            textoPoema.classList.remove("escribiendo");

            iniciarAbejas();
            programarPausable(iniciarMaquinaEscribir, 450);
        } else if (indice === 4) {
            estado.cuencasExplotadas = 0;
            estado.mielCoberturaTotal = false;
            estado.abejaExploradoraActiva = false;
            estado.abejaExploradoraClicada = false;
            estado.enjambreLimpiadorActivo = false;
            estado.mielLimpiaPorAbejas = false;

            manchasViscosas.length = 0;
            gotasMetaball.length = 0;
            nodosReveladoCursor.length = 0;
            nodosBarridoAbejas.length = 0;

            abejaMielExploradora.classList.remove("visible", "forma-hover");
            ctxAbejasMiel.clearRect(0, 0, canvasAbejasMiel.width, canvasAbejasMiel.height);
            textoMielFinal.classList.remove("oculto");

            escenarioMiel.classList.remove("fondo-oscuro");
            fondoNegroMiel.classList.remove("visible");
            contenedorCuencas.classList.remove("oculto");

            iniciarAnimacionCuencas();
            iniciarCanvasMielViscosa();
        } else if (indice === 5) {
            iniciarEscenarioLinterna();
        } else if (indice === 6) {
            estado.calorActivo = true;
            estado.ojosCalorEncendidos = 0;
            estado.quemaduraCalorIniciada = false;
            textoCalor.classList.remove("ardiendo");
            ojosCalor.forEach((w) => {
                w.classList.remove("encendido", "temblando");
                const num = w.dataset.ojo;
                w.querySelector(".ojo-calor-img").style.backgroundImage = `url('Lagrimas/ojo ${num}.png')`;
            });
        } else if (indice === 7) {
            resetearManosDeus();
            iniciarEstrellasDeus();
        }
    }

    function cambiarEscenaConVhs(nuevoIndice, direccion) {
        if (estado.cargando || estado.enTransicionVhs) return;
        if (
            nuevoIndice < 0 ||
            nuevoIndice >= listaEscenarios.length ||
            nuevoIndice > estado.escenaMaximaAlcanzada ||
            nuevoIndice === estado.escenaActual
        ) return;

        if (estado.pausado) {
            alternarPausa();
        }

        estado.enTransicionVhs = true;
        actualizarControlesVhs();

        const escenaSaliente = listaEscenarios[estado.escenaActual];
        const escenaEntrante = listaEscenarios[nuevoIndice];

        const esAdelantar = direccion === "adelantar";
        vhsEtiqueta.textContent = esAdelantar ? "FF >>" : "<< REW";
        capaVhsGlitch.classList.add("activo");

        const claseSale = esAdelantar ? "sale-adelantar" : "sale-rebobinar";
        const claseEntra = esAdelantar ? "entra-adelantar" : "entra-rebobinar";

        escenaEntrante.classList.add("activo", claseEntra);
        escenaSaliente.classList.add(claseSale);

        setTimeout(() => {
            escenaSaliente.classList.remove("activo", claseSale);
            escenaEntrante.classList.remove(claseEntra);
            capaVhsGlitch.classList.remove("activo");

            estado.escenaActual = nuevoIndice;
            estado.enTransicionVhs = false;
            prepararEscenaParaNavegacion(nuevoIndice);
            actualizarControlesVhs();
        }, 700);
    }

    function alternarPausa() {
        if (estado.cargando) return;
        estado.pausado = !estado.pausado;

        if (estado.pausado) {
            const ahora = performance.now();
            for (const t of temporizadoresActivos) {
                clearTimeout(t.id);
                t.restante = Math.max(0, t.restante - (ahora - t.inicio));
            }
            capaPausaRuido.classList.add("activo");
            controlesVhs.classList.add("pausado-activo");
            iconoPausa.style.display = "none";
            iconoPlay.style.display = "block";
            btnPausa.setAttribute("aria-label", "Reanudar");
        } else {
            for (const t of temporizadoresActivos) {
                t.ejecutar();
            }
            capaPausaRuido.classList.remove("activo");
            controlesVhs.classList.remove("pausado-activo");
            iconoPausa.style.display = "block";
            iconoPlay.style.display = "none";
            btnPausa.setAttribute("aria-label", "Pausar");
        }
    }

    btnRebobinar.addEventListener("click", (e) => {
        e.stopPropagation();
        cambiarEscenaConVhs(estado.escenaActual - 1, "rebobinar");
    });

    btnAdelantar.addEventListener("click", (e) => {
        e.stopPropagation();
        cambiarEscenaConVhs(estado.escenaActual + 1, "adelantar");
    });

    btnPausa.addEventListener("click", (e) => {
        e.stopPropagation();
        alternarPausa();
    });
});
