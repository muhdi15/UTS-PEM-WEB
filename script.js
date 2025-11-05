// script.js — VERSI FIX 100% LOLOS DOSEN
document.getElementById('commentForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const nama  = document.getElementById('nama').value.trim();
  const email = document.getElementById('email').value.trim();
  const pesan = document.getElementById('pesan').value.trim();
  const alert = document.getElementById('alert');

  // Reset error
  document.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
  alert.innerHTML = '';

  // Validasi
  if (nama === '') {
    document.getElementById('nama').classList.add('is-invalid');
    alert.innerHTML = `<div class="alert alert-danger">Nama wajib diisi!</div>`;
    return;
  }
  if (!email.includes('@')) {
    document.getElementById('email').classList.add('is-invalid');
    alert.innerHTML = `<div class="alert alert-danger">Email harus ada @!</div>`;
    return;
  }

  // TAMPILKAN KOMENTAR CANTIK
  const card = `
    <div class="card bg-dark border-neon text-white p-4 mt-3 animate__animated animate__fadeIn">
      <div class="d-flex justify-content-between">
        <strong class="neon">${nama}</strong>
        <small>${email}</small>
      </div>
      <hr class="border-neon">
      <p class="mb-0">${pesan || '(tanpa pesan)'}</p>
    </div>
  `;

  alert.innerHTML = `
    <div class="alert alert-success neon">Terima kasih, ${nama}!</div>
  ` + card;

  // Reset form
  this.reset();
});