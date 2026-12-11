document.addEventListener("DOMContentLoaded", () => {
    // =========================================
    // 1. REFERENCIAS DEL DOM
    // =========================================
    const visor = document.getElementById("visor");
    const camara = document.getElementById("camara");
    const turbulenciaAgua = document.getElementById("turbulencia-agua");

    // Escenarios
    const escenarioHabitacion = document.getElementById("escenario-habitacion");
    const escenarioBanos = document.getElementById("escenario-banos");
    const escenarioBosque = document.getElementById("escenario-bosque");
    const escenarioColmena = document.getElementById("escenario-colmena");
    const escenarioMiel = document.getElementById("escenario-miel");

    // Escenario 1: Habitación
    const cuartoFondo1 = document.getElementById("cuarto-fondo-1");
    const cuartoFondo2 = document.getElementById("cuarto-fondo-2");
    const cuartoFondo3 = document.getElementById("cuarto-fondo-3");
    const cuartoFondo4 = document.getElementById("cuarto-fondo-4");
    const canvasBrillos = document.getElementById("canvas-brillos");
    const ctxBrillos = canvasBrillos.getContext("2d");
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
    const capaTextosOjos = document.getElementById("capa-textos-ojos");
    const aguaSubiendo = document.getElementById("agua-subiendo");

    // Escenario 2: Baños
    const contenedorCristal = document.getElementById("contenedor-cristal");
    const canvasEmpanado = document.getElementById("canvas-empanado");
    const ctxEmpanado = canvasEmpanado.getContext("2d");
    const canvasGotas = document.getElementById("canvas-gotas");
    const ctxGotas = canvasGotas.getContext("2d");
    const canvasGrietas = document.getElementById("canvas-grietas");
    const ctxGrietas = canvasGrietas.getContext("2d");
    const capaFragmentos = document.getElementById("capa-fragmentos");

    // Escenarios 3, 4 y 5: Bosque, Colmena y Miel
    const puerta = document.getElementById("puerta");
    const corazon = document.getElementById("corazon");
    const textoPoema = document.getElementById("texto-poema");
    const canvasAbejas = document.getElementById("canvas-abejas");
    const ctxAbejas = canvasAbejas.getContext("2d");
    const fondoNegroMiel = document.getElementById("fondo-negro-miel");
    const contenedorCuencas = document.getElementById("contenedor-cuencas");
    const cuencasItems = document.querySelectorAll(".cuenca-item");
    const canvasMielViscosa = document.getElementById("canvas-miel-viscosa");
    const ctxMielViscosa = canvasMielViscosa.getContext("2d");

    // =========================================
    // 2. ESTADOS DE CONTROL
    // =========================================
    const estado = {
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
        canvasMielIniciado: false
    };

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
        if (estado.estaBorrando || estado.mielCoberturaTotal) return;

        const rect = visor.getBoundingClientRect();
        const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;

        objetivoX = -normX * rangoMovimiento;
        objetivoY = -normY * rangoMovimiento;
    });

    function animarCamara() {
        if (!estado.estaBorrando) {
            if (estado.mielCoberturaTotal) {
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
            tiempoAgua += 0.025;
            const freqX = 0.014 + Math.sin(tiempoAgua) * 0.004;
            const freqY = 0.038 + Math.cos(tiempoAgua * 0.8) * 0.007;
            turbulenciaAgua.setAttribute("baseFrequency", `${freqX.toFixed(4)} ${freqY.toFixed(4)}`);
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

        particulasBrillo = Array.from({ length: 42 }, () => new Destello());

        function bucleBrillos() {
            if (!escenarioHabitacion.classList.contains("activo")) return;
            ctxBrillos.clearRect(0, 0, canvasBrillos.width, canvasBrillos.height);
            for (const d of particulasBrillo) {
                d.actualizar();
                d.dibujar();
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
            setTimeout(() => {
                nube.style.backgroundImage = `url('${ruta}')`;
                if (idx === secuencia.length - 1 && typeof alTerminar === "function") {
                    alTerminar();
                }
            }, idx * intervalo);
        });
    }

    setTimeout(() => {
        sombra.classList.add("caminando");

        setTimeout(() => {
            cajaTextoHabitacion.classList.add("mostrando");
            requestAnimationFrame(() => cajaTextoHabitacion.classList.add("visible"));

            setTimeout(() => {
                cajaTextoHabitacion.classList.remove("visible");

                setTimeout(() => {
                    cajaTextoHabitacion.classList.remove("mostrando");
                    sombra.classList.remove("caminando");
                    sombra.classList.add("temblando");
                    estado.sombraListaParaClick = true;
                }, 600);
            }, 5000);

        }, 6200);
    }, 5000);

    sombra.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!estado.sombraListaParaClick || estado.sombraAcostadaActiva) return;
        estado.sombraAcostadaActiva = true;

        sombra.style.display = "none";
        sombraAcostada.classList.add("visible");

        setTimeout(() => {
            cobija.classList.add("brillando");
            estado.sabanaListaParaClick = true;
        }, 400);
    });

    cobija.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!estado.sabanaListaParaClick || estado.enCuartoFondo2) return;
        estado.enCuartoFondo2 = true;

        cuartoFondo2.classList.add("visible");
        cobija.classList.remove("brillando");

        requestAnimationFrame(() => {
            cobija.classList.add("desvanecer-simultaneo");
            sombraAcostada.classList.add("desvanecer-simultaneo");
            cuartoFondo1.classList.add("desvanecer-simultaneo");
        });

        setTimeout(() => {
            cobija.style.display = "none";
            sombraAcostada.style.display = "none";
            cuartoFondo1.classList.remove("visible");
            escenarioHabitacion.style.cursor = "pointer";
        }, 1650);
    });

    escenarioHabitacion.addEventListener("click", () => {
        if (!estado.enCuartoFondo2 || estado.enCuartoFondo3) return;
        estado.enCuartoFondo3 = true;
        escenarioHabitacion.style.cursor = "default";

        cuartoFondo3.classList.add("visible");
        requestAnimationFrame(() => {
            cuartoFondo2.style.opacity = "0";
        });
        setTimeout(() => {
            cuartoFondo2.classList.remove("visible");
        }, 1600);

        setTimeout(() => {
            cuartoFondo4.classList.add("visible", "iluminando");
            iniciarBrillos();

            requestAnimationFrame(() => {
                cuartoFondo3.style.opacity = "0";
            });
            setTimeout(() => {
                cuartoFondo3.classList.remove("visible");
            }, 1600);

            setTimeout(() => {
                reproducirAnimacionNube(() => {
                    palabraBendita.classList.add("visible");
                });
            }, 3000);

        }, 2000);
    });

    palabraBendita.addEventListener("click", (e) => {
        e.stopPropagation();
        if (estado.benditaClickeada) return;
        estado.benditaClickeada = true;

        palabraBendita.classList.add("flotando");

        setTimeout(() => {
            reproducirAnimacionNube(() => {
                palabraIlusion.classList.add("visible");
            });
        }, 600);
    });

    palabraIlusion.addEventListener("click", (e) => {
        e.stopPropagation();
        if (estado.ilusionClickeada) return;
        estado.ilusionClickeada = true;

        veloOscuro.classList.add("activo");
        palabraBendita.style.display = "none";
        palabraIlusion.style.display = "none";
        textoBenditaIlusion.classList.add("visible");

        setTimeout(() => {
            textoBenditaIlusion.classList.remove("visible");
            veloOscuro.classList.remove("activo");
            nube.classList.remove("visible");

            escenarioHabitacion.classList.add("glitch-activo");
            setTimeout(() => {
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

        gotasCascada = Array.from({ length: 55 }, () => new GotaCascada());

        function bucleGotasCascada() {
            if (!escenarioHabitacion.classList.contains("activo")) return;
            ctxGotasCascada.clearRect(0, 0, canvasGotasCascada.width, canvasGotasCascada.height);
            for (const g of gotasCascada) {
                g.actualizar();
                g.dibujar();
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

        setTimeout(() => {
            spanTexto.remove();
        }, 3200);
    }

    ojos.forEach((ojo) => {
        ojo.addEventListener("click", (e) => {
            e.stopPropagation();
            if (!estado.ojosActivos || estado.clicsEnOjos >= 4) return;

            const indiceOjo = parseInt(ojo.dataset.index, 10);
            if (estado.ojosClicados.has(indiceOjo)) return;

            estado.ojosClicados.add(indiceOjo);
            ojo.classList.add("llorando");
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
                    setTimeout(() => activarCascadaIndividual(c), idx * 90);
                });

                setTimeout(() => {
                    aguaSubiendo.classList.add("llenando-pantalla");

                    setTimeout(() => {
                        escenarioBanos.classList.add("activo");
                        iniciarGotas();
                        inicializarEmpanado();
                        escenarioHabitacion.classList.remove("activo");
                        capaCascadas.classList.remove("activo");

                        requestAnimationFrame(() => {
                            aguaSubiendo.classList.remove("llenando-pantalla");
                            aguaSubiendo.classList.add("secandose-en-bano");
                        });

                        setTimeout(() => {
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
        gotas = Array.from({ length: cantidadGotas }, () => new Gota());

        function bucleGotas() {
            if (estado.cristalRoto) return;
            ctxGotas.clearRect(0, 0, canvasGotas.width, canvasGotas.height);
            for (const g of gotas) {
                g.actualizar();
                g.dibujar();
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
            setTimeout(() => {
                canvasEmpanado.classList.add("desvanecido");
                canvasEmpanado.style.backdropFilter = "blur(0px)";
                canvasEmpanado.style.webkitBackdropFilter = "blur(0px)";
                estado.empanadoDesaparecido = true;
                estado.estaBorrando = false;

                escenarioBosque.classList.add("visible-debajo");

                setTimeout(() => {
                    estado.listoParaRomper = true;
                    escenarioBanos.classList.add("listo-para-romper");
                }, 3000);

            }, 5000);
        }
    }

    canvasEmpanado.addEventListener("mousedown", (e) => {
        if (!escenarioBanos.classList.contains("activo") || estado.empanadoDesaparecido) return;
        estado.estaBorrando = true;
        ultimoPuntoX = null;
        ultimoPuntoY = null;
        borrarEmpanadoEnPunto(e);
    });

    canvasEmpanado.addEventListener("mousemove", (e) => {
        if (!estado.estaBorrando || estado.empanadoDesaparecido) return;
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

        setTimeout(() => {
            escenarioBanos.classList.remove("activo");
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
        if (!estado.listoParaRomper || estado.cristalRoto) return;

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
    // 9. ESCENARIO 3, 4 Y 5: BOSQUE -> COLMENA -> MIEL
    // =========================================
    const mensajeColmena = "que una colmena tenia\ndentro de mi corazon.";

    function iniciarMaquinaEscribir() {
        let indice = 0;
        textoPoema.textContent = "";
        textoPoema.classList.add("escribiendo");

        function escribirCaracter() {
            if (indice < mensajeColmena.length) {
                textoPoema.textContent += mensajeColmena.charAt(indice);
                indice++;

                const retraso = mensajeColmena.charAt(indice - 1) === "\n"
                    ? 350
                    : Math.random() * 45 + 55;

                setTimeout(escribirCaracter, retraso);
            } else {
                setTimeout(() => {
                    textoPoema.classList.remove("escribiendo");
                    estado.corazonListoParaClick = true;
                    corazon.classList.add("interactivo");
                }, 900);
            }
        }
        escribirCaracter();
    }

    let abejas = [];
    const cantidadAbejas = 38;

    class Abeja {
        constructor() {
            this.reiniciar(true);
        }

        reiniciar(inicioAleatorio = false) {
            this.x = inicioAleatorio
                ? Math.random() * canvasAbejas.width
                : (Math.random() < 0.5 ? -10 : canvasAbejas.width + 10);
            this.y = Math.random() * canvasAbejas.height;
            this.prevX = this.x;
            this.prevY = this.y;
            this.radio = Math.random() * 1.8 + 1.2;
            this.velocidadBase = Math.random() * 1.4 + 0.8;
            this.angulo = Math.random() * Math.PI * 2;
            this.cambioAngulo = 0;

            const colores = ["#FFD54F", "#FFC107", "#FFE082", "#FFB300"];
            this.color = colores[Math.floor(Math.random() * colores.length)];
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
            this.faseAleteo += 0.45;
        }

        dibujar() {
            ctxAbejas.beginPath();
            ctxAbejas.moveTo(this.prevX, this.prevY);
            ctxAbejas.lineTo(this.x, this.y);
            ctxAbejas.strokeStyle = "rgba(255, 224, 130, 0.35)";
            ctxAbejas.lineWidth = this.radio * 0.9;
            ctxAbejas.stroke();

            const brillo = 0.75 + Math.sin(this.faseAleteo) * 0.25;
            ctxAbejas.save();
            ctxAbejas.globalAlpha = brillo;
            ctxAbejas.beginPath();
            ctxAbejas.arc(this.x, this.y, this.radio, 0, Math.PI * 2);
            ctxAbejas.fillStyle = this.color;
            ctxAbejas.shadowColor = "#FFB300";
            ctxAbejas.shadowBlur = 6;
            ctxAbejas.fill();
            ctxAbejas.restore();
        }
    }

    function iniciarAbejas() {
        if (estado.animacionAbejasActiva) return;
        estado.animacionAbejasActiva = true;
        canvasAbejas.width = visor.clientWidth;
        canvasAbejas.height = visor.clientHeight;

        abejas = Array.from({ length: cantidadAbejas }, () => new Abeja());

        function bucleAbejas() {
            if (!escenarioColmena.classList.contains("activo")) return;
            ctxAbejas.clearRect(0, 0, canvasAbejas.width, canvasAbejas.height);
            for (const abeja of abejas) {
                abeja.actualizar();
                abeja.dibujar();
            }
            requestAnimationFrame(bucleAbejas);
        }
        bucleAbejas();
    }

    const entrarALaColmena = () => {
        if (estado.transicionColmenaIniciada || !estado.cristalRoto) return;
        estado.transicionColmenaIniciada = true;

        puerta.classList.add("abierta");
        puerta.style.cursor = "default";
        escenarioBosque.classList.add("acercando");

        setTimeout(() => {
            escenarioBosque.classList.remove("activo");
            escenarioColmena.classList.add("activo");
            iniciarAbejas();

            setTimeout(iniciarMaquinaEscribir, 600);
        }, 1100);
    };

    puerta.addEventListener("click", entrarALaColmena);
    puerta.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            entrarALaColmena();
        }
    });

    // =========================================
    // 10. EXPLOSIÓN DE CUENCAS, MIEL VISCOSA LENTA, BURBUJAS Y FLUIDO DENSO
    // =========================================
    ["miel/cuenca (1).png", "miel/cuenca (2).png", "miel/cuenca (3).png"].forEach((src) => {
        const img = new Image();
        img.src = src;
    });

    const imgMielEfecto = new Image();
    imgMielEfecto.src = "miel/miel efecto.png";

    let patronMiel = null;
    imgMielEfecto.onload = () => {
        patronMiel = ctxMielViscosa.createPattern(imgMielEfecto, "repeat");
    };

    // Capas auxiliares para renderizar miel con textura + agujeros suaves de repulsión al cursor
    const canvasMascaraMiel = document.createElement("canvas");
    const ctxMascaraMiel = canvasMascaraMiel.getContext("2d");

    const canvasCapaTexturaMiel = document.createElement("canvas");
    const ctxCapaTexturaMiel = canvasCapaTexturaMiel.getContext("2d");

    const manchasViscosas = [];
    const salpicadurasMiel = [];
    const burbujasMiel = [];

    // Estela de puntos donde el cursor aparta el líquido denso
    const puntosRepulsionCursor = [];
    let cursorMielX = -999;
    let cursorMielY = -999;
    let cursorMielActivo = false;

    class ManchaMielViscosa {
        constructor(x, y, esCoberturaFinal = false) {
            this.x = x;
            this.y = y;
            // Radio inicial compacto para no tapar cuencas vecinas de golpe
            this.radioBase = esCoberturaFinal ? 16 : 9;
            this.radioActual = this.radioBase;
            this.radioObjetivo = esCoberturaFinal
                ? Math.max(canvasMielViscosa.width, canvasMielViscosa.height) * 0.46
                : canvasMielViscosa.width * (0.11 + Math.random() * 0.045);

            // Expansión y escurrimiento mucho más lentos y espesos
            this.velocidadExpansion = esCoberturaFinal
                ? 0.015
                : (0.0032 + Math.random() * 0.0022);
            this.velocidadEscurrimiento = esCoberturaFinal
                ? 0.06
                : (0.08 + Math.random() * 0.07);

            // Lóbulos orgánicos para borde de fluido espeso
            this.lobulos = Array.from({ length: 12 }, (_, i) => ({
                angulo: (Math.PI * 2 * i) / 12,
                factor: 0.8 + Math.random() * 0.36,
                fase: Math.random() * Math.PI * 2,
                velFase: 0.009 + Math.random() * 0.012,
                caidaExtra: Math.sin((Math.PI * 2 * i) / 12) > 0 ? (0.08 + Math.random() * 0.14) : 0
            }));
        }

        actualizar() {
            if (this.radioActual < this.radioObjetivo) {
                this.radioActual += (this.radioObjetivo - this.radioActual) * this.velocidadExpansion;
            }
            // Escurrimiento gravitacional muy lento
            if (this.y < canvasMielViscosa.height * 0.96) {
                this.y += this.velocidadEscurrimiento;
                this.velocidadEscurrimiento *= 0.997;
            }
            for (const l of this.lobulos) {
                l.fase += l.velFase;
            }
        }

        dibujarEnMascara(ctx) {
            ctx.save();
            ctx.beginPath();
            const total = this.lobulos.length;
            const puntos = [];

            for (let i = 0; i < total; i++) {
                const l = this.lobulos[i];
                const ondulacion = Math.sin(l.fase) * 0.04;
                const r = this.radioActual * (l.factor + ondulacion + l.caidaExtra);
                puntos.push({
                    x: this.x + Math.cos(l.angulo) * r,
                    y: this.y + Math.sin(l.angulo) * r
                });
            }

            const inicioX = (puntos[total - 1].x + puntos[0].x) / 2;
            const inicioY = (puntos[total - 1].y + puntos[0].y) / 2;
            ctx.moveTo(inicioX, inicioY);

            for (let i = 0; i < total; i++) {
                const actual = puntos[i];
                const siguiente = puntos[(i + 1) % total];
                const midX = (actual.x + siguiente.x) / 2;
                const midY = (actual.y + siguiente.y) / 2;
                ctx.quadraticCurveTo(actual.x, actual.y, midX, midY);
            }

            ctx.closePath();
            ctx.fillStyle = "#FFFFFF";
            ctx.fill();
            ctx.restore();
        }
    }

    class SalpicaduraMiel {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            const angulo = Math.random() * Math.PI * 2;
            const fuerza = Math.random() * 4.5 + 2;
            this.vx = Math.cos(angulo) * fuerza;
            this.vy = Math.sin(angulo) * fuerza - 1.2;
            this.radio = Math.random() * 4.5 + 2.5;
            this.vida = 1;
            this.escurriendo = false;
        }

        actualizar() {
            if (!this.escurriendo) {
                this.x += this.vx;
                this.y += this.vy;
                this.vx *= 0.85;
                this.vy = this.vy * 0.85 + 0.25;
                if (Math.hypot(this.vx, this.vy) < 0.5) {
                    this.escurriendo = true;
                }
            } else {
                this.y += 0.16;
                this.vida -= 0.005;
            }
        }

        dibujarEnMascara(ctx) {
            if (this.vida <= 0) return;
            ctx.save();
            ctx.globalAlpha = Math.max(0, this.vida);
            ctx.beginPath();
            ctx.ellipse(this.x, this.y, this.radio * 0.8, this.radio * 1.35, 0, 0, Math.PI * 2);
            ctx.fillStyle = "#FFFFFF";
            ctx.fill();
            ctx.restore();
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
            this.radioMax = Math.random() * 11 + 3.5;
            this.radio = aleatoria ? Math.random() * this.radioMax : 1;
            this.vy = -(Math.random() * 0.22 + 0.06);
            this.vx = (Math.random() - 0.5) * 0.1;
            this.faseBrillo = Math.random() * Math.PI * 2;
            this.creciendo = true;
        }

        actualizar() {
            this.x += this.vx;
            this.y += this.vy;
            this.faseBrillo += 0.04;

            if (this.creciendo && this.radio < this.radioMax) {
                this.radio += 0.05;
            }

            if (cursorMielActivo) {
                const dx = this.x - cursorMielX;
                const dy = this.y - cursorMielY;
                const dist = Math.hypot(dx, dy);
                const radioEmpuje = canvasMielViscosa.width * 0.13;
                if (dist < radioEmpuje && dist > 0.1) {
                    const fuerza = (1 - dist / radioEmpuje) * 3.2;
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
        canvasMascaraMiel.width = w;
        canvasMascaraMiel.height = h;
        canvasCapaTexturaMiel.width = w;
        canvasCapaTexturaMiel.height = h;

        for (let i = 0; i < 48; i++) {
            burbujasMiel.push(new BurbujaMiel());
        }

        escenarioMiel.addEventListener("mousemove", (e) => {
            if (!escenarioMiel.classList.contains("activo")) return;
            const rect = visor.getBoundingClientRect();
            cursorMielX = ((e.clientX - rect.left) / rect.width) * canvasMielViscosa.width;
            cursorMielY = ((e.clientY - rect.top) / rect.height) * canvasMielViscosa.height;
            cursorMielActivo = true;

            if (estado.mielCoberturaTotal) {
                puntosRepulsionCursor.push({
                    x: cursorMielX,
                    y: cursorMielY,
                    radio: canvasMielViscosa.width * 0.095,
                    vida: 1.0
                });
                if (puntosRepulsionCursor.length > 26) {
                    puntosRepulsionCursor.shift();
                }
            }
        });

        escenarioMiel.addEventListener("mouseleave", () => {
            cursorMielActivo = false;
        });

        function bucleMielViscosa() {
            if (!escenarioMiel.classList.contains("activo")) return;

            const cw = canvasMielViscosa.width;
            const ch = canvasMielViscosa.height;

            // 1. Dibujar máscara de expansión viscosa de las cuencas explotadas
            ctxMascaraMiel.globalCompositeOperation = "source-over";
            ctxMascaraMiel.clearRect(0, 0, cw, ch);

            for (const m of manchasViscosas) {
                m.actualizar();
                m.dibujarEnMascara(ctxMascaraMiel);
            }

            for (let i = salpicadurasMiel.length - 1; i >= 0; i--) {
                const s = salpicadurasMiel[i];
                s.actualizar();
                s.dibujarEnMascara(ctxMascaraMiel);
                if (s.vida <= 0) salpicadurasMiel.splice(i, 1);
            }

            // 2. Cuando la miel cubre toda la pantalla, el cursor actúa como repulsor de fluido denso
            if (estado.mielCoberturaTotal) {
                ctxMascaraMiel.globalCompositeOperation = "destination-out";

                for (let i = puntosRepulsionCursor.length - 1; i >= 0; i--) {
                    const p = puntosRepulsionCursor[i];
                    p.vida -= 0.008; // Recuperación lenta por alta viscosidad
                    if (p.vida <= 0) {
                        puntosRepulsionCursor.splice(i, 1);
                        continue;
                    }

                    const rActual = p.radio * (0.35 + p.vida * 0.65);
                    const grad = ctxMascaraMiel.createRadialGradient(p.x, p.y, rActual * 0.25, p.x, p.y, rActual);
                    grad.addColorStop(0, `rgba(0, 0, 0, ${Math.min(1, p.vida * 1.25)})`);
                    grad.addColorStop(0.65, `rgba(0, 0, 0, ${p.vida * 0.75})`);
                    grad.addColorStop(1, "rgba(0, 0, 0, 0)");

                    ctxMascaraMiel.fillStyle = grad;
                    ctxMascaraMiel.beginPath();
                    ctxMascaraMiel.arc(p.x, p.y, rActual, 0, Math.PI * 2);
                    ctxMascaraMiel.fill();
                }

                if (cursorMielActivo) {
                    const rCursor = cw * 0.105;
                    const gradCursor = ctxMascaraMiel.createRadialGradient(
                        cursorMielX, cursorMielY, rCursor * 0.3,
                        cursorMielX, cursorMielY, rCursor
                    );
                    gradCursor.addColorStop(0, "rgba(0, 0, 0, 1)");
                    gradCursor.addColorStop(0.7, "rgba(0, 0, 0, 0.85)");
                    gradCursor.addColorStop(1, "rgba(0, 0, 0, 0)");

                    ctxMascaraMiel.fillStyle = gradCursor;
                    ctxMascaraMiel.beginPath();
                    ctxMascaraMiel.arc(cursorMielX, cursorMielY, rCursor, 0, Math.PI * 2);
                    ctxMascaraMiel.fill();
                }
            }

            // 3. Rellenar con la textura de miel efecto.png + burbujas internas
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

            if (manchasViscosas.length > 0) {
                for (const b of burbujasMiel) {
                    b.actualizar();
                    b.dibujar(ctxCapaTexturaMiel);
                }
            }

            // 4. Recortar la textura de miel usando la máscara viscosa
            ctxCapaTexturaMiel.globalCompositeOperation = "destination-in";
            ctxCapaTexturaMiel.drawImage(canvasMascaraMiel, 0, 0);

            // 5. Volcar al canvas visible con borde brillante de espesor líquido
            ctxMielViscosa.clearRect(0, 0, cw, ch);
            ctxMielViscosa.save();
            ctxMielViscosa.shadowColor = "rgba(255, 200, 55, 0.55)";
            ctxMielViscosa.shadowBlur = 10;
            ctxMielViscosa.drawImage(canvasCapaTexturaMiel, 0, 0);
            ctxMielViscosa.restore();

            requestAnimationFrame(bucleMielViscosa);
        }

        bucleMielViscosa();
    }

    function explotarCuenca(controlador) {
        if (controlador.explotada) return;
        controlador.explotada = true;
        controlador.mirandoAlFrente = false;
        controlador.item.classList.remove("mirando-frente");
        controlador.item.classList.add("explotada");

        iniciarCanvasMielViscosa();

        const cx = ((controlador.item.offsetLeft + controlador.item.offsetWidth / 2) / visor.clientWidth) * canvasMielViscosa.width;
        const cy = ((controlador.item.offsetTop + controlador.item.offsetHeight / 2) / visor.clientHeight) * canvasMielViscosa.height;

        // Mancha viscosa lenta
        manchasViscosas.push(new ManchaMielViscosa(cx, cy, false));

        // Salpicaduras viscosas compactas
        for (let i = 0; i < 10; i++) {
            salpicadurasMiel.push(new SalpicaduraMiel(cx, cy));
        }

        estado.cuencasExplotadas++;

        // Cuando todas las cuencas han sido explotadas:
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

            // Da tiempo a que las manchas lentas terminen de cerrar toda la pantalla antes de oscurecer
            setTimeout(() => {
                estado.mielCoberturaTotal = true;
                escenarioMiel.classList.add("fondo-oscuro");
                contenedorCuencas.classList.add("oculto");
                fondoNegroMiel.classList.add("visible");
            }, 2600);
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

        cuencasItems.forEach((item) => {
            const sprite = item.querySelector(".cuenca-sprite");
            const hitbox = item.querySelector(".cuenca-hitbox");
            const anguloInicial = Math.random() * 360;

            const controlador = {
                item,
                sprite,
                hitbox,
                anguloActual: anguloInicial,
                anguloObjetivo: anguloInicial,
                tiempoProximaSacada: performance.now() + Math.random() * 1800,
                mirandoAlFrente: false,
                enTransicionMirada: false,
                explotada: false,
                faseMicroTemblor: Math.random() * Math.PI * 2
            };

            const programarMiradaAlFrente = () => {
                if (controlador.explotada) return;
                const espera = Math.random() * 9000 + 2500;
                setTimeout(() => {
                    if (controlador.explotada) return;
                    if (!escenarioMiel.classList.contains("activo")) {
                        programarMiradaAlFrente();
                        return;
                    }
                    mirarAlFrente(controlador, programarMiradaAlFrente);
                }, espera);
            };

            // Clic en la cuenca -> explota en sustancia viscosa de miel
            hitbox.addEventListener("click", (e) => {
                e.stopPropagation();
                explotarCuenca(controlador);
            });

            controladoresCuencas.push(controlador);
            elegirNuevoAnguloMirada(controlador);
            programarMiradaAlFrente();
        });

        escenarioMiel.addEventListener("mousemove", (e) => {
            if (!escenarioMiel.classList.contains("activo") || estado.mielCoberturaTotal) return;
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

        function bucleOcularCuencas(ahora) {
            if (escenarioMiel.classList.contains("activo") && !estado.mielCoberturaTotal) {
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

    function mirarAlFrente(controlador, alFinalizar) {
        if (controlador.explotada || controlador.enTransicionMirada || controlador.mirandoAlFrente) return;
        controlador.enTransicionMirada = true;

        controlador.sprite.style.backgroundImage = "url('miel/cuenca (2).png')";

        setTimeout(() => {
            if (controlador.explotada) return;
            controlador.sprite.style.backgroundImage = "url('miel/cuenca (3).png')";
            controlador.mirandoAlFrente = true;
            controlador.item.classList.add("mirando-frente");

            setTimeout(() => {
                if (controlador.explotada) return;
                controlador.mirandoAlFrente = false;
                controlador.item.classList.remove("mirando-frente");
                controlador.sprite.style.backgroundImage = "url('miel/cuenca (2).png')";

                setTimeout(() => {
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

    // Clic en corazon(gif 2) -> acercamiento abriéndose -> momento de miel
    const entrarAMiel = () => {
        if (estado.transicionMielIniciada || !estado.corazonListoParaClick) return;
        estado.transicionMielIniciada = true;

        corazon.classList.remove("interactivo");
        escenarioMiel.classList.add("activo");
        iniciarAnimacionCuencas();
        iniciarCanvasMielViscosa();
        escenarioColmena.classList.add("abriendo-corazon");

        setTimeout(() => {
            escenarioColmena.classList.remove("activo", "abriendo-corazon");
        }, 2100);
    };

    corazon.addEventListener("click", entrarAMiel);
    corazon.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            entrarAMiel();
        }
    });

    // =========================================
    // 12. AJUSTE RESPONSIVO DE LIENZOS (RESIZE)
    // =========================================
    window.addEventListener("resize", () => {
        const w = visor.clientWidth;
        const h = visor.clientHeight;
        if (!w || !h) return;

        if (estado.brillosActivos) {
            canvasBrillos.width = w;
            canvasBrillos.height = h;
        }
        if (estado.gotasCascadaActivas) {
            canvasGotasCascada.width = w;
            canvasGotasCascada.height = h;
        }
        if (estado.gotasBanoIniciadas && !estado.cristalRoto) {
            canvasGotas.width = w;
            canvasGotas.height = h;
        }
        if (estado.animacionAbejasActiva) {
            canvasAbejas.width = w;
            canvasAbejas.height = h;
        }
        if (estado.canvasMielIniciado) {
            canvasMielViscosa.width = w;
            canvasMielViscosa.height = h;
            canvasMascaraMiel.width = w;
            canvasMascaraMiel.height = h;
            canvasCapaTexturaMiel.width = w;
            canvasCapaTexturaMiel.height = h;
        }
    });
});