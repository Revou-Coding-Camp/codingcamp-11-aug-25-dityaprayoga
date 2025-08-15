function setWelcomeName(name) {
  const span = document.getElementById('welcome-name');
  if (span) span.textContent = name || 'Guest';
}
function askName() {
  const name = prompt('Hi! What is your name?');
  if (name && name.trim().length >= 2) {
    localStorage.setItem('visitorName', name.trim());
    setWelcomeName(name.trim());
  }
}
const storedName = localStorage.getItem('visitorName');
if (storedName) setWelcomeName(storedName);

function updateTime() {
  const el = document.getElementById('current-time');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toString();
}
setInterval(updateTime, 1000);
updateTime();

const form = document.getElementById('message-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    form.querySelectorAll('small.err').forEach(s => s.textContent = '');

    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    data.gender = fd.get('gender'); 

    let valid = true;
    if (!data.nama || data.nama.trim().length < 2) {
      showError('nama', 'Nama minimal 2 karakter.');
      valid = false;
    }
    if (!data.tanggal) {
      showError('tanggal', 'Tanggal lahir wajib diisi.');
      valid = false;
    }
    if (!data.gender) {
  
      const fs = form.querySelector('.fieldset .err');
      if (fs) fs.textContent = 'Pilih jenis kelamin.';
      valid = false;
    }
    if (!data.pesan || data.pesan.trim().length < 5) {
      showError('pesan', 'Pesan minimal 5 karakter.');
      valid = false;
    }

    if (!valid) return;

    const preview = document.getElementById('submitted-preview');
    if (preview) {
      preview.innerHTML = [
        `<p>Nama : ${data.nama}</p>`,
        `<p>Tanggal Lahir : ${data.tanggal}</p>`,
        `<p>Jenis Kelamin : ${data.gender}</p>`,
        `<p>Pesan : ${data.pesan}</p>`,
      ].join('');
    }

    localStorage.setItem('visitorName', data.nama.trim());
    setWelcomeName(data.nama.trim());

    form.reset();
    alert('Terima kasih! Pesan Anda sudah terkirim.');
  });

  function showError(fieldName, msg) {
    const field = form.querySelector(`[name=\"${fieldName}\"]`);
    const err = field?.parentElement?.querySelector('small.err') ||
                field?.closest('label')?.querySelector('small.err');
    if (err) err.textContent = msg;
  }
}