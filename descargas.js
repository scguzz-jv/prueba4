/* ==========================================================================
   descargas.js
   Ventana para instalar la app en el teléfono:
   1) Elegir colegio (Little Seeds o La Arboleda)
   2) Elegir dispositivo (Android o iPhone / iPad)
   3) Ver los pasos o botón de instalación
   ========================================================================== */

(function () {
    'use strict';

    var RUTA_RAIZ = new URL('./', document.currentScript.src).href;

    var COLEGIOS = {
        little: {
            nombre: 'Little Seeds Montessori',
            nombreCorto: 'Little Seeds',
            carpeta: 'little/',
            logo: 'little/media/lit.png',
            color: '#1D8FE1'
        },
        arboleda: {
            nombre: 'Colegio Integral La Arboleda',
            nombreCorto: 'La Arboleda',
            carpeta: 'arboleda/',
            logo: 'arboleda/media/arb.png',
            color: '#006A7A'
        }
    };

    // Detecta en qué página estamos ('little', 'arboleda' o null si es descargas.html)
    var colegioActual = document.body.getAttribute('data-escuela') || null;

    var esAppInstalada =
        document.documentElement.classList.contains('es-app') ||
        (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
        window.navigator.standalone === true;

    var estado = {
        colegio: null,
        plataforma: null
    };

    var vistaActual = 'colegios';
    var appsInstaladas = {};
    var avisoInstalacionAndroid = null;
    var mostrarNotaManual = false;
    var ventanaModal = null;
    var cuerpoModal = null;

    // ----------------------------------------------------------------------
    // Funciones pequeñas para armar HTML fácil de leer
    // ----------------------------------------------------------------------

    function crearImagenLogo(claveColegio) {
        var rutaLogo = RUTA_RAIZ + COLEGIOS[claveColegio].logo;
        return '<img src="' + rutaLogo + '" alt="">';
    }

    function crearBotonColegio(claveColegio) {
        var datos = COLEGIOS[claveColegio];
        return (
            '<button type="button" class="dl-opcion dl-op-' + claveColegio + '" data-dl="colegio" data-valor="' + claveColegio + '">' +
                '<span class="dl-logos">' + crearImagenLogo(claveColegio) + '</span>' +
                '<span class="dl-txt">' + datos.nombreCorto + '</span>' +
            '</button>'
        );
    }

    function crearBotonAtras(destino) {
        return '<button type="button" class="dl-atras" data-dl="atras" data-valor="' + destino + '">← Volver</button>';
    }

    function obtenerNombreElegido() {
        if (estado.colegio === 'ambos') {
            return 'Little Seeds y La Arboleda';
        }
        return COLEGIOS[estado.colegio].nombre;
    }

    function obtenerListaColegiosElegidos() {
        if (estado.colegio === 'ambos') {
            return ['little', 'arboleda'];
        }
        return [estado.colegio];
    }

    function crearUrlDestino(claveColegio) {
        var url = RUTA_RAIZ + COLEGIOS[claveColegio].carpeta + '?instalar=' + estado.plataforma;
        if (estado.colegio === 'ambos') {
            url += '&ambos=1';
        }
        return url;
    }

    // ----------------------------------------------------------------------
    // Vistas de la ventana de descarga
    // ----------------------------------------------------------------------

    function dibujarVistaColegios() {
        return (
            '<h3 class="dl-titulo">📲 Descargar App</h3>' +
            '<p class="dl-sub">¿Qué app quieres instalar?</p>' +
            '<div class="dl-lista">' +
                crearBotonColegio('little') +
                crearBotonColegio('arboleda') +
            '</div>'
        );
    }

    function dibujarVistaPlataforma() {
        return (
            '<h3 class="dl-titulo">¿En qué dispositivo?</h3>' +
            '<p class="dl-sub">Vas a instalar <strong>' + obtenerNombreElegido() + '</strong>.</p>' +
            '<div class="dl-lista">' +
                '<button type="button" class="dl-opcion dl-op-android" data-dl="plataforma" data-valor="android">' +
                    '<span class="dl-emoji">🤖</span>' +
                    '<span class="dl-txt">Android</span>' +
                '</button>' +
                '<button type="button" class="dl-opcion dl-op-ios" data-dl="plataforma" data-valor="ios">' +
                    '<span class="dl-emoji">🍎</span>' +
                    '<span class="dl-txt">iPhone / iPad (iOS)</span>' +
                '</button>' +
            '</div>' +
            crearBotonAtras('colegios')
        );
    }

    function crearFilaColegio(claveColegio) {
        var info = COLEGIOS[claveColegio];
        var esAndroid = (estado.plataforma === 'android');
        var estamosAqui = (claveColegio === colegioActual);
        var botonAccion = '';

        if (appsInstaladas[claveColegio]) {
            botonAccion = '<span class="dl-ok">✅ Instalada</span>';
        } else if (estamosAqui && esAndroid) {
            botonAccion = '<button type="button" class="dl-btn" style="background:' + info.color + '" data-dl="instalar">📲 Instalar ahora</button>';
        } else if (estamosAqui) {
            botonAccion = '<span class="dl-aqui">Estás aquí ✔<br>sigue los pasos</span>';
        } else {
            var textoLink = esAndroid ? '📲 Instalar →' : 'Abrir →';
            botonAccion = '<a class="dl-btn" style="background:' + info.color + '" href="' + crearUrlDestino(claveColegio) + '">' + textoLink + '</a>';
        }

        return (
            '<div class="dl-fila">' +
                crearImagenLogo(claveColegio) +
                '<div class="dl-fila-info"><strong>' + info.nombreCorto + '</strong></div>' +
                botonAccion +
            '</div>'
        );
    }

    function dibujarVistaPasos() {
        var esAndroid = (estado.plataforma === 'android');
        var titulo = esAndroid ? '🤖 Instalar en Android' : '🍎 Instalar en iPhone / iPad';

        var listaPasos = [];
        if (esAndroid) {
            listaPasos = [
                'Toca <strong>Instalar</strong> en la app que quieras (si no estás en su página, te llevamos).',
                'Confirma en el aviso de Chrome tocando <strong>Instalar</strong>.',
                'Encontrarás el ícono en tu pantalla de inicio.'
            ];
        } else {
            listaPasos = [
                'Toca <strong>Abrir</strong> en la app que quieras. Hazlo desde <strong>Safari</strong>.',
                'En Safari toca el botón <strong>Compartir</strong> (⬆️).',
                'Elige <strong>Añadir a pantalla de inicio</strong> y toca <strong>Añadir</strong>.'
            ];
        }

        var html = '<h3 class="dl-titulo">' + titulo + '</h3>';

        if (estado.colegio === 'ambos') {
            html += '<p class="dl-sub">Son <strong>2 apps separadas</strong>. Instálalas una por una.</p>';
        } else {
            html += '<p class="dl-sub"><strong>' + obtenerNombreElegido() + '</strong></p>';
        }

        html += '<ol class="dl-pasos"><li>' + listaPasos.join('</li><li>') + '</li></ol>';

        var listaElegida = obtenerListaColegiosElegidos();
        var filasHtml = '';
        for (var i = 0; i < listaElegida.length; i++) {
            filasHtml += crearFilaColegio(listaElegida[i]);
        }
        html += '<div class="dl-lista">' + filasHtml + '</div>';

        if (esAndroid) {
            var ocultoAttr = mostrarNotaManual ? '' : ' hidden';
            html +=
                '<p class="dl-nota" id="dl-nota"' + ocultoAttr + '>' +
                    'No apareció el aviso automático. Toca el menú <strong>⋮</strong> de Chrome y elige ' +
                    '<strong>Instalar aplicación</strong> (o <strong>Añadir a la pantalla principal</strong>).' +
                '</p>';
        }

        html += crearBotonAtras('plataforma');
        return html;
    }

    function mostrarVista(nuevaVista) {
        if (nuevaVista) {
            vistaActual = nuevaVista;
        }
        crearVentanaModal();

        if (vistaActual === 'colegios') {
            cuerpoModal.innerHTML = dibujarVistaColegios();
        } else if (vistaActual === 'plataforma') {
            cuerpoModal.innerHTML = dibujarVistaPlataforma();
        } else {
            cuerpoModal.innerHTML = dibujarVistaPasos();
        }
    }

    // ----------------------------------------------------------------------
    // Abrir y cerrar la ventana modal
    // ----------------------------------------------------------------------

    function crearVentanaModal() {
        if (ventanaModal) {
            return;
        }
        ventanaModal = document.createElement('div');
        ventanaModal.id = 'dl-modal';
        ventanaModal.className = 'dl-oculto';
        ventanaModal.setAttribute('role', 'dialog');
        ventanaModal.setAttribute('aria-modal', 'true');
        ventanaModal.innerHTML =
            '<div class="dl-card">' +
                '<button type="button" class="dl-cerrar" data-dl="cerrar" aria-label="Cerrar">✕</button>' +
                '<div id="dl-cuerpo"></div>' +
            '</div>';

        document.body.appendChild(ventanaModal);
        cuerpoModal = ventanaModal.querySelector('#dl-cuerpo');

        ventanaModal.addEventListener('click', function (evento) {
            if (evento.target === ventanaModal) {
                cerrarVentana();
            }
        });
    }

    function abrirVentana() {
        crearVentanaModal();
        ventanaModal.classList.remove('dl-oculto');
    }

    function cerrarVentana() {
        if (ventanaModal) {
            ventanaModal.classList.add('dl-oculto');
        }
    }

    // ----------------------------------------------------------------------
    // Instalación en Android
    // ----------------------------------------------------------------------

    function ejecutarInstalacionAndroid() {
        if (!avisoInstalacionAndroid) {
            mostrarNotaManual = true;
            mostrarVista();
            return;
        }

        var promptGuardado = avisoInstalacionAndroid;
        avisoInstalacionAndroid = null;
        promptGuardado.prompt();

        promptGuardado.userChoice.then(function (resultado) {
            if (resultado && resultado.outcome === 'accepted' && colegioActual) {
                appsInstaladas[colegioActual] = true;
            }
            mostrarVista();
        });
    }

    window.addEventListener('beforeinstallprompt', function (evento) {
        evento.preventDefault();
        avisoInstalacionAndroid = evento;
    });

    window.addEventListener('appinstalled', function () {
        if (colegioActual) {
            appsInstaladas[colegioActual] = true;
        }
        avisoInstalacionAndroid = null;
        if (ventanaModal && !ventanaModal.classList.contains('dl-oculto')) {
            mostrarVista();
        }
    });

    // ----------------------------------------------------------------------
    // Clics en los botones y tecla Escape
    // ----------------------------------------------------------------------

    document.addEventListener('click', function (evento) {
        var boton = evento.target.closest ? evento.target.closest('[data-dl]') : null;
        if (!boton) {
            return;
        }

        var accion = boton.getAttribute('data-dl');
        var valor = boton.getAttribute('data-valor');

        if (accion === 'colegio') {
            estado.colegio = valor;
            estado.plataforma = null;
            mostrarNotaManual = false;
            abrirVentana();
            mostrarVista('plataforma');
        } else if (accion === 'plataforma') {
            estado.plataforma = valor;
            mostrarNotaManual = false;
            mostrarVista('pasos');
        } else if (accion === 'atras') {
            if (valor === 'colegios' && !colegioActual) {
                cerrarVentana();
            } else {
                mostrarVista(valor);
            }
        } else if (accion === 'instalar') {
            ejecutarInstalacionAndroid();
        } else if (accion === 'cerrar') {
            cerrarVentana();
        }
    });

    document.addEventListener('keydown', function (evento) {
        if (evento.key === 'Escape') {
            cerrarVentana();
        }
    });

    // Funciones globales que llaman los botones de little/ y arboleda/
    window.abrirDescargas = function () {
        if (esAppInstalada) {
            return;
        }
        estado.colegio = null;
        estado.plataforma = null;
        mostrarNotaManual = false;
        abrirVentana();
        mostrarVista('colegios');
    };

    window.cerrarDescargas = cerrarVentana;

    // Si el usuario llegó desde descargas.html con ?instalar=android o ?instalar=ios
    (function revisarParametrosUrl() {
        if (esAppInstalada || !colegioActual) {
            return;
        }

        var parametros = new URLSearchParams(window.location.search);
        var plataforma = parametros.get('instalar');

        if (plataforma !== 'android' && plataforma !== 'ios') {
            return;
        }

        estado.colegio = parametros.get('ambos') ? 'ambos' : colegioActual;
        estado.plataforma = plataforma;

        abrirVentana();
        mostrarVista('pasos');

        try {
            window.history.replaceState(null, '', window.location.pathname + window.location.hash);
        } catch (err) {}
    })();
})();
