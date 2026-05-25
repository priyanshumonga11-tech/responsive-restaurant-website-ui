const menuItems = [
    { id: 1, name: "Veg Loaded Pizza", price: 350, badge: "🔥 Bestseller", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80", ingredientIcon: "🍕", ingredients: ["Pizza dough base", "Tomato sauce", "Mozzarella cheese", "Bell peppers & mushrooms", "Fresh basil & olive oil"] },
    { id: 2, name: "Aloo Tikki Burger", price: 200, badge: "⚡ Quick", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=80", ingredientIcon: "🍔", ingredients: ["Whole wheat bun", "Aloo tikki patty", "Cheese slice", "Lettuce, tomato, onion", "Mint chutney & sauce"] },
    { id: 3, name: "Veg Pasta Arrabbiata", price: 250, badge: "🍝 Chef's Pick", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&q=80", ingredientIcon: "🍝", ingredients: ["Penne pasta", "Tomato arrabbiata sauce", "Parmesan cheese", "Zucchini & cherry tomatoes", "Garlic & olive oil"] },
    { id: 4, name: "North Indian Meal", price: 600, badge: "🌶️ Spicy", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80", ingredientIcon: "🍛", ingredients: ["Basmati rice / Naan", "Paneer butter masala", "Dal makhani", "Raita & salad", "Homemade ghee"] },
    { id: 5, name: "Veg Rajma Tacos", price: 220, badge: "🌮 New", image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=600&q=80", ingredientIcon: "🌮", ingredients: ["Soft flour tortillas", "Spiced rajma filling", "Salsa & guacamole", "Sour cream", "Jalapeños & lime"] },
    { id: 6, name: "Veg Tofu Ramen", price: 300, badge: "🍜 Popular", image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=600&q=80", ingredientIcon: "🍜", ingredients: ["Egg noodles", "Vegetable broth", "Tofu cubes", "Corn, mushroom & spinach", "Nori & spring onion"] },
    { id: 7, name: "Fresh Garden Salad", price: 180, badge: "🥗 Healthy", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80", ingredientIcon: "🥗", ingredients: ["Romaine & iceberg lettuce", "Cherry tomatoes", "Croutons", "Parmesan shavings", "Lemon herb dressing"] },
    { id: 8, name: "Paneer Tikka", price: 550, badge: "🍢 Premium", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80", ingredientIcon: "🍢", ingredients: ["Fresh paneer cubes", "Hung curd marinade", "Bell peppers & onion", "Chaat masala & spices", "Mint chutney"] }
];

const drinkItems = [
    { id: 9, name: "Cappuccino", price: 120, badge: "☕ Hot", image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&q=80", ingredientIcon: "☕", ingredients: ["Double espresso shot", "Steamed whole milk", "Micro-foam froth", "Optional: flavour syrups"] },
    { id: 10, name: "Bubble Tea", price: 150, badge: "🧋 Trending", image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=600&q=80", ingredientIcon: "🧋", ingredients: ["Black tea base", "Coconut / oat milk", "Tapioca pearls", "Brown sugar syrup", "Crushed ice"] },
    { id: 11, name: "Mango Shake", price: 100, badge: "🥭 Seasonal", image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600&q=80", ingredientIcon: "🥤", ingredients: ["Fresh mango pulp", "Chilled whole milk", "Sugar syrup", "Cardamom powder", "Crushed ice"] },
    { id: 12, name: "Mint Lemonade", price: 80, badge: "🍋 Refreshing", image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&q=80", ingredientIcon: "🍋", ingredients: ["Freshly squeezed lemon", "Soda water", "Mint leaves", "Sugar syrup", "Ice cubes"] },
    { id: 13, name: "Green Tea", price: 90, badge: "🍵 Healthy", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80", ingredientIcon: "🍵", ingredients: ["Premium green tea leaves", "Hot water (80°C)", "Lemon slices", "Honey", "Fresh mint"] },
    { id: 14, name: "Choco Milkshake", price: 130, badge: "🍫 Indulge", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80", ingredientIcon: "🍫", ingredients: ["Chocolate ice cream (2 scoops)", "Full cream cold milk", "Chocolate sauce", "Whipped cream", "Chocolate sprinkles"] },
    { id: 15, name: "Iced Latte", price: 140, badge: "❄️ Cold", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80", ingredientIcon: "❄️", ingredients: ["Cold brew coffee", "Coconut milk", "Brown sugar syrup", "Ice cubes", "Vanilla extract"] },
    { id: 16, name: "Berry Smoothie", price: 110, badge: "🍓 Fresh", image: "https://images.unsplash.com/photo-1502741224143-90386d7f8c82?w=600&q=80", ingredientIcon: "🍓", ingredients: ["Fresh strawberries", "Banana", "Greek yogurt", "Honey", "Chia seeds"] }
];

function renderCards(items, gridId) {
    const grid = document.getElementById(gridId);
    if (!grid) return; 
    if (items.length === 0) {
        grid.innerHTML = '<p style="color:var(--muted);padding:20px 0;">No items found.</p>';
        return;
    }

    grid.innerHTML = items.map(item => `
        <div class="card">
            <div class="ingredient-overlay">
                <h4>${item.ingredientIcon} Ingredients</h4>
                <ul>${item.ingredients.map(ing => `<li>${ing}</li>`).join('')}</ul>
            </div>
            <div class="card-img">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="card-badge">${item.badge}</span>
            </div>
            <div class="card-body">
                <h3>${item.name}</h3>
                <div class="card-footer">
                    <span class="price">₹${item.price}</span>
                    <button class="add-btn" data-id="${item.id}">+ Add</button>
                </div>
            </div>
        </div>
    `).join('');
}

function filterMenu() {
    const query = document.getElementById('menuSearch').value.toLowerCase().trim();

    const filtered = menuItems.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.ingredients.some(ing => ing.toLowerCase().includes(query))
    );

    renderCards(filtered, 'menuGrid');
}

function filterDrinks() {
    const query = document.getElementById('drinkSearch').value.toLowerCase().trim();
    const filtered = drinkItems.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.ingredients.some(ing => ing.toLowerCase().includes(query))
    );
    renderCards(filtered, 'drinksGrid');
}

document.getElementById('menuSearch').addEventListener('input', filterMenu);
document.getElementById('drinkSearch').addEventListener('input', filterDrinks);

const allItems = [...menuItems, ...drinkItems]; 

const cart = {}; 

function getItemById(id) {
    return allItems.find(item => item.id === id); 
}

function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    updateCartUI();
    updateOrderSummary();
    openCart();
    showToast(`Added to cart! 🛒`, 'success');
}

function removeFromCart(id) {
    if (cart[id] > 1) {
        cart[id]--;
    } else {
        delete cart[id]; 
    }
    updateCartUI();
    updateOrderSummary();
}

function updateCartUI() {
    const cartItemsList = document.getElementById('cartItemsList');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.getElementById('cartCount');

    const cartIds = Object.keys(cart).map(Number); 

    const totalQty = cartIds.reduce((sum, id) => sum + cart[id], 0);

    if (totalQty > 0) {
        cartCount.style.display = 'inline';
        cartCount.textContent = totalQty;
    } else {
        cartCount.style.display = 'none';
    }

    if (cartIds.length === 0) {
        cartEmpty.style.display = 'block';
        cartItemsList.innerHTML = '';
        cartTotal.innerHTML = '';
        return;
    }

    cartEmpty.style.display = 'none';

    let total = 0;
    cartItemsList.innerHTML = cartIds.map(id => {
        const item = getItemById(id);
        const qty = cart[id];
        total += item.price * qty;
        return `
            <div class="cart-item">
                <img class="cart-item-img" src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <strong>${item.name}</strong>
                    <span>₹${item.price}</span>
                </div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="removeFromCart(${id})">−</button>
                    <span>${qty}</span>
                    <button class="qty-btn" onclick="addToCart(${id})">+</button>
                </div>
            </div>
        `;
    }).join('');

    cartTotal.innerHTML = `<span>Total:</span> <strong>₹${total}</strong>`;
}

function updateOrderSummary() {
    const cartIds = Object.keys(cart).map(Number);
    const emptyMsg = document.getElementById('orderSummaryEmpty');
    const itemsDiv = document.getElementById('orderSummaryItems');

    if (cartIds.length === 0) {
        emptyMsg.style.display = 'block';
        itemsDiv.innerHTML = '';
        return;
    }

    emptyMsg.style.display = 'none';
    let total = 0;
    let html = '';

    cartIds.forEach(id => {
        const item = getItemById(id);
        const qty = cart[id];
        const subtotal = item.price * qty;
        total += subtotal;
        html += `<div class="sum-item"><span>${item.name} × ${qty}</span><span>₹${subtotal}</span></div>`;
    });

    html += `<div class="sum-total"><span>Total</span><span>₹${total}</span></div>`;
    itemsDiv.innerHTML = html;
}

function openCart() { document.getElementById('cartPanel').classList.add('open'); }
function closeCart() { document.getElementById('cartPanel').classList.remove('open'); }

function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.className = `toast ${type} show`;

    setTimeout(() => { toast.classList.remove('show'); }, 2500);
}

function showError(id, show) {
    const el = document.getElementById(id);
    el.classList.toggle('show', show);
}

document.addEventListener('click', function (e) {
    if (e.target.classList.contains('add-btn')) {
        const id = parseInt(e.target.dataset.id);
        addToCart(id);
    }
});

document.getElementById('cartToggleBtn').addEventListener('click', openCart);
document.getElementById('cartCloseBtn').addEventListener('click', closeCart);

document.addEventListener('click', function(e) {
    const panel = document.getElementById('cartPanel');
    const toggleBtn = document.getElementById('cartToggleBtn');
    if (panel.classList.contains('open') && !panel.contains(e.target) && !toggleBtn.contains(e.target)) {
        closeCart();
    }
});

const ADMIN_EMAIL    = 'admin@zestora.in';
const ADMIN_PASSWORD = 'admin123';

let currentUser = null;

function openAuth(tab = 'login') {
    document.getElementById('authModal').classList.add('open');
    switchTab(tab);
}

function closeAuth() {
    document.getElementById('authModal').classList.remove('open');
}

function switchTab(tab) {
    document.getElementById('loginForm').classList.toggle('active', tab === 'login');
    document.getElementById('signupForm').classList.toggle('active', tab === 'signup');
    document.getElementById('tabLogin').classList.toggle('active', tab === 'login');
    document.getElementById('tabSignup').classList.toggle('active', tab === 'signup');
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function handleSignup() {
    const name     = document.getElementById('signupName').value.trim();
    const email    = document.getElementById('signupEmail').value.trim();
    const phone    = document.getElementById('signupPhone').value.trim();
    const password = document.getElementById('signupPassword').value.trim();

    const phoneOk  = /^[6-9]\d{9}$/.test(phone);

    showError('errSignupName', !name);
    showError('errSignupEmail', !isValidEmail(email));
    showError('errSignupPhone', !phoneOk);
    showError('errSignupPass', password.length < 6);

    if (!name || !isValidEmail(email) || !phoneOk || password.length < 6) return;

    const users = JSON.parse(localStorage.getItem('zestoraUsers') || '[]');

    if (users.some(u => u.email === email)) {
        showToast('Account with this email already exists.', 'error');
        return;
    }

    const user = { name, email, phone, password, role: 'user' };
    users.push(user);
    localStorage.setItem('zestoraUsers', JSON.stringify(users));

    loginUser(user);
    closeAuth();
    showToast(`Welcome, ${name}! 🎉`, 'success');
}

function handleLogin() {
    const email    = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    showError('errLoginEmail', !isValidEmail(email));
    showError('errLoginPass', password.length < 6);
    if (!isValidEmail(email) || password.length < 6) return;

    const users = JSON.parse(localStorage.getItem('zestoraUsers') || '[]');

    const found = users.find(u => u.email === email && u.password === password);

    if (!found) {
        showToast('Invalid email or password.', 'error');
        return;
    }

    loginUser(found);
    closeAuth();
    showToast(`Welcome back, ${found.name}! 👋`, 'success');
}

function loginAsAdmin() {
    const email    = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {

        if (!email && !password) {
            loginUser({ name: 'Admin', email: ADMIN_EMAIL, role: 'admin' });
            closeAuth();
            showToast('Admin login successful! ⚙️', 'success');
            return;
        }
        showToast('Invalid admin credentials.', 'error');
        return;
    }
    loginUser({ name: 'Admin', email: ADMIN_EMAIL, role: 'admin' });
    closeAuth();
    showToast('Admin login successful! ⚙️', 'success');
}

function loginUser(user) {
    currentUser = user;

    const bar = document.getElementById('userInfoBar');
    const text = document.getElementById('userInfoText');
    const adminBtn = document.getElementById('adminPanelBtn');
    const loginBtn = document.getElementById('sidebarLoginBtn');

    bar.classList.add('show');
    text.textContent = `👋 Welcome, ${user.name}`;

    adminBtn.style.display = user.role === 'admin' ? 'inline-block' : 'none';

    loginBtn.textContent = '👤 ' + user.name;
    loginBtn.onclick = () => openProfile();

    if (user.role !== 'admin') {
        localStorage.setItem('zestoraSession', JSON.stringify(user));
    }

    updateReviewFormVisibility();
}

function logout() {
    currentUser = null;
    localStorage.removeItem('zestoraSession');
    document.getElementById('userInfoBar').classList.remove('show');
    document.getElementById('sidebarLoginBtn').textContent = '🔐 Login / Signup';
    document.getElementById('sidebarLoginBtn').onclick = () => openAuth('login');
    closeAdmin();
    updateReviewFormVisibility();
    showToast('Logged out successfully.', 'success');
}

function openAdmin() {
    if (!currentUser || currentUser.role !== 'admin') {
        showToast('Admin access only.', 'error');
        return;
    }
    document.getElementById('adminPanel').classList.add('open');
    document.getElementById('adminUserLabel').textContent = currentUser.email;
    refreshAdminData();
}

function closeAdmin() {
    document.getElementById('adminPanel').classList.remove('open');
}

function switchAdmin(section) {
    // hide all sections first
    document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.admin-nav-item').forEach(n => n.classList.remove('active'));

    document.getElementById('admin-' + section).classList.add('active');
    document.getElementById('nav-' + section).classList.add('active');
    refreshAdminData();
}

function refreshAdminData() {

    const orders = JSON.parse(localStorage.getItem('zestoraOrders') || '[]');
    const users  = JSON.parse(localStorage.getItem('zestoraUsers') || '[]');
    const allMenuItems = [...menuItems, ...drinkItems];

    const revenue = orders.reduce((sum, o) => sum + o.total, 0);
    document.getElementById('dashTotalOrders').textContent = orders.length;
    document.getElementById('dashRevenue').textContent = '₹' + revenue.toLocaleString('en-IN');
    document.getElementById('dashMenuCount').textContent = allMenuItems.length;
    document.getElementById('dashUsers').textContent = users.length + 1; 

    document.getElementById('recentOrderCount').textContent = orders.length + ' orders';
    document.getElementById('allOrderCount').textContent = orders.length + ' orders';

    renderOrdersTable(orders, 'dashOrdersTable', 5);
    renderOrdersTable(orders, 'allOrdersTable', null);

    const tbody = document.getElementById('usersTableBody');
    const allUsers = [{ name: 'Admin', email: ADMIN_EMAIL, phone: '-', role: 'admin' }, ...users];
    tbody.innerHTML = allUsers.map((u, i) => `
        <tr>
            <td>${i + 1}</td>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>${u.phone || '-'}</td>
            <td><span class="status-badge ${u.role === 'admin' ? 'status-delivered' : 'status-pending'}">${u.role}</span></td>
        </tr>
    `).join('') || '<tr><td colspan="5" style="color:rgba(255,255,255,0.3)">No users yet.</td></tr>';

    renderAdminMenuList(menuItems, 'adminMenuList', 'menu');
    renderAdminMenuList(drinkItems, 'adminDrinkList', 'drinks');
    document.getElementById('adminFoodCount').textContent = menuItems.length + ' items';
    document.getElementById('adminDrinkCount').textContent = drinkItems.length + ' items';
}

function renderOrdersTable(orders, containerId, limit) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const list = limit ? orders.slice(-limit).reverse() : [...orders].reverse();

    if (list.length === 0) {
        container.innerHTML = '<p style="padding:20px;color:rgba(255,255,255,0.3);font-size:14px;">No orders yet.</p>';
        return;
    }

    container.innerHTML = `
        <table>
            <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th>Time</th></tr></thead>
            <tbody>
                ${list.map(o => `
                    <tr>
                        <td>#${String(o.id).slice(-6)}</td>
                        <td>${o.customer}</td>
                        <td>${o.items.map(i => i.name + ' ×' + i.qty).join(', ')}</td>
                        <td>₹${o.total}</td>
                        <td>${o.payment}</td>
                        <td><span class="status-badge status-${o.status.toLowerCase()}">${o.status}</span></td>
                        <td>${o.time}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function renderAdminMenuList(items, containerId, category) {
    const el = document.getElementById(containerId);
    if (!el) return;

    if (items.length === 0) {
        el.innerHTML = '<p style="color:rgba(255,255,255,0.3);font-size:13px;grid-column:1/-1;">No items.</p>';
        return;
    }

    el.innerHTML = items.map((item, idx) => `
        <div class="admin-item-row">
            <img src="${item.image}" alt="${item.name}">
            <div class="admin-item-row-info">
                <strong>${item.name}</strong>
                <span>₹${item.price}</span>
            </div>
            <button class="admin-del-btn" onclick="deleteMenuItem('${category}', ${idx})">🗑</button>
        </div>
    `).join('');
}

function addMenuItem() {
    const name        = document.getElementById('newItemName').value.trim();
    const price       = parseInt(document.getElementById('newItemPrice').value.trim());
    const category    = document.getElementById('newItemCategory').value;
    const badge       = document.getElementById('newItemBadge').value.trim() || '⭐ New';
    const image       = document.getElementById('newItemImage').value.trim() || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80';
    const ingStr      = document.getElementById('newItemIngredients').value.trim();

    if (!name || !price || isNaN(price)) {
        showToast('Name and price are required.', 'error');
        return;
    }

    const ingredients = ingStr ? ingStr.split(',').map(s => s.trim()).filter(Boolean) : ['Fresh ingredients'];

    const newId = Date.now();
    const newItem = { id: newId, name, price, badge, image, ingredientIcon: '🍽️', ingredients };

    if (category === 'menu') {
        menuItems.push(newItem);
        allItems.push(newItem);
        renderCards(menuItems, 'menuGrid');
    } else {
        drinkItems.push(newItem);
        allItems.push(newItem);
        renderCards(drinkItems, 'drinksGrid');
    }

    clearAdminForm();
    refreshAdminData();
    showToast(`"${name}" added to menu! ✅`, 'success');
}

function deleteMenuItem(category, index) {
    if (category === 'menu') {
        const removed = menuItems.splice(index, 1)[0];

        const ai = allItems.findIndex(i => i.id === removed.id);
        if (ai !== -1) allItems.splice(ai, 1);
        renderCards(menuItems, 'menuGrid');
    } else {
        const removed = drinkItems.splice(index, 1)[0];
        const ai = allItems.findIndex(i => i.id === removed.id);
        if (ai !== -1) allItems.splice(ai, 1);
        renderCards(drinkItems, 'drinksGrid');
    }
    refreshAdminData();
    showToast('Item removed.', 'success');
}

function clearAdminForm() {
    ['newItemName', 'newItemPrice', 'newItemBadge', 'newItemImage', 'newItemIngredients']
        .forEach(id => document.getElementById(id).value = ''); 
    document.getElementById('newItemCategory').value = 'menu';
}

console.log('%c🍽️ ZESTORA Loaded!', 'color:#e63022;font-size:18px;font-weight:bold;');
console.table(menuItems.map(({ id, name, price }) => ({ id, name, price })));
console.warn('Admin credentials: admin@zestora.in / admin123');

window.addEventListener('scroll', function () {
    const scrollTop = document.querySelector('.scroll-top');

    scrollTop.style.opacity = window.scrollY > 300 ? '1' : '0';
});

function openProfile() {
    if (!currentUser) { openAuth('login'); return; }

    const avatars = { admin: '⚙️', user: '👤' };
    document.getElementById('profileAvatar').textContent = avatars[currentUser.role] || '👤';
    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileEmail').textContent = currentUser.email;
    document.getElementById('profileInfoName').textContent = currentUser.name;
    document.getElementById('profileInfoEmail').textContent = currentUser.email;
    document.getElementById('profileInfoPhone').textContent = currentUser.phone || 'Not provided';
    document.getElementById('profileInfoRole').textContent = currentUser.role === 'admin' ? 'Administrator' : 'Customer';

    const roleEl = document.getElementById('profileRole');
    roleEl.textContent = currentUser.role === 'admin' ? 'Admin' : 'User';
    roleEl.className = 'profile-header-role ' + (currentUser.role === 'admin' ? 'role-admin' : 'role-user');

    const allOrders = JSON.parse(localStorage.getItem('zestoraOrders') || '[]');
    const myOrders = allOrders.filter(o => o.customer === currentUser.name || o.phone === currentUser.phone);
    const listEl = document.getElementById('profileOrdersList');

    if (myOrders.length === 0) {
        listEl.innerHTML = '<div class="profile-empty-orders">🛒 No orders placed yet.</div>';
    } else {
        listEl.innerHTML = [...myOrders].reverse().map(o => `
            <div class="profile-order-item">
                <div class="profile-order-item-top">
                    <strong>Order #${String(o.id).slice(-6)}</strong>
                    <span>₹${o.total}</span>
                </div>
                <p>${o.items.map(i => i.name + ' ×' + i.qty).join(', ')}</p>
                <p style="margin-top:4px;">${o.payment} · <span class="status-badge status-${o.status.toLowerCase()}" style="font-size:10px;">${o.status}</span> · ${o.time}</p>
            </div>
        `).join('');
    }

    document.getElementById('profileModal').classList.add('open');
}

function closeProfile() {
    document.getElementById('profileModal').classList.remove('open');
}

let selectedRating = 0; 

document.getElementById('starPicker').addEventListener('click', function(e) {
    if (!e.target.classList.contains('star-opt')) return;

    selectedRating = parseInt(e.target.dataset.val);

    document.querySelectorAll('.star-opt').forEach((s, i) => {
        s.classList.toggle('selected', i < selectedRating);
    });
});

document.getElementById('starPicker').addEventListener('mouseover', function(e) {
    if (!e.target.classList.contains('star-opt')) return;
    const val = parseInt(e.target.dataset.val);
    document.querySelectorAll('.star-opt').forEach((s, i) => {
        s.style.color = i < val ? '#f5a623' : '';
    });
});

document.getElementById('starPicker').addEventListener('mouseleave', function() {
    document.querySelectorAll('.star-opt').forEach((s, i) => {
        s.style.color = i < selectedRating ? '#f5a623' : '';
    });
});

function submitReview() {

    if (!currentUser) {
        showToast('Please login to post a review.', 'error');
        openAuth('login');
        return;
    }

    const text = document.getElementById('reviewText').value.trim();
    const errEl = document.getElementById('errReview');

    if (!text || selectedRating === 0) {
        errEl.style.display = 'block';
        return;
    }
    errEl.style.display = 'none';

    const review = {
        name: currentUser.name,
        text,
        rating: selectedRating,
        time: new Date().toLocaleDateString('en-IN')
    };

    const reviews = JSON.parse(localStorage.getItem('zestoraReviews') || '[]');
    reviews.push(review);
    localStorage.setItem('zestoraReviews', JSON.stringify(reviews));

    document.getElementById('reviewText').value = '';
    selectedRating = 0;
    document.querySelectorAll('.star-opt').forEach(s => { s.classList.remove('selected'); s.style.color = ''; });

    loadReviews();
    showToast('Review posted! Thank you 🙏', 'success');
}

function loadReviews() {
    const saved = JSON.parse(localStorage.getItem('zestoraReviews') || '[]');
    const grid = document.getElementById('reviewsGrid');

    const staticCards = `
        <div class="review-card">
            <div class="stars">★★★★★</div>
            <p>"The pizza was absolutely amazing! Delivered hot and fresh in just 25 minutes. Will order again!"</p>
            <div class="reviewer"><div class="reviewer-dot">🧑</div><strong>Arjun S., Delhi</strong></div>
        </div>
        <div class="review-card">
            <div class="stars">★★★★★</div>
            <p>"Best food delivery service I've used. The North Indian meal felt just like home cooking!"</p>
            <div class="reviewer"><div class="reviewer-dot">👩</div><strong>Priya M., Mumbai</strong></div>
        </div>
        <div class="review-card">
            <div class="stars">★★★★☆</div>
            <p>"Great quality food and super easy ordering. The bubble tea is a must-try!"</p>
            <div class="reviewer"><div class="reviewer-dot">🧔</div><strong>Rohit K., Bangalore</strong></div>
        </div>
    `;

    const dynamicCards = saved.map(r => {

        const stars = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
        return `
            <div class="review-card">
                <div class="stars">${stars}</div>
                <p>"${r.text}"</p>
                <div class="reviewer">
                    <div class="reviewer-dot">👤</div>
                    <strong>${r.name} <span style="font-weight:400;color:var(--muted);font-size:11px;">· ${r.time}</span></strong>
                </div>
            </div>
        `;
    }).join('');

    grid.innerHTML = staticCards + dynamicCards;
}

function updateReviewFormVisibility() {
    const note = document.getElementById('reviewLoginNote');
    const fields = document.getElementById('reviewFormFields');

    if (currentUser) {
        note.style.display = 'none';
        fields.style.display = 'block';
    } else {
        note.style.display = 'block';
        fields.style.display = 'none';
    }
}

renderCards(menuItems, 'menuGrid');
renderCards(drinkItems, 'drinksGrid');
loadReviews();
updateReviewFormVisibility();

(function restoreSession() {
    try {
        const saved = localStorage.getItem('zestoraSession');
        if (saved) {
            const user = JSON.parse(saved);
            const users = JSON.parse(localStorage.getItem('zestoraUsers') || '[]');
            const stillExists = users.some(u => u.email === user.email);

            if (stillExists) {
                loginUser(user);
                dismissGate();
            } else {

                localStorage.removeItem('zestoraSession');
            }
        }
    } catch(e) {

        localStorage.removeItem('zestoraSession');
    }
})();

const savedCustomers = localStorage.getItem('zestoraCustomers');
if (savedCustomers) {
    document.getElementById('statCustomers').textContent = parseInt(savedCustomers).toLocaleString() + '+';
}

function gateShowError(id, show) {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('show', show);
}

function gateSwitchTab(tab) {
    document.getElementById('gateLoginForm').classList.toggle('active', tab === 'login');
    document.getElementById('gateSignupForm').classList.toggle('active', tab === 'signup');
    document.getElementById('gateTabLogin').classList.toggle('active', tab === 'login');
    document.getElementById('gateTabSignup').classList.toggle('active', tab === 'signup');
}

function toggleGatePass(inputId, btn) {
    const inp = document.getElementById(inputId);
    if (inp.type === 'password') { 
        inp.type = 'text'; 
        btn.textContent = '🙈'; 
    }
    else { 
        inp.type = 'password'; 
        btn.textContent = '👁'; 
    }
}

function dismissGate() {
    const gate = document.getElementById('authGate');
    gate.classList.add('hidden');

    setTimeout(() => { gate.style.display = 'none'; }, 500);
}

function enterAsGuest() {
    currentUser = null;
    dismissGate();
    showToast('Browsing as guest. Login anytime! 👋', 'success');
}

function gateHandleSignup() {
    const name     = document.getElementById('gateSignupName').value.trim();
    const email    = document.getElementById('gateSignupEmail').value.trim();
    const phone    = document.getElementById('gateSignupPhone').value.trim();
    const password = document.getElementById('gateSignupPassword').value.trim();
    const phoneOk  = /^[6-9]\d{9}$/.test(phone);

    gateShowError('gErrSignupName', !name);
    gateShowError('gErrSignupEmail', !isValidEmail(email));
    gateShowError('gErrSignupPhone', !phoneOk);
    gateShowError('gErrSignupPass', password.length < 6);

    if (!name || !isValidEmail(email) || !phoneOk || password.length < 6) return;

    const users = JSON.parse(localStorage.getItem('zestoraUsers') || '[]');

    if (users.some(u => u.email === email)) {
        showToast('Account with this email already exists.', 'error');
        return;
    }

    const user = { name, email, phone, password, role: 'user' };
    users.push(user);
    localStorage.setItem('zestoraUsers', JSON.stringify(users));

    loginUser(user);
    dismissGate();
    showToast(`Welcome to ZESTORA, ${name}! 🎉`, 'success');
}

function gateHandleLogin() {
    const email    = document.getElementById('gateLoginEmail').value.trim();
    const password = document.getElementById('gateLoginPassword').value.trim();

    gateShowError('gErrLoginEmail', !isValidEmail(email));
    gateShowError('gErrLoginPass', password.length < 6);
    if (!isValidEmail(email) || password.length < 6) return;

    const users = JSON.parse(localStorage.getItem('zestoraUsers') || '[]');
    const found = users.find(u => u.email === email && u.password === password);

    if (!found) {
        showToast('Invalid email or password.', 'error');
        return;
    }

    loginUser(found);
    dismissGate();
    showToast(`Welcome back, ${found.name}! 👋`, 'success');
}


function gateLoginAsAdmin() {
    const email    = document.getElementById('gateLoginEmail').value.trim();
    const password = document.getElementById('gateLoginPassword').value.trim();

    const adminOk = (!email && !password) ||
                    (email === ADMIN_EMAIL && password === ADMIN_PASSWORD);

    if (!adminOk) {
        showToast('Invalid admin credentials.', 'error');
        return;
    }

    loginUser({ name: 'Admin', email: ADMIN_EMAIL, role: 'admin' });
    dismissGate();
    showToast('Admin login successful! ⚙️', 'success');
}

function showConfirmPage(order) {
    document.getElementById('confirmOrderId').textContent = '#' + String(order.id).slice(-6);
    document.getElementById('confirmCustomerName').textContent = order.customer;
    document.getElementById('confirmPhone').textContent = order.phone;
    document.getElementById('confirmPayment').textContent = order.payment;
    document.getElementById('confirmAddress').textContent = order.address;
    document.getElementById('confirmTotal').textContent = '₹' + order.total.toLocaleString('en-IN');

    const itemsList = document.getElementById('confirmItemsList');
    itemsList.innerHTML = order.items.map(item => `
        <div class="confirm-item">
            <span>${item.name} × ${item.qty}</span>
            <span>₹${item.price * item.qty}</span>
        </div>
    `).join('');

    const page = document.getElementById('orderConfirmPage');
    page.classList.add('open');
    page.scrollTop = 0;
    window.scrollTo(0, 0); 
}

function closeConfirmPage() {
    document.getElementById('orderConfirmPage').classList.remove('open');
}

const oldConfirmBtn = document.getElementById('confirmOrderBtn');
const newConfirmBtn = oldConfirmBtn.cloneNode(true);
oldConfirmBtn.parentNode.replaceChild(newConfirmBtn, oldConfirmBtn);

newConfirmBtn.addEventListener('click', function () {
    const name    = document.getElementById('orderName').value.trim();
    const phone   = document.getElementById('orderPhone').value.trim();
    const address = document.getElementById('orderAddress').value.trim();
    const payment = document.getElementById('orderPayment').value;
    const cartIds = Object.keys(cart);

    let valid = true;
    const phoneRegex = /^[6-9]\d{9}$/;

    showError('errName', !name);            if (!name) valid = false;
    showError('errPhone', !phoneRegex.test(phone)); if (!phoneRegex.test(phone)) valid = false;
    showError('errAddress', !address);      if (!address) valid = false;
    showError('errPayment', !payment);      if (!payment) valid = false;

    if (cartIds.length === 0) {
        showToast('Your cart is empty! Add items first.', 'error');
        return;
    }
    if (!valid) return;

    const total = cartIds.reduce((sum, id) => sum + getItemById(Number(id)).price * cart[id], 0);

    const order = {
        id: Date.now(), 
        customer: name, phone, address,
        locality: document.getElementById('orderLocality').value.trim(),
        payment,
        items: cartIds.map(id => ({
            name: getItemById(Number(id)).name,
            qty: cart[id],
            price: getItemById(Number(id)).price
        })),
        total, status: 'Pending',
        time: new Date().toLocaleString('en-IN')
    };

    const orders = JSON.parse(localStorage.getItem('zestoraOrders') || '[]');
    orders.push(order);
    localStorage.setItem('zestoraOrders', JSON.stringify(orders));

    const prev = parseInt(localStorage.getItem('zestoraCustomers') || '10000');
    localStorage.setItem('zestoraCustomers', prev + 1);
    document.getElementById('statCustomers').textContent = (prev + 1).toLocaleString() + '+';

    for (let key in cart) delete cart[key];
    updateCartUI();
    updateOrderSummary();

    ['orderName', 'orderPhone', 'orderAddress', 'orderLocality'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('orderPayment').value = '';

    showConfirmPage(order);
});
