/* ==========================================================================
   notificaciones.js
   Avisos push GRATIS con OneSignal (web push). Lo cargan little/ y arboleda/.

   Cada colegio tiene su propia App de OneSignal. El App ID y el Safari Web ID
   son publicos (no son secretos). La REST API Key NO va aqui: va como secreto en GitHub.
   ========================================================================== */
(function () {
    'use strict';

    var APPS = {
        little: {
            nombre:   'Little Seeds Montessori',
            appId:    '4fca5525-1a50-4e83-9416-a711f0617381',
            safariId: 'web.onesignal.auto.40e188d7-5f7a-4af3-8ac5-05427adc97a7'
        },
        arboleda: {
            nombre:   'Colegio Integral La Arboleda',
            appId:    'df4960be-42b3-4a15-acba-edbb1ec9ff0f',
            safariId: 'web.onesignal.auto.05605657-a1ec-46ab-8d61-441038586900'
        }
    };

    var escuela = document.body.getAttribute('data-escuela');          // 'little' | 'arboleda'
    var cfg = APPS[escuela];
    if (!cfg || !cfg.appId) return;

    // Carpeta del colegio (funciona igual en GitHub Pages con /repo/ o en un dominio propio)
    var carpeta = new URL('./', window.location.href).pathname;

    var sdk = document.createElement('script');
    sdk.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';
    sdk.defer = true;
    document.head.appendChild(sdk);

    window.OneSignalDeferred = window.OneSignalDeferred || [];
    window.OneSignalDeferred.push(async function (OneSignal) {
        await OneSignal.init({
            appId: cfg.appId,
            safari_web_id: cfg.safariId,
            allowLocalhostAsSecureOrigin: true,
            // Se reutiliza el service worker que ya tiene cada colegio (sw.js): ahi esta importado OneSignal
            serviceWorkerPath: carpeta + 'sw.js',
            serviceWorkerParam: { scope: carpeta },
            notifyButton: { enable: true },   // campanita para activar/desactivar avisos (pon false para ocultarla)
            promptOptions: {
                slidedown: {
                    prompts: [{
                        type: 'push',
                        autoPrompt: true,
                        delay: { pageViews: 1, timeDelay: 15 },
                        text: {
                            actionMessage: '\uD83D\uDD14 \u00BFQuieres recibir un aviso cuando actualicemos la informaci\u00F3n de ' + cfg.nombre + '?',
                            acceptButton: 'S\u00ED, av\u00EDsame',
                            cancelButton: 'Ahora no'
                        }
                    }]
                }
            }
        });
        // Etiqueta del colegio (para segmentar si algun dia lo necesitas)
        OneSignal.User.addTag('colegio', escuela);
    });
})();
