(() => {
  const SUPPORTED = ["en", "tr", "es", "de"];
  const STORAGE_KEY = "lineupcam_site_lang";

  const SHARED = {
    en: {
      navOverview: "Overview",
      navPrivacy: "Privacy Policy",
      navTerms: "Terms of Use",
      navDelete: "Delete Account",
      navSupport: "Support",
      footerRights: "© 2026 KonApps. All rights reserved.",
    },
    tr: {
      navOverview: "Genel Bakış",
      navPrivacy: "Gizlilik Politikası",
      navTerms: "Kullanım Koşulları",
      navDelete: "Hesap Silme",
      navSupport: "Destek",
      footerRights: "© 2026 KonApps. Tüm hakları saklıdır.",
    },
    es: {
      navOverview: "Inicio",
      navPrivacy: "Política de Privacidad",
      navTerms: "Términos de Uso",
      navDelete: "Eliminar Cuenta",
      navSupport: "Soporte",
      footerRights: "© 2026 KonApps. Todos los derechos reservados.",
    },
    de: {
      navOverview: "Übersicht",
      navPrivacy: "Datenschutz",
      navTerms: "Nutzungsbedingungen",
      navDelete: "Konto löschen",
      navSupport: "Support",
      footerRights: "© 2026 KonApps. Alle Rechte vorbehalten.",
    },
  };

  const PAGES = {
    home: {
      en: {
        title: "LineupCam — Offline Before & After Camera for Solo Tradespeople",
        eyebrow: "Android · 100% Offline-First · 3 Free Jobs / Month",
        h1: "Perfect Before & After job shots, zero gallery clutter.",
        lead: "LineupCam is built by KonApps for solo pressure washers, mobile detailers, cleaners, handymen, painters, and landscapers. Align shots with a live ghost overlay, create GPS-stamped PDF proof reports, and export 9:16 wipe videos & split JPGs locally on your phone.",
        ctaPrimary: "Contact Support",
        ctaSecondary: "Read Privacy Policy",
        f1Title: "Ghost Overlay Camera",
        f1Body: "Tap any Before shot to line up your After photo with a live semi-transparent overlay, graduated opacity dial, gridlines, and automatic zoom recall.",
        f2Title: "Private On-Device Storage",
        f2Body: "All job photos stay isolated inside LineupCam organized by client job—never mixing jobsite shots into your personal photo gallery.",
        f3Title: "Verified Proof PDFs & Split JPGs",
        f3Body: "Export branded Before/After completion PDFs with capture timestamps, optional GPS coordinates, and crisp 1:1 or 4:5 Split JPGs—even in Airplane Mode.",
        f4Title: "On-Device 9:16 Wipe Reels",
        f4Body: "Render smooth 30fps vertical or square Before/After wipe MP4s locally using Android hardware encoding, ready for Reels, Shorts, TikTok, or client texts.",
        freeTitle: "Start free — 3 full jobs every month",
        freeBody: "Try LineupCam free with 3 complete jobs per month and unlimited Before/After shots per job. Upgrade to LineupCam Pro anytime for unlimited jobs, custom company logo branding, watermark removal, and 1-tap Backup ZIP exports.",
        helpTitle: "Need help or have feedback?",
        helpBody: "If you have a question about LineupCam, billing, backups, or data deletion, email KonApps directly and we will respond as quickly as possible.",
        helpMeta:
          '<strong>Support Email:</strong> <a href="mailto:augokdemir@gmail.com?subject=LineupCam%20Support">augokdemir@gmail.com</a><br /><strong>Developer:</strong> KonApps<br /><strong>Android Package:</strong> <code>com.konapps.lineupcam</code><br /><strong>Languages:</strong> English, Türkçe, Español, Deutsch',
      },
      tr: {
        title: "LineupCam — Bireysel Ustalar İçin Çevrimdışı Önce & Sonra Kamerası",
        eyebrow: "Android · %100 Çevrimdışı · Ayda 3 Ücretsiz İş",
        h1: "Kusursuz Önce & Sonra çekimleri, sıfır galeri karmaşası.",
        lead: "LineupCam; basınçlı yıkama, oto detay, temizlik, tadilat, boya ve peyzaj işleri yapan bireysel ustalar için KonApps tarafından geliştirildi. Canlı Hayalet Kamera ile birebir hizalama yapın, GPS damgalı Kanıt PDF raporları oluşturun ve telefonunuzda çevrimdışı 9:16 geçiş videoları ile bölünmüş JPG'ler üretin.",
        ctaPrimary: "Destek ile İletişime Geç",
        ctaSecondary: "Gizlilik Politikasını Oku",
        f1Title: "Hayalet Kamera (Ghost Overlay)",
        f1Body: "Herhangi bir Önce fotoğrafına dokunun; yarı saydam katman, kademeli opaklık kadranı, ızgara çizgileri ve otomatik yakınlaştırma hatırlama ile Sonra çekimini birebir hizalayın.",
        f2Title: "Cihazda Gizli Depolama",
        f2Body: "Tüm iş fotoğrafları müşteri işine göre LineupCam içinde gizli saklanır — şantiye veya iş fotoğrafları kişisel fotoğraf galerinize asla karışmaz.",
        f3Title: "Doğrulanmış Kanıt PDF & Bölünmüş JPG",
        f3Body: "Tarih/saat damgası ve isteğe bağlı GPS koordinatlarıyla markalı Önce/Sonra tamamlama PDF'leri ile 1:1 veya 4:5 Bölünmüş JPG'ler oluşturun — Uçak Modunda bile.",
        f4Title: "Cihazda 9:16 Geçiş Videoları",
        f4Body: "Android donanım kodlamasıyla yerel olarak akıcı 30fps dikey veya kare Önce/Sonra MP4 videoları oluşturun; Reels, Shorts, TikTok veya WhatsApp paylaşımına hazır.",
        freeTitle: "Ücretsiz başlayın — her ay 3 tam iş",
        freeBody: "Ayda 3 tam iş ve her işte sınırsız Önce/Sonra çekimiyle LineupCam'i ücretsiz deneyin. Sınırsız iş, kendi şirket logonuz, filigransız çıktılar ve tek dokunuşla Yedek ZIP için istediğiniz zaman LineupCam Pro'ya geçin.",
        helpTitle: "Yardıma mı ihtiyacınız var veya geri bildiriminiz mi var?",
        helpBody: "LineupCam, abonelikler, yedekleme veya veri silme hakkında sorunuz varsa doğrudan KonApps'e e-posta gönderin; en kısa sürede dönüş yapalım.",
        helpMeta:
          '<strong>Destek E-postası:</strong> <a href="mailto:augokdemir@gmail.com?subject=LineupCam%20Support">augokdemir@gmail.com</a><br /><strong>Geliştirici:</strong> KonApps<br /><strong>Android Paketi:</strong> <code>com.konapps.lineupcam</code><br /><strong>Diller:</strong> English, Türkçe, Español, Deutsch',
      },
      es: {
        title: "LineupCam — Cámara Antes y Después Sin Conexión para Profesionales",
        eyebrow: "Android · 100% Sin Conexión · 3 Trabajos Gratis / Mes",
        h1: "Tomas Antes y Después perfectas, cero desorden en tu galería.",
        lead: "LineupCam fue creado por KonApps para técnicos independientes de lavado a presión, detallado automotriz, limpieza, mantenimiento, pintura y jardinería. Alinea cada toma con una superposición fantasma en vivo, crea informes PDF con GPS y exporta Reels 9:16 y JPG divididos localmente en tu teléfono.",
        ctaPrimary: "Contactar Soporte",
        ctaSecondary: "Leer Política de Privacidad",
        f1Title: "Cámara Fantasma en Vivo",
        f1Body: "Toca cualquier foto de Antes para alinear tu toma de Después con una capa semitransparente, dial de opacidad gradual, cuadrícula y recuerdo automático del zoom.",
        f2Title: "Almacenamiento Privado en el Dispositivo",
        f2Body: "Todas las fotos de trabajo se guardan aisladas dentro de LineupCam organizadas por cliente — sin mezclarse jamás con tu galería personal.",
        f3Title: "PDFs de Prueba y JPG Divididos",
        f3Body: "Exporta informes PDF con tu marca, fecha/hora, coordenadas GPS opcionales y JPG divididos 1:1 o 4:5 — incluso en Modo Avión.",
        f4Title: "Videos 9:16 con Barrido en el Dispositivo",
        f4Body: "Genera videos MP4 fluidos a 30fps en formato vertical o cuadrado usando codificación local de Android, listos para Reels, Shorts, TikTok o WhatsApp.",
        freeTitle: "Empieza gratis — 3 trabajos completos al mes",
        freeBody: "Prueba LineupCam gratis con 3 trabajos al mes y tomas Antes/Después ilimitadas por trabajo. Pasa a LineupCam Pro cuando quieras para trabajos ilimitados, tu logo propio sin marca de agua y respaldos ZIP en 1 toque.",
        helpTitle: "¿Necesitas ayuda o tienes sugerencias?",
        helpBody: "Si tienes dudas sobre LineupCam, pagos, respaldos o eliminación de datos, escribe directamente a KonApps y te responderemos lo antes posible.",
        helpMeta:
          '<strong>Correo de Soporte:</strong> <a href="mailto:augokdemir@gmail.com?subject=LineupCam%20Support">augokdemir@gmail.com</a><br /><strong>Desarrollador:</strong> KonApps<br /><strong>Paquete Android:</strong> <code>com.konapps.lineupcam</code><br /><strong>Idiomas:</strong> English, Türkçe, Español, Deutsch',
      },
      de: {
        title: "LineupCam — Offline Vorher-Nachher-Kamera für Solo-Handwerker",
        eyebrow: "Android · 100% Offline · 3 Gratis-Aufträge / Monat",
        h1: "Perfekte Vorher- & Nachher-Aufnahmen, null Chaos in der Galerie.",
        lead: "LineupCam wurde von KonApps für Solo-Profis in Hochdruckreinigung, Fahrzeugaufbereitung, Reinigung, Handwerk, Malerei und Gartenbau entwickelt. Richte Aufnahmen mit der Live-Geister-Kamera exakt aus, erstelle GPS-gestempelte Nachweis-PDFs und exportiere 9:16-Wischvideos sowie Split-JPGs direkt auf dem Gerät.",
        ctaPrimary: "Support kontaktieren",
        ctaSecondary: "Datenschutz lesen",
        f1Title: "Live-Geister-Kamera",
        f1Body: "Tippe auf ein Vorher-Foto und richte dein Nachher-Bild mit halbtransparenter Überlagerung, feinem Deckkraft-Regler, Raster und automatischer Zoom-Erinnerung perfekt aus.",
        f2Title: "Privater Gerätespeicher",
        f2Body: "Alle Arbeitsfotos bleiben isoliert nach Auftrag in LineupCam gespeichert — sie landen niemals in deiner privaten Fotogalerie.",
        f3Title: "Verifizierte Nachweis-PDFs & Split-JPGs",
        f3Body: "Exportiere Vorher-/Nachher-Abschlussberichte mit Zeitstempeln, optionalen GPS-Koordinaten sowie gestochen scharfe 1:1- oder 4:5-Split-JPGs — sogar im Flugmodus.",
        f4Title: "Lokale 9:16-Wischvideos",
        f4Body: "Rendere flüssige 30fps Hochkant- oder Quadrat-MP4s direkt per Android-Hardware-Encoder, sofort bereit für Reels, Shorts, TikTok oder Kunden-Nachrichten.",
        freeTitle: "Kostenlos starten — 3 komplette Aufträge pro Monat",
        freeBody: "Starte gratis mit 3 Aufträgen pro Monat und unbegrenzten Vorher-/Nachher-Aufnahmen pro Auftrag. Upgrade jederzeit auf LineupCam Pro für unbegrenzte Aufträge, eigenes Firmenlogo ohne Wasserzeichen und 1-Klick-ZIP-Backups.",
        helpTitle: "Hilfe oder Feedback?",
        helpBody: "Bei Fragen zu LineupCam, Abos, Backups oder Datenlöschung schreib KonApps direkt per E-Mail — wir melden uns schnellstmöglich.",
        helpMeta:
          '<strong>Support-E-Mail:</strong> <a href="mailto:augokdemir@gmail.com?subject=LineupCam%20Support">augokdemir@gmail.com</a><br /><strong>Entwickler:</strong> KonApps<br /><strong>Android-Paket:</strong> <code>com.konapps.lineupcam</code><br /><strong>Sprachen:</strong> English, Türkçe, Español, Deutsch',
      },
    },

    privacy: {
      en: {
        title: "Privacy Policy — LineupCam by KonApps",
        eyebrow: "Offline-First · Zero Cloud Photo Uploads",
        h1: "Privacy Policy",
        meta: 'App: <strong>LineupCam: Before &amp; After</strong> (<code>com.konapps.lineupcam</code>) · Developer: <strong>KonApps</strong> · Effective Date: December 14, 2026',
        body: null, // Uses semantic English HTML in privacy.html
      },
      tr: {
        title: "Gizlilik Politikası — LineupCam (KonApps)",
        eyebrow: "Önce Çevrimdışı · Buluta Fotoğraf Yüklenmez",
        h1: "Gizlilik Politikası",
        meta: 'Uygulama: <strong>LineupCam: Before &amp; After</strong> (<code>com.konapps.lineupcam</code>) · Geliştirici: <strong>KonApps</strong> · Yürürlük Tarihi: 14 Aralık 2026',
        body: `
          <div class="summary-box">
            <strong>Kısa Özet</strong>
            <p>LineupCam %100 çevrimdışı çalışacak şekilde tasarlanmıştır. İş fotoğraflarınız, müşteri adlarınız, notlarınız, PDF raporlarınız, 9:16 videolarınız ve şirket logonuz Android cihazınızda yerel olarak saklanır. KonApps kullanıcı fotoğraf sunucusu işletmez, verilerinizi satmaz ve üçüncü taraf reklam göstermez.</p>
          </div>
          <h2>1. Biz Kimiz</h2>
          <p>Bu Gizlilik Politikası, <strong>KonApps</strong>'in <strong>LineupCam: Before &amp; After</strong> Android uygulaması (<code>com.konapps.lineupcam</code>) kapsamında bilgileri nasıl işlediğini açıklar. Sorularınız için <a href="mailto:augokdemir@gmail.com">augokdemir@gmail.com</a> adresinden bize ulaşabilirsiniz.</p>
          <h2>2. Cihazınızda Yerel Olarak Saklanan Veriler</h2>
          <p>LineupCam giriş gerektirmeden %100 çevrimdışı çalışır. Tüm iş fotoğrafları ve dışa aktarımlar Android uygulamasına özel depolama alanında (kişisel galerinize karışmaması için <code>.nomedia</code> korumasıyla) tutulur:</p>
          <ul>
            <li><strong>İş ve Müşteri Kayıtları:</strong> Yerel SQLite veritabanında saklanan müşteri adları, iş adresleri, durumlar, zaman damgaları ve notlar.</li>
            <li><strong>Önce &amp; Sonra Fotoğrafları:</strong> Yalnızca cihazınızda yerel olarak saklanan çekimler ve küçük resimler — KonApps veya bulut sunucularına asla yüklenmez.</li>
            <li><strong>İşletme Profili:</strong> Dışa aktarılan PDF ve videolarda kullanılan şirket adı, telefon, e-posta, web sitesi ve isteğe bağlı şirket logosu.</li>
            <li><strong>Dışa Aktarılan Dosyalar:</strong> Cihazda yerel olarak üretilen PDF raporları, Bölünmüş JPG'ler ve MP4 videolar; yalnızca siz paylaş veya galeriye kaydet seçeneğini kullandığınızda cihazdan çıkar.</li>
          </ul>
          <h2>2a. İsteğe Bağlı Google Girişi &amp; Bulut Profil / İş Listesi Eşitleme</h2>
          <p>İsterseniz kurulumda veya Ayarlar'da Google hesabınızla giriş yaparak yeni telefona geçerken işletme profilinizi ve geçmiş iş listenizi koruyabilirsiniz:</p>
          <ul>
            <li><strong>Eşitlenen Veriler (Firebase Authentication &amp; Cloud Firestore):</strong> Google e-postanız/UID'niz, işletme profiliniz (şirket adı, telefon, e-posta, web sitesi ve sıkıştırılmış şirket logonuz) ve <strong>yalnızca metin tabanlı iş kayıtları</strong> (müşteri adı, adres, isteğe bağlı GPS, hizmet etiketi, notlar, durum ve tarihler).</li>
            <li><strong>ASLA Yüklenmeyen Veriler:</strong> Önce/Sonra iş fotoğraflarınız, küçük resimleriniz, PDF'leriniz, Bölünmüş JPG'leriniz ve 9:16 MP4 videolarınız hiçbir bulut sunucusuna yüklenmez.</li>
            <li><strong>Sağlayıcı Politikası:</strong> Bkz. <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">Firebase Gizlilik ve Güvenlik</a>.</li>
          </ul>
          <h2>3. İstediğimiz Cihaz İzinleri ve Nedenleri</h2>
          <table class="data-table">
            <thead><tr><th>İzin</th><th>Zorunlu mu?</th><th>Kullanım Amacı</th></tr></thead>
            <tbody>
              <tr><td><strong>Kamera</strong> (<code>CAMERA</code>)</td><td>Evet (çekim için)</td><td>Canlı kamera önizlemesi, Önce fotoğrafı üzerinde Hayalet hizalama ve çekim yapmak için yalnızca cihazda kullanılır.</td></tr>
              <tr><td><strong>Konum</strong> (<code>ACCESS_COARSE_LOCATION</code>, <code>ACCESS_FINE_LOCATION</code>)</td><td>İsteğe bağlı</td><td>İzin verirseniz fotoğraflara/PDF raporlarına GPS koordinatı eklemek ve çevrimiçiyken Android Geocoder ile adrese dönüştürmek için kullanılır.</td></tr>
              <tr><td><strong>İnternet</strong> (<code>INTERNET</code>)</td><td>Otomatik</td><td>İsteğe bağlı adres çözümleme, isteğe bağlı Google Girişi / Firebase eşitleme, Firebase Crashlytics çökme tanılama ve RevenueCat / Google Play abonelik doğrulama için kullanılır.</td></tr>
            </tbody>
          </table>
          <h2>4. Abonelikler ve Üçüncü Taraf Hizmetler</h2>
          <ul>
            <li><strong>Google Play Faturalandırma:</strong> Ödeme bilgileri yalnızca Google tarafından işlenir; KonApps kart bilgilerinizi asla görmez. Bkz. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Gizlilik Politikası</a>.</li>
            <li><strong>RevenueCat:</strong> Yalnızca Google Play Pro abonelik haklarını doğrulamak ve yeniden yüklemede geri getirmek için kullanılır. Bkz. <a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noopener noreferrer">RevenueCat Gizlilik Politikası</a>.</li>
            <li><strong>Firebase Crashlytics:</strong> Yalnızca beklenmedik çökmelerde kamera/video hatalarını gidermek için anonim çökme günlükleri toplar; reklam veya kullanıcı takibi için kullanılmaz ve 90 gün sonra otomatik silinir.</li>
          </ul>
          <h2>5. Yedeklemeler (SAF ZIP ve Android Otomatik Yedekleme)</h2>
          <p>Yedek ZIP dışa aktardığınızda dosya doğrudan cihazınız ile seçtiğiniz depolama alanı (Google Drive, OneDrive veya yerel depolama) arasında aktarılır — KonApps sunucularından asla geçmez.</p>
          <h2>6. Veri Saklama ve Silme</h2>
          <ul>
            <li><strong>Uygulama İçi Silme:</strong> İstediğiniz çekimi veya işi uygulama içinden anında silebilirsiniz.</li>
            <li><strong>Bulut Hesabını Silme:</strong> <strong>Ayarlar → Bulut Profil &amp; İş Listesi Senkronizasyonu → Bulut Hesabını ve Verileri Sil</strong> adımıyla anında silebilir veya <a href="./delete-account.html">Hesap Silme sayfasını</a> kullanabilirsiniz.</li>
          </ul>
          <h2>7. İletişim</h2>
          <p>Gizlilik ve veri talepleri için <strong>KonApps</strong> ile <a href="mailto:augokdemir@gmail.com">augokdemir@gmail.com</a> üzerinden iletişime geçebilirsiniz.</p>
        `,
      },
      es: {
        title: "Política de Privacidad — LineupCam por KonApps",
        eyebrow: "100% Sin Conexión · Cero Fotos en la Nube",
        h1: "Política de Privacidad",
        meta: 'App: <strong>LineupCam: Before &amp; After</strong> (<code>com.konapps.lineupcam</code>) · Desarrollador: <strong>KonApps</strong> · Fecha de vigencia: 14 de diciembre de 2026',
        body: `
          <div class="summary-box">
            <strong>Resumen Claro</strong>
            <p>LineupCam funciona 100% sin conexión. Tus fotos de trabajo, clientes, notas, PDFs, videos 9:16 y logo de empresa permanecen localmente en tu dispositivo Android. KonApps no opera servidores de fotos de usuarios, no vende tus datos y no muestra anuncios de terceros.</p>
          </div>
          <h2>1. Quiénes Somos</h2>
          <p>Esta Política de Privacidad explica cómo <strong>KonApps</strong> gestiona la información en la aplicación Android <strong>LineupCam: Before &amp; After</strong> (<code>com.konapps.lineupcam</code>). Para consultas, escríbenos a <a href="mailto:augokdemir@gmail.com">augokdemir@gmail.com</a>.</p>
          <h2>2. Datos Almacenados Localmente en Tu Dispositivo</h2>
          <p>LineupCam funciona sin inicio de sesión obligatorio. Todas las fotos y exportaciones permanecen dentro del almacenamiento privado de la app (protegido con <code>.nomedia</code> para no mezclarse con tu galería personal):</p>
          <ul>
            <li><strong>Registros de Trabajos y Clientes:</strong> Nombres, direcciones, estado, fechas y notas guardados en SQLite local.</li>
            <li><strong>Fotos de Antes y Después:</strong> Imágenes y miniaturas guardadas <strong>exclusivamente en tu teléfono</strong>, nunca subidas a la nube.</li>
            <li><strong>Perfil del Negocio:</strong> Nombre de empresa, teléfono, correo, sitio web y logo opcional usados en PDFs y videos.</li>
            <li><strong>Exportaciones:</strong> Informes PDF, JPG divididos y videos MP4 generados en tu dispositivo; solo salen cuando tú los compartes o guardas.</li>
          </ul>
          <h2>2a. Inicio con Google y Sincronización Opcional en la Nube</h2>
          <p>Opcionalmente puedes iniciar sesión con Google para conservar tu perfil e historial de trabajos al cambiar de teléfono:</p>
          <ul>
            <li><strong>Qué SÍ se sincroniza (Firebase Auth y Cloud Firestore):</strong> Tu correo/UID de Google, tu perfil comercial (incluyendo copia compacta del logo) y <strong>metadatos de texto de trabajos</strong> (cliente, dirección, GPS opcional, etiqueta de servicio, notas, estado y fechas).</li>
            <li><strong>Qué NUNCA se sube:</strong> Tus fotos Antes/Después, miniaturas, PDFs, JPG divididos y videos 9:16 MP4 <strong>nunca</strong> se suben a Firebase ni a ningún servidor.</li>
          </ul>
          <h2>3. Permisos del Dispositivo</h2>
          <table class="data-table">
            <thead><tr><th>Permiso</th><th>¿Obligatorio?</th><th>Cómo se Usa</th></tr></thead>
            <tbody>
              <tr><td><strong>Cámara</strong> (<code>CAMERA</code>)</td><td>Sí (para capturar)</td><td>Vista previa en vivo, superposición fantasma y captura de fotos exclusivamente en tu dispositivo.</td></tr>
              <tr><td><strong>Ubicación</strong> (<code>ACCESS_COARSE_LOCATION</code>, <code>ACCESS_FINE_LOCATION</code>)</td><td>Opcional</td><td>Solo si das permiso, para añadir coordenadas GPS a fotos/PDFs y resolver direcciones mediante Android Geocoder.</td></tr>
              <tr><td><strong>Internet</strong> (<code>INTERNET</code>)</td><td>Automático</td><td>Geocodificación opcional, sincronización opcional con Google/Firebase, diagnóstico de fallos con Firebase Crashlytics y validación de suscripciones en Google Play / RevenueCat.</td></tr>
            </tbody>
          </table>
          <h2>4. Suscripciones y Proveedores Externos</h2>
          <ul>
            <li><strong>Google Play Billing:</strong> Google gestiona todos los pagos; KonApps nunca ve tus tarjetas. Ver <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacidad de Google</a>.</li>
            <li><strong>RevenueCat:</strong> Usado únicamente para verificar y restaurar suscripciones de LineupCam Pro. Ver <a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noopener noreferrer">Privacidad de RevenueCat</a>.</li>
            <li><strong>Firebase Crashlytics:</strong> Recopila informes anónimos de fallos solo para corregir errores de cámara y video (expiran automáticamente a los 90 días).</li>
          </ul>
          <h2>5. Copias de Seguridad (ZIP SAF) y Eliminación de Datos</h2>
          <p>Los archivos ZIP de respaldo se transfieren directamente entre tu teléfono y tu proveedor elegido (Google Drive, OneDrive o almacenamiento local). Puedes eliminar tu cuenta opcional en la nube en cualquier momento desde <strong>Ajustes → Sincronización en Nube → Eliminar Cuenta y Datos</strong> o en la <a href="./delete-account.html">página de Eliminación de Cuenta</a>.</p>
          <h2>6. Contacto</h2>
          <p>Para preguntas o solicitudes de privacidad, escribe a <strong>KonApps</strong> en <a href="mailto:augokdemir@gmail.com">augokdemir@gmail.com</a>.</p>
        `,
      },
      de: {
        title: "Datenschutzerklärung — LineupCam von KonApps",
        eyebrow: "Offline-First · Keine Foto-Uploads in die Cloud",
        h1: "Datenschutzerklärung",
        meta: 'App: <strong>LineupCam: Before &amp; After</strong> (<code>com.konapps.lineupcam</code>) · Entwickler: <strong>KonApps</strong> · Stand: 14. Dezember 2026',
        body: `
          <div class="summary-box">
            <strong>Kurzfassung</strong>
            <p>LineupCam funktioniert zu 100% offline. Deine Arbeitsfotos, Kundennamen, Notizen, PDF-Berichte, 9:16-Videos und dein Firmenlogo bleiben lokal auf deinem Android-Gerät. KonApps betreibt keine Foto-Server, verkauft keine Daten und zeigt keine Werbung.</p>
          </div>
          <h2>1. Verantwortlicher</h2>
          <p>Diese Datenschutzerklärung erläutert, wie <strong>KonApps</strong> Daten in der Android-App <strong>LineupCam: Before &amp; After</strong> (<code>com.konapps.lineupcam</code>) verarbeitet. Kontakt: <a href="mailto:augokdemir@gmail.com">augokdemir@gmail.com</a>.</p>
          <h2>2. Lokal auf deinem Gerät gespeicherte Daten</h2>
          <p>LineupCam benötigt keinen Pflicht-Login. Alle Fotos bleiben im privaten App-Speicher (mit <code>.nomedia</code> geschützt, damit nichts in deiner privaten Galerie landet):</p>
          <ul>
            <li><strong>Auftrags- &amp; Kundendaten:</strong> Namen, Adressen, Status, Zeitstempel und Notizen in der lokalen SQLite-Datenbank.</li>
            <li><strong>Vorher- &amp; Nachher-Fotos:</strong> Ausschließlich lokal auf deinem Gerät gespeichert — niemals auf KonApps- oder Cloud-Servern.</li>
            <li><strong>Firmenprofil:</strong> Firmenname, Telefon, E-Mail, Website und optionales Logo für PDF- und Video-Branding.</li>
            <li><strong>Exporte:</strong> Lokal erstellte PDFs, Split-JPGs und MP4-Videos verlassen das Gerät nur, wenn du sie aktiv teilst oder speicherst.</li>
          </ul>
          <h2>2a. Optionaler Google-Login &amp; Cloud-Sync (Profil &amp; Auftragsliste)</h2>
          <p>Optional kannst du dich mit Google anmelden, damit Firmenprofil und Auftragsliste bei einem Gerätewechsel erhalten bleiben:</p>
          <ul>
            <li><strong>Synchronisiert (Firebase Auth &amp; Cloud Firestore):</strong> Google-E-Mail/UID, Firmenprofil inkl. kompaktem Logo sowie <strong>reine Text-Metadaten der Aufträge</strong> (Kunde, Adresse, optionales GPS, Gewerk, Notizen, Status, Zeitstempel).</li>
            <li><strong>NIEMALS hochgeladen:</strong> Vorher-/Nachher-Fotos, Vorschaubilder, PDFs, Split-JPGs und 9:16-MP4-Videos werden niemals in die Cloud hochgeladen.</li>
          </ul>
          <h2>3. Angeforderte Berechtigungen</h2>
          <table class="data-table">
            <thead><tr><th>Berechtigung</th><th>Erforderlich?</th><th>Verwendungszweck</th></tr></thead>
            <tbody>
              <tr><td><strong>Kamera</strong> (<code>CAMERA</code>)</td><td>Ja (für Aufnahmen)</td><td>Live-Sucher, Geister-Überlagerung und Fotoaufnahme ausschließlich auf dem Gerät.</td></tr>
              <tr><td><strong>Standort</strong> (<code>ACCESS_COARSE_LOCATION</code>, <code>ACCESS_FINE_LOCATION</code>)</td><td>Optional</td><td>Nur bei Freigabe für GPS-Stempel in PDFs und Adressauflösung per Android Geocoder.</td></tr>
              <tr><td><strong>Internet</strong> (<code>INTERNET</code>)</td><td>Automatisch</td><td>Optionale Adresssuche, optionaler Google-/Firebase-Sync, Absturzberichte via Firebase Crashlytics sowie Google Play-Abo-Prüfung via RevenueCat.</td></tr>
            </tbody>
          </table>
          <h2>4. Abonnements &amp; Drittanbieter</h2>
          <ul>
            <li><strong>Google Play Billing:</strong> Zahlungen werden ausschließlich von Google abgewickelt. Siehe <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Datenschutz</a>.</li>
            <li><strong>RevenueCat:</strong> Dient ausschließlich der Abo-Prüfung und Wiederherstellung. Siehe <a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noopener noreferrer">RevenueCat Datenschutz</a>.</li>
            <li><strong>Firebase Crashlytics:</strong> Erfasst anonyme Absturzprotokolle zur Fehlerbehebung (automatische Löschung nach 90 Tagen, kein Werbe-Tracking).</li>
          </ul>
          <h2>5. Backups &amp; Datenlöschung</h2>
          <p>Backup-ZIP-Dateien werden direkt zwischen deinem Gerät und deinem gewählten Speicher (z. B. Google Drive oder lokal) übertragen. Dein optionales Cloud-Konto kannst du jederzeit sofort in <strong>Einstellungen → Cloud-Sync → Cloud-Konto &amp; Daten löschen</strong> oder über unsere <a href="./delete-account.html">Konto-Löschseite</a> entfernen.</p>
          <h2>6. Kontakt</h2>
          <p>Bei Datenschutzfragen erreichst du <strong>KonApps</strong> unter <a href="mailto:augokdemir@gmail.com">augokdemir@gmail.com</a>.</p>
        `,
      },
    },

    terms: {
      en: {
        title: "Terms of Use — LineupCam by KonApps",
        eyebrow: "Legal",
        h1: "Terms of Use",
        meta: 'App: <strong>LineupCam: Before &amp; After</strong> (<code>com.konapps.lineupcam</code>) · Developer: <strong>KonApps</strong> · Effective Date: December 14, 2026',
        body: null,
      },
      tr: {
        title: "Kullanım Koşulları — LineupCam (KonApps)",
        eyebrow: "Yasal",
        h1: "Kullanım Koşulları",
        meta: 'Uygulama: <strong>LineupCam: Before &amp; After</strong> (<code>com.konapps.lineupcam</code>) · Geliştirici: <strong>KonApps</strong> · Yürürlük Tarihi: 14 Aralık 2026',
        body: `
          <h2>1. Koşulların Kabulü</h2>
          <p><strong>LineupCam: Before &amp; After</strong> uygulamasını indirerek veya kullanarak bu Kullanım Koşullarını ve <a href="./privacy.html">Gizlilik Politikamızı</a> kabul etmiş olursunuz.</p>
          <h2>2. Lisans</h2>
          <p><strong>KonApps</strong>, uygulamayı uyumlu Android cihazlarda kişisel veya ticari saha belgeleme amacıyla kullanmanız için sınırlı, devredilemez ve geri alınabilir bir lisans verir.</p>
          <h2>3. Ücretsiz Plan ve LineupCam Pro Abonelikleri</h2>
          <ul>
            <li><strong>Ücretsiz Plan:</strong> Her takvim ayında 3 iş ve her işte sınırsız Önce/Sonra çekimi içerir. Ücretsiz çıktılarda küçük bir <em>"Aligned with LineupCam"</em> filigranı bulunur.</li>
            <li><strong>LineupCam Pro:</strong> Google Play hesabınız üzerinden Haftalık, Aylık veya Yıllık otomatik yenilenen abonelik seçenekleriyle sunulur. Uygun yeni aboneler için Yıllık planda 14 günlük ücretsiz deneme bulunabilir.</li>
            <li><strong>Otomatik Yenileme &amp; İptal:</strong> Abonelikler dönem bitiminden en az 24 saat önce <strong>Google Play Store → Ödemeler ve abonelikler → Abonelikler</strong> bölümünden iptal edilmediği sürece otomatik yenilenir.</li>
            <li><strong>İadeler:</strong> Tüm satın alma ve iade talepleri Google Play kurallarına tabidir.</li>
          </ul>
          <h2>4. İçeriğiniz ve Yerel Yedekleme Sorumluluğu</h2>
          <p>LineupCam'de oluşturduğunuz tüm fotoğraf, logo, not, PDF ve videoların %100 mülkiyeti size aittir. Uygulama çevrimdışı çalıştığı için cihaz sıfırlama veya kaldırma öncesinde verilerinizi (ör. Yedek ZIP ile) yedeklemek sizin sorumluluğunuzdadır.</p>
          <h2>5. Kabul Edilebilir Kullanım</h2>
          <p>Özel mülkleri fotoğraflamadan veya Önce/Sonra görsellerini herkese açık paylaşmadan önce gerekli müşteri/mülk sahibi onaylarını almak kullanıcı sorumluluğundadır.</p>
          <h2>6. Sorumluluk Reddi</h2>
          <p>Uygulama "olduğu gibi" sunulur. Yürürlükteki yasaların izin verdiği ölçüde KonApps dolaylı veya veri kaybından doğan zararlardan sorumlu tutulamaz.</p>
          <h2>7. İletişim</h2>
          <p>Sorularınız için <strong>KonApps</strong>: <a href="mailto:augokdemir@gmail.com">augokdemir@gmail.com</a>.</p>
        `,
      },
      es: {
        title: "Términos de Uso — LineupCam por KonApps",
        eyebrow: "Legal",
        h1: "Términos de Uso",
        meta: 'App: <strong>LineupCam: Before &amp; After</strong> (<code>com.konapps.lineupcam</code>) · Desarrollador: <strong>KonApps</strong> · Fecha de vigencia: 14 de diciembre de 2026',
        body: `
          <h2>1. Aceptación de los Términos</h2>
          <p>Al descargar o usar <strong>LineupCam: Before &amp; After</strong>, aceptas estos Términos de Uso y nuestra <a href="./privacy.html">Política de Privacidad</a>.</p>
          <h2>2. Licencia</h2>
          <p><strong>KonApps</strong> te otorga una licencia limitada, no exclusiva, intransferible y revocable para usar la App en dispositivos Android compatibles para documentación personal o comercial.</p>
          <h2>3. Plan Gratis y Suscripciones LineupCam Pro</h2>
          <ul>
            <li><strong>Plan Gratis:</strong> Incluye hasta 3 trabajos por mes calendario con tomas Antes/Después ilimitadas por trabajo. Las exportaciones gratuitas incluyen una discreta marca <em>"Aligned with LineupCam"</em>.</li>
            <li><strong>LineupCam Pro:</strong> Disponible mediante suscripciones semanales, mensuales o anuales gestionadas a través de Google Play. Cuando aplique, el plan anual puede incluir una prueba gratuita de 14 días.</li>
            <li><strong>Renovación y Cancelación:</strong> Las suscripciones se renuevan automáticamente salvo cancelación al menos 24 horas antes en <strong>Google Play Store → Pagos y suscripciones → Suscripciones</strong>.</li>
            <li><strong>Reembolsos:</strong> Todas las compras y reembolsos se rigen por las políticas de Google Play.</li>
          </ul>
          <h2>4. Tu Contenido y Responsabilidad de Respaldo</h2>
          <p>Conservas el 100% de la propiedad de tus fotos, logos, notas, PDFs y videos. Al ser una app sin conexión, eres responsable de crear copias de seguridad (p. ej. Backup ZIP) antes de restablecer o desinstalar la app.</p>
          <h2>5. Uso Aceptable</h2>
          <p>Eres responsable de contar con el consentimiento necesario del cliente o propietario antes de fotografiar propiedades privadas o publicar contenido Antes/Después.</p>
          <h2>6. Limitación de Responsabilidad</h2>
          <p>La App se ofrece "tal cual". En la máxima medida permitida por la ley, KonApps no será responsable por daños indirectos o pérdida de datos locales.</p>
          <h2>7. Contacto</h2>
          <p>Consultas sobre estos Términos: <a href="mailto:augokdemir@gmail.com">augokdemir@gmail.com</a>.</p>
        `,
      },
      de: {
        title: "Nutzungsbedingungen — LineupCam von KonApps",
        eyebrow: "Rechtliches",
        h1: "Nutzungsbedingungen",
        meta: 'App: <strong>LineupCam: Before &amp; After</strong> (<code>com.konapps.lineupcam</code>) · Entwickler: <strong>KonApps</strong> · Stand: 14. Dezember 2026',
        body: `
          <h2>1. Geltung der Bedingungen</h2>
          <p>Mit dem Herunterladen oder Nutzen von <strong>LineupCam: Before &amp; After</strong> akzeptierst du diese Nutzungsbedingungen sowie unsere <a href="./privacy.html">Datenschutzerklärung</a>.</p>
          <h2>2. Lizenz</h2>
          <p><strong>KonApps</strong> gewährt dir eine begrenzte, nicht exklusive, nicht übertragbare und widerrufliche Lizenz zur privaten oder gewerblichen Nutzung der App auf kompatiblen Android-Geräten.</p>
          <h2>3. Gratis-Tarif &amp; LineupCam Pro Abonnements</h2>
          <ul>
            <li><strong>Gratis-Tarif:</strong> Enthält bis zu 3 Aufträge pro Kalendermonat mit unbegrenzten Vorher-/Nachher-Aufnahmen pro Auftrag. Gratis-Exporte enthalten ein dezentes <em>"Aligned with LineupCam"</em>-Wasserzeichen.</li>
            <li><strong>LineupCam Pro:</strong> Verfügbar als automatisch verlängerndes Wochen-, Monats- oder Jahresabo über Google Play (sofern angeboten inkl. 14-tägiger Testphase im Jahresabo).</li>
            <li><strong>Verlängerung &amp; Kündigung:</strong> Abos verlängern sich automatisch, wenn sie nicht mindestens 24 Stunden vor Ablauf unter <strong>Google Play Store → Zahlungen &amp; Abos → Abos</strong> gekündigt werden.</li>
            <li><strong>Erstattungen:</strong> Käufe und Erstattungen richten sich nach den Google Play-Richtlinien.</li>
          </ul>
          <h2>4. Deine Inhalte &amp; lokale Backup-Pflicht</h2>
          <p>Du behältst 100% Eigentum an allen Fotos, Logos, Notizen, PDFs und Videos. Da LineupCam offline arbeitet, bist du selbst dafür verantwortlich, vor Gerätewechsel oder Deinstallation ein Backup (z. B. Backup-ZIP) anzulegen.</p>
          <h2>5. Zulässige Nutzung</h2>
          <p>Du bist selbst dafür verantwortlich, erforderliche Einwilligungen von Kunden oder Eigentümern einzuholen, bevor du privates Eigentum fotografierst oder Vorher-/Nachher-Aufnahmen veröffentlichst.</p>
          <h2>6. Haftungsausschluss</h2>
          <p>Die App wird "wie besehen" bereitgestellt. Soweit gesetzlich zulässig, haftet KonApps nicht für mittelbare Schäden oder lokalen Datenverlust.</p>
          <h2>7. Kontakt</h2>
          <p>Fragen zu diesen Bedingungen: <a href="mailto:augokdemir@gmail.com">augokdemir@gmail.com</a>.</p>
        `,
      },
    },

    deleteAccount: {
      en: {
        title: "Delete Cloud Account & Data — LineupCam by KonApps",
        eyebrow: "Account & Data Deletion",
        h1: "Delete Your Cloud Sync Account",
        meta: 'App: <strong>LineupCam: Before &amp; After</strong> (<code>com.konapps.lineupcam</code>) · Developer: <strong>KonApps</strong>',
        body: null,
      },
      tr: {
        title: "Bulut Hesabını ve Verileri Sil — LineupCam (KonApps)",
        eyebrow: "Hesap ve Veri Silme",
        h1: "Bulut Eşitleme Hesabınızı Silin",
        meta: 'Uygulama: <strong>LineupCam: Before &amp; After</strong> (<code>com.konapps.lineupcam</code>) · Geliştirici: <strong>KonApps</strong>',
        body: `
          <div class="summary-box">
            <strong>Uygulama İçinden Anında Silme (En Hızlı)</strong>
            <p>İsteğe bağlı Google Girişi hesabınızı ve eşitlenen tüm bulut verilerinizi destekle iletişime geçmeden doğrudan LineupCam içinden anında kalıcı olarak silebilirsiniz.</p>
          </div>
          <h2>Seçenek 1: LineupCam İçinden Anında Silin</h2>
          <ol>
            <li>Android cihazınızda <strong>LineupCam</strong> uygulamasını açın.</li>
            <li>Ana ekranın sağ üstündeki <strong>Ayarlar</strong> ikonuna dokunun.</li>
            <li><strong>Bulut Profil &amp; İş Listesi Senkronizasyonu</strong> altında <strong>Bulut Hesabını ve Verileri Sil</strong> seçeneğine dokunun.</li>
            <li>Onaylayın. Tüm bulut kayıtları ve Firebase Authentication hesabınız anında kalıcı olarak silinir.</li>
          </ol>
          <h2>Seçenek 2: E-posta ile Silme Talebi (Uygulamayı Kaldırdıysanız)</h2>
          <p>LineupCam artık cihazınızda yüklü değilse, giriş yaptığınız Google e-posta adresinden bize yazın:</p>
          <div class="cta-row" style="margin-top: 14px; margin-bottom: 20px;">
            <a class="btn btn-dark" href="mailto:augokdemir@gmail.com?subject=LineupCam%20Cloud%20Account%20Deletion%20Request">Silme Talebi Gönder (augokdemir@gmail.com)</a>
          </div>
          <p>E-posta taleplerini en geç <strong>7 gün</strong> içinde tamamlayıp yanıtla onaylıyoruz.</p>
          <h2>Hangi Veriler Silinir, Hangileri Cihazda Kalır?</h2>
          <table class="data-table">
            <thead><tr><th>Veri Türü</th><th>Bulutta mı?</th><th>Hesap Silindiğinde Ne Olur?</th></tr></thead>
            <tbody>
              <tr><td><strong>Google Giriş Hesabı (Firebase Auth)</strong></td><td>Evet (isteğe bağlı)</td><td>Anında kalıcı olarak silinir (0 gün saklama).</td></tr>
              <tr><td><strong>İşletme Profili &amp; Sıkıştırılmış Logo</strong></td><td>Evet (Cloud Firestore)</td><td>Cloud Firestore'dan anında kalıcı olarak silinir.</td></tr>
              <tr><td><strong>Metin Tabanlı İş Geçmişi</strong></td><td>Evet (Cloud Firestore)</td><td>Cloud Firestore'dan anında kalıcı olarak silinir.</td></tr>
              <tr><td><strong>Önce/Sonra İş Fotoğrafları, PDF &amp; MP4 Videolar</strong></td><td><strong>Hayır — asla yüklenmez</strong></td><td>Yalnızca cihazınızda saklanır; yerel olarak silmek için uygulamadan silin veya uygulamayı kaldırın.</td></tr>
              <tr><td><strong>Çökme Günlükleri (Firebase Crashlytics)</strong></td><td>Yalnızca anonim teknik kayıt</td><td>Google Firebase tarafından 90 gün sonra otomatik silinir.</td></tr>
            </tbody>
          </table>
        `,
      },
      es: {
        title: "Eliminar Cuenta y Datos en Nube — LineupCam por KonApps",
        eyebrow: "Eliminación de Cuenta y Datos",
        h1: "Elimina Tu Cuenta de Sincronización en Nube",
        meta: 'App: <strong>LineupCam: Before &amp; After</strong> (<code>com.konapps.lineupcam</code>) · Desarrollador: <strong>KonApps</strong>',
        body: `
          <div class="summary-box">
            <strong>Eliminación Instantánea en la App (Más Rápido)</strong>
            <p>Puedes eliminar permanentemente tu cuenta opcional de Google y todos los datos sincronizados en la nube al instante desde LineupCam, sin contactar soporte.</p>
          </div>
          <h2>Opción 1: Eliminar al Instante en LineupCam</h2>
          <ol>
            <li>Abre <strong>LineupCam</strong> en tu dispositivo Android.</li>
            <li>Toca el ícono de <strong>Ajustes</strong> en la esquina superior derecha.</li>
            <li>En <strong>Sincronización en Nube</strong>, toca <strong>Eliminar Cuenta y Datos en Nube</strong>.</li>
            <li>Confirma. Todos tus registros en Firestore y tu cuenta de Firebase Auth se eliminan de inmediato.</li>
          </ol>
          <h2>Opción 2: Solicitar por Correo (Si Desinstalaste la App)</h2>
          <p>Si ya no tienes LineupCam instalado, escríbenos desde el correo de Google con el que iniciaste sesión:</p>
          <div class="cta-row" style="margin-top: 14px; margin-bottom: 20px;">
            <a class="btn btn-dark" href="mailto:augokdemir@gmail.com?subject=LineupCam%20Cloud%20Account%20Deletion%20Request">Enviar Solicitud (augokdemir@gmail.com)</a>
          </div>
          <p>Completamos y confirmamos las solicitudes por correo en un plazo máximo de <strong>7 días</strong>.</p>
          <h2>Qué Se Elimina vs. Qué Permanece Local</h2>
          <table class="data-table">
            <thead><tr><th>Tipo de Dato</th><th>¿En la Nube?</th><th>Qué Sucede al Eliminar</th></tr></thead>
            <tbody>
              <tr><td><strong>Cuenta Google (Firebase Auth)</strong></td><td>Sí (si activaste sync)</td><td>Eliminada permanentemente de inmediato (0 días de retención).</td></tr>
              <tr><td><strong>Perfil del Negocio y Logo</strong></td><td>Sí (Cloud Firestore)</td><td>Eliminado permanentemente de Cloud Firestore de inmediato.</td></tr>
              <tr><td><strong>Historial de Trabajos (Solo Texto)</strong></td><td>Sí (Cloud Firestore)</td><td>Eliminado permanentemente de Cloud Firestore de inmediato.</td></tr>
              <tr><td><strong>Fotos Antes/Después, PDFs y Videos MP4</strong></td><td><strong>No — nunca se suben</strong></td><td>Permanecen solo en tu teléfono. Bórralos en la app o desinstala LineupCam.</td></tr>
              <tr><td><strong>Registros de Fallos (Crashlytics)</strong></td><td>Solo logs técnicos anónimos</td><td>Firebase los elimina automáticamente tras 90 días.</td></tr>
            </tbody>
          </table>
        `,
      },
      de: {
        title: "Cloud-Konto & Daten löschen — LineupCam von KonApps",
        eyebrow: "Konto- & Datenlöschung",
        h1: "Cloud-Sync-Konto dauerhaft löschen",
        meta: 'App: <strong>LineupCam: Before &amp; After</strong> (<code>com.konapps.lineupcam</code>) · Entwickler: <strong>KonApps</strong>',
        body: `
          <div class="summary-box">
            <strong>Sofortige Löschung in der App (Am schnellsten)</strong>
            <p>Du kannst dein optionales Google-Sync-Konto sowie alle synchronisierten Cloud-Daten sofort und dauerhaft direkt in LineupCam löschen.</p>
          </div>
          <h2>Option 1: Sofort in LineupCam löschen</h2>
          <ol>
            <li>Öffne <strong>LineupCam</strong> auf deinem Android-Gerät.</li>
            <li>Tippe oben rechts auf das <strong>Einstellungen</strong>-Symbol.</li>
            <li>Tippe unter <strong>Cloud-Sync</strong> auf <strong>Cloud-Konto &amp; Daten löschen</strong>.</li>
            <li>Bestätige die Löschung. Alle Firestore-Daten und dein Firebase-Konto werden sofort dauerhaft entfernt.</li>
          </ol>
          <h2>Option 2: Löschung per E-Mail anfordern (nach Deinstallation)</h2>
          <p>Falls LineupCam bereits deinstalliert ist, schreib uns von der Google-Adresse, mit der du angemeldet warst:</p>
          <div class="cta-row" style="margin-top: 14px; margin-bottom: 20px;">
            <a class="btn btn-dark" href="mailto:augokdemir@gmail.com?subject=LineupCam%20Cloud%20Account%20Deletion%20Request">Löschantrag senden (augokdemir@gmail.com)</a>
          </div>
          <p>Wir bearbeiten E-Mail-Anfragen innerhalb von maximal <strong>7 Tagen</strong> und bestätigen per Antwort-E-Mail.</p>
          <h2>Welche Daten werden gelöscht vs. lokal behalten?</h2>
          <table class="data-table">
            <thead><tr><th>Datentyp</th><th>In der Cloud?</th><th>Was passiert bei Löschung?</th></tr></thead>
            <tbody>
              <tr><td><strong>Google-Konto (Firebase Auth)</strong></td><td>Ja (nur bei Opt-in)</td><td>Sofort dauerhaft gelöscht (0 Tage Aufbewahrung).</td></tr>
              <tr><td><strong>Firmenprofil &amp; Logo</strong></td><td>Ja (Cloud Firestore)</td><td>Sofort dauerhaft aus Cloud Firestore gelöscht.</td></tr>
              <tr><td><strong>Text-Auftragsliste</strong></td><td>Ja (Cloud Firestore)</td><td>Sofort dauerhaft aus Cloud Firestore gelöscht.</td></tr>
              <tr><td><strong>Vorher-/Nachher-Fotos, PDFs &amp; MP4-Videos</strong></td><td><strong>Nein — nie hochgeladen</strong></td><td>Bleiben rein lokal auf deinem Gerät. In der App löschen oder App deinstallieren.</td></tr>
              <tr><td><strong>Absturzberichte (Crashlytics)</strong></td><td>Nur anonyme Fehlerlogs</td><td>Werden von Firebase automatisch nach 90 Tagen gelöscht.</td></tr>
            </tbody>
          </table>
        `,
      },
    },
  };

  let defaultEnBodyHtml = null;

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = (params.get("lang") || "").toLowerCase().slice(0, 2);
    if (SUPPORTED.includes(fromQuery)) return fromQuery;

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch (_) {}

    const nav = (navigator.language || "en").toLowerCase().slice(0, 2);
    return SUPPORTED.includes(nav) ? nav : "en";
  }

  function applyLang(lang) {
    if (!SUPPORTED.includes(lang)) lang = "en";
    const pageKey = document.body.dataset.page || "home";
    const shared = SHARED[lang];
    const page = PAGES[pageKey] && PAGES[pageKey][lang];
    if (!page) return;

    document.documentElement.lang = lang;
    if (page.title) document.title = page.title;

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}

    document.querySelectorAll("[data-shared]").forEach((el) => {
      const k = el.dataset.shared;
      if (shared[k] != null) el.textContent = shared[k];
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (page[k] != null) el.textContent = page[k];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.dataset.i18nHtml;
      if (page[k] != null) el.innerHTML = page[k];
    });

    const legalEl = document.getElementById("legal-body");
    if (legalEl) {
      if (defaultEnBodyHtml === null) {
        defaultEnBodyHtml = legalEl.innerHTML;
      }
      legalEl.innerHTML = page.body === null ? defaultEnBodyHtml : page.body;
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.lang;
        applyLang(next);
        try {
          const url = new URL(window.location.href);
          url.searchParams.set("lang", next);
          window.history.replaceState({}, "", url.toString());
        } catch (_) {}
      });
    });
    applyLang(detectInitialLang());
  });
})();
