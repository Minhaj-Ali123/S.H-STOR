
            // Carousel functionality
        const track = document.querySelector('.carousel-track');
        const slides = document.querySelectorAll('.carousel-slide');
        const nextBtn = document.getElementById('nextBtn');
        const prevBtn = document.getElementById('prevBtn');
        const indicators = document.querySelectorAll('.indicator');
        
        let currentSlide = 0;
        const totalSlides = slides.length;

        function updateCarousel() {
            track.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            // Update indicators
            indicators.forEach((indicator, index) => {
                indicator.classList.toggle('active', index === currentSlide);
            });
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateCarousel();
        }

        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateCarousel();
        }

        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);

        // Indicator click
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentSlide = index;
                updateCarousel();
            });
        });

        // Auto-play carousel
        let autoPlay = setInterval(nextSlide, 5000);

        // Pause on hover
        const carousel = document.querySelector('.carousel');
        carousel.addEventListener('mouseenter', () => clearInterval(autoPlay));
        carousel.addEventListener('mouseleave', () => {
            autoPlay = setInterval(nextSlide, 5000);
        });

        // Sample product data (using images from images/ folder)
        const products = [
            { id: 1, name: 'Wireless Headphones', price: 4999, img: 'images/headphones.jpg', badge: 'Hot' },
            { id: 2, name: 'Smart Watch', price: 6499, img: 'images/smartwatch.jpg', badge: 'New' },
            { id: 3, name: 'Running Shoes', price: 6800, img: 'images/running shoes.jpg', badge: 'Sale' },
            { id: 4, name: 'Coffee Maker', price: 1299, img: 'images/home.jpg', badge: null },
            { id: 5, name: 'Backpack', price: 2200, img: 'images/leather bag.jpg', badge: 'Hot' },
            { id: 6, name: 'Sunglasses', price: 599, img: 'images/mens shirt.jpg', badge: 'New' },
            { id: 7, name: 'Laptop', price: 145000, img: 'images/laptop.jpg', badge: 'Sale' },
            { id: 8, name: 'Bluetooth Speaker', price: 4300, img: 'images/bluetooth speaker.jpg', badge: null },
        ];

        // Load products
        function loadProducts() {
            const productGrid = document.getElementById('productGrid');
            productGrid.innerHTML = '';
            products.forEach(product => {
                const productCard = `
                    <div class="product-card">
                        <div class="product-image">
                            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                            <img src="${product.img}" alt="${product.name}">
                        </div>
                        <div class="product-info">
                            <h3 class="product-title">${product.name}</h3>
                            <div class="product-rating">⭐⭐⭐⭐⭐</div>
                            <div class="product-price">Rs ${product.price.toLocaleString()}</div>
                            <button class="btn btn-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                        </div>
                    </div>
                `;
                productGrid.innerHTML += productCard;
            });
        }

        // Cart functionality
        let cartCount = 0;
        function addToCart(productId) {
            cartCount++;
            document.querySelector('.cart-count').textContent = cartCount;
            
            // Animation
            const cartIcon = document.querySelector('.cart-icon');
            cartIcon.style.transform = 'scale(1.2)';
            setTimeout(() => {
                cartIcon.style.transform = 'scale(1)';
            }, 200);
            
            alert('Product added to cart!');
        }

        // Load navbar component
        async function loadNavbar() {
            try {
                const response = await fetch('navbar.html');
                const navbarHTML = await response.text();
                document.getElementById('navbar-container').innerHTML = navbarHTML;
                initializeNavbar();
            } catch (error) {
                console.error('Error loading navbar:', error);
            }
        }

        // Initialize navbar functionality
        function initializeNavbar() {
            // Mobile menu toggle
            const hamburger = document.querySelector('.hamburger');
            const navMenu = document.querySelector('.nav-menu');

            if (hamburger && navMenu) {
                hamburger.addEventListener('click', () => {
                    navMenu.classList.toggle('active');
                    
                    // Animate hamburger
                    const spans = hamburger.querySelectorAll('span');
                    if (navMenu.classList.contains('active')) {
                        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                        spans[1].style.opacity = '0';
                        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
                    } else {
                        spans[0].style.transform = 'none';
                        spans[1].style.opacity = '1';
                        spans[2].style.transform = 'none';
                    }
                });

                // Close menu when clicking on a link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.addEventListener('click', () => {
                        navMenu.classList.remove('active');
                        const spans = hamburger.querySelectorAll('span');
                        spans[0].style.transform = 'none';
                        spans[1].style.opacity = '1';
                        spans[2].style.transform = 'none';
                    });
                });
            }

            // Navbar scroll effect
            window.addEventListener('scroll', () => {
                const navbar = document.querySelector('.navbar');
                if (navbar) {
                    if (window.scrollY > 50) {
                        navbar.classList.add('scrolled');
                    } else {
                        navbar.classList.remove('scrolled');
                    }
                }
            });

            // Search functionality
            const searchBar = document.querySelector('.search-bar');
            if (searchBar) {
                searchBar.addEventListener('input', (e) => {
                    const searchTerm = e.target.value.toLowerCase();
                    const productCards = document.querySelectorAll('.product-card');
                    
                    productCards.forEach(card => {
                        const productName = card.querySelector('.product-title').textContent.toLowerCase();
                        if (productName.includes(searchTerm)) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            }
        }

        // Load footer component
        async function loadFooter() {
            try {
                const response = await fetch('footer.html');
                const footerHTML = await response.text();
                document.getElementById('footer-container').innerHTML = footerHTML;
            } catch (err) {
                console.error('Error loading footer:', err);
            }
        }

        // Newsletter form
        document.addEventListener('DOMContentLoaded', () => {
            // Load navbar & footer on page load
            loadNavbar();
            loadFooter();

            // Newsletter form setup
            const newsletterForm = document.getElementById('newsletterForm');
            if (newsletterForm) {
                newsletterForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    alert('Thank you for subscribing!');
                    e.target.reset();
                });
            }

            // Smooth scroll
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });

            // Load products on page load
            loadProducts();
        });
 