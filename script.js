const imagePath = (file) => `./assets/${file}`;


let games = [
    { id: 1, image: imagePath("Eternium.jpeg"), name: "Eternium", genre: "RPG", price: 299000, discount: 20, rating: 4.5, owned: false },
    { id: 2, image: imagePath("Cyber-Warriors2077.jpg"), name: "Cyber Warriors 2077", genre: "Action", price: 250000, discount: 15, rating: 4.8, owned: false },
    { id: 3, image: imagePath("Racepro.jpg"), name: "Speed Racing Pro 2", genre: "Racing", price: 0, discount: 0, rating: 4.2, owned: false },
    { id: 4, image: imagePath("Darksouls.jpg"), name: "Dark Souls Legacy", genre: "Horror", price: 320000, discount: 25, rating: 4.9, owned: false },
    { id: 5, image: imagePath("reddead.jpeg"), name: "Red Dead Redemption 2", genre: "Adventure", price: 150000, discount: 30, rating: 4.3, owned: false },
    { id: 6, image: imagePath("wukong.jpg"), name: "Black Myth: Wukong", genre: "Action", price: 400000, discount: 10, rating: 4.9, owned: false },
    { id: 7, image: imagePath("TheWitcher.jpg"), name: "The Witcher 3: Wild Hunt", genre: "RPG", price: 280000, discount: 20, rating: 4.6, owned: false },
    { id: 8, image: imagePath("fifa.png"), name: "FIFA Champions", genre: "Sports", price: 350000, discount: 10, rating: 4.4, owned: false },
    { id: 9, image: imagePath("dreadout.jpg"), name: "DreadOut 2", genre: "Horror", price: 200000, discount: 0, rating: 4.1, owned: false },
    { id: 10, image: imagePath("forza.jpg"), name: "Forza Horizon 5", genre: "Racing", price: 220000, discount: 15, rating: 4.8, owned: false },
    { id: 11, image: imagePath("nba.jpg"), name: "NBA 2K25", genre: "Sports", price: 300000, discount: 10, rating: 4.6, owned: false },
    { id: 12, image: imagePath("ark.jpg"), name: "ARK: Survival Evolved", genre: "Adventure", price: 280000, discount: 20, rating: 4.7, owned: false }
];

let cart = [];
let currentTab = 'all';
let library = [];

// e. FUNCTION - Hitung harga setelah diskon
function calculateDiscountedPrice(price, discount) {
    return price - (price * discount / 100);
}

// e. FUNCTION - Format harga ke Rupiah
function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(price);
}

// e. FUNCTION - Render games ke grid
function renderGames() {
    const grid = document.getElementById('gamesGrid');
    grid.innerHTML = '';

    let filteredGames = games;

    // b. KONDISI - Filter berdasarkan tab yang aktif
    if (currentTab !== 'all' && currentTab !== 'library') {
        filteredGames = games.filter(game => game.genre === currentTab);
    }

    // b. KONDISI - Cek hasil pencarian
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (searchTerm !== '') {
        filteredGames = filteredGames.filter(game =>
            game.name.toLowerCase().includes(searchTerm) ||
            game.genre.toLowerCase().includes(searchTerm)
        );
    }

    // b. KONDISI - Tampilkan pesan jika tidak ada game
    if (filteredGames.length === 0) {
        grid.innerHTML = '<div class="empty-message">Tidak ada game yang ditemukan</div>';
        return;
    }

    // c. PERULANGAN - FOR loop untuk render setiap game
    for (let i = 0; i < filteredGames.length; i++) {
        const game = filteredGames[i];
        const finalPrice = calculateDiscountedPrice(game.price, game.discount);

        const card = document.createElement('div');
        card.className = 'game-card';
        card.onclick = () => addToCart(game);

        // b. KONDISI - Tampilkan badge diskon jika ada
        let discountHTML = '';
        if (game.discount > 0) {
            discountHTML = `<span class="small-discount">-${game.discount}%</span>`;
        }

        // b. KONDISI - Tampilkan "FREE" atau harga
        let priceHTML;
        if (game.price === 0) {
            priceHTML = '<span class="price-tag">FREE</span>';
        } else {
            priceHTML = `
                        <span class="price-tag">${formatPrice(finalPrice)}</span>
                        ${discountHTML}
                    `;
        }

        card.innerHTML = `
                    <div class="game-image">
                    <img src="${game.image}" style="width:100%; height:100%; object-fit:cover; border-radius:8px;">
                    </div>
                    <div class="game-info">
                        <div class="game-title">${game.name}</div>
                        <div class="game-genre">${game.genre}</div>
                        <div class="game-rating">⭐ ${game.rating}</div>
                        <div class="game-price">
                            ${priceHTML}
                        </div>
                    </div>
                `;

        grid.appendChild(card);
    }
}

// e. FUNCTION - Render library
function renderLibrary() {
    const grid = document.getElementById('libraryGrid');
    grid.innerHTML = '';

    // b. KONDISI IF-ELSE - Cek apakah library kosong
    if (library.length === 0) {
        grid.innerHTML = '<div class="empty-message">Library Anda masih kosong.<br>Beli game untuk menambahkannya ke library!</div>';
        return;
    } else {
        // c. PERULANGAN - WHILE loop untuk render library items
        let i = 0;
        while (i < library.length) {
            const game = library[i];

            const item = document.createElement('div');
            item.className = 'library-item';
            item.innerHTML = `
                        <div class="library-image">🎮</div>
                        <div class="library-details">
                            <div class="library-title">${game.name}</div>
                            <div class="library-genre">${game.genre}</div>
                            <button class="play-btn" onclick="playGame(${game.id})">▶ Play</button>
                        </div>
                    `;

            grid.appendChild(item);
            i++;
        }
    }
}

// e. FUNCTION dengan INPUT - Tambah ke cart
function addToCart(game) {
    // b. KONDISI - Cek apakah game sudah dimiliki
    if (game.owned) {
        alert('✅ Game ini sudah ada di library Anda!');
        return;
    }

    // b. KONDISI - Cek apakah sudah ada di cart
    const existingItem = cart.find(item => item.id === game.id);

    if (existingItem) {
        alert('⚠️ Game sudah ada di keranjang!');
    } else {
        cart.push({ ...game });
        alert(`✅ ${game.name} ditambahkan ke keranjang!`);
        renderCart();
        updateCartBadge();
    }
}

// e. FUNCTION - Hapus dari cart
function removeFromCart(gameId) {
    // c. PERULANGAN - FOR loop untuk mencari dan menghapus
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === gameId) {
            cart.splice(i, 1);
            break;
        }
    }
    renderCart();
    updateCartBadge();
}

// e. FUNCTION dengan OUTPUT - Render cart
function renderCart() {
    const cartContainer = document.getElementById('cartItems');

    // b. KONDISI - Cek apakah cart kosong
    if (cart.length === 0) {
        cartContainer.innerHTML = '<div class="empty-message">Keranjang kosong</div>';
        document.getElementById('cartTotalPrice').textContent = formatPrice(0);
        return;
    }

    cartContainer.innerHTML = '';
    let total = 0;

    // c. PERULANGAN - MAP untuk render cart items
    cart.map((game) => {
        const finalPrice = calculateDiscountedPrice(game.price, game.discount);
        total += finalPrice;

        const item = document.createElement('div');
        item.className = 'cart-item';
        item.innerHTML = `
                    <div class="cart-item-header">
                        <div>
                            <strong>${game.name}</strong><br>
                            <small style="color: #8f98a0;">${game.genre}</small>
                        </div>
                        <button class="remove-btn" onclick="removeFromCart(${game.id})">✕</button>
                    </div>
                    <div style="color: #a4d007; font-size: 18px; font-weight: bold;">
                        ${formatPrice(finalPrice)}
                    </div>
                `;
        cartContainer.appendChild(item);
    });

    // OUTPUT - Update total harga
    document.getElementById('cartTotalPrice').textContent = formatPrice(total);
}

// e. FUNCTION - Update badge cart
function updateCartBadge() {
    document.getElementById('cartBadge').textContent = cart.length;
}

// e. FUNCTION - Toggle cart modal
function toggleCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.toggle('active');
}

// e. FUNCTION - Close cart jika klik di luar
function closeCartOnOutside(event) {
    if (event.target.id === 'cartModal') {
        toggleCart();
    }
}

// e. FUNCTION - Switch tab navigasi
function switchTab(tab, event) {
    currentTab = tab;

    // Update active tab
    const tabs = document.querySelectorAll('.nav-tab');
    tabs.forEach(t => t.classList.remove('active'));
    // prefer the passed event target; otherwise find by data-tab
    if (event && event.target) {
        event.target.classList.add('active');
    } else {
        const btn = document.querySelector(`.nav-tab[data-tab="${tab}"]`);
        if (btn) btn.classList.add('active');
    }

    // b. KONDISI SWITCH-CASE - Tampilkan section sesuai tab
    switch (tab) {
        case 'library':
            document.getElementById('storeSection').classList.add('hidden');
            document.getElementById('librarySection').classList.remove('hidden');
            renderLibrary();
            break;
        default:
            document.getElementById('storeSection').classList.remove('hidden');
            document.getElementById('librarySection').classList.add('hidden');
            renderGames();
    }
}

// e. FUNCTION dengan INPUT - Search games
function handleSearchKey(event) {
    if (event.key === 'Enter') {
        renderGames();
    }
}

// e. FUNCTION - Play game dari library
function playGame(gameId) {
    // c. PERULANGAN - FOR...OF untuk mencari game
    for (const game of library) {
        if (game.id === gameId) {
            alert(`🎮 Meluncurkan ${game.name}...\n\nSelamat bermain!`);
            break;
        }
    }
}

// e. FUNCTION - Checkout dan tambahkan ke library
function checkout() {
    // b. KONDISI - Validasi cart
    if (cart.length === 0) {
        alert('❌ Keranjang kosong!');
        return;
    }

    // e. FUNCTION - Checkout dan tampilkan modal pembayaran
    function checkout() {
        // b. KONDISI - Validasi cart
        if (cart.length === 0) {
            alert('❌ Keranjang kosong!');
            return;
        }

        // Tutup cart modal dan buka payment modal
        toggleCart();

        // Hitung total dan tampilkan di modal
        const total = cart.reduce((acc, g) => acc + calculateDiscountedPrice(g.price, g.discount), 0);
        document.getElementById('paymentTotal').textContent = formatPrice(total);

        // Reset selection state
        selectedPaymentMethod = null;
        updatePaymentUI();

        // Tampilkan modal pembayaran
        const modal = document.getElementById('paymentModal');
        modal.classList.add('active');
    }

    // Tampilkan panel pembayaran di dalam cart modal
    const panel = document.getElementById('paymentPanel');
    const total = cart.reduce((acc, g) => acc + calculateDiscountedPrice(g.price, g.discount), 0);
    document.getElementById('paymentTotal').textContent = formatPrice(total);
    panel.classList.remove('hidden');
    // reset selection state
    selectedPaymentMethod = null;
    updatePaymentUI();
}

// Payment handling
let selectedPaymentMethod = null;

function selectPaymentMethod(methodId) {
    selectedPaymentMethod = methodId;
    updatePaymentUI();
}

function updatePaymentUI() {
    const methods = document.querySelectorAll('#paymentMethods .method');
    methods.forEach(m => {
        m.classList.toggle('active', m.getAttribute('onclick').includes(`'${selectedPaymentMethod}'`));
    });

    const details = document.getElementById('paymentDetails');
    const confirmBtn = document.getElementById('confirmPayBtn');
    if (!selectedPaymentMethod) {
        details.innerHTML = '<p>Pilih metode pembayaran untuk melihat instruksi.</p>';
        confirmBtn.disabled = true;
        return;
    }

    confirmBtn.disabled = false;

    // Show method-specific instructions (placeholders)
    switch (selectedPaymentMethod) {
        case 'dana':
            details.innerHTML = `
                <strong>Dana</strong>
                <p>Transfer atau scan QR ke nomor: <code>0812-3456-7890</code></p>
                <p>Setelah membayar, klik "Bayar" untuk melanjutkan.</p>
            `;
            break;
        case 'gopay':
            details.innerHTML = `
                <strong>GoPay</strong>
                <p>Transfer atau scan lewat aplikasi GoPay ke akun: <code>gopay:081234567890</code></p>
                <p>Setelah membayar, klik "Bayar" untuk melanjutkan.</p>
            `;
            break;
        case 'shopeepay':
            details.innerHTML = `
                <strong>ShopeePay</strong>
                <p>Gunakan ShopeePay ke akun: <code>shopee.pay/081234567890</code></p>
                <p>Setelah membayar, klik "Bayar" untuk melanjutkan.</p>
            `;
            break;
        case 'qris':
            details.innerHTML = `
                <strong>QRIS</strong>
                <p>Scan QRIS berikut untuk membayar (contoh):</p>
                <div style="text-align:center; font-size:36px;">🔳📷</div>
                <p>Setelah melakukan scan dan pembayaran, klik "Bayar".</p>
            `;
            break;
        case 'bank':
            details.innerHTML = `
                <strong>Transfer Bank</strong>
                <p>Transfer ke rekening:</p>
                <ul>
                    <li>Bank: BCA</li>
                    <li>Nomor: <code>123-456-7890</code></li>
                    <li>Atas Nama: GameStore</li>
                </ul>
                <p>Setelah transfer, klik "Bayar".</p>
            `;
            break;
        default:
            details.innerHTML = '<p>Instruksi tidak tersedia.</p>';
    }
}

function closePaymentPanel() {
    document.getElementById('paymentPanel').classList.add('hidden');
}

function confirmPayment() {
    if (!selectedPaymentMethod) {
        alert('Pilih metode pembayaran terlebih dahulu');
        return;
    }

    // Simulate payment success and complete order
    cart.forEach(game => {
        library.push({ ...game });
        const originalGame = games.find(g => g.id === game.id);
        if (originalGame) originalGame.owned = true;
    });

    const methodName = ({ dana: 'Dana', gopay: 'GoPay', shopeepay: 'ShopeePay', qris: 'QRIS', bank: 'Transfer Bank' })[selectedPaymentMethod] || selectedPaymentMethod;

    alert(`✅ Pembayaran berhasil melalui ${methodName}!\nGame telah ditambahkan ke Library.`);

    // clear cart and UI
    cart = [];
    renderCart();
    updateCartBadge();
    closePaymentPanel();
    toggleCart();
}

// Inisialisasi
renderGames();
renderCart();
updateCartBadge();
