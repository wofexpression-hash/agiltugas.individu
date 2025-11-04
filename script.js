let nomorAntrian = 1;
let daftarPasien = JSON.parse(localStorage.getItem('pasien')) || [];

const tabel = document.getElementById('tabelPasien');
const inputNama = document.getElementById('nama');
const inputKeluhan = document.getElementById('keluhan');

function renderTabel() {
  tabel.innerHTML = '';
  daftarPasien.forEach((p, i) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${p.nomor}</td>
      <td>${p.nama}</td>
      <td>${p.keluhan}</td>
      <td><button class="delete-btn" onclick="hapusPasien(${i})"><i class="fas fa-trash"></i></button></td>
    `;
    tabel.appendChild(row);
  });
  localStorage.setItem('pasien', JSON.stringify(daftarPasien));
}

document.getElementById('tambah').addEventListener('click', () => {
  const nama = inputNama.value.trim();
  const keluhan = inputKeluhan.value.trim();

  if (nama === '' || keluhan === '') {
    alert('Harap isi nama dan keluhan pasien!');
    return;
  }

  daftarPasien.push({ nomor: nomorAntrian++, nama, keluhan });
  inputNama.value = '';
  inputKeluhan.value = '';
  renderTabel();
});

function hapusPasien(i) {
  daftarPasien.splice(i, 1);
  renderTabel();
}

document.getElementById('hapusSemua').addEventListener('click', () => {
  if (confirm('Yakin ingin hapus semua pasien?')) {
    daftarPasien = [];
    renderTabel();
  }
});

document.getElementById('resetNomor').addEventListener('click', () => {
  if (confirm('Reset nomor antrian ke 1?')) {
    nomorAntrian = 1;
    alert('Nomor antrian berhasil di-reset.');
  }
});

renderTabel();



