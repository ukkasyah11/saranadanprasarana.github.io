// Global variables
let dataSarana = JSON.parse(localStorage.getItem('dataSarana')) || [];
let currentUser = localStorage.getItem('currentUser') || '';
let editingIndex = -1;

// Constants for user credentials
const USERS = {
    'admin': { password: 'admin123', role: 'Administrator' },
    'guru': { password: 'guru123', role: 'Guru' }
};

// Utility functions
const showLoading = () => {
    document.getElementById('loading').style.display = 'flex';
};

const hideLoading = () => {
    document.getElementById('loading').style.display = 'none';
};

const showAlert = (message, type = 'success') => {
    const alertBox = document.getElementById('alertBox');
    const alertMessage = document.getElementById('alertMessage');
    
    alertBox.className = `alert ${type}`;
    alertMessage.textContent = message;
    alertBox.style.display = 'flex';
    
    setTimeout(() => {
        alertBox.style.display = 'none';
    }, 4000);
};

const closeAlert = () => {
    document.getElementById('alertBox').style.display = 'none';
};

// Validation functions
const validateLoginForm = () => {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    
    clearErrors();
    
    let isValid = true;
    
    if (!username) {
        showFieldError('usernameError', 'Username tidak boleh kosong');
        isValid = false;
    }
    
    if (!password) {
        showFieldError('passwordError', 'Password tidak boleh kosong');
        isValid = false;
    }
    
    return isValid;
};

const validateSaranaForm = () => {
    clearErrors();
    
    let isValid = true;
    const ruangan = document.getElementById('ruangan').value;
    const manualRuangan = document.getElementById('manualRuangan').value.trim();
    const sarana = document.getElementById('sarana').value;
    const jumlah = document.getElementById('jumlah').value;
    
    if (!ruangan) {
        showFieldError('ruanganError', 'Ruangan harus dipilih');
        isValid = false;
    }
    
    if (ruangan === 'Manual' && !manualRuangan) {
        showFieldError('manualRuanganError', 'Nama ruangan manual harus diisi');
        isValid = false;
    }
    
    if (!sarana) {
        showFieldError('saranaError', 'Jenis sarana harus dipilih');
        isValid = false;
    }
    
    if (!jumlah || parseInt(jumlah) < 1) {
        showFieldError('jumlahError', 'Jumlah harus diisi dan lebih dari 0');
        isValid = false;
    }
    
    return isValid;
};

const showFieldError = (fieldId, message) => {
    const errorElement = document.getElementById(fieldId);
    errorElement.textContent = message;
};

const clearErrors = () => {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => element.textContent = '');
};

// Password toggle functionality
const togglePassword = () => {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.getElementById('passwordToggleIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.className = 'fas fa-eye-slash';
    } else {
        passwordInput.type = 'password';
        toggleIcon.className = 'fas fa-eye';
    }
};

// Authentication functions
const login = () => {
    if (!validateLoginForm()) return;
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    
    showLoading();
    
    // Simulate API call delay
    setTimeout(() => {
        hideLoading();
        
        if (USERS[username] && USERS[username].password === password) {
            currentUser = username;
            localStorage.setItem('currentUser', currentUser);
            
            document.getElementById('loginPage').style.display = 'none';
            document.getElementById('dashboard').style.display = 'block';
            
            updateDashboard();
            updateWelcomeMessage();
            showAlert(`Selamat datang, ${USERS[username].role}!`, 'success');
            
            // Clear login form
            document.getElementById('loginForm').reset();
            clearErrors();
        } else {
            showAlert('Username atau password salah!', 'error');
        }
    }, 800);
};

const logout = () => {
    showConfirmModal(
        'Apakah Anda yakin ingin logout?',
        () => {
            currentUser = '';
            localStorage.removeItem('currentUser');
            
            document.getElementById('dashboard').style.display = 'none';
            document.getElementById('loginPage').style.display = 'block';
            
            hideAllSections();
            resetForm();
            showAlert('Logout berhasil', 'info');
        }
    );
};

const updateWelcomeMessage = () => {
    const welcomeElement = document.getElementById('welcomeMessage');
    if (currentUser && USERS[currentUser]) {
        welcomeElement.textContent = `Selamat datang, ${USERS[currentUser].role}`;
    }
};

// Navigation functions
const showSection = (sectionId) => {
    hideAllSections();
    document.getElementById(sectionId).style.display = 'block';
    
    if (sectionId === 'viewSection') {
        populateFilters();
        displaySarana();
    }
    
    if (sectionId === 'formSection') {
        resetForm();
    }
};

const hideAllSections = () => {
    const sections = ['formSection', 'viewSection'];
    sections.forEach(id => {
        document.getElementById(id).style.display = 'none';
    });
};

// Manual room input toggle
const toggleManualRuangan = () => {
    const ruanganSelect = document.getElementById('ruangan');
    const manualGroup = document.getElementById('manualRuanganGroup');
    const manualInput = document.getElementById('manualRuangan');
    
    if (ruanganSelect.value === 'Manual') {
        manualGroup.style.display = 'block';
        manualInput.required = true;
    } else {
        manualGroup.style.display = 'none';
        manualInput.required = false;
        manualInput.value = '';
    }
    clearErrors();
};

// Sarana management functions
const tambahSarana = () => {
    if (!validateSaranaForm()) return;
    
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        
        let ruangan = document.getElementById('ruangan').value;
        const manualRuangan = document.getElementById('manualRuangan').value.trim();
        const sarana = document.getElementById('sarana').value;
        const jumlah = parseInt(document.getElementById('jumlah').value);
        const kondisi = document.getElementById('kondisi').value;
        const keterangan = document.getElementById('keterangan').value.trim();
        
        if (ruangan === 'Manual') {
            ruangan = manualRuangan;
        }
        
        const saranaData = {
            id: Date.now(),
            ruangan,
            sarana,
            jumlah,
            kondisi,
            keterangan,
            tanggalInput: new Date().toLocaleDateString('id-ID'),
            createdBy: currentUser
        };
        
        if (editingIndex >= 0) {
            dataSarana[editingIndex] = saranaData;
            editingIndex = -1;
            showAlert('Data sarana berhasil diperbarui!', 'success');
            document.getElementById('formTitle').textContent = 'Tambah Sarana';
            document.getElementById('submitButtonText').textContent = 'Simpan';
        } else {
            dataSarana.push(saranaData);
            showAlert('Sarana berhasil ditambahkan!', 'success');
        }
        
        localStorage.setItem('dataSarana', JSON.stringify(dataSarana));
        updateDashboard();
        resetForm();
    }, 500);
};

const resetForm = () => {
    document.getElementById('saranaForm').reset();
    document.getElementById('kondisi').value = 'Baik';
    toggleManualRuangan();
    clearErrors();
    editingIndex = -1;
    document.getElementById('formTitle').textContent = 'Tambah Sarana';
    document.getElementById('submitButtonText').textContent = 'Simpan';
};

const editSarana = (index) => {
    const item = dataSarana[index];
    editingIndex = index;
    
    // Check if room is in predefined list
    const ruanganSelect = document.getElementById('ruangan');
    const ruanganOptions = Array.from(ruanganSelect.options).map(option => option.value);
    
    if (ruanganOptions.includes(item.ruangan)) {
        ruanganSelect.value = item.ruangan;
    } else {
        ruanganSelect.value = 'Manual';
        document.getElementById('manualRuangan').value = item.ruangan;
    }
    
    document.getElementById('sarana').value = item.sarana;
    document.getElementById('jumlah').value = item.jumlah;
    document.getElementById('kondisi').value = item.kondisi || 'Baik';
    document.getElementById('keterangan').value = item.keterangan || '';
    
    toggleManualRuangan();
    
    document.getElementById('formTitle').textContent = 'Edit Sarana';
    document.getElementById('submitButtonText').textContent = 'Update';
    
    showSection('formSection');
    showAlert('Data dimuat untuk pengeditan', 'info');
};

const hapusSarana = (index) => {
    const item = dataSarana[index];
    showConfirmModal(
        `Hapus ${item.sarana} di ${item.ruangan}?`,
        () => {
            dataSarana.splice(index, 1);
            localStorage.setItem('dataSarana', JSON.stringify(dataSarana));
            updateDashboard();
            displaySarana();
            showAlert('Data berhasil dihapus', 'success');
        }
    );
};

// Display functions
const displaySarana = () => {
    const tableBody = document.getElementById('saranaTableBody');
    const noDataMessage = document.getElementById('noDataMessage');
    
    if (dataSarana.length === 0) {
        tableBody.innerHTML = '';
        noDataMessage.style.display = 'block';
        return;
    }
    
    noDataMessage.style.display = 'none';
    
    let filteredData = filterData();
    
    if (filteredData.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="8" style="text-align: center; padding: 30px; color: #666;">Tidak ada data yang sesuai dengan filter</td></tr>';
        return;
    }
    
    tableBody.innerHTML = '';
    filteredData.forEach((item, originalIndex) => {
        const actualIndex = dataSarana.findIndex(data => data.id === item.id);
        const row = tableBody.insertRow();
        
        row.innerHTML = `
            <td>${originalIndex + 1}</td>
            <td>${item.ruangan}</td>
            <td>${item.sarana}</td>
            <td>${item.jumlah}</td>
            <td><span class="kondisi-badge kondisi-${item.kondisi.toLowerCase().replace(/ /g, '-')}">${item.kondisi}</span></td>
            <td>${item.keterangan || '-'}</td>
            <td>${item.tanggalInput}</td>
            <td class="action-buttons">
                <button onclick="editSarana(${actualIndex})" class="btn-small btn-edit">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button onclick="hapusSarana(${actualIndex})" class="btn-small btn-delete">
                    <i class="fas fa-trash"></i> Hapus
                </button>
            </td>
        `;
    });
};

const updateDashboard = () => {
    const uniqueRuangan = new Set(dataSarana.map(item => item.ruangan)).size;
    const totalSarana = dataSarana.length;
    const totalItem = dataSarana.reduce((sum, item) => sum + item.jumlah, 0);
    
    document.getElementById('totalRuangan').textContent = uniqueRuangan;
    document.getElementById('totalSarana').textContent = totalSarana;
    document.getElementById('totalItem').textContent = totalItem;
};

// Filter and search functions
const populateFilters = () => {
    const filterRuangan = document.getElementById('filterRuangan');
    const uniqueRuangan = [...new Set(dataSarana.map(item => item.ruangan))];
    
    filterRuangan.innerHTML = '<option value="">Semua Ruangan</option>';
    uniqueRuangan.forEach(ruangan => {
        const option = document.createElement('option');
        option.value = ruangan;
        option.textContent = ruangan;
        filterRuangan.appendChild(option);
    });
};

const filterData = () => {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filterRuangan = document.getElementById('filterRuangan').value;
    const filterKondisi = document.getElementById('filterKondisi').value;
    
    return dataSarana.filter(item => {
        const matchesSearch = 
            item.ruangan.toLowerCase().includes(searchTerm) ||
            item.sarana.toLowerCase().includes(searchTerm) ||
            item.keterangan.toLowerCase().includes(searchTerm);
        
        const matchesRuangan = !filterRuangan || item.ruangan === filterRuangan;
        const matchesKondisi = !filterKondisi || item.kondisi === filterKondisi;
        
        return matchesSearch && matchesRuangan && matchesKondisi;
    });
};

const filterTable = () => {
    displaySarana();
};

// Export functionality
const exportData = () => {
    if (dataSarana.length === 0) {
        showAlert('Tidak ada data untuk di-export', 'warning');
        return;
    }
    
    const headers = ['No', 'Ruangan', 'Sarana', 'Jumlah', 'Kondisi', 'Keterangan', 'Tanggal Input'];
    const csvContent = [
        headers.join(','),
        ...dataSarana.map((item, index) => [
            index + 1,
            `"${item.ruangan}"`,
            `"${item.sarana}"`,
            item.jumlah,
            `"${item.kondisi}"`,
            `"${item.keterangan || ''}"`,
            `"${item.tanggalInput}"`
        ].join(','))
    ].join('\\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `sarana-prasarana-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showAlert('Data berhasil di-export', 'success');
};

// Modal functions
const showConfirmModal = (message, onConfirm) => {
    const modal = document.getElementById('confirmModal');
    const confirmMessage = document.getElementById('confirmMessage');
    const confirmYes = document.getElementById('confirmYes');
    const confirmNo = document.getElementById('confirmNo');
    
    confirmMessage.textContent = message;
    modal.style.display = 'flex';
    
    confirmYes.onclick = () => {
        modal.style.display = 'none';
        onConfirm();
    };
    
    confirmNo.onclick = () => {
        modal.style.display = 'none';
    };
    
    // Close modal when clicking outside
    modal.onclick = (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    };
};

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initialize app
    updateDashboard();
    
    // Check if user is already logged in
    if (currentUser && USERS[currentUser]) {
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('dashboard').style.display = 'block';
        updateWelcomeMessage();
    }
    
    // Login form event listener
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        login();
    });
    
    // Sarana form event listener
    document.getElementById('saranaForm').addEventListener('submit', (e) => {
        e.preventDefault();
        tambahSarana();
    });
    
    // Enter key support for login
    document.getElementById('password').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            login();
        }
    });
    
    // Real-time search
    document.getElementById('searchInput').addEventListener('input', filterTable);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl+L for logout (when logged in)
        if (e.ctrlKey && e.key === 'l' && currentUser) {
            e.preventDefault();
            logout();
        }
        
        // Escape key to close modal
        if (e.key === 'Escape') {
            document.getElementById('confirmModal').style.display = 'none';
            closeAlert();
        }
    });
});

// Auto-save data periodically
setInterval(() => {
    if (dataSarana.length > 0) {
        localStorage.setItem('dataSarana', JSON.stringify(dataSarana));
    }
}, 30000); // Auto-save every 30 seconds

// Handle page refresh/close
window.addEventListener('beforeunload', () => {
    if (dataSarana.length > 0) {
        localStorage.setItem('dataSarana', JSON.stringify(dataSarana));
    }
});
