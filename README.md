# SPR Labor Jobs, sprjobs.com

Web estática. Se publica con GitHub Pages desde `main`: lo que entra a `main` sale en vivo.

| Archivo | Qué es |
|---|---|
| `index.html` | Portada con dos entradas, registro de trabajadores y página para empresas, en español e inglés |
| `assets/en.js` | Textos en inglés. La clave es el texto exacto en español: si cambias uno, cambia también la clave |
| `assets/config.js` | Direcciones de los formularios y modo de prueba |
| `privacy.html`, `terms.html` | Páginas legales con dirección propia. No cambiar la dirección |
| `apply.html` | Redirige al registro para no romper enlaces y anuncios viejos |
| `login.html` | Ingreso de supervisores, todavía sin funcionar. Usa `assets/css/style.css` |

Al cambiar `en.js` o `config.js`, cambia también el `?v=` con que los llama `index.html`. Así nadie ve textos viejos guardados en su navegador.

Enlaces directos: `#empresas`, `#trabajadores`, `#companies`, `#workers`.

Reglas de los textos: SPR recluta, filtra y arma el equipo. La empresa acepta la propuesta, paga lo acordado con SPR y dirige al equipo y su seguridad. No se dice que SPR sea quien factura o paga: eso va en la propuesta. No se nombran oficios puntuales, no se usan signos de apertura ni guiones largos.

Rebeca en el registro: se enciende en `assets/config.js` con `rebeca: ['llamada']` o `['llamada', 'whatsapp']`. Con `[]` está apagada y la web dice "te contactamos". Antes de encenderla, el flujo en GoHighLevel tiene que estar conectado y probado. Encendida, `channel` llega como `llamada`, `whatsapp` o `persona` (apagada, siempre `persona`), y se suma `contact_consent_text` con el permiso exacto que la persona leyó. Llamar o escribir solo si `contact_consent` es `true`, por el canal elegido.

Pagos de empresas: Stripe, transferencia o cheque. Cómo y cuándo se paga lo acuerda la empresa con SPR para cada pedido (Gabriel, 26-dic-2026). No se publican anticipos, plazos ni a nombre de quién se paga.

Legales: `privacy.html` y `terms.html` tienen copia dentro de `index.html` (`#privacidad` y `#terminos`); si cambia uno, cambia el otro. Actualizados el 26-dic-2026. Los anteriores están en el commit `63e6228`: `git checkout 63e6228 -- privacy.html terms.html` los recupera, y falta pasar esos textos a `index.html`.

Zona de operación: Florida y Saint Thomas. Se escribe "Saint Thomas, Islas Vírgenes de EE. UU." en español y "St. Thomas, U.S. Virgin Islands" en inglés.

Lugar en los formularios: `place` es obligatorio en los dos y vale `Florida`, `St. Thomas, USVI` u `Other`. También se agrega al final de `city` (`Tampa, FL`, `Charlotte Amalie, St. Thomas, USVI`; con `Other` queda lo que escribió la persona). `company_place` es opcional, solo empresas, y también va dentro de `notes`.
