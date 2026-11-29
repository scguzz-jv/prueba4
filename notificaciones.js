/* ==========================================================================
   notificaciones.js
   Configuración oficial de OneSignal v16 para Little Seeds y La Arboleda.
   ========================================================================== */

(function () {
    'use strict';

    // Datos de OneSignal de cada colegio
    var CONFIG_APPS = {
        little: {
            appId: "4fca5525-1a50-4e83-9416-a711f0617381",
            safari_web_id: "web.onesignal.auto.40e188d7-5f7a-4af3-8ac5-05427adc97a7"
        },
        arboleda: {
            appId: "df4960be-42b3-4a15-acba-edbb1ec9ff0f",
            safari_web_id: "web.onesignal.auto.05605657-a1ec-46ab-8d61-441038586900"
        }
    };

    // Detecta qué colegio está abierto (<body data-escuela="little"> o "arboleda")
    var escuelaActual = document.body.getAttribute('data-escuela');
    var datosApp = CONFIG_APPS[escuelaActual];

    if (!datosApp) {
        return;
    }

    // Carpeta actual (para que funcione tanto en GitHub Pages /prueba4/ como en dominio propio)
    var carpetaActual = new URL('./', window.location.href).pathname;

    // Carga <script src="https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js" defer></script>
    var scriptOneSignal = document.createElement('script');
    scriptOneSignal.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';
    scriptOneSignal.defer = true;
    document.head.appendChild(scriptOneSignal);

    // Inicializa OneSignal con la configuración de cada colegio
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    window.OneSignalDeferred.push(async function (OneSignal) {
        await OneSignal.init({
            appId: datosApp.appId,
            safari_web_id: datosApp.safari_web_id,
            notifyButton: {
                enable: true
            },
            allowLocalhostAsSecureOrigin: true,
            serviceWorkerPath: carpetaActual + 'sw.js',
            serviceWorkerParam: { scope: carpetaActual }
        });

        // Etiqueta del colegio para que los avisos lleguen solo al colegio correspondiente
        OneSignal.User.addTag('colegio', escuelaActual);
    });
})();
