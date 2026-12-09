(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  const lessons = {
    sensor: {
      tag: "MODUL 01 · SENSOR",
      title: "Sensor dan pengukuran jarak",
      body: `<p><b>Sensor</b> adalah elemen atau perangkat yang mendeteksi perubahan suatu besaran fisik, kimia, atau biologis dan menghasilkan respons yang dapat dibaca oleh sistem. Sensor menjadi antarmuka antara lingkungan dan sistem elektronika.</p><h4>Fungsi dan klasifikasi</h4><p>Sensor digunakan untuk mengukur, memantau, dan memberi umpan balik. Berdasarkan besaran yang dideteksi terdapat sensor suhu, cahaya, tekanan, posisi, kelembapan, gas, dan jarak. Berdasarkan prinsipnya dapat berupa resistif, kapasitif, induktif, optik, piezoelektrik, atau ultrasonik.</p><h4>Contoh: HC-SR04</h4><p>HC-SR04 merupakan modul pengukur jarak ultrasonik. Pin TRIG menerima pulsa pemicu (umumnya 10 μs), kemudian pemancar mengirim gelombang sekitar 40 kHz. Gelombang dipantulkan objek dan diterima bagian ECHO. Mikrokontroler mengukur durasi pulsa ECHO.</p><p><b>Jarak = (durasi × cepat rambat suara) / 2.</b> Pembagian dua diperlukan karena gelombang menempuh perjalanan pergi dan kembali. Dalam kondisi ideal modul sering digunakan pada kisaran sekitar 2–400 cm, namun hasil nyata dipengaruhi bentuk objek, sudut, suhu, dan lingkungan.</p><h4>Penerapan</h4><ul><li>Pengukur jarak dan tinggi permukaan.</li><li>Robot penghindar rintangan.</li><li>Sistem parkir dan pengukur level tangki.</li></ul><h4>Diagram blok sederhana</h4><p>Objek → gelombang pantul → HC-SR04 → pulsa ECHO → mikrokontroler → nilai jarak.</p>`
    },
    transduser: {
      tag: "MODUL 02 · TRANSDUSER",
      title: "Transduser dan konversi besaran",
      body: `<p><b>Transduser</b> adalah perangkat yang mengubah energi atau besaran dari satu bentuk ke bentuk lain. Dalam sistem instrumentasi, transduser menghubungkan besaran lingkungan dengan sinyal yang dapat diproses.</p><h4>Jenis transduser</h4><p>Transduser input (sensor) mengubah besaran nonlistrik menjadi sinyal listrik, misalnya mikrofon, termistor, LDR, dan sensor gas. Transduser output mengubah sinyal listrik menjadi bentuk energi lain, misalnya speaker, lampu, dan motor.</p><h4>Contoh: modul MQ-2</h4><p>MQ-2 adalah sensor gas semikonduktor yang peka terhadap sejumlah gas mudah terbakar dan asap. Elemen sensitif berbahan SnO₂ memiliki resistansi yang berubah ketika terpapar gas. Rangkaian pembagi tegangan mengubah perubahan resistansi menjadi perubahan tegangan keluaran yang dapat dibaca rangkaian analog.</p><p>Modul umumnya memiliki pin VCC, GND, AO (keluaran analog), dan DO (keluaran digital dari komparator pada modul tertentu). Sensor membutuhkan pemanasan dan kalibrasi sesuai datasheet serta lingkungan penggunaan.</p><h4>Alur konversi</h4><p>Konsentrasi gas → perubahan karakteristik elemen sensitif → perubahan resistansi → perubahan tegangan → ADC mikrokontroler → data.</p><h4>Penerapan dan batasan</h4><p>MQ-2 digunakan untuk demonstrasi deteksi gas/asap dan prototipe. Pembacaan mentah tidak otomatis sama dengan ppm. Pengukuran konsentrasi memerlukan kalibrasi, kurva karakteristik, kondisi uji terkontrol, dan kompensasi lingkungan. Modul edukatif bukan pengganti detektor keselamatan tersertifikasi.</p>`
    },
    aktuator: {
      tag: "MODUL 03 · AKTUATOR",
      title: "Aktuator dan kendali gerak",
      body: `<p><b>Aktuator</b> adalah perangkat yang mengubah sinyal kendali menjadi aksi fisik, misalnya gerakan, gaya, aliran, atau perubahan posisi. Aktuator merupakan elemen keluaran dalam sistem kendali.</p><h4>Jenis aktuator</h4><ul><li>Elektrik: motor DC, motor servo, motor stepper, solenoid.</li><li>Pneumatik: silinder dan katup yang menggunakan udara bertekanan.</li><li>Hidrolik: aktuator berbasis fluida bertekanan.</li><li>Termal dan piezoelektrik: menghasilkan perubahan gerak akibat panas atau tegangan listrik.</li></ul><h4>Contoh: servo SG90</h4><p>SG90 adalah mikro servo posisi yang terdiri dari motor DC, rangkaian kendali, roda gigi reduksi, dan potensiometer umpan balik. Rangkaian internal membandingkan posisi aktual dengan perintah, kemudian menggerakkan motor untuk mengurangi selisih posisi.</p><p>Perintah posisi umumnya dikirim sebagai pulsa PWM berulang. Lebar pulsa menentukan sudut target. Rentang nominal sering disebut sekitar 0–180°, tetapi rentang pulsa dan sudut aktual bergantung varian dan pabrikan. Jangan memaksa servo melewati batas mekanis.</p><h4>Penerapan</h4><p>Servo digunakan pada robotika, kemudi model, mekanisme pengarah, dan palang parkir otomatis. Pastikan catu daya mampu memasok arus motor dan ground sistem kendali tersambung bersama.</p>`
    }
  };

  let completed = new Set();

  function setButtonLabel(btn, text) {
    const lbl = btn.querySelector(".btn-label");
    if (lbl) lbl.textContent = text;
    else btn.textContent = text;
  }

  function updateProgress() {
    const pct = Math.round((completed.size / 3) * 100);
    const pText = $("#progressText");
    const pBar = $("#progressBar");
    const sText = $("#sidebarProgressText");
    const sBar = $("#sidebarProgressBar");
    if (pText) pText.textContent = `Progres ${pct}%`;
    if (pBar) pBar.style.width = pct + "%";
    if (sText) sText.textContent = `${pct}%`;
    if (sBar) sBar.style.width = pct + "%";
  }

  function openLesson(key) {
    const l = lessons[key];
    if (!l) return;
    $("#lessonTag").textContent = l.tag;
    $("#lessonTitle").textContent = l.title;
    $("#lessonContent").innerHTML = l.body;
    $("#lessonPanel").hidden = false;
    $("#lessonPanel").scrollIntoView({ behavior: "smooth", block: "start" });
    const completeBtn = $("#completeLesson");
    completeBtn.dataset.key = key;
    setButtonLabel(completeBtn, completed.has(key) ? "Selesai" : "Tandai selesai");
    completeBtn.classList.toggle("is-done", completed.has(key));
  }

  $$("[data-open]").forEach(b => b.addEventListener("click", () => openLesson(b.dataset.open)));

  $$("[data-jump-lesson]").forEach(b => {
    b.addEventListener("click", () => {
      const key = b.dataset.jumpLesson;
      showPage("materi");
      setTimeout(() => openLesson(key), 60);
    });
  });

  $("#closeLesson").addEventListener("click", () => {
    $("#lessonPanel").hidden = true;
  });

  $("#completeLesson").addEventListener("click", e => {
    const btn = e.currentTarget;
    completed.add(btn.dataset.key);
    updateProgress();
    setButtonLabel(btn, "Selesai");
    btn.classList.add("is-done");
  });

  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");

  function setMenuOpen(open) {
    mainNav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  menuToggle.addEventListener("click", e => {
    e.stopPropagation();
    setMenuOpen(!mainNav.classList.contains("open"));
  });

  document.addEventListener("click", e => {
    if (mainNav.classList.contains("open") && !e.target.closest(".topbar")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && mainNav.classList.contains("open")) {
      setMenuOpen(false);
    }
  });

  /* ===== Progres gulir + animasi muncul ===== */
  const bar = $("#scrollbar");
  if (bar) {
    const upd = () => {
      const h = document.documentElement;
      const m = h.scrollHeight - h.clientHeight;
      bar.style.width = (m > 0 ? (h.scrollTop / m) * 100 : 0) + "%";
    };
    addEventListener("scroll", upd, { passive: true });
    upd();
  }

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let io = null;
  if (!reduce && "IntersectionObserver" in window) {
    const items = $$(".section-heading,.module-card,.video-card,.guide-panel,.guide-item,.embedded-app-card,.game-shell,.ar-layout,.quiz-wrap,.note-box,.dash-card,.profile-card");
    io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      io.unobserve(el);
      el.classList.add("in");
      setTimeout(() => el.classList.remove("reveal", "in"), 800);
    }), { threshold: 0.02, rootMargin: "0px 0px -2% 0px" });
    items.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 4) * 60 + "ms";
      io.observe(el);
    });
  }

  /* ===== Navigasi satu halaman ===== */
  const pages = $$("[data-page]");
  const names = ["home", "profil", "materi", "simulasi", "game", "ar", "media", "kuis"];

  function showPage(name, push) {
    const jumpGuide = name === "petunjuk";
    if (jumpGuide || !names.includes(name)) name = "home";
    pages.forEach(el => {
      el.hidden = el.dataset.page !== name;
    });
    $$(".nav-link").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + name));
    document.body.dataset.page = name;
    if (push !== false && location.hash !== "#" + name) {
      try { location.hash = name; } catch (e) {}
    }
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event("scroll"));
    // Ensure visible items in newly opened page animate in cleanly
    if (io) {
      pages.filter(p => !p.hidden).forEach(p => {
        p.querySelectorAll(".reveal").forEach(el => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 1.15) {
            io.unobserve(el);
            el.classList.add("in");
            setTimeout(() => el.classList.remove("reveal", "in"), 800);
          }
        });
      });
    }
  }

  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (!names.includes(id) && id !== "petunjuk") return;
    e.preventDefault();
    setMenuOpen(false);
    showPage(id);
  });

  window.addEventListener("hashchange", () => {
    const n = location.hash.slice(1);
    if (n !== document.body.dataset.page) showPage(n, false);
  });

  showPage(location.hash.slice(1) || "home", false);
  updateProgress();

  window.ELAB = { openLesson, markProgress: updateProgress };
})();
