/**
    * Demo images — replace with your own URLs.
    * Tip: use your CDN or /images folder. Each item can have multiple categories.
    */
const IMAGES =[
    { src: "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1600&auto=format&fit=crop",
         title: "Mountain Sunrise",
          caption: "Golden hour over alpine peaks.",
           categories: ["Nature"]
         },
    { src: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1600&auto=format&fit=crop",
         title: "City Night",
          caption: "Neon reflections in the rain.",
          categories: ["City"] 
        },
    { src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1600&auto=format&fit=crop",
         title: "Portrait",
         caption: "Natural light portrait.",
         categories: ["People"] 

    },
    { src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=1600&auto=format&fit=crop",
         title: "Forest Path",
         caption: "Misty trail through pines.",
         categories: ["Nature"] 

    },
    { src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
         title: "Street",
         caption: "Life between blocks.",
         categories: ["City", "People"] 

    },
    { src: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=1600&auto=format&fit=crop",
         title: "Cat",
         caption: "Curious whiskers.",
         categories: ["Animals"] 

    },
    { src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop",
         title: "Ocean",
         caption: "Rolling waves in blue.",
         categories: ["Nature"] 

    },
    { src: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1600&auto=format&fit=crop",
         title: "Bridge",
         caption: "Lines and light.",
         categories: ["City"] 

    },
    
    { src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1600&auto=format&fit=crop",
         title: "Desert Dune",
         caption: "Wind-carved forms.",
         categories: ["Nature", "Abstract"] 

    },
    { src: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?q=80&w=1600&auto=format&fit=crop",
         title: "Abstract Color",
         caption: "Paint swirl macro.",
         categories: ["Abstract"] 

    },
    { src: "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1600&auto=format&fit=crop",
         title: "Mountain Sunrise",
          caption: "Golden hour over alpine peaks.",
           categories: ["Nature"]
         },
    { src: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1600&auto=format&fit=crop",
         title: "City Night",
          caption: "Neon reflections in the rain.",
          categories: ["City"] 
        },
    { src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1600&auto=format&fit=crop",
         title: "Portrait",
         caption: "Natural light portrait.",
         categories: ["People"] 

    },
    { src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=1600&auto=format&fit=crop",
         title: "Forest Path",
         caption: "Misty trail through pines.",
         categories: ["Nature"] 

    },
    { src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
         title: "Street",
         caption: "Life between blocks.",
         categories: ["City", "People"] 

    },
    { src: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=1600&auto=format&fit=crop",
         title: "Cat",
         caption: "Curious whiskers.",
         categories: ["Animals"] 

    },
    { src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop",
         title: "Ocean",
         caption: "Rolling waves in blue.",
         categories: ["Nature"] 

    },
    { src: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1600&auto=format&fit=crop",
         title: "Bridge",
         caption: "Lines and light.",
         categories: ["City"] 

    },
    
    { src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1600&auto=format&fit=crop",
         title: "Desert Dune",
         caption: "Wind-carved forms.",
         categories: ["Nature", "Abstract"] 

    },
    { src: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?q=80&w=1600&auto=format&fit=crop",
         title: "Abstract Color",
         caption: "Paint swirl macro.",
         categories: ["Abstract"] 

    },
    { src: "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1600&auto=format&fit=crop",
         title: "Mountain Sunrise",
          caption: "Golden hour over alpine peaks.",
           categories: ["Nature"]
         },
    { src: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1600&auto=format&fit=crop",
         title: "City Night",
          caption: "Neon reflections in the rain.",
          categories: ["City"] 
        },
    { src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1600&auto=format&fit=crop",
         title: "Portrait",
         caption: "Natural light portrait.",
         categories: ["People"] 

    },
    { src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=1600&auto=format&fit=crop",
         title: "Forest Path",
         caption: "Misty trail through pines.",
         categories: ["Nature"] 

    },
    { src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
         title: "Street",
         caption: "Life between blocks.",
         categories: ["City", "People"] 

    },
    { src: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=1600&auto=format&fit=crop",
         title: "Cat",
         caption: "Curious whiskers.",
         categories: ["Animals"] 

    },
    { src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop",
         title: "Ocean",
         caption: "Rolling waves in blue.",
         categories: ["Nature"] 

    },
    { src: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1600&auto=format&fit=crop",
         title: "Bridge",
         caption: "Lines and light.",
         categories: ["City"] 

    },
    
    { src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1600&auto=format&fit=crop",
         title: "Desert Dune",
         caption: "Wind-carved forms.",
         categories: ["Nature", "Abstract"] 

    },
    { src: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?q=80&w=1600&auto=format&fit=crop",
         title: "Abstract Color",
         caption: "Paint swirl macro.",
         categories: ["Abstract"] 

    },
    { src: "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1600&auto=format&fit=crop",
         title: "Mountain Sunrise",
          caption: "Golden hour over alpine peaks.",
           categories: ["Nature"]
         },
    { src: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1600&auto=format&fit=crop",
         title: "City Night",
          caption: "Neon reflections in the rain.",
          categories: ["City"] 
        },
    { src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1600&auto=format&fit=crop",
         title: "Portrait",
         caption: "Natural light portrait.",
         categories: ["People"] 

    },
    { src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=1600&auto=format&fit=crop",
         title: "Forest Path",
         caption: "Misty trail through pines.",
         categories: ["Nature"] 

    },
    { src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
         title: "Street",
         caption: "Life between blocks.",
         categories: ["City", "People"] 

    },
    { src: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=1600&auto=format&fit=crop",
         title: "Cat",
         caption: "Curious whiskers.",
         categories: ["Animals"] 

    },
    { src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop",
         title: "Ocean",
         caption: "Rolling waves in blue.",
         categories: ["Nature"] 

    },
    { src: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1600&auto=format&fit=crop",
         title: "Bridge",
         caption: "Lines and light.",
         categories: ["City"] 

    },
    
    { src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1600&auto=format&fit=crop",
         title: "Desert Dune",
         caption: "Wind-carved forms.",
         categories: ["Nature", "Abstract"] 

    },
    { src: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?q=80&w=1600&auto=format&fit=crop",
         title: "Abstract Color",
         caption: "Paint swirl macro.",
         categories: ["Abstract"] 

    },
    
];
//

// Derive category list
const CATEGORY_ALL = "All";
const categories = [CATEGORY_ALL, ...Array.from(new Set(IMAGES.flatMap(i => i.categories)))];

// DOM elements
const $filters = document.querySelector('.filters');
const $gallery = document.querySelector('.gallery');
const $lightbox = document.getElementById('lightbox');
const $lbImage = document.getElementById('lbImage');
const $lbTitle = document.getElementById('lbTitle');
const $lbCaption = document.getElementById('lbCaption');
const $lbIndex = document.getElementById('lbIndex');

const $btnClose = document.getElementById('btnClose');
const $btnPrev = document.getElementById('btnPrev');
const $btnNext = document.getElementById('btnNext');

// State
let activeCategory = CATEGORY_ALL;
let filtered = [...IMAGES];
let currentIndex = 0; // index in filtered

// Initialize filters UI
function renderFilters() {
    $filters.innerHTML = '';
    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = cat;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(cat === activeCategory));
        btn.className = cat === activeCategory ? 'active' : '';
        btn.addEventListener('click', () => {
            activeCategory = cat;
            [...$filters.children].forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
            btn.classList.add('active'); btn.setAttribute('aria-selected', 'true');
            applyFilter();
        });
        $filters.appendChild(btn);
    });
}

function applyFilter() {
    filtered = activeCategory === CATEGORY_ALL
        ? [...IMAGES]
        : IMAGES.filter(i => i.categories.includes(activeCategory));
    renderGallery();
}

function renderGallery() {
    $gallery.setAttribute('aria-busy', 'true');
    $gallery.innerHTML = '';
    filtered.forEach((item, idx) => {
        const card = document.createElement('article');
        card.className = 'card';
        card.setAttribute('tabindex', '0');
        card.setAttribute('data-idx', String(idx));

        const wrap = document.createElement('div'); wrap.className = 'img-wrap';
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.title;
        img.loading = 'lazy';
        wrap.appendChild(img);

        const overlay = document.createElement('div'); overlay.className = 'overlay';
        const cap = document.createElement('span'); cap.className = 'caption'; cap.textContent = item.title;
        const open = document.createElement('button'); open.className = 'open-btn'; open.type = 'button'; open.textContent = 'View';

        overlay.appendChild(cap); overlay.appendChild(open);
        card.appendChild(wrap); card.appendChild(overlay);

        // Click/keyboard to open
        const openLightbox = () => showLightbox(idx);
        card.addEventListener('click', openLightbox);
        card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(); } });
        open.addEventListener('click', (e) => { e.stopPropagation(); openLightbox(); });

        $gallery.appendChild(card);
    });
    $gallery.setAttribute('aria-busy', 'false');
}

// Lightbox logic
function showLightbox(idx) {
    if (!filtered.length) return;
    currentIndex = idx;
    const item = filtered[currentIndex];
    $lbImage.src = item.src;
    $lbImage.alt = item.title;
    $lbTitle.textContent = item.title;
    $lbCaption.textContent = item.caption || '';
    $lbIndex.textContent = `${currentIndex + 1}/${filtered.length}`;
    $lightbox.classList.add('open');
    $lightbox.setAttribute('aria-hidden', 'false');
    // focus close for a11y
    $btnClose.focus();
}

function hideLightbox() {
    $lightbox.classList.remove('open');
    $lightbox.setAttribute('aria-hidden', 'true');
}

function next() { if (!filtered.length) return; showLightbox((currentIndex + 1) % filtered.length); }
function prev() { if (!filtered.length) return; showLightbox((currentIndex - 1 + filtered.length) % filtered.length); }

// Button handlers
$btnNext.addEventListener('click', next);
$btnPrev.addEventListener('click', prev);
$btnClose.addEventListener('click', hideLightbox);

// Close on backdrop click
$lightbox.addEventListener('click', (e) => { if (e.target === $lightbox) hideLightbox(); });

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (!$lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') hideLightbox();
    else if (e.key === 'ArrowRight') next();
    else if (e.key === 'ArrowLeft') prev();
});

// --- BONUS: Simple client-side search filter (optional) ---
// Example: type "/fox" in the console to preview how to filter by title contains "fox".
window.searchByTitle = (q) => {
    const query = String(q || '').trim().toLowerCase();
    if (!query) { applyFilter(); return; }
    filtered = IMAGES.filter(i => i.title.toLowerCase().includes(query));
    renderGallery();
}

// Boot
renderFilters();
applyFilter();