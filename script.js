const bolumler = document.querySelectorAll('.ortaya-cik');

const gorunurlukGozlemcisi = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('gorundu');
        gorunurlukGozlemcisi.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

bolumler.forEach((bolum) => {
  gorunurlukGozlemcisi.observe(bolum);
});

function olayKaydet(olayAdi) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', olayAdi, { sayfa: 'ana_sayfa' });
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: olayAdi, sayfa: 'ana_sayfa' });
  }
}

const menuDugme = document.getElementById('menu-dugme');
const mobilMenu = document.getElementById('mobil-menu');
const menuArka = document.getElementById('menu-arka');

function menuKapat() {
  document.body.classList.remove('menu-acik');
  if (menuDugme) {
    menuDugme.setAttribute('aria-expanded', 'false');
  }
  if (menuArka) {
    menuArka.hidden = true;
  }
}

if (menuDugme && mobilMenu && menuArka) {
  menuDugme.addEventListener('click', () => {
    const acik = document.body.classList.toggle('menu-acik');
    menuDugme.setAttribute('aria-expanded', acik ? 'true' : 'false');
    menuArka.hidden = !acik;
  });

  menuArka.addEventListener('click', menuKapat);

  mobilMenu.querySelectorAll('a').forEach((baglanti) => {
    baglanti.addEventListener('click', menuKapat);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      menuKapat();
    }
  });
}

document.querySelectorAll('a[href*="wa.me"]').forEach((baglanti) => {
  baglanti.addEventListener('click', () => olayKaydet('whatsapp_tiklandi'));
});

document.querySelectorAll('a[href*="instagram.com"]').forEach((baglanti) => {
  baglanti.addEventListener('click', () => olayKaydet('instagram_tiklandi'));
});

const form = document.querySelector('.form');
const yonlendirmeKutusu = document.getElementById('form-yonlendirme');
const hazirMesajAlani = document.getElementById('hazir-mesaj');
const mesajKopyala = document.getElementById('mesaj-kopyala');
const whatsappAc = document.getElementById('whatsapp-ac');

async function panoyaKopyala(metin) {
  try {
    await navigator.clipboard.writeText(metin);
    alert('Mesaj panoya kopyalandı.');
  } catch {
    alert('Kopyalama başarısız oldu. Mesajı manuel olarak seçebilirsin.');
  }
}

if (mesajKopyala && hazirMesajAlani) {
  mesajKopyala.addEventListener('click', () => {
    panoyaKopyala(hazirMesajAlani.value);
    olayKaydet('mesaj_kopyalandi');
  });
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const ad = document.getElementById('ad')?.value.trim();
    const isletme = document.getElementById('is')?.value.trim();
    const mesaj = document.getElementById('mesaj')?.value.trim();
    const onay = document.getElementById('onay');

    if (!ad || !isletme || !mesaj) {
      alert('Lütfen tüm alanları doldurun.');
      return;
    }

    if (onay && !onay.checked) {
      alert('Devam etmek için KVKK onayını işaretleyin.');
      return;
    }

    const icerik = `Merhaba HalitKorkmaz, ben ${ad}. ${isletme} için bir web sitesi istiyorum. Kısa not: ${mesaj}`;
    const url = `https://wa.me/905546073873?text=${encodeURIComponent(icerik)}`;

    if (hazirMesajAlani) {
      hazirMesajAlani.value = icerik;
    }
    if (whatsappAc) {
      whatsappAc.href = url;
    }

    const yeniPencere = window.open(url, '_blank', 'noopener,noreferrer');
    olayKaydet('form_gonderildi');

    if (!yeniPencere && yonlendirmeKutusu) {
      yonlendirmeKutusu.hidden = false;
      return;
    }

    if (yonlendirmeKutusu) {
      yonlendirmeKutusu.hidden = true;
    }
    form.reset();
  });
}
