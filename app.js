const gallery = document.getElementById('gallery');
const filterBtns = document.querySelectorAll('.filter-btn');
let currentFilter = 'all';
let currentPage = 1;
const itemsPerPage = 6;

// Lightbox
function createLightbox() {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `<span class="close">×</span><img id="lightbox-img" src="" alt="">`;
    document.body.appendChild(lightbox);

    const closeBtn = lightbox.querySelector('.close');
    closeBtn.onclick = () => lightbox.style.display = 'none';
    lightbox.onclick = (e) => { if (e.target === lightbox) lightbox.style.display = 'none'; };

    return lightbox;
}

const lightbox = createLightbox();

// Event listeners
gallery.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (item) {
        const img = item.querySelector('img');
        document.getElementById('lightbox-img').src = img.src;
        lightbox.style.display = 'flex';
    }
});

// Filter
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        currentFilter = btn.dataset.filter;
        currentPage = 1;
        filterGallery();
    });
});

function filterGallery() {
    const items = gallery.querySelectorAll('.gallery-item');
    items.forEach(item => {
        const category = item.dataset.category;
        if (currentFilter === 'all' || category === currentFilter) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Lazy loading already enabled with loading="lazy" in HTML

console.log("✅ Galerie avec Lightbox, Filtres et Responsive (3 breakpoints) prête !");