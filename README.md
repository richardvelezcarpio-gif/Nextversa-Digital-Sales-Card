# Nextversa Digital Sales Card

Tarjeta digital comercial independiente de Nextversa. Sitio estatico HTML/CSS/JS, listo para GitHub y Vercel (sin npm ni dependencias).

## Funciones

- Home bilingue EN/ES; seis servicios de Nextversa con enlaces a plataformas y WhatsApp personalizado.
- Contacto `.vcf` para iPhone y Android; acceso para guardar en pantalla de inicio (PWA instalable donde sea compatible).
- Codigo QR en `assets/card-qr.png` y descarga del QR.
- Diseno de fondo animado 3D WebP, con boton para detener las animaciones.
- Redes: Instagram, WhatsApp +1 239 333 7935, email nextversa.com@gmail.com.

## Despliegue Vercel

1. Importar repositorio `richardvelezcarpio-gif/Nextversa-Digital-Sales-Card`.
2. Framework: Other; root `./`; build command vacio (no construir); output directory `./`.
3. Vercel publica `index.html` directamente. Si solicita configuracion de directorio, dejar valores predeterminados para sitio estatico.

## Notas importantes

- El QR estatico apunta a **https://www.nextversa.com/card.html**; compruebe que esa pagina exista antes de imprimir o compartir el QR. Si se utilizara como destino la URL gratuita de Vercel, regenerar el QR para la URL definitiva y reemplazar `assets/card-qr.png`.
- `nextversa.vcf` tambien apunta a https://www.nextversa.com/card.html. Actualizarlo si se decide usar el subdominio Vercel permanentemente.
- La presentacion social (OG:image/og:url) debe configurarse tras confirmar el dominio publico definitivo.
- En iOS, el acceso a pantalla de inicio depende de acciones del usuario en Safari; no es Apple Wallet ni Google Wallet.
- Mantener la web principal de Nextversa y sus sistemas de pago separados.
