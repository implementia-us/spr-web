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

Enlaces directos: `#empresas`, `#trabajadores`, `#companies`, `#workers`.

Reglas de los textos: SPR recluta, filtra y arma el equipo. La empresa acepta la propuesta, paga según la propuesta y dirige al equipo y su seguridad. No se dice que SPR sea quien factura o paga: eso va en la propuesta. No se nombran oficios puntuales, no se usan signos de apertura ni guiones largos.

Llamada de Rebeca y WhatsApp: se sacaron del registro hasta que existan en GoHighLevel. La versión con las tres opciones está en el commit `5af3592`.
