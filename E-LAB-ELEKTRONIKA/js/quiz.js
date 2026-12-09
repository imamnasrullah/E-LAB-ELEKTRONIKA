(() => {
  const questions = [
    { q: "Apa fungsi utama sensor dalam sistem elektronika?", o: ["Menghasilkan gerakan mekanis", "Mendeteksi perubahan besaran lingkungan", "Menyimpan energi listrik", "Menguatkan semua sinyal"], a: 1, e: "Sensor mendeteksi besaran fisik/kimia dan menghasilkan respons yang dapat dibaca sistem." },
    { q: "Prinsip pengukuran jarak pada HC-SR04 menggunakan...", o: ["Efek Hall", "Induksi elektromagnetik", "Pantulan gelombang ultrasonik", "Perubahan resistansi cahaya"], a: 2, e: "HC-SR04 mengukur waktu tempuh gelombang ultrasonik yang dipantulkan objek." },
    { q: "Mengapa durasi perjalanan gelombang HC-SR04 dibagi dua?", o: ["Karena ada dua pin", "Gelombang menempuh perjalanan pergi dan kembali", "Agar nilai menjadi tegangan", "Untuk menghilangkan noise"], a: 1, e: "Waktu yang diukur mencakup perjalanan dari sensor ke objek dan kembali ke sensor." },
    { q: "Transduser input mengubah...", o: ["Sinyal listrik menjadi gerak", "Besaran nonlistrik menjadi sinyal listrik", "Energi mekanik menjadi cahaya saja", "Tegangan menjadi suara saja"], a: 1, e: "Transduser input mengubah besaran seperti suhu, tekanan, atau gas menjadi sinyal listrik." },
    { q: "Material sensitif utama yang umum digunakan pada MQ-2 adalah...", o: ["Tembaga", "Silikon murni", "Timah dioksida (SnO₂)", "Aluminium"], a: 2, e: "MQ-2 menggunakan elemen semikonduktor berbasis SnO₂ yang resistansinya berubah saat terpapar gas." },
    { q: "Mengapa pembacaan analog MQ-2 tidak langsung dapat dianggap sebagai ppm?", o: ["Karena sensor tidak memiliki pin", "Diperlukan kalibrasi dan karakterisasi", "Karena sinyal selalu digital", "Karena gas tidak memiliki konsentrasi"], a: 1, e: "Konversi ke ppm memerlukan kalibrasi, kurva karakteristik, kondisi uji, dan kompensasi lingkungan." },
    { q: "Manakah contoh transduser output?", o: ["LDR", "Termistor", "Mikrofon", "Speaker"], a: 3, e: "Speaker mengubah sinyal listrik menjadi energi akustik." },
    { q: "Motor servo SG90 umumnya digunakan untuk mengendalikan...", o: ["Posisi sudut poros", "Kadar oksigen", "Intensitas cahaya", "Jarak ultrasonik"], a: 0, e: "Servo posisi menggerakkan poros menuju sudut target berdasarkan sinyal kendali." },
    { q: "Sinyal kendali posisi yang umum digunakan pada servo hobi adalah...", o: ["PWM", "UART saja", "I²C saja", "Gelombang ultrasonik"], a: 0, e: "Servo hobi umumnya membaca lebar pulsa pada sinyal kendali berulang." },
    { q: "Dalam simulasi palang parkir, apa yang terjadi saat kendaraan terdeteksi pada jarak ≤ 50 cm?", o: ["Sensor dimatikan", "Palang membuka oleh perintah servo", "MQ-2 aktif", "Nilai jarak menjadi nol"], a: 1, e: "Ketika jarak berada pada ambang deteksi, sistem memberi perintah kepada servo untuk membuka palang." }
  ];

  let index = 0, answers = Array(questions.length).fill(null), finished = false;
  const $ = s => document.querySelector(s);

  function setNextLabel(text) {
    const lbl = $("#quizNext .btn-label");
    if (lbl) lbl.textContent = text;
    else $("#quizNext").textContent = text;
  }

  function render() {
    const q = questions[index];
    $("#quizCounter").textContent = `Pertanyaan ${index + 1} dari ${questions.length}`;
    $("#quizProgress").style.width = (((index + 1) / questions.length) * 100) + "%";
    $("#quizQuestion").textContent = q.q;
    $("#quizOptions").innerHTML = "";
    $("#quizFeedback").hidden = true;
    $("#quizNext").disabled = true;
    setNextLabel(index === questions.length - 1 ? "Lihat hasil" : "Berikutnya");

    q.o.forEach((opt, i) => {
      const b = document.createElement("button");
      b.className = "quiz-option";
      b.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + i)}</span><span>${opt}</span>`;
      b.addEventListener("click", () => select(i));
      $("#quizOptions").appendChild(b);
    });
  }

  function select(i) {
    if (answers[index] !== null || finished) return;
    answers[index] = i;
    const q = questions[index];
    [...$("#quizOptions").children].forEach((b, n) => {
      b.disabled = true;
      if (n === q.a) b.classList.add("correct");
      if (n === i && i !== q.a) b.classList.add("wrong");
      if (n === i) b.classList.add("selected");
    });
    $("#quizFeedback").hidden = false;
    $("#quizFeedback").innerHTML = `<b>${i === q.a ? "Benar!" : "Belum tepat."}</b> ${q.e}`;
    $("#quizNext").disabled = false;
  }

  $("#quizNext").addEventListener("click", () => {
    if (answers[index] === null) return;
    if (index < questions.length - 1) {
      index++;
      render();
    } else {
      showResult();
    }
  });

  function showResult() {
    finished = true;
    const score = answers.reduce((s, a, i) => s + (a === questions[i].a ? 1 : 0), 0);
    $("#quizQuestion").hidden = true;
    $("#quizOptions").hidden = true;
    $("#quizFeedback").hidden = true;
    $("#quizNext").hidden = true;
    $("#quizRestart").hidden = false;
    $("#quizCounter").textContent = "Evaluasi selesai";
    $("#quizResult").hidden = false;
    $("#quizResult").innerHTML = `
      <span class="tag">HASIL EVALUASI</span>
      <strong>${score * 10}/100</strong>
      <p>Jawaban benar: ${score} dari ${questions.length}. ${
        score >= 8 ? "Sangat baik! Pertahankan pemahaman Anda."
          : score >= 6 ? "Cukup baik. Pelajari kembali bagian yang belum dikuasai."
          : "Terus berlatih dan ulangi materi sebelum mencoba kembali."
      }</p>
      <div style="text-align:left;margin-top:20px">
        <b style="display:block;margin-bottom:10px;color:var(--cyan)">Pembahasan jawaban</b>
        ${questions.map((q, i) => {
          const ok = answers[i] === q.a;
          return `<p style="margin:8px 0"><b>${i + 1}. <span style="color:${ok ? "var(--ok)" : "var(--danger)"}">${ok ? "Benar" : "Salah"}</span></b> — ${q.e}</p>`;
        }).join("")}
      </div>`;
  }

  $("#quizRestart").addEventListener("click", () => {
    index = 0;
    answers = Array(questions.length).fill(null);
    finished = false;
    $("#quizQuestion").hidden = false;
    $("#quizOptions").hidden = false;
    $("#quizNext").hidden = false;
    $("#quizRestart").hidden = true;
    $("#quizResult").hidden = true;
    render();
  });

  render();
})();
