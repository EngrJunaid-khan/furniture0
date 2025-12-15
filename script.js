// DOM Elements
const navMenu = document.querySelector('.nav-menu');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelectorAll('.nav-link');
const heroSlider = document.querySelector('.hero-slider');
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const filterButtons = document.querySelectorAll('.filter-btn');
const catalogGrid = document.querySelector('.catalog-grid');
const contactForm = document.getElementById('contactForm');
const currentYearSpan = document.getElementById('currentYear');

// Initialize variables
let currentSlide = 0;
let slideInterval;
const slideDuration = 5000; // 5 seconds

// Furniture Data
const furnitureItems = [
    {
        id: 1,
        name: "Luxury Leather Sofa Set",
        category: "living-room",
        price: "4,299 SAR",
        features: ["Premium Leather", "3-Seater + 2 Single", "Wooden Frame", "Includes Coffee Table"],
        description: "Elegant leather sofa set perfect for modern living rooms",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "King Size Bed with Storage",
        category: "bedroom",
        price: "3,899 SAR",
        features: ["Solid Wood", "Underbed Storage", "King Size", "Includes Headboard"],
        description: "Spacious king size bed with ample storage space",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Executive Office Desk",
        category: "office",
        price: "2,499 SAR",
        features: ["Solid Oak Wood", "Cable Management", "Large Work Surface", "Ergonomic Design"],
        description: "Professional office desk for productive workspaces",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Modern Dining Table Set",
        category: "dining",
        price: "3,599 SAR",
        features: ["Glass Top", "6 Chairs Included", "Metal Frame", "Easy to Clean"],
        description: "Contemporary dining set for family gatherings",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Outdoor Patio Set",
        category: "outdoor",
        price: "2,899 SAR",
        features: ["Weather Resistant", "6-Piece Set", "Comfort Cushions", "UV Protected"],
        description: "Durable outdoor furniture for garden or patio",
        image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        name: "Contemporary TV Unit",
        category: "living-room",
        price: "1,899 SAR",
        features: ["Multiple Shelves", "Cable Management", "Solid Wood", "Modern Design"],
        description: "Stylish TV unit with ample storage space",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        name: "Wardrobe with Mirror",
        category: "bedroom",
        price: "2,299 SAR",
        features: ["3-Door Design", "Full Length Mirror", "Multiple Shelves", "Hanging Space"],
        description: "Spacious wardrobe with integrated mirror",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        name: "Conference Table",
        category: "office",
        price: "4,999 SAR",
        features: ["Seats 10 People", "Premium Wood Finish", "Cable Ports", "Durable Construction"],
        description: "Professional conference table for meetings",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
];

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Dropdown Menu Toggle for Mobile
const dropdown = document.querySelector('.dropdown');
if (dropdown) {
    dropdown.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            dropdown.classList.toggle('active');
        }
    });
}

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        
        // Close dropdown if open
        if (dropdown) {
            dropdown.classList.remove('active');
        }
        
        // Update active nav link
        navLinks.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
    });
});

// Hero Slider Functions
function showSlide(index) {
    // Reset all slides
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Set current slide
    currentSlide = index;
    
    // Show selected slide
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

function startSlideShow() {
    slideInterval = setInterval(nextSlide, slideDuration);
}

function stopSlideShow() {
    clearInterval(slideInterval);
}

// Slider Event Listeners
prevBtn.addEventListener('click', () => {
    prevSlide();
    stopSlideShow();
    startSlideShow();
});

nextBtn.addEventListener('click', () => {
    nextSlide();
    stopSlideShow();
    startSlideShow();
});

// Dot navigation
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
        stopSlideShow();
        startSlideShow();
    });
});

// Pause slideshow when hovering over slider
heroSlider.addEventListener('mouseenter', stopSlideShow);
heroSlider.addEventListener('mouseleave', startSlideShow);

// Initialize catalog with all furniture items
function renderCatalog(items) {
    catalogGrid.innerHTML = '';
    
    items.forEach(item => {
        const furnitureItem = document.createElement('div');
        furnitureItem.className = 'furniture-item';
        furnitureItem.setAttribute('data-category', item.category);
        
        furnitureItem.innerHTML = `
            <div class="furniture-img">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="furniture-info">
                <span class="furniture-category">${item.category.replace('-', ' ').toUpperCase()}</span>
                <h3 class="furniture-name">${item.name}</h3>
                <div class="furniture-price">${item.price}</div>
                <ul class="furniture-features">
                    ${item.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                </ul>
                <div class="furniture-actions">
                    <a href="https://wa.me/966550661689?text=Hello%20Royal%20Furniture%2C%20I%20am%20interested%20in%20your%20${encodeURIComponent(item.name)}%20product" class="btn whatsapp-btn" target="_blank">
                        <i class="fab fa-whatsapp"></i> Inquire
                    </a>
                    <button class="btn view-btn view-details" data-id="${item.id}">View Details</button>
                </div>
            </div>
        `;
        
        catalogGrid.appendChild(furnitureItem);
    });
    
    // Add event listeners to view buttons
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.getAttribute('data-id'));
            const item = furnitureItems.find(i => i.id === itemId);
            alert(`Product: ${item.name}\nPrice: ${item.price}\nCategory: ${item.category.replace('-', ' ')}\nDescription: ${item.description}\n\nPlease contact us via WhatsApp for more details or to place an order.`);
        });
    });
}

// Filter catalog by category
filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Update active filter button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        
        const filter = this.getAttribute('data-filter');
        
        if (filter === 'all') {
            renderCatalog(furnitureItems);
        } else {
            const filteredItems = furnitureItems.filter(item => item.category === filter);
            renderCatalog(filteredItems);
        }
    });
});

// Contact Form Submission
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Create WhatsApp message
    const whatsappMessage = `New Contact Form Submission:\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Redirect to WhatsApp with the message
    window.open(`https://wa.me/966550661689?text=${encodedMessage}`, '_blank');
    
    // Reset form
    contactForm.reset();
    
    // Show success message
    alert('Thank you for your message! We have opened WhatsApp for you to send your inquiry directly to us.');
});

// Update current year in footer
currentYearSpan.textContent = new Date().getFullYear();

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Filter links in footer
document.querySelectorAll('.footer-section a[data-filter]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const filter = this.getAttribute('data-filter');
        const filterButton = document.querySelector(`.filter-btn[data-filter="${filter}"]`);
        
        if (filterButton) {
            filterButton.click();
            
            // Scroll to catalog section
            const catalogSection = document.getElementById('catalog');
            window.scrollTo({
                top: catalogSection.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.05)';
    }
    
    // Update active nav link based on scroll position
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Initialize the page
function init() {
    // Start slideshow
    showSlide(0);
    startSlideShow();
    
    // Render initial catalog
    renderCatalog(furnitureItems);
    
    // Set active nav link based on current section
    const currentSection = window.location.hash || '#home';
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentSection) {
            link.classList.add('active');
        }
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);