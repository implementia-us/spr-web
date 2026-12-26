// Direcciones de los workflows de GoHighLevel. Probadas el 26/12/2026.
// workerHook: "Web Postulantes v2 - sprjobs.com". companyHook: "Web Pedidos de empresas - sprjobs.com".
// companyHook vacío = la página arma un correo a info@sprjobs.com. demo: true = no envía nada.
window.SPR = {
  demo: false,
  // Rebeca en el registro. [] = apagada. ['llamada'] = llamada. ['llamada', 'whatsapp'] = llamada y WhatsApp.
  // Encender solo cuando el flujo de Rebeca en GoHighLevel esté conectado y probado: quien la elige espera esa llamada.
  rebeca: [],
  workerHook: 'https://services.leadconnectorhq.com/hooks/dFcpufzKtrhTEfCb8hbV/webhook-trigger/iDXU5FFlZucLOx6XScW4',
  companyHook: 'https://services.leadconnectorhq.com/hooks/dFcpufzKtrhTEfCb8hbV/webhook-trigger/ZWe3acab5hq9VCM74p62'
};
