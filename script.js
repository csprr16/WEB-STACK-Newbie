class HospitalDatabase {
    constructor() {
        this.services = [
            {
                id: 1,
                name: "IGD 24 Jam",
                description: "Instalasi Gawat Darurat yang beroperasi 24 jam setiap hari untuk menangani kasus-kasus emergency dengan cepat dan tepat.",
                icon: "fas fa-ambulance",
                price: "Sesuai Tindakan"
            },
            {
                id: 2,
                name: "Rawat Jalan",
                description: "Layanan pemeriksaan dan konsultasi medis untuk pasien yang tidak memerlukan rawat inap dengan berbagai spesialisasi.",
                icon: "fas fa-user-doctor",
                price: "Mulai Rp 150.000"
            },
            {
                id: 3,
                name: "Rawat Inap",
                description: "Layanan perawatan pasien dengan fasilitas kamar yang nyaman dan tenaga medis profesional 24 jam.",
                icon: "fas fa-bed",
                price: "Mulai Rp 350.000/hari"
            },
            {
                id: 4,
                name: "Medical Check Up",
                description: "Paket pemeriksaan kesehatan lengkap untuk deteksi dini berbagai penyakit dengan teknologi modern.",
                icon: "fas fa-stethoscope",
                price: "Mulai Rp 500.000"
            },
            {
                id: 5,
                name: "Laboratorium",
                description: "Layanan pemeriksaan laboratorium lengkap dengan peralatan canggih dan hasil akurat.",
                icon: "fas fa-flask",
                price: "Mulai Rp 50.000"
            },
            {
                id: 6,
                name: "Radiologi",
                description: "Layanan pemeriksaan radiologi seperti Rontgen, CT Scan, dan USG dengan teknologi terkini.",
                icon: "fas fa-x-ray",
                price: "Mulai Rp 100.000"
            },
            {
                id: 7,
                name: "Farmasi",
                description: "Apotek rumah sakit dengan obat-obatan lengkap dan apoteker berpengalaman.",
                icon: "fas fa-pills",
                price: "Sesuai Resep"
            },
            {
                id: 8,
                name: "Fisioterapi",
                description: "Layanan rehabilitasi medik untuk pemulihan fungsi tubuh dengan terapis berpengalaman.",
                icon: "fas fa-dumbbell",
                price: "Mulai Rp 200.000"
            }
        ];

        this.doctors = [
            {
                id: 1,
                name: "dr. Ahmad Syukri, Sp.JP",
                specialty: "Spesialis Jantung",
                experience: "15 Tahun Pengalaman",
                education: "FK Universitas Indonesia",
                phone: "08113311490"
            },
            {
                id: 2,
                name: "dr. Siti Aminah, Sp.PD",
                specialty: "Spesialis Penyakit Dalam",
                experience: "12 Tahun Pengalaman",
                education: "FK Universitas Airlangga",
                phone: "08113311491"
            },
            {
                id: 3,
                name: "dr. Bambang Wijaya, Sp.OG",
                specialty: "Spesialis Kandungan",
                experience: "18 Tahun Pengalaman",
                education: "FK Universitas Gadjah Mada",
                phone: "08113311492"
            },
            {
                id: 4,
                name: "dr. Indira Sari, Sp.A",
                specialty: "Spesialis Anak",
                experience: "10 Tahun Pengalaman",
                education: "FK Universitas Diponegoro",
                phone: "08113311493"
            },
            {
                id: 5,
                name: "dr. Hendra Kusuma, Sp.B",
                specialty: "Spesialis Bedah",
                experience: "20 Tahun Pengalaman",
                education: "FK Universitas Indonesia",
                phone: "08113311494"
            },
            {
                id: 6,
                name: "dr. Maya Putri, Sp.M",
                specialty: "Spesialis Mata",
                experience: "8 Tahun Pengalaman",
                education: "FK Universitas Padjadjaran",
                phone: "08113311495"
            },
            {
                id: 7,
                name: "dr. Rizki Pratama, Sp.THT",
                specialty: "Spesialis THT",
                experience: "14 Tahun Pengalaman",
                education: "FK Universitas Airlangga",
                phone: "08113311496"
            },
            {
                id: 8,
                name: "dr. Dewi Lestari, Sp.KJ",
                specialty: "Spesialis Kejiwaan",
                experience: "11 Tahun Pengalaman",
                education: "FK Universitas Indonesia",
                phone: "08113311497"
            }
        ];

        this.schedules = [
            {
                id: 1,
                doctorId: 1,
                doctorName: "dr. Ahmad Syukri, Sp.JP",
                specialty: "Spesialis Jantung",
                day: "senin",
                time: "08:00 - 12:00",
                location: "Poli Jantung Lt.2"
            },
            {
                id: 2,
                doctorId: 1,
                doctorName: "dr. Ahmad Syukri, Sp.JP",
                specialty: "Spesialis Jantung",
                day: "rabu",
                time: "14:00 - 18:00",
                location: "Poli Jantung Lt.2"
            },
            {
                id: 3,
                doctorId: 2,
                doctorName: "dr. Siti Aminah, Sp.PD",
                specialty: "Spesialis Penyakit Dalam",
                day: "selasa",
                time: "08:00 - 14:00",
                location: "Poli Dalam Lt.1"
            },
            {
                id: 4,
                doctorId: 2,
                doctorName: "dr. Siti Aminah, Sp.PD",
                specialty: "Spesialis Penyakit Dalam",
                day: "kamis",
                time: "14:00 - 20:00",
                location: "Poli Dalam Lt.1"
            },
            {
                id: 5,
                doctorId: 3,
                doctorName: "dr. Bambang Wijaya, Sp.OG",
                specialty: "Spesialis Kandungan",
                day: "senin",
                time: "14:00 - 18:00",
                location: "Poli Kandungan Lt.3"
            },
            {
                id: 6,
                doctorId: 3,
                doctorName: "dr. Bambang Wijaya, Sp.OG",
                specialty: "Spesialis Kandungan",
                day: "jumat",
                time: "08:00 - 12:00",
                location: "Poli Kandungan Lt.3"
            },
            {
                id: 7,
                doctorId: 4,
                doctorName: "dr. Indira Sari, Sp.A",
                specialty: "Spesialis Anak",
                day: "rabu",
                time: "08:00 - 14:00",
                location: "Poli Anak Lt.1"
            },
            {
                id: 8,
                doctorId: 4,
                doctorName: "dr. Indira Sari, Sp.A",
                specialty: "Spesialis Anak",
                day: "sabtu",
                time: "08:00 - 12:00",
                location: "Poli Anak Lt.1"
            },
            {
                id: 9,
                doctorId: 5,
                doctorName: "dr. Hendra Kusuma, Sp.B",
                specialty: "Spesialis Bedah",
                day: "selasa",
                time: "14:00 - 18:00",
                location: "Poli Bedah Lt.2"
            },
            {
                id: 10,
                doctorId: 5,
                doctorName: "dr. Hendra Kusuma, Sp.B",
                specialty: "Spesialis Bedah",
                day: "kamis",
                time: "08:00 - 12:00",
                location: "Poli Bedah Lt.2"
            }
        ];

        this.messages = [];
        this.nextId = {
            services: 9,
            doctors: 9,
            schedules: 11,
            messages: 1
        };
    }

    getServices() {
        return this.services;
    }

    addService(service) {
        service.id = this.nextId.services++;
        this.services.push(service);
        return service;
    }

    updateService(id, updatedService) {
        const index = this.services.findIndex(s => s.id === id);
        if (index !== -1) {
            this.services[index] = { ...this.services[index], ...updatedService };
            return this.services[index];
        }
        return null;
    }

    deleteService(id) {
        const index = this.services.findIndex(s => s.id === id);
        if (index !== -1) {
            return this.services.splice(index, 1)[0];
        }
        return null;
    }

    getDoctors() {
        return this.doctors;
    }

    addDoctor(doctor) {
        doctor.id = this.nextId.doctors++;
        this.doctors.push(doctor);
        return doctor;
    }

    updateDoctor(id, updatedDoctor) {
        const index = this.doctors.findIndex(d => d.id === id);
        if (index !== -1) {
            this.doctors[index] = { ...this.doctors[index], ...updatedDoctor };
            return this.doctors[index];
        }
        return null;
    }

    deleteDoctor(id) {
        const index = this.doctors.findIndex(d => d.id === id);
        if (index !== -1) { 
            this.schedules = this.schedules.filter(s => s.doctorId !== id);
            return this.doctors.splice(index, 1)[0];
        }
        return null;
    }
 
    getSchedules(day = null) {
        if (day && day !== 'all') {
            return this.schedules.filter(s => s.day === day);
        }
        return this.schedules;
    }

    addSchedule(schedule) {
        schedule.id = this.nextId.schedules++;
        this.schedules.push(schedule);
        return schedule;
    }

    updateSchedule(id, updatedSchedule) {
        const index = this.schedules.findIndex(s => s.id === id);
        if (index !== -1) {
            this.schedules[index] = { ...this.schedules[index], ...updatedSchedule };
            return this.schedules[index];
        }
        return null;
    }

    deleteSchedule(id) {
        const index = this.schedules.findIndex(s => s.id === id);
        if (index !== -1) {
            return this.schedules.splice(index, 1)[0];
        }
        return null;
    }

    getMessages() {
        return this.messages;
    }

    addMessage(message) {
        message.id = this.nextId.messages++;
        message.timestamp = new Date().toISOString();
        message.status = 'unread';
        this.messages.push(message);
        return message;
    }

    deleteMessage(id) {
        const index = this.messages.findIndex(m => m.id === id);
        if (index !== -1) {
            return this.messages.splice(index, 1)[0];
        }
        return null;
    }

    markMessageAsRead(id) {
        const message = this.messages.find(m => m.id === id);
        if (message) {
            message.status = 'read';
            return message;
        }
        return null;
    }
}

const db = new HospitalDatabase();

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const adminModal = document.getElementById('adminModal');
const formModal = document.getElementById('formModal');
const contactForm = document.getElementById('contactForm');

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
});

function initializeApp() {
    loadServices();
    loadDoctors();
    loadSchedules();
    updateAdminPanels();
}

function setupEventListeners() {
	
    hamburger.addEventListener('click', toggleNavMenu);
	
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href');
            
            if (target === '#admin') {
                openAdminModal();
            } else {
                scrollToSection(target.substring(1));
                setActiveNavLink(link);
            }
            
            if (navMenu.classList.contains('active')) {
                toggleNavMenu();
            }
        });
    });

    contactForm.addEventListener('submit', handleContactSubmit);

    document.querySelector('#adminModal .close').addEventListener('click', closeAdminModal);
    document.querySelector('#formModal .close').addEventListener('click', closeFormModal);

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => filterSchedule(btn.dataset.day));
    });

    window.addEventListener('click', (e) => {
        if (e.target === adminModal) closeAdminModal();
        if (e.target === formModal) closeFormModal();
    });

    document.addEventListener('click', (e) => {
        if (e.target.closest('[onclick*="scrollToSection"]')) {
            e.preventDefault();
        }
    });
}

function toggleNavMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const elementPosition = section.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
}

function setActiveNavLink(activeLink) {
    navLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
}

function loadServices() {
    const servicesGrid = document.getElementById('servicesGrid');
    const services = db.getServices();
    
    servicesGrid.innerHTML = services.map(service => `
        <div class="service-card fade-in">
            <div class="service-icon">
                <i class="${service.icon}"></i>
            </div>
            <h3>${service.name}</h3>
            <p>${service.description}</p>
            <div class="service-price">${service.price}</div>
        </div>
    `).join('');
}

function loadDoctors() {
    const doctorsGrid = document.getElementById('doctorsGrid');
    const doctors = db.getDoctors();
    
    doctorsGrid.innerHTML = doctors.map(doctor => `
        <div class="doctor-card fade-in">
            <div class="doctor-image">
                <i class="fas fa-user-md"></i>
            </div>
            <div class="doctor-info">
                <h3>${doctor.name}</h3>
                <div class="doctor-specialty">${doctor.specialty}</div>
                <div class="doctor-experience">${doctor.experience}</div>
            </div>
        </div>
    `).join('');
}

function loadSchedules(day = 'all') {
    const scheduleGrid = document.getElementById('scheduleGrid');
    const schedules = db.getSchedules(day === 'all' ? null : day);
    
    scheduleGrid.innerHTML = schedules.map(schedule => `
        <div class="schedule-card fade-in">
            <div class="schedule-header">
                <div class="schedule-day">${capitalizeFirst(schedule.day)}</div>
                <div class="schedule-time">${schedule.time}</div>
            </div>
            <div class="schedule-doctor">${schedule.doctorName}</div>
            <div class="schedule-specialty">${schedule.specialty}</div>
            <div class="schedule-location">
                <i class="fas fa-map-marker-alt"></i>
                ${schedule.location}
            </div>
        </div>
    `).join('');
}

function filterSchedule(day) { 
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-day="${day}"]`).classList.add('active');
    loadSchedules(day);
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const message = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };
    db.addMessage(message);
    showAlert('Pesan berhasil dikirim! Kami akan segera menghubungi Anda.', 'success');
    e.target.reset();
    updateAdminPanels();
}

function openAdminModal() {
    adminModal.style.display = 'block';
    updateAdminPanels();
}

function closeAdminModal() {
    adminModal.style.display = 'none';
}

function closeFormModal() {
    formModal.style.display = 'none';
}

function switchTab(tabName) { 
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(`${tabName}Tab`).classList.add('active');
}

function updateAdminPanels() {
    updateAdminServices();
    updateAdminDoctors();
    updateAdminSchedules();
    updateAdminMessages();
}

function updateAdminServices() {
    const grid = document.getElementById('adminServicesGrid');
    const services = db.getServices();
    
    grid.innerHTML = services.map(service => `
        <div class="admin-item">
            <div class="admin-item-info">
                <h4>${service.name}</h4>
                <p>${service.description.substring(0, 100)}...</p>
            </div>
            <div class="admin-actions">
                <button class="btn-small btn-edit" onclick="editService(${service.id})">Edit</button>
                <button class="btn-small btn-delete" onclick="deleteService(${service.id})">Hapus</button>
            </div>
        </div>
    `).join('');
}

function updateAdminDoctors() {
    const grid = document.getElementById('adminDoctorsGrid');
    const doctors = db.getDoctors();
    
    grid.innerHTML = doctors.map(doctor => `
        <div class="admin-item">
            <div class="admin-item-info">
                <h4>${doctor.name}</h4>
                <p>${doctor.specialty} - ${doctor.experience}</p>
            </div>
            <div class="admin-actions">
                <button class="btn-small btn-edit" onclick="editDoctor(${doctor.id})">Edit</button>
                <button class="btn-small btn-delete" onclick="deleteDoctor(${doctor.id})">Hapus</button>
            </div>
        </div>
    `).join('');
}

function updateAdminSchedules() {
    const grid = document.getElementById('adminScheduleGrid');
    const schedules = db.getSchedules();
    
    grid.innerHTML = schedules.map(schedule => `
        <div class="admin-item">
            <div class="admin-item-info">
                <h4>${schedule.doctorName}</h4>
                <p>${capitalizeFirst(schedule.day)} - ${schedule.time} - ${schedule.location}</p>
            </div>
            <div class="admin-actions">
                <button class="btn-small btn-edit" onclick="editSchedule(${schedule.id})">Edit</button>
                <button class="btn-small btn-delete" onclick="deleteSchedule(${schedule.id})">Hapus</button>
            </div>
        </div>
    `).join('');
}

function updateAdminMessages() {
    const grid = document.getElementById('adminMessagesGrid');
    const messages = db.getMessages();
    
    grid.innerHTML = messages.map(message => `
        <div class="admin-item">
            <div class="admin-item-info">
                <h4>${message.name} - ${message.subject}</h4>
                <p>${message.message.substring(0, 100)}...</p>
                <small>Email: ${message.email} | Phone: ${message.phone}</small>
            </div>
            <div class="admin-actions">
                <button class="btn-small btn-delete" onclick="deleteMessage(${message.id})">Hapus</button>
            </div>
        </div>
    `).join('');
}

function showAddServiceForm() {
    const formHTML = `
        <form id="serviceForm">
            <div class="form-group">
                <input type="text" name="name" placeholder="Nama Layanan" required>
            </div>
            <div class="form-group">
                <textarea name="description" placeholder="Deskripsi Layanan" required></textarea>
            </div>
            <div class="form-group">
                <input type="text" name="icon" placeholder="Icon Class (e.g., fas fa-heart)" required>
            </div>
            <div class="form-group">
                <input type="text" name="price" placeholder="Harga" required>
            </div>
            <button type="submit" class="btn btn-primary">Simpan</button>
        </form>
    `;
    
    showFormModal('Tambah Layanan', formHTML, handleServiceSubmit);
}

function editService(id) {
    const service = db.getServices().find(s => s.id === id);
    if (!service) return;
    
    const formHTML = `
        <form id="serviceForm">
            <input type="hidden" name="id" value="${service.id}">
            <div class="form-group">
                <input type="text" name="name" value="${service.name}" required>
            </div>
            <div class="form-group">
                <textarea name="description" required>${service.description}</textarea>
            </div>
            <div class="form-group">
                <input type="text" name="icon" value="${service.icon}" required>
            </div>
            <div class="form-group">
                <input type="text" name="price" value="${service.price}" required>
            </div>
            <button type="submit" class="btn btn-primary">Update</button>
        </form>
    `;
    
    showFormModal('Edit Layanan', formHTML, handleServiceSubmit);
}

function deleteService(id) {
    if (confirm('Apakah Anda yakin ingin menghapus layanan ini?')) {
        db.deleteService(id);
        updateAdminServices();
        loadServices();
        showAlert('Layanan berhasil dihapus', 'success');
    }
}

function handleServiceSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const serviceData = Object.fromEntries(formData);
    
    if (serviceData.id) { 
        db.updateService(parseInt(serviceData.id), serviceData);
        showAlert('Layanan berhasil diupdate', 'success');
    } else {
        db.addService(serviceData);
        showAlert('Layanan berhasil ditambahkan', 'success');
    }
    
    updateAdminServices();
    loadServices();
    closeFormModal();
}

function showAddDoctorForm() {
    const formHTML = `
        <form id="doctorForm">
            <div class="form-group">
                <input type="text" name="name" placeholder="Nama Dokter" required>
            </div>
            <div class="form-group">
                <input type="text" name="specialty" placeholder="Spesialisasi" required>
            </div>
            <div class="form-group">
                <input type="text" name="experience" placeholder="Pengalaman" required>
            </div>
            <div class="form-group">
                <input type="text" name="education" placeholder="Pendidikan" required>
            </div>
            <div class="form-group">
                <input type="text" name="phone" placeholder="Nomor Telepon" required>
            </div>
            <button type="submit" class="btn btn-primary">Simpan</button>
        </form>
    `;
    
    showFormModal('Tambah Dokter', formHTML, handleDoctorSubmit);
}

function editDoctor(id) {
    const doctor = db.getDoctors().find(d => d.id === id);
    if (!doctor) return;
    
    const formHTML = `
        <form id="doctorForm">
            <input type="hidden" name="id" value="${doctor.id}">
            <div class="form-group">
                <input type="text" name="name" value="${doctor.name}" required>
            </div>
            <div class="form-group">
                <input type="text" name="specialty" value="${doctor.specialty}" required>
            </div>
            <div class="form-group">
                <input type="text" name="experience" value="${doctor.experience}" required>
            </div>
            <div class="form-group">
                <input type="text" name="education" value="${doctor.education}" required>
            </div>
            <div class="form-group">
                <input type="text" name="phone" value="${doctor.phone}" required>
            </div>
            <button type="submit" class="btn btn-primary">Update</button>
        </form>
    `;
    
    showFormModal('Edit Dokter', formHTML, handleDoctorSubmit);
}

function deleteDoctor(id) {
    if (confirm('Apakah Anda yakin ingin menghapus dokter ini? Jadwal terkait juga akan dihapus.')) {
        db.deleteDoctor(id);
        updateAdminPanels();
        loadDoctors();
        loadSchedules();
        showAlert('Dokter berhasil dihapus', 'success');
    }
}

function handleDoctorSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const doctorData = Object.fromEntries(formData);
    
    if (doctorData.id) { 
        db.updateDoctor(parseInt(doctorData.id), doctorData);
        showAlert('Dokter berhasil diupdate', 'success');
    } else {
        db.addDoctor(doctorData);
        showAlert('Dokter berhasil ditambahkan', 'success');
    }
    
    updateAdminDoctors();
    loadDoctors();
    closeFormModal();
}

function showAddScheduleForm() {
    const doctors = db.getDoctors();
    const doctorOptions = doctors.map(d => `<option value="${d.id}">${d.name} - ${d.specialty}</option>`).join('');
    
    const formHTML = `
        <form id="scheduleForm">
            <div class="form-group">
                <select name="doctorId" required>
                    <option value="">Pilih Dokter</option>
                    ${doctorOptions}
                </select>
            </div>
            <div class="form-group">
                <select name="day" required>
                    <option value="">Pilih Hari</option>
                    <option value="senin">Senin</option>
                    <option value="selasa">Selasa</option>
                    <option value="rabu">Rabu</option>
                    <option value="kamis">Kamis</option>
                    <option value="jumat">Jumat</option>
                    <option value="sabtu">Sabtu</option>
                    <option value="minggu">Minggu</option>
                </select>
            </div>
            <div class="form-group">
                <input type="text" name="time" placeholder="Waktu (e.g., 08:00 - 12:00)" required>
            </div>
            <div class="form-group">
                <input type="text" name="location" placeholder="Lokasi" required>
            </div>
            <button type="submit" class="btn btn-primary">Simpan</button>
        </form>
    `;
    
    showFormModal('Tambah Jadwal', formHTML, handleScheduleSubmit);
}

function editSchedule(id) {
    const schedule = db.getSchedules().find(s => s.id === id);
    const doctors = db.getDoctors();
    if (!schedule) return;
    
    const doctorOptions = doctors.map(d => 
        `<option value="${d.id}" ${d.id === schedule.doctorId ? 'selected' : ''}>${d.name} - ${d.specialty}</option>`
    ).join('');
    
    const formHTML = `
        <form id="scheduleForm">
            <input type="hidden" name="id" value="${schedule.id}">
            <div class="form-group">
                <select name="doctorId" required>
                    ${doctorOptions}
                </select>
            </div>
            <div class="form-group">
                <select name="day" required>
                    <option value="senin" ${schedule.day === 'senin' ? 'selected' : ''}>Senin</option>
                    <option value="selasa" ${schedule.day === 'selasa' ? 'selected' : ''}>Selasa</option>
                    <option value="rabu" ${schedule.day === 'rabu' ? 'selected' : ''}>Rabu</option>
                    <option value="kamis" ${schedule.day === 'kamis' ? 'selected' : ''}>Kamis</option>
                    <option value="jumat" ${schedule.day === 'jumat' ? 'selected' : ''}>Jumat</option>
                    <option value="sabtu" ${schedule.day === 'sabtu' ? 'selected' : ''}>Sabtu</option>
                    <option value="minggu" ${schedule.day === 'minggu' ? 'selected' : ''}>Minggu</option>
                </select>
            </div>
            <div class="form-group">
                <input type="text" name="time" value="${schedule.time}" required>
            </div>
            <div class="form-group">
                <input type="text" name="location" value="${schedule.location}" required>
            </div>
            <button type="submit" class="btn btn-primary">Update</button>
        </form>
    `;
    
    showFormModal('Edit Jadwal', formHTML, handleScheduleSubmit);
}

function deleteSchedule(id) {
    if (confirm('Apakah Anda yakin ingin menghapus jadwal ini?')) {
        db.deleteSchedule(id);
        updateAdminSchedules();
        loadSchedules();
        showAlert('Jadwal berhasil dihapus', 'success');
    }
}

function handleScheduleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const scheduleData = Object.fromEntries(formData);

    const doctor = db.getDoctors().find(d => d.id == scheduleData.doctorId);
    scheduleData.doctorName = doctor.name;
    scheduleData.specialty = doctor.specialty;
    scheduleData.doctorId = parseInt(scheduleData.doctorId);
    
    if (scheduleData.id) { 
        db.updateSchedule(parseInt(scheduleData.id), scheduleData);
        showAlert('Jadwal berhasil diupdate', 'success');
    } else {        
        db.addSchedule(scheduleData);
        showAlert('Jadwal berhasil ditambahkan', 'success');
    }
    
    updateAdminSchedules();
    loadSchedules();
    closeFormModal();
}

function deleteMessage(id) {
    if (confirm('Apakah Anda yakin ingin menghapus pesan ini?')) {
        db.deleteMessage(id);
        updateAdminMessages();
        showAlert('Pesan berhasil dihapus', 'success');
    }
}

function showFormModal(title, content, submitHandler) {
    document.getElementById('formModalTitle').textContent = title;
    document.getElementById('formContainer').innerHTML = content;
    formModal.style.display = 'block';
    
    const form = document.querySelector('#formContainer form');
    form.addEventListener('submit', submitHandler);
}

function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    document.body.appendChild(alertDiv);
    
    alertDiv.style.position = 'fixed';
    alertDiv.style.top = '100px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '300px';
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

function handleScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in');
    animatedElements.forEach(el => {
        if (isElementInViewport(el)) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
}

window.addEventListener('scroll', handleScrollAnimations);
window.addEventListener('load', handleScrollAnimations);
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 180, 216, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});