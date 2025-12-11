// --- Database Manager (LocalStorage) ---

// Initial Data (with User overrides)
const initialCarData = [
    {
        id: 'bmw-m4',
        title: 'BMW M4 Competition',
        price: 'R$ 450.000',
        year: '2023',
        km: '15.000 km',
        fuel: 'Gasolina',
        color: 'Azul Portimao',
        description: 'Um ícone de performance. O BMW M4 Competition combina potência bruta com luxo refinado. Equipado com motor 3.0 Biturbo de 510cv, tração traseira e acabamento em fibra de carbono. Veículo em estado de zero km, com todas as revisões na concessionária.',
        images: [
            'https://image.webmotors.com.br/_fotos/anunciousados/gigante/2025/202511/20251125/bmw-m4-3.0-coupe-i6-24v-gasolina-2p-automatico-wmimagem1849306927.jpg?s=fill&w=552&h=414&q=60',
            'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1000&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1580273916550-e323be2ebcc6?q=80&w=1000&auto=format&fit=crop'
        ]
    },
    {
        id: 'audi-rs5',
        title: 'Audi RS5 Sportback',
        price: 'R$ 520.000',
        year: '2024',
        km: '5.000 km',
        fuel: 'Híbrido Leve',
        color: 'Cinza Nardo',
        description: 'Design agressivo e conforto para quatro pessoas. O RS5 Sportback traz o lendário motor V6 Biturbo de 450cv com a tração Quattro. Tecnologia de ponta com painel digital Virtual Cockpit e som Bang & Olufsen 3D.',
        images: [
            'https://image.webmotors.com.br/_fotos/anunciousados/gigante/2025/202512/20251203/audi-rs5-2-9-v6-tfsi-gasolina-sportback-competition-plus-quattro-tiptronic-wmimagem13205631348.webp?s=fill&w=552&h=414&q=60',
            'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1000&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1000&auto=format&fit=crop'
        ]
    },
    {
        id: 'porsche-911',
        title: 'Porsche 911 Carrera S',
        price: 'R$ 1.250.000',
        year: '2022',
        km: '8.000 km',
        fuel: 'Gasolina',
        color: 'Amarelo Racing',
        description: 'A lenda automotiva. Porsche 911 Carrera S (992) com motor Boxer de 450cv. Pacote Sport Chrono, Teto Solar e rodas RS Spyder. Uma experiência de condução purista e inigualável.',
        images: [
            'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1000&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1580273916550-e323be2ebcc6?q=80&w=1000&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1000&auto=format&fit=crop'
        ]
    }
];

// Initialize Storage
if (!localStorage.getItem('veloxCars')) {
    localStorage.setItem('veloxCars', JSON.stringify(initialCarData));
}

function getCars() {
    return JSON.parse(localStorage.getItem('veloxCars') || '[]');
}

function saveCars(cars) {
    localStorage.setItem('veloxCars', JSON.stringify(cars));
}

function addCar(car) {
    const cars = getCars();
    cars.push(car);
    saveCars(cars);
}

function deleteCar(id) {
    const cars = getCars();
    const newCars = cars.filter(car => car.id !== id);
    saveCars(newCars);
}

// --- Render Logic (For index.html) ---

function renderCarGrid() {
    const grid = document.querySelector('.car-grid');
    if (!grid) return;

    const cars = getCars();
    grid.innerHTML = ''; // Clear static/loading content

    cars.forEach(car => {
        const card = document.createElement('a');
        card.href = `offer.html?id=${car.id}`;
        card.className = 'car-card';
        card.innerHTML = `
            <div class="car-image">
                <img src="${car.images[0]}" alt="${car.title}">
            </div>
            <div class="car-content">
                <span class="car-price">${car.price}</span>
                <h3 class="car-title">${car.title}</h3>
                <div class="car-specs">
                    <span><i class="fas fa-calendar"></i> ${car.year}</span>
                    <span><i class="fas fa-tachometer-alt"></i> ${car.km}</span>
                    <span><i class="fas fa-gas-pump"></i> ${car.fuel}</span>
                </div>
            </div>
        `;
        // Animation Observer will catch this
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        grid.appendChild(card);

        // Re-attach observer if it exists globally or re-init
        if (typeof observer !== 'undefined') observer.observe(card);
    });
}

// --- Admin Logic (For admin.html) ---

function initAdmin() {
    const form = document.getElementById('add-car-form');
    const tableBody = document.getElementById('car-table-body');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const newCar = {
                id: Date.now().toString(), // Simple ID gen
                title: document.getElementById('title').value,
                price: document.getElementById('price').value,
                year: document.getElementById('year').value,
                km: document.getElementById('km').value,
                fuel: document.getElementById('fuel').value,
                color: document.getElementById('color').value,
                description: document.getElementById('description').value,
                images: [document.getElementById('image').value] // Simple single image start
            };

            addCar(newCar);
            alert('Carro adicionado com sucesso!');
            form.reset();
            renderAdminList();
        });
    }

    if (tableBody) {
        renderAdminList();
    }
}

function renderAdminList() {
    const tableBody = document.getElementById('car-table-body');
    if (!tableBody) return;

    const cars = getCars();
    tableBody.innerHTML = '';

    cars.forEach(car => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${car.images[0]}" width="50" style="border-radius: 4px;"></td>
            <td>${car.title}</td>
            <td>${car.price}</td>
            <td>
                <button onclick="handleDelete('${car.id}')" class="btn-delete" style="background:none; border:none; color: #ef4444; cursor: pointer;">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Global scope for onclick delete
window.handleDelete = (id) => {
    if (confirm('Tem certeza que deseja excluir?')) {
        deleteCar(id);
        renderAdminList();
    }
};


// --- Common UI Logic ---

// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobile-toggle');
const navLinks = document.getElementById('nav-links');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Main Runner
document.addEventListener('DOMContentLoaded', () => {
    // 1. Render Home Grid
    renderCarGrid();

    // 2. Init Admin if on admin page
    initAdmin();

    // 3. Offer Page Logic
    const urlParams = new URLSearchParams(window.location.search);
    const carId = urlParams.get('id');

    if (carId && document.getElementById('offer-content')) {
        const cars = getCars();
        const car = cars.find(c => c.id === carId);

        if (car) {
            document.getElementById('car-title').innerText = car.title;
            document.getElementById('car-price').innerText = car.price;
            document.getElementById('car-desc').innerText = car.description;
            // Safe checks for specs
            if (document.getElementById('spec-year')) document.getElementById('spec-year').innerText = car.year;
            if (document.getElementById('spec-km')) document.getElementById('spec-km').innerText = car.km;
            if (document.getElementById('spec-fuel')) document.getElementById('spec-fuel').innerText = car.fuel;
            if (document.getElementById('spec-color')) document.getElementById('spec-color').innerText = car.color;

            const mainImage = document.getElementById('main-image-src');
            const thumbsContainer = document.getElementById('thumbs-container');

            if (mainImage && car.images.length > 0) mainImage.src = car.images[0];

            if (thumbsContainer && car.images.length > 0) {
                thumbsContainer.innerHTML = '';
                car.images.forEach((imgSrc, index) => {
                    const thumb = document.createElement('div');
                    thumb.className = `thumb ${index === 0 ? 'active' : ''}`;
                    thumb.innerHTML = `<img src="${imgSrc}" alt="Thumbnail">`;
                    thumb.addEventListener('click', () => {
                        mainImage.src = imgSrc;
                        document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
                        thumb.classList.add('active');
                    });
                    thumbsContainer.appendChild(thumb);
                });
            }

            document.title = `${car.title} | CarsSuperauto`;
        } else {
            document.querySelector('.offer-container').innerHTML = '<h2>Oferta não encontrada.</h2><a href="index.html" class="btn btn-primary">Voltar</a>';
        }
    }
});


// Scroll Reveal observer
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Initial observe for static elements
document.querySelectorAll('.feature-card, .section-header, .offer-container').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// CSS Injection
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);
