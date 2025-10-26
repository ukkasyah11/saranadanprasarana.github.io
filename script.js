// Data management and state
let dataSarana = JSON.parse(localStorage.getItem('dataSarana')) || [];
let loggedIn = false;
let currentUser = '';
let editIndex = -1;

// Authentication functions
function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('loginMessage');
    
    if (!username || !password) {
        message.textContent = 'Mohon isi username dan password!';
        return;
    }
    
    if ((username === 'admin' && password === 'admin123') || (username === 'guru' && password === 'guru123')) {
        loggedIn = true;
        currentUser = username;
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('dashboard').style.display = 'block';
        document.getElementById('currentUser').textContent = username.charAt(0).toUpperCase() + username.slice(1);
        message.textContent = '';
        updateDashboard();
        populateFilters();
    } else {
        message.textContent = 'Username atau password salah!';
        // Clear password field
        document.getElementById('password').value = '';
    }
}

function logout() {
    if (confirm('Yakin ingin logout?')) {
        loggedIn = false;
        currentUser = '';
        editIndex = -1;
        document.getElementById('dashboard').style.display = 'none';
        document.getElementById('loginPage').style.display = 'block';
        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
        hideAllSections();
        resetForm();
    }
}

// Navigation functions
function showSection(sectionId) {
    hideAllSections();
    document.getElementById(sectionId).style.display = 'block';
    
    if (sectionId === 'viewSection') {
        tampilkanSarana();
        populateFilters();
    } else if (sectionId === 'reportSection') {
        generateReport();
    } else if (sectionId === 'formSection') {
        resetForm();
    }
}

function hideAllSections() {
    const sections = ['formSection', 'viewSection', 'reportSection'];
    sections.forEach(section => {
        document.getElementById(section).style.display = 'none';
    });
}

// Form handling functions
function toggleManualRuangan() {
    const ruanganSelect = document.getElementById('ruangan');
    const manualInput = document.getElementById('manualRuangan');
    const labelManual = document.getElementById('labelManualRuangan');
    
    if (ruanganSelect.value === 'Manual') {
        manualInput.style.display = 'block';
        labelManual.style.display = 'block';
        manualInput.required = true;
        manualInput.focus();
    } else {
        manualInput.style.display = 'none';
        labelManual.style.display = 'none';
        manualInput.required = false;
        manualInput.value = '';
    }
}

function toggleManualSarana() {
    const saranaSelect = document.getElementById('sarana');
    const manualInput = document.getElementById('manualSarana');
    const labelManual = document.getElementById('labelManualSarana');
    
    if (saranaSelect.value === 'Manual') {
        manualInput.style.display = 'block';
        labelManual.style.display = 'block';
        manualInput.required = true;
        manualInput.focus();
    } else {
        manualInput.style.display = 'none';
        labelManual.style.display = 'none';
        manualInput.required = false;
        manualInput.value = '';
    }
}

function resetForm() {
    document.getElementById('ruangan').value = '';
    document.getElementById('manualRuangan').value = '';
    document.getElementById('sarana').value = '';
    document.getElementById('manualSarana').value = '';
    document.getElementById('kondisi').value = '';
    document.getElementById('jumlah').value = '';
    document.getElementById('keterangan').value = '';
    
    toggleManualRuangan();
    toggleManualSarana();
    editIndex = -1;
    
    // Update button text
    const saveBtn = document.querySelector('.btn-primary');
    saveBtn.innerHTML = '<i class="fas fa-save"></i> Simpan';
}

function tambahSarana() {
    if (!loggedIn) return;
    
    let ruangan = document.getElementById('ruangan').value;
    const manualRuangan = document.getElementById('manualRuangan').value;
    let sarana = document.getElementById('sarana').value;
    const manualSarana = document.getElementById('manualSarana').value;
    const kondisi = document.getElementById('kondisi').value;
    const jumlah = document.getElementById('jumlah').value;
    const keterangan = document.getElementById('keterangan').value;
    
    // Handle manual input
    if (ruangan === 'Manual') {
        ruangan = manualRuangan.trim();
    }
    
    if (sarana === 'Manual') {
        sarana = manualSarana.trim();
    }
    
    // Validation
    if (!ruangan || !sarana || !kondisi || !jumlah) {
        alert('Harap isi semua field yang wajib!');
        return;
    }
    
    if (parseInt(jumlah) <= 0) {
        alert('Jumlah harus lebih dari 0!');
        return;
    }
    
    const saranaData = {
        ruangan: ruangan,
        sarana: sarana,
        kondisi: kondisi,
        jumlah: parseInt(jumlah),
        keterangan: keterangan.trim(),
        tanggal: new Date().toLocaleDateString('id-ID'),
        user: currentUser
    };
    
    if (editIndex >= 0) {
        // Edit existing item
        dataSarana[editIndex] = saranaData;
        alert('Sarana berhasil diperbarui!');
        editIndex = -1;
    } else {
        // Add new item
        dataSarana.push(saranaData);
        alert('Sarana berhasil ditambahkan!');
    }
    
    localStorage.setItem('dataSarana', JSON.stringify(dataSarana));
    updateDashboard();
    resetForm();
    
    // Ask if user wants to add more
    if (confirm('Apakah ingin menambahkan sarana lagi?')) {
        // Stay in form
    } else {
        showSection('dashboard');
    }
}

// Display and management functions
function tampilkanSarana() {
    const table = document.getElementById('saranaTable');
    const filterRuangan = document.getElementById('filterRuangan').value;
    const filterKondisi = document.getElementById('filterKondisi').value;
    
    table.innerHTML = '';
    
    let filteredData = dataSarana.filter(item => {
        const matchRuangan = !filterRuangan || item.ruangan === filterRuangan;
        const matchKondisi = !filterKondisi || item.kondisi === filterKondisi;
        return matchRuangan && matchKondisi;
    });
    
    if (filteredData.length === 0) {
        table.innerHTML = '<tr><td colspan="8" style="text-align: center; padding: 20px; color: #666;">Tidak ada data sarana</td></tr>';
        return;
    }
    
    filteredData.forEach((item, index) => {
        const originalIndex = dataSarana.indexOf(item);
        const row = table.insertRow();
        
        row.insertCell(0).textContent = index + 1;
        row.insertCell(1).textContent = item.ruangan;
        row.insertCell(2).textContent = item.sarana;
        
        const kondisiCell = row.insertCell(3);
        kondisiCell.textContent = item.kondisi;
        kondisiCell.className = `kondisi-${item.kondisi.toLowerCase().replace(' ', '-')}`;
        
        row.insertCell(4).textContent = item.jumlah;
        row.insertCell(5).textContent = item.keterangan || '-';
        row.insertCell(6).textContent = item.tanggal;
        
        const actions = row.insertCell(7);
        actions.innerHTML = `
            <div class="action-buttons">
                <button onclick="editSarana(${originalIndex})" class="edit-btn">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button onclick="hapusSarana(${originalIndex})" class="delete-btn">
                    <i class="fas fa-trash"></i> Hapus
                </button>
            </div>
        `;
    });
}

function editSarana(index) {
    const item = dataSarana[index];
    
    // Check if ruangan exists in dropdown
    const ruanganSelect = document.getElementById('ruangan');
    let ruanganFound = false;
    for (let option of ruanganSelect.options) {
        if (option.value === item.ruangan) {
            ruanganSelect.value = item.ruangan;
            ruanganFound = true;
            break;
        }
    }
    
    if (!ruanganFound) {
        ruanganSelect.value = 'Manual';
        document.getElementById('manualRuangan').value = item.ruangan;
    }
    
    // Check if sarana exists in dropdown
    const saranaSelect = document.getElementById('sarana');
    let saranaFound = false;
    for (let option of saranaSelect.options) {
        if (option.value === item.sarana) {
            saranaSelect.value = item.sarana;
            saranaFound = true;
            break;
        }
    }
    
    if (!saranaFound) {
        saranaSelect.value = 'Manual';
        document.getElementById('manualSarana').value = item.sarana;
    }
    
    document.getElementById('kondisi').value = item.kondisi;
    document.getElementById('jumlah').value = item.jumlah;
    document.getElementById('keterangan').value = item.keterangan || '';
    
    toggleManualRuangan();
    toggleManualSarana();
    
    editIndex = index;
    
    // Update button text
    const saveBtn = document.querySelector('.btn-primary');
    saveBtn.innerHTML = '<i class="fas fa-save"></i> Update';
    
    showSection('formSection');
}

function hapusSarana(index) {
    const item = dataSarana[index];
    if (confirm(`Yakin ingin menghapus ${item.sarana} di ${item.ruangan}?`)) {
        dataSarana.splice(index, 1);
        localStorage.setItem('dataSarana', JSON.stringify(dataSarana));
        updateDashboard();
        tampilkanSarana();
        populateFilters();
        alert('Sarana berhasil dihapus!');
    }
}

function populateFilters() {
    const filterRuangan = document.getElementById('filterRuangan');
    const uniqueRuangan = [...new Set(dataSarana.map(item => item.ruangan))];
    
    // Clear existing options except first
    filterRuangan.innerHTML = '<option value="">Semua Ruangan</option>';
    
    uniqueRuangan.forEach(ruangan => {
        const option = document.createElement('option');
        option.value = ruangan;
        option.textContent = ruangan;
        filterRuangan.appendChild(option);
    });
}

// Dashboard and reporting functions
function updateDashboard() {
    const uniqueRuangan = new Set(dataSarana.map(item => item.ruangan)).size;
    const totalSarana = dataSarana.length;
    const totalItem = dataSarana.reduce((sum, item) => sum + item.jumlah, 0);
    
    document.getElementById('totalRuangan').textContent = uniqueRuangan;
    document.getElementById('totalSarana').textContent = totalSarana;
    document.getElementById('totalItem').textContent = totalItem;
}

function generateReport() {
    const kondisiBaik = dataSarana.filter(item => item.kondisi === 'Baik').length;
    const rusakRingan = dataSarana.filter(item => item.kondisi === 'Rusak Ringan').length;
    const rusakBerat = dataSarana.filter(item => item.kondisi === 'Rusak Berat').length;
    
    document.getElementById('kondisiBaik').textContent = kondisiBaik;
    document.getElementById('rusakRingan').textContent = rusakRingan;
    document.getElementById('rusakBerat').textContent = rusakBerat;
    
    // Generate detailed report
    const reportDetail = document.getElementById('reportDetail');
    let reportHTML = '<h3>Detail Laporan per Ruangan</h3>';
    
    const ruanganData = {};
    dataSarana.forEach(item => {
        if (!ruanganData[item.ruangan]) {
            ruanganData[item.ruangan] = {
                baik: 0,
                rusakRingan: 0,
                rusakBerat: 0,
                total: 0
            };
        }
        ruanganData[item.ruangan][item.kondisi === 'Baik' ? 'baik' : 
                                  item.kondisi === 'Rusak Ringan' ? 'rusakRingan' : 'rusakBerat']++;
        ruanganData[item.ruangan].total++;
    });
    
    if (Object.keys(ruanganData).length > 0) {
        reportHTML += '<table><thead><tr><th>Ruangan</th><th>Baik</th><th>Rusak Ringan</th><th>Rusak Berat</th><th>Total</th></tr></thead><tbody>';
        
        Object.keys(ruanganData).sort().forEach(ruangan => {
            const data = ruanganData[ruangan];
            reportHTML += `
                <tr>
                    <td>${ruangan}</td>
                    <td class="kondisi-baik">${data.baik}</td>
                    <td class="kondisi-rusak-ringan">${data.rusakRingan}</td>
                    <td class="kondisi-rusak-berat">${data.rusakBerat}</td>
                    <td><strong>${data.total}</strong></td>
                </tr>
            `;
        });
        
        reportHTML += '</tbody></table>';
    } else {
        reportHTML += '<p style="text-align: center; color: #666;">Belum ada data untuk ditampilkan</p>';
    }
    
    reportDetail.innerHTML = reportHTML;
}

// Export functionality
function exportData() {
    if (dataSarana.length === 0) {
        alert('Tidak ada data untuk diekspor!');
        return;
    }
    
    let csvContent = "No,Ruangan,Sarana,Kondisi,Jumlah,Keterangan,Tanggal Input,User\n";
    
    dataSarana.forEach((item, index) => {
        const row = [
            index + 1,
            `"${item.ruangan}"`,
            `"${item.sarana}"`,
            `"${item.kondisi}"`,
            item.jumlah,
            `"${item.keterangan || ''}"`,
            `"${item.tanggal}"`,
            `"${item.user || ''}"`
        ].join(',');
        csvContent += row + "\n";
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `data-sarana-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    alert('Data berhasil diekspor!');
}

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Enter to login
    if (event.key === 'Enter' && document.getElementById('loginPage').style.display !== 'none') {
        if (document.getElementById('username').value && document.getElementById('password').value) {
            login();
        }
    }
    
    // Esc to go back
    if (event.key === 'Escape' && loggedIn) {
        const visibleSections = ['formSection', 'viewSection', 'reportSection'];
        const currentSection = visibleSections.find(section => 
            document.getElementById(section).style.display !== 'none'
        );
        
        if (currentSection) {
            showSection('dashboard');
        }
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateDashboard();
    
    // Focus on username field
    document.getElementById('username').focus();
    
    // Add some demo data if none exists
    if (dataSarana.length === 0) {
        const demoData = [
            {
                ruangan: "Ruang Kelas 1A",
                sarana: "Meja Siswa",
                kondisi: "Baik",
                jumlah: 20,
                keterangan: "Meja standar untuk siswa",
                tanggal: new Date().toLocaleDateString('id-ID'),
                user: "admin"
            },
            {
                ruangan: "Ruang Kelas 1A",
                sarana: "Kursi Siswa",
                kondisi: "Baik",
                jumlah: 20,
                keterangan: "Kursi kayu standar",
                tanggal: new Date().toLocaleDateString('id-ID'),
                user: "admin"
            },
            {
                ruangan: "Lab Komputer",
                sarana: "Komputer",
                kondisi: "Rusak Ringan",
                jumlah: 2,
                keterangan: "Perlu servis keyboard",
                tanggal: new Date().toLocaleDateString('id-ID'),
                user: "guru"
            }
        ];
        
        dataSarana = demoData;
        localStorage.setItem('dataSarana', JSON.stringify(dataSarana));
        updateDashboard();
    }
});
