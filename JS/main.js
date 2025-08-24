// Animasi Loading
window.addEventListener('DOMContentLoaded', function() {
  const loader = document.getElementById('loader-wrapper');
  if(loader) {
    setTimeout(() => {
      loader.style.opacity = 0;
      setTimeout(() => loader.style.display = 'none', 500);
    }, 1200);
  }
});

// ...existing code...

// Validasi Form Daftar Akun
document.addEventListener('DOMContentLoaded', function() {
  const registerForm = document.getElementById('registerForm');
  if(registerForm) {
    registerForm.addEventListener('submit', function(e) {
      let valid = true;
      const username = document.getElementById('username');
      const email = document.getElementById('email');
      const password = document.getElementById('password');
      const passwordError = document.getElementById('passwordError');
      // Username
      if(username.value.length < 5 || username.value.length > 20) {
        username.classList.add('is-invalid');
        valid = false;
      } else {
        username.classList.remove('is-invalid');
      }
      // Email
      if(!email.checkValidity()) {
        email.classList.add('is-invalid');
        valid = false;
      } else {
        email.classList.remove('is-invalid');
      }
      // Password
      const passVal = password.value;
      const passValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(passVal);
      if(!passValid) {
        password.classList.add('is-invalid');
        passwordError.style.display = 'block';
        valid = false;
      } else {
        password.classList.remove('is-invalid');
        passwordError.style.display = 'none';
      }
      if(!valid) e.preventDefault();
    });
  }

  // Validasi Form Kontak
  const contactForm = document.getElementById('contactForm');
  if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
      let valid = true;
      const nama = document.getElementById('nama');
      const emailKontak = document.getElementById('emailKontak');
      const pesan = document.getElementById('pesan');
      if(nama.value.length < 5 || nama.value.length > 20) {
        nama.classList.add('is-invalid');
        valid = false;
      } else {
        nama.classList.remove('is-invalid');
      }
      if(!emailKontak.checkValidity()) {
        emailKontak.classList.add('is-invalid');
        valid = false;
      } else {
        emailKontak.classList.remove('is-invalid');
      }
      if(pesan.value.length < 5) {
        pesan.classList.add('is-invalid');
        valid = false;
      } else {
        pesan.classList.remove('is-invalid');
      }
      if(!valid) e.preventDefault();
    });
  }
});
