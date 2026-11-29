/* ==========================================================================
   notificaciones.js
   Avisos push gratis con OneSignal. Lo cargan little/ y arboleda/.
   El App ID y el Safari Web ID son públicos.
   ========================================================================== */

(function () {
    'use strict';

    // Datos de cada colegio en OneSignal
    var CONFIG_APPS = {
        little: {
            nombre: 'Little Seeds Montessori',
            appId: '4fca5525-1a50-4e83-9416-a711f0617381',
            safariId: 'web.onesignal.auto.40e188d7-5f7a-4af3-8ac5-05427adc97a7'
        },
        arboleda: {
            nombre: 'Colegio Integral La Arboleda',
            appId: 'df4960be-42b3-4a15-acba-edbb1ec9ff0f',
            safariId: 'web.onesignal.auto.05605657-a1ec-46ab-8d61-441038586900'
        }
    };

    // Detecta qué colegio está abierto mirando <body data-escuela="...">
    var escuelaActual = document.body.getAttribute('data-escuela');
    var datosApp = CONFIG_APPS[escuelaActual];

    if (!datosApp || !datosApp.appId) {
        return;
    }

    // Ruta de la carpeta del colegio (ej. /little/ o /arboleda/)
    var carpetaActual = new URL('./', window.location.href).pathname;

    // Carga el script oficial de OneSignal
    var scriptOneSignal = document.createElement('script');
    scriptOneSignal.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';
    scriptOneSignal.defer = true;
    document.head.appendChild(scriptOneSignal);

    // Configura la campanita y el mensaje de invitación a recibir avisos
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    window.OneSignalDeferred.push(async function (OneSignal) {
        await OneSignal.init({
            appId: datosApp.appId,
            safari_web_id: datosApp.safariId,
            allowLocalhostAsSecureOrigin: true,
            serviceWorkerPath: carpetaActual + 'sw.js',
            serviceWorkerParam: { scope: carpetaActual },
            notifyButton: { enable: true },
            promptOptions: {
                slidedown: {
                    prompts: [{
                        type: 'push',
                        autoPrompt: true,
                        delay: { pageViews: 1, timeDelay: 15 },
                        text: {
                            actionMessage: '🔔 ¿Quieres recibir un aviso cuando actualicemos la información de ' + datosApp.nombre + '?',
                            acceptButton: 'Sí, avísame',
                            cancelButton: 'Ahora no'
                        }
                    }]
                }
            }
        });

        OneSignal.User.addTag('colegio', escuelaActual);
    });
})();
