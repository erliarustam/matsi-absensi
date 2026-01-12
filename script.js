let dataRiwayat = [];

function cekAbsensi() {
  let nama = document.getElementById("nama").value.trim();
  let npmInput = document.getElementById("npm").value.trim();
  let lokasi = document.getElementById("lokasi").value.trim();
  let jamVal = parseInt(document.getElementById("jamMasuk").value);
  let menitVal = parseInt(document.getElementById("menitMasuk").value);
  let hasil = document.getElementById("hasil");
  let tanggalHariIni = new Date().toLocaleDateString("id-ID");

  // ❌ Cek apakah NPM sudah pernah absen (unik)
  let sudahAbsen = dataRiwayat.some(item => item.npm === npmInput);
  if (sudahAbsen) {
    hasil.textContent = "❌ Mahasiswa sudah melakukan absensi sebelumnya.";
    hasil.style.color = "red";
    return;
  }

  let pesanStatus = "";
  let waktuValid = false;
  let isAlfa = false;

  if (!isNaN(jamVal) && !isNaN(menitVal)) {
    let totalMenitMasuk = (jamVal * 60) + menitVal;
    let batasMulai = 810; // 13:30
    let batasAkhir = 840; // 14:00

    if (totalMenitMasuk < batasMulai) {
      pesanStatus = "❌ Absensi Belum Dibuka (Mulai 13:30)";
    } else if (totalMenitMasuk > batasAkhir) {
      isAlfa = true;
      pesanStatus = "❌ Absensi Tidak Sah (Terlambat/Alfa)";
    } else {
      waktuValid = true;
    }
  } else {
    pesanStatus = "❌ Harap isi Jam dan Menit dengan benar";
  }

  if (nama && npmInput && waktuValid && lokasi) {
    let menitString = menitVal < 10 ? "0" + menitVal : menitVal;
    hasil.textContent = `✅ Absensi Sah! ${nama} (${npmInput}) hadir pukul ${jamVal}:${menitString} di ruang ${lokasi}`;
    hasil.style.color = "green";
    tambahRiwayat(nama, npmInput, tanggalHariIni, `${jamVal}:${menitString}`, lokasi, "Hadir");
  } else {
    hasil.textContent = pesanStatus;
    hasil.style.color = "red";
    if (isAlfa) {
      let menitString = menitVal < 10 ? "0" + menitVal : menitVal;
      tambahRiwayat(nama, npmInput, tanggalHariIni, `${jamVal}:${menitString}`, lokasi, "Alfa");
    }
  }
}

// ⏰ Jam real-time format 24 jam
setInterval(() => {
  let now = new Date();
  document.getElementById("jamSekarang").textContent =
    "Jam Sekarang: " + now.toLocaleTimeString("id-ID", { hour12: false });
}, 1000);

// 🔘 Fungsi pakai jam sekarang
function pakaiJamSekarang() {
  let now = new Date();
  document.getElementById("jamMasuk").value = now.getHours();
  document.getElementById("menitMasuk").value = now.getMinutes();
}

function tambahRiwayat(nama, npm, tanggal, jam, lokasi, status) {
  dataRiwayat.push({ nama, npm, tanggal, jam, lokasi, status });
  renderRiwayat();
}

function renderRiwayat() {
  let tbody = document.getElementById("riwayat");
  let filter = document.getElementById("filterStatus").value;
  tbody.innerHTML = "";

  dataRiwayat.forEach(item => {
    if (filter === "all" || item.status === filter) {
      let row = `<tr>
        <td>${item.nama}</td>
        <td>${item.npm}</td>
        <td>${item.tanggal}</td>
        <td>${item.jam}</td>
        <td>${item.lokasi}</td>
        <td>${item.status}</td>
      </tr>`;
      tbody.innerHTML += row;
    }
  });
}

function filterRiwayat() {
  renderRiwayat();
}
