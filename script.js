/* ==========================================================================
   1. DATA DEFAULT PENGURUS & GALERI (BISA DIEDIT MANUAL DI SINI)
   Catatan: Anda bisa mengganti URL foto dengan file foto di folder lokal,
   misalnya: photo: "img/foto-ketua.jpg"
   ========================================================================== */
const defaultMembers = [
    {
        id: 1,
        name: "Alya Putri Rahmawati",
        role: "Ketua Umum",
        batch: "Angkatan 2024 • Ilmu Perpustakaan",
        photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Muhammad Rizky Fauzan",
        role: "Wakil Ketua Umum",
        batch: "Angkatan 2024 • Ilmu Perpustakaan",
        photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Nadia Khairunnisa",
        role: "Sekretaris Umum",
        batch: "Angkatan 2025 • Ilmu Perpustakaan",
        photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Dimas Arya Nugraha",
        role: "Bendahara Umum",
        batch: "Angkatan 2025 • Ilmu Perpustakaan",
        photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80"
    }
];

const defaultGallery = [
    {
        id: 101,
        title: "Seminar Nasional Literasi Informasi & AI",
        date: "Oktober 2026 • Divisi Keilmuan",
        desc: "Diskusi publik bersama praktisi perpustakaan digital mengenai pemanfaatan kecerdasan buatan dalam temu kembali informasi.",
        photo: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 102,
        title: "Pengabdian Masyarakat & Revitalisasi Taman Baca",
        date: "Agustus 2026 • Divisi Pengabdian",
        desc: "Penataan sistem klasifikasi buku, pelabelan nomor panggil, dan mendongeng bersama anak-anak di desa binaan.",
        photo: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 103,
        title: "Pelatihan Pengelolaan Repositori & Metadata",
        date: "Juni 2026 • Divisi Media & Teknologi",
        desc: "Workshop praktik penginputan metadata bibliografis dan otomasi perpustakaan bagi pengurus dan mahasiswa baru.",
        photo: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80"
    }
];

/* ==========================================================================
   2. STATE & PENYIMPANAN LOCALSTORAGE
   ========================================================================== */
let members = JSON.parse(localStorage.getItem('org_members')) || [...defaultMembers];
let gallery = JSON.parse(localStorage.getItem('org_gallery')) || [...defaultGallery];
let isEditMode = false;
let currentUploadTarget = null; // Menyimpan target foto yang sedang diganti

// Elemen DOM
const toggleEditBtn = document.getElementById('toggleEditBtn');
const editBanner = document.getElementById('editBanner');
const finishEditBtn = document.getElementById('finishEditBtn');
const resetAllBtn = document.getElementById('resetAllBtn');
const hiddenFileInput = document.getElementById('hiddenFileInput');

/* ==========================================================================
   3. INISIALISASI SAAT HALAMAN DIMUAT
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    loadSavedTexts();
    loadSavedMainPhotos();
    renderMembers();
    renderGallery();
});

// Memuat teks yang pernah diedit
function loadSavedTexts() {
    const savedTexts = JSON.parse(localStorage.getItem('org_texts')) || {};
    document.querySelectorAll('.editable').forEach(el => {
        const key = el.getAttribute('data-key');
        if (key && savedTexts[key]) {
            el.innerHTML = savedTexts[key];
        }
        el.addEventListener('blur', () => {
            if (key) {
                const current = JSON.parse(localStorage.getItem('org_texts')) || {};
                current[key] = el.innerHTML;
                localStorage.setItem('org_texts', JSON.stringify(current));
            }
        });
    });
}

// Memuat foto utama (Hero & Tentang) yang pernah diganti
function loadSavedMainPhotos() {
    const savedPhotos = JSON.parse(localStorage.getItem('org_main_photos')) || {};
    document.querySelectorAll('.editable-img').forEach(img => {
        const key = img.getAttribute('data-img-key');
        if (key && savedPhotos[key]) {
            img.src = savedPhotos[key];
        }
    });
}

/* ==========================================================================
   4. RENDER KARTU PENGURUS & GALERI FOTO
   ========================================================================== */
function renderMembers() {
    const teamGrid = document.getElementById('teamGrid');
    teamGrid.innerHTML = '';

    members.forEach(m => {
        const card = document.createElement('div');
        card.className = 'member-card';
        card.innerHTML = `
            <div class="member-photo-wrap">
                <img src="${m.photo}" alt="${m.name}">
                ${isEditMode ? `
                    <button class="btn-card-delete" onclick="deleteMember(${m.id})" title="Hapus Pengurus">
                        <i class="ph-bold ph-trash"></i>
                    </button>
                    <button class="btn-change-photo" onclick="triggerImageUpload('member-${m.id}')">
                        <i class="ph-bold ph-camera"></i> Ganti Foto
                    </button>
                ` : ''}
            </div>
            <div class="member-info">
                <span class="member-role" ${isEditMode ? 'contenteditable="true"' : ''} 
                      onblur="updateMemberText(${m.id}, 'role', this.innerText)">${m.role}</span>
                <h3 ${isEditMode ? 'contenteditable="true"' : ''} 
                    onblur="updateMemberText(${m.id}, 'name', this.innerText)">${m.name}</h3>
                <p ${isEditMode ? 'contenteditable="true"' : ''} 
                   onblur="updateMemberText(${m.id}, 'batch', this.innerText)">${m.batch}</p>
            </div>
        `;
        teamGrid.appendChild(card);
    });
}

function renderGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = '';

    gallery.forEach(g => {
        const card = document.createElement('article');
        card.className = 'gallery-card';
        card.innerHTML = `
            <div class="gallery-img-wrap">
                <img src="${g.photo}" alt="${g.title}">
                ${isEditMode ? `
                    <button class="btn-card-delete" onclick="deleteGallery(${g.id})" title="Hapus Foto">
                        <i class="ph-bold ph-trash"></i>
                    </button>
                    <button class="btn-change-photo" onclick="triggerImageUpload('gallery-${g.id}')">
                        <i class="ph-bold ph-camera"></i> Ganti Foto
                    </button>
                ` : ''}
            </div>
            <div class="gallery-body">
                <span class="gallery-date" ${isEditMode ? 'contenteditable="true"' : ''}
                      onblur="updateGalleryText(${g.id}, 'date', this.innerText)">${g.date}</span>
                <h3 ${isEditMode ? 'contenteditable="true"' : ''}
                    onblur="updateGalleryText(${g.id}, 'title', this.innerText)">${g.title}</h3>
                <p ${isEditMode ? 'contenteditable="true"' : ''}
                   onblur="updateGalleryText(${g.id}, 'desc', this.innerText)">${g.desc}</p>
            </div>
        `;
        galleryGrid.appendChild(card);
    });
}

/* ==========================================================================
   5. FITUR GANTI FOTO LANGSUNG (UPLOAD DARI PERANGKAT)
   ========================================================================== */
window.triggerImageUpload = function(targetKey) {
    currentUploadTarget = targetKey;
    hiddenFileInput.click();
};

hiddenFileInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file || !currentUploadTarget) return;

    const reader = new FileReader();
    reader.onload = function(event) {
        const base64Image = event.target.result;

        if (currentUploadTarget === 'heroPhoto' || currentUploadTarget === 'aboutPhoto') {
            document.getElementById(currentUploadTarget).src = base64Image;
            const savedPhotos = JSON.parse(localStorage.getItem('org_main_photos')) || {};
            savedPhotos[currentUploadTarget] = base64Image;
            localStorage.setItem('org_main_photos', JSON.stringify(savedPhotos));
        } 
        else if (currentUploadTarget.startsWith('member-')) {
            const id = Number(currentUploadTarget.split('-')[1]);
            const idx = members.findIndex(m => m.id === id);
            if (idx !== -1) {
                members[idx].photo = base64Image;
                localStorage.setItem('org_members', JSON.stringify(members));
                renderMembers();
            }
        } 
        else if (currentUploadTarget.startsWith('gallery-')) {
            const id = Number(currentUploadTarget.split('-')[1]);
            const idx = gallery.findIndex(g => g.id === id);
            if (idx !== -1) {
                gallery[idx].photo = base64Image;
                localStorage.setItem('org_gallery', JSON.stringify(gallery));
                renderGallery();
            }
        }
        hiddenFileInput.value = '';
    };
    reader.readAsDataURL(file);
});

/* ==========================================================================
   6. KONTROL MODE EDIT & UPDATE DATA
   ========================================================================== */
function setEditMode(active) {
    isEditMode = active;
    document.body.classList.toggle('is-editing', isEditMode);
    editBanner.classList.toggle('hidden', !isEditMode);
    document.getElementById('openAddMemberBtn').classList.toggle('hidden', !isEditMode);
    document.getElementById('openAddGalleryBtn').classList.toggle('hidden', !isEditMode);

    // Tampilkan/sembunyikan tombol "Ganti Foto" pada foto Hero & Tentang
    document.querySelectorAll('.photo-frame .btn-change-photo').forEach(btn => {
        btn.classList.toggle('hidden', !isEditMode);
    });

    toggleEditBtn.classList.toggle('active', isEditMode);
    toggleEditBtn.innerHTML = isEditMode
        ? `<i class="ph-fill ph-check-circle"></i> <span>Mode Edit: ON</span>`
        : `<i class="ph ph-pencil-simple-line"></i> <span>Mode Edit: OFF</span>`;

    document.querySelectorAll('.editable').forEach(el => {
        el.contentEditable = isEditMode ? 'true' : 'false';
    });

    renderMembers();
    renderGallery();
}

toggleEditBtn.addEventListener('click', () => setEditMode(!isEditMode));
finishEditBtn.addEventListener('click', () => setEditMode(false));

resetAllBtn.addEventListener('click', () => {
    if (confirm('Kembalikan seluruh teks dan foto ke pengaturan awal?')) {
        localStorage.removeItem('org_texts');
        localStorage.removeItem('org_main_photos');
        localStorage.removeItem('org_members');
        localStorage.removeItem('org_gallery');
        location.reload();
    }
});

// Update teks pengurus & galeri saat diedit inline
window.updateMemberText = function(id, field, value) {
    const idx = members.findIndex(m => m.id === id);
    if (idx !== -1) {
        members[idx][field] = value;
        localStorage.setItem('org_members', JSON.stringify(members));
    }
};

window.updateGalleryText = function(id, field, value) {
    const idx = gallery.findIndex(g => g.id === id);
    if (idx !== -1) {
        gallery[idx][field] = value;
        localStorage.setItem('org_gallery', JSON.stringify(gallery));
    }
};

window.deleteMember = function(id) {
    if (confirm('Hapus pengurus ini?')) {
        members = members.filter(m => m.id !== id);
        localStorage.setItem('org_members', JSON.stringify(members));
        renderMembers();
    }
};

window.deleteGallery = function(id) {
    if (confirm('Hapus foto kegiatan ini?')) {
        gallery = gallery.filter(g => g.id !== id);
        localStorage.setItem('org_gallery', JSON.stringify(gallery));
        renderGallery();
    }
};

/* ==========================================================================
   7. MODAL TAMBAH PENGURUS & GALERI BARU
   ========================================================================== */
document.getElementById('openAddMemberBtn').addEventListener('click', () => {
    document.getElementById('memberModal').classList.remove('hidden');
});

document.getElementById('openAddGalleryBtn').addEventListener('click', () => {
    document.getElementById('galleryModal').classList.remove('hidden');
});

window.closeModal = function(modalId) {
    document.getElementById(modalId).classList.add('hidden');
};

// Helper membaca file gambar menjadi Base64
function readFileAsDataURL(file) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.readAsDataURL(file);
    });
}

// Submit Form Pengurus Baru
document.getElementById('addMemberForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fileInput = document.getElementById('mPhotoFile').files[0];
    const urlInput = document.getElementById('mPhotoUrl').value;
    
    let photoSrc = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80";
    if (fileInput) {
        photoSrc = await readFileAsDataURL(fileInput);
    } else if (urlInput) {
        photoSrc = urlInput;
    }

    members.push({
        id: Date.now(),
        name: document.getElementById('mName').value,
        role: document.getElementById('mRole').value,
        batch: document.getElementById('mBatch').value || "Pengurus Aktif",
        photo: photoSrc
    });

    localStorage.setItem('org_members', JSON.stringify(members));
    e.target.reset();
    closeModal('memberModal');
    renderMembers();
});

// Submit Form Galeri Kegiatan Baru
document.getElementById('addGalleryForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fileInput = document.getElementById('gPhotoFile').files[0];
    const urlInput = document.getElementById('gPhotoUrl').value;

    let photoSrc = "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80";
    if (fileInput) {
        photoSrc = await readFileAsDataURL(fileInput);
    } else if (urlInput) {
        photoSrc = urlInput;
    }

    gallery.unshift({
        id: Date.now(),
        title: document.getElementById('gTitle').value,
        date: document.getElementById('gDate').value || "Dokumentasi Kegiatan",
        desc: document.getElementById('gDesc').value || "",
        photo: photoSrc
    });

    localStorage.setItem('org_gallery', JSON.stringify(gallery));
    e.target.reset();
    closeModal('galleryModal');
    renderGallery();
});