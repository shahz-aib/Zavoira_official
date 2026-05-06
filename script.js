// Page navigation data
const pages = {
  home: document.getElementById('home-page'),
  combos: document.getElementById('combos-page'),
  products: document.getElementById('products-page'),
  contact: document.getElementById('contact-page')
};

const navLinks = document.querySelectorAll('.nav-links a');

// Function to activate a specific page
function activatePage(pageId) {
  // Hide all pages
  Object.keys(pages).forEach(key => {
    if (pages[key]) {
      pages[key].classList.remove('active-page');
    }
  });
  
  // Show selected page
  if (pages[pageId]) {
    pages[pageId].classList.add('active-page');
  }
  
  // Update active class on navigation links
  navLinks.forEach(link => {
    const linkPage = link.getAttribute('data-page');
    if (linkPage === pageId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Add click event listeners to navigation links
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const pageName = link.getAttribute('data-page');
    if (pageName && pages[pageName]) {
      activatePage(pageName);
    }
  });
});

// Shop Combos button functionality
const shopCombosBtn = document.getElementById('shopCombosBtn');
if (shopCombosBtn) {
  shopCombosBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const combosLink = document.querySelector('[data-page="combos"]');
    if (combosLink) {
      combosLink.click();
    }
  });
}

// WhatsApp order buttons - pre-filled messages are already in href
// Additional functionality for any dynamic elements
document.addEventListener('DOMContentLoaded', () => {
  // Add any additional initialization here
  console.log('FLICKA Silk Touch website loaded successfully');
  
  // Optional: Add smooth hover effects or lazy loading for images
  const allImages = document.querySelectorAll('img');
  allImages.forEach(img => {
    img.setAttribute('loading', 'lazy');
  });
});

// Set default active page to home