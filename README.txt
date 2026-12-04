CAFÉ QR - estrutura do site (HTML + Bootstrap 5 + JS)
Edite em js/layout.js: WhatsApp, Instagram, e-mail, link do Maps.
Edite em js/lotes.js: dados dos lotes (um por código). QR da embalagem -> https://SEU-SITE/lote.html?id=2027-001
Fotos: coloque em img/ (hero.jpg, propriedade.jpg, xicara.jpg, qr-celular.jpg, produtor.jpg) e troque os blocos .ph por <img>.
URL amigável /lote/2027-001: configure um rewrite no servidor (ex.: _redirects no Netlify: /lote/:id /lote.html?id=:id 200).
