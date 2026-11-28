(() => {
  "use strict";
  const config = window.GENZIE_AUTH_CONFIG || {};
  const defaultUser = String(config.username || "admin");
  const defaultPass = String(config.password || "runzi000");
  const STORAGE_KEY = "genzie_site_login_v2";
  const USERS_KEY = "genzie_registered_users_v1";
  const gate = document.getElementById("siteLoginGate");
  const form = document.getElementById("siteLoginForm");
  const username = document.getElementById("siteLoginUsername");
  const password = document.getElementById("siteLoginPassword");
  const confirmPassword = document.getElementById("siteRegisterConfirm");
  const remember = document.getElementById("siteLoginRemember");
  const error = document.getElementById("siteLoginError");
  const title = document.getElementById("siteAuthTitle");
  const subtitle = document.getElementById("siteAuthSubtitle");
  const extra = document.getElementById("siteRegisterExtra");
  const rememberRow = document.getElementById("siteRememberRow");
  const submit = document.getElementById("siteAuthSubmit");
  const switchBtn = document.getElementById("siteAuthSwitch");
  let mode = "login";

  if (!gate || !form) return;

  function getUsers() {
    try {
      const data = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
      return Array.isArray(data) ? data : [];
    } catch (_) { return []; }
  }
  function setUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
  function setMode(next) {
    mode = next;
    const registering = mode === "register";
    title.textContent = registering ? "Buat akun GenZie Tools" : "Masuk ke GenZie Tools";
    subtitle.textContent = registering ? "Daftarkan username dan password baru." : "Masukkan username dan password untuk melanjutkan.";
    extra.hidden = !registering;
    confirmPassword.required = registering;
    rememberRow.hidden = registering;
    submit.textContent = registering ? "DAFTAR AKUN →" : "LOGIN →";
    switchBtn.textContent = registering ? "Sudah punya akun? Login" : "Belum punya akun? Daftar";
    error.textContent = "";
    password.autocomplete = registering ? "new-password" : "current-password";
  }
  function setLoggedIn() {
    document.body.classList.remove("auth-locked");
    gate.hidden = true;
    gate.style.display = "none";
    // Login hanya berlaku selama halaman ini terbuka.
    // Saat website dibuka ulang / di-refresh, login akan diminta lagi.
    addLogoutButton();
  }
  function addLogoutButton() {
    const nav = document.querySelector(".topbar nav");
    if (!nav || document.getElementById("siteLogoutBtn")) return;
    const button = document.createElement("button");
    button.id = "siteLogoutBtn";
    button.className = "site-logout-btn";
    button.type = "button";
    button.textContent = "Keluar";
    button.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
      location.hash = "#/";
      location.reload();
    });
    const roleBadge = document.createElement("span");
    roleBadge.id = "genzieRoleBadge";
    const currentRole = sessionStorage.getItem("genzie_current_role") || "Member";
    roleBadge.className = "site-role-badge" + (currentRole === "Admin" ? " is-admin" : currentRole === "Premium" ? " is-premium" : " is-member");
    roleBadge.textContent = "Role: " + currentRole;
    nav.appendChild(roleBadge);
    nav.appendChild(button);
  }

  // Selalu tampilkan Login/Register setiap kali website dimuat.
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);
  document.body.classList.add("auth-locked");
  gate.hidden = false;
  gate.style.display = "";

  switchBtn.addEventListener("click", () => setMode(mode === "login" ? "register" : "login"));

  // Tombol tampil/sembunyikan password (delegated agar stabil di semua mode).
  document.querySelectorAll(".auth-show-password").forEach(button => {
    button.addEventListener("click", () => {
      const target = document.getElementById(button.dataset.target);
      if (!target) return;
      const showing = target.type === "password";
      target.type = showing ? "text" : "password";
      button.textContent = showing ? "Sembunyikan" : "Tampilkan";
      button.setAttribute("aria-label", showing ? "Sembunyikan password" : "Tampilkan password");
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const enteredUser = username.value.trim();
    const enteredPass = password.value;
    const users = getUsers();

    if (!/^[a-zA-Z0-9_.-]{3,24}$/.test(enteredUser)) {
      error.textContent = "Username 3–24 karakter: huruf, angka, titik, _ atau -.";
      return;
    }
    if (enteredPass.length < 6) {
      error.textContent = "Password minimal 6 karakter.";
      return;
    }

    if (mode === "register") {
      if (enteredPass !== confirmPassword.value) {
        error.textContent = "Konfirmasi password tidak cocok.";
        return;
      }
      const exists = enteredUser.toLowerCase() === defaultUser.toLowerCase()
        || users.some(u => String(u.username).toLowerCase() === enteredUser.toLowerCase());
      if (exists) {
        error.textContent = "Username sudah terdaftar. Gunakan username lain.";
        return;
      }
      users.push({ username: enteredUser, password: enteredPass, role: "User", createdAt: new Date().toISOString() });
      setUsers(users);
      setMode("login");
      username.value = enteredUser;
      password.value = "";
      error.textContent = "Akun berhasil dibuat. Silakan login.";
      return;
    }

    const isDefault = enteredUser.toLowerCase() === defaultUser.toLowerCase() && enteredPass === defaultPass;
    const registered = users.find(u => String(u.username).toLowerCase() === enteredUser.toLowerCase() && u.password === enteredPass);
    if (isDefault || registered) {
      const role = isDefault ? "Admin" : (registered.role || "User");
      sessionStorage.setItem("genzie_current_user", enteredUser);
      sessionStorage.setItem("genzie_current_role", role);
      error.textContent = "";
      setLoggedIn();
    } else {
      error.textContent = "Username atau password salah. Coba lagi.";
      password.value = "";
      password.focus();
    }
  });
})();
