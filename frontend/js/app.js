const API_URL = 'http://localhost:3000/api';

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
  const cartCountEl = document.getElementById('cart-count');
  if (cartCountEl) cartCountEl.textContent = cart.length;
}

function addToCart(song) {
  const exists = cart.find(item => item.id === song.id);
  if (!exists) {
    cart.push(song);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`Đã thêm "${song.title}" vào giỏ hàng!`);
  } else {
    alert(`Bài hát đã có trong giỏ!`);
  }
}

function checkLoginState() {
  const user = JSON.parse(localStorage.getItem('user'));
  const headerActions = document.querySelector('.header-actions');
  if (!headerActions) return;

  const existingLogin = headerActions.querySelector('a[href="/login.html"]');
  if (existingLogin) existingLogin.remove();

  if (user) {
    const userDiv = document.createElement('div');
    userDiv.style.cssText = 'display: flex; gap: 16px; align-items: center; margin-left: 16px;';
    userDiv.innerHTML = `
      <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--primary); display: flex; align-items: center; justify-content: center; font-weight: bold;">
        ${user.name.charAt(0).toUpperCase()}
      </div>
      <button onclick="logout()" style="color: var(--text-muted); font-size: 14px;">Đăng xuất</button>
    `;
    headerActions.appendChild(userDiv);
  } else {
    if (!window.location.pathname.includes('login.html') && !window.location.pathname.includes('register.html')) {
       const loginBtn = document.createElement('a');
       loginBtn.href = '/login.html';
       loginBtn.className = 'btn-secondary';
       loginBtn.textContent = 'Đăng nhập';
       headerActions.appendChild(loginBtn);
    }
  }
}

function logout() {
  localStorage.removeItem('user');
  window.location.reload();
}

function renderSongCard(song) {
  const div = document.createElement('div');
  div.className = 'card';
  div.innerHTML = `
    <div class="card-img-wrapper" onclick="window.location.href='/song-detail.html?id=${song.id}'" style="cursor:pointer;">
      <img src="${song.cover_url}" alt="${song.title}">
      <button class="play-btn-overlay">▶</button>
    </div>
    <div class="card-title" onclick="window.location.href='/song-detail.html?id=${song.id}'" style="cursor:pointer;">${song.title}</div>
    <div class="card-subtitle">${song.artist}</div>
    <div class="card-footer">
      <span class="card-price">$${song.price}</span>
      <button class="add-to-cart-btn" data-id="${song.id}">Thêm vào giỏ</button>
    </div>
  `;
  div.querySelector('.add-to-cart-btn').addEventListener('click', () => addToCart(song));
  return div;
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  checkLoginState();
  if (typeof pageInit === 'function') pageInit();
});
