// Products Data for Tessera Tech
const products = {
    chatbots: [
        {
            id: 'mechabot',
            name: 'MechaBot',
            category: 'chatbot',
            description: 'Simple, reliable chatbot for small business pages. Perfect for startups and local businesses.',
            price: 800,
            features: [
                'Single Language (English)',
                'Auto Replies',
                'Lead Capture',
                'Service Menu',
                'Fixed Flow Structure',
                'FAQ Handling',
                'Fast Setup (48 hours)',
                '24/7 Automation'
            ],
            demoLink: '#',
            delivery: '2-3 days'
        },
        {
            id: 'mechabot-pro',
            name: 'MechaBot Pro',
            category: 'chatbot',
            description: 'Enhanced version of MechaBot with advanced lead management and better flow optimization.',
            price: 1500,
            features: [
                'Everything in MechaBot +',
                'Advanced Lead System',
                'Single Language (Bangla/English)',
                'Optimized Flow',
                'Faster Setup',
                'Advanced Lead Capture',
                'Better FAQ Service',
                'Human Handover Feature'
            ],
            demoLink: '#',
            delivery: '3-4 days'
        },
        {
            id: 'hexabot',
            name: 'HexaBot',
            category: 'chatbot',
            description: 'Next-level chatbot for growing businesses with advanced engagement and automation features.',
            price: 3000,
            features: [
                'Smart Welcome System',
                'Service Menu',
                'Advanced Lead Collection',
                'Advanced Flow Structure',
                'Advanced FAQ Service',
                'Basic Analytics Dashboard',
                'Human Handover',
                'Single Language (Bangla/English)',
                'Google Form Order System',
                'Web Link Connection',
                'Custom Branding',
                '3-5 Days Delivery'
            ],
            demoLink: '#',
            delivery: '3-5 days'
        },
        {
            id: 'hexabot-pro',
            name: 'HexaBot Pro',
            category: 'chatbot',
            description: 'Premium chatbot for established online/offline businesses with unlimited capabilities.',
            price: 4000,
            features: [
                'Everything in HexaBot +',
                'Advanced Lead Management',
                'Unlimited Flow Structure',
                'Unlimited Google Form Order System',
                'Unlimited Web Link Connection',
                'Better Sector Flexibility',
                'Calls, Emails, Text Contact System',
                'Full Custom Branding',
                '4-6 Days Delivery'
            ],
            demoLink: '#',
            delivery: '4-6 days'
        },
        {
            id: 'socobot',
            name: 'SocoBot',
            category: 'chatbot',
            description: 'High-end, multilingual chatbot designed for businesses needing full automation.',
            price: 6000,
            features: [
                'Smart Multilingual Chat (3 languages)',
                'Perfect Service Menu',
                'Advanced Lead Collection',
                'Multi-Branch Flows',
                'Advanced FAQ System',
                'Infinite Flow Structure',
                'Human Handover with Multiple Channels',
                'Custom Order System',
                'Optimized Web Connection',
                'High Sector Flexibility',
                'Basic Analysis Dashboard',
                '7-9 Days Delivery'
            ],
            demoLink: '#',
            delivery: '7-9 days'
        },
        {
            id: 'socobot-pro',
            name: 'SocoBot Pro',
            category: 'chatbot',
            description: 'The ultimate corporate-grade chatbot with heavy facilities and advanced features.',
            price: 8000,
            features: [
                'Advanced Multilingual System',
                'Infinite Chat Flow',
                'Advanced Analytics Dashboard',
                'Full Custom Branding',
                'Advanced FAQ System',
                'Multiple Branch Flow Management',
                'Fully Customized Order System',
                'Product Showcase & Pricing',
                'Advanced Website Connection',
                'Corporate Level Support',
                'Priority Development'
            ],
            demoLink: '#',
            delivery: '10-14 days'
        }
    ],
    websites: [
        {
            id: 'mechasite',
            name: 'MechaSite',
            category: 'website',
            description: 'Basic responsive website for startups and small businesses. Clean and professional.',
            price: 299,
            features: [
                '5-7 Responsive Pages',
                'Mobile Optimized',
                'Contact Form Integration',
                'Basic SEO Setup',
                'Social Media Integration',
                'Fast Loading Speed',
                '14-day Delivery',
                '30-day Support'
            ],
            demoLink: '#',
            delivery: '14 days'
        },
        {
            id: 'hexasite',
            name: 'HexaSite',
            category: 'website',
            description: 'Business website with CMS and advanced features for growing companies.',
            price: 599,
            features: [
                '10-15 Custom Pages',
                'Content Management System',
                'Blog Integration',
                'Advanced SEO Optimization',
                'Google Analytics Setup',
                'Performance Optimization',
                'E-commerce Ready',
                '60-day Support'
            ],
            demoLink: '#',
            delivery: '21 days'
        },
        {
            id: 'socosite',
            name: 'SocoSite',
            category: 'website',
            description: 'Professional website with e-commerce and custom features for established businesses.',
            price: 999,
            features: [
                '15+ Premium Pages',
                'Full E-commerce Functionality',
                'Custom Design & Development',
                'Performance & Security Optimization',
                'Payment Gateway Integration',
                'Inventory Management',
                'Advanced Analytics',
                '90-day Priority Support'
            ],
            demoLink: '#',
            delivery: '30 days'
        }
    ]
};

// Function to get product by ID
function getProductById(productId) {
    const allProducts = [...products.chatbots, ...products.websites];
    return allProducts.find(product => product.id === productId);
}

// Function to render products on products page
function renderProducts() {
    const productsContainer = document.getElementById('productsContainer');
    if (!productsContainer) return;

    let html = `
        <div class="products-section">
            <h2 class="section-subtitle">AI Chatbots</h2>
            <p style="text-align: center; color: var(--gray-600); margin-bottom: 2rem;">
                Choose from our range of chatbots designed for businesses of all sizes
            </p>
            <div class="products-grid">
    `;

    // Render chatbots
    products.chatbots.forEach(product => {
        html += `
            <div class="product-card" data-id="${product.id}">
                <div class="product-badge">Chatbot</div>
                <div class="delivery-badge" style="position: absolute; top: 1rem; left: 1rem; background-color: var(--primary-blue); color: white; padding: 4px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 600;">
                    ${product.delivery}
                </div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">$${product.price}</div>
                <ul class="product-features">
                    ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
                <div class="product-actions">
                    <button class="btn btn-primary add-to-cart" data-product="${product.id}">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                    <a href="${product.demoLink}" class="btn btn-outline demo-btn" target="_blank">
                        <i class="fas fa-play-circle"></i> View Demo
                    </a>
                </div>
            </div>
        `;
    });

    html += `
            </div>
            
            <h2 class="section-subtitle">Professional Websites</h2>
            <p style="text-align: center; color: var(--gray-600); margin-bottom: 2rem;">
                Responsive, modern websites designed for optimal user experience
            </p>
            <div class="products-grid">
    `;

    // Render websites
    products.websites.forEach(product => {
        html += `
            <div class="product-card" data-id="${product.id}">
                <div class="product-badge">Website</div>
                <div class="delivery-badge" style="position: absolute; top: 1rem; left: 1rem; background-color: var(--primary-blue); color: white; padding: 4px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 600;">
                    ${product.delivery}
                </div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">$${product.price}</div>
                <ul class="product-features">
                    ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
                <div class="product-actions">
                    <button class="btn btn-primary add-to-cart" data-product="${product.id}">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                    <a href="${product.demoLink}" class="btn btn-outline demo-btn" target="_blank">
                        <i class="fas fa-play-circle"></i> View Demo
                    </a>
                </div>
            </div>
        `;
    });

    html += `
            </div>
        </div>
    `;

    productsContainer.innerHTML = html;

    // Add event listeners to add-to-cart buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = e.target.closest('.add-to-cart').dataset.product;
            const product = getProductById(productId);
            addToCart(product);
        });
    });
}

// Initialize products on page load
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('productsContainer')) {
        renderProducts();
    }
});