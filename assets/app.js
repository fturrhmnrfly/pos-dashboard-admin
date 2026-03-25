// ============ SIDEBAR & THEME MANAGEMENT ============

// Toggle Sidebar untuk Mobile ONLY
function toggleSidebar() {
    if (window.innerWidth <= 768) {
        const sidebar = document.getElementById('sidebar');
        const body = document.body;
        const isOpen = sidebar.classList.toggle('open');
        
        if (isOpen) {
            body.classList.add('sidebar-backdrop');
        } else {
            body.classList.remove('sidebar-backdrop');
        }
    }
}

// Close sidebar when clicking outside
document.addEventListener('click', function(event) {
    if (window.innerWidth <= 768) {
        const sidebar = document.getElementById('sidebar');
        const toggleBtn = document.querySelector('.navbar button[onclick="toggleSidebar()"]');
        
        if (sidebar && sidebar.classList.contains('open')) {
            if (!sidebar.contains(event.target) && !toggleBtn?.contains(event.target)) {
                sidebar.classList.remove('open');
                document.body.classList.remove('sidebar-backdrop');
            }
        }
    }
});

// Close sidebar on touch/swipe
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    if (window.innerWidth <= 768) {
        const sidebar = document.getElementById('sidebar');
        const swipeThreshold = 50;
        
        // Swipe from left to right (open)
        if (touchEndX - touchStartX > swipeThreshold) {
            sidebar?.classList.add('open');
            document.body.classList.add('sidebar-backdrop');
        }
        // Swipe from right to left (close)
        if (touchStartX - touchEndX > swipeThreshold) {
            sidebar?.classList.remove('open');
            document.body.classList.remove('sidebar-backdrop');
        }
    }
}

// Toggle Dark Mode dengan localStorage
function toggleDarkMode() {
    const body = document.body;
    const isDark = body.classList.toggle('dark');
    localStorage.setItem('darkMode', isDark ? 'true' : 'false');
    document.documentElement.style.transition = 'background-color 0.3s ease';
}

// Update navbar buttons visibility
function updateNavbarButtons() {
    const toggleBtn = document.querySelector('.navbar button[onclick="toggleSidebar()"]');
    if (toggleBtn) {
        if (window.innerWidth <= 768) {
            toggleBtn.classList.remove('hidden-desktop');
        } else {
            toggleBtn.classList.add('hidden-desktop');
        }
    }
}

// ============ INITIALIZATION ============

document.addEventListener('DOMContentLoaded', function() {
    // Load Dark Mode
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark');
    }

    // Set active link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.sidebar a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Close sidebar on mobile when clicking links
    if (window.innerWidth <= 768) {
        document.querySelectorAll('.sidebar a').forEach(link => {
            link.addEventListener('click', function() {
                document.getElementById('sidebar')?.classList.remove('open');
            });
        });
    }

    updateNavbarButtons();
});

// Handle Window Resize
window.addEventListener('resize', function() {
    updateNavbarButtons();
    
    if (window.innerWidth > 768) {
        document.getElementById('sidebar')?.classList.remove('open');
    }
});

// ============ CRUD MANAGEMENT WITH SWEET ALERT ============

// PRODUCTS CRUD
const ProductsDB = {
    getAll: () => JSON.parse(localStorage.getItem('products') || '[]'),
    add: (product) => {
        const products = ProductsDB.getAll();
        product.id = Date.now();
        products.push(product);
        localStorage.setItem('products', JSON.stringify(products));
        return product;
    },
    update: (id, product) => {
        let products = ProductsDB.getAll();
        products = products.map(p => p.id == id ? {...p, ...product} : p);
        localStorage.setItem('products', JSON.stringify(products));
    },
    delete: (id) => {
        const products = ProductsDB.getAll().filter(p => p.id != id);
        localStorage.setItem('products', JSON.stringify(products));
    }
};

// USERS CRUD
const UsersDB = {
    getAll: () => JSON.parse(localStorage.getItem('users') || '[]'),
    add: (user) => {
        const users = UsersDB.getAll();
        user.id = Date.now();
        users.push(user);
        localStorage.setItem('users', JSON.stringify(users));
        return user;
    },
    update: (id, user) => {
        let users = UsersDB.getAll();
        users = users.map(u => u.id == id ? {...u, ...user} : u);
        localStorage.setItem('users', JSON.stringify(users));
    },
    delete: (id) => {
        const users = UsersDB.getAll().filter(u => u.id != id);
        localStorage.setItem('users', JSON.stringify(users));
    }
};

// TRANSACTIONS CRUD
const TransactionsDB = {
    getAll: () => JSON.parse(localStorage.getItem('transactions') || '[]'),
    add: (transaction) => {
        const transactions = TransactionsDB.getAll();
        transaction.id = Date.now();
        transactions.push(transaction);
        localStorage.setItem('transactions', JSON.stringify(transactions));
        return transaction;
    },
    update: (id, transaction) => {
        let transactions = TransactionsDB.getAll();
        transactions = transactions.map(t => t.id == id ? {...t, ...transaction} : t);
        localStorage.setItem('transactions', JSON.stringify(transactions));
    },
    delete: (id) => {
        const transactions = TransactionsDB.getAll().filter(t => t.id != id);
        localStorage.setItem('transactions', JSON.stringify(transactions));
    }
};

// Sweet Alert Functions
function showDeleteConfirm(id, type, callback) {
    Swal.fire({
        title: 'Hapus Data?',
        text: 'Data yang dihapus tidak dapat dikembalikan!',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#DC2626',
        cancelButtonColor: '#6B7280',
        confirmButtonText: 'Ya, Hapus!',
        cancelButtonText: 'Batal',
        backdrop: `rgba(0,0,0,0.4)`,
        animation: true,
    }).then((result) => {
        if (result.isConfirmed) {
            callback();
            Swal.fire({
                title: 'Terhapus!',
                text: 'Data berhasil dihapus.',
                icon: 'success',
                timer: 1500,
                backdrop: `rgba(0,0,0,0.4)`,
            });
        }
    });
}

function showSuccessAlert(title, message) {
    Swal.fire({
        title: title,
        text: message,
        icon: 'success',
        timer: 2000,
        backdrop: `rgba(0,0,0,0.4)`,
        showConfirmButton: false,
    });
}

function showErrorAlert(title, message) {
    Swal.fire({
        title: title,
        text: message,
        icon: 'error',
        backdrop: `rgba(0,0,0,0.4)`,
    });
}

// Logout Function
function handleLogout() {
    Swal.fire({
        title: 'Logout?',
        text: 'Yakin ingin keluar dari aplikasi?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#DC2626',
        cancelButtonColor: '#6B7280',
        confirmButtonText: 'Ya, Keluar',
        cancelButtonText: 'Batal',
        backdrop: `rgba(0,0,0,0.4)`,
        animation: true,
    }).then((result) => {
        if (result.isConfirmed) {
            // Clear session data
            sessionStorage.clear();
            // Optional: Clear localStorage if you want to reset everything
            // localStorage.clear();
            
            // Redirect to login page
            window.location.href = 'login.html';
        }
    });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});