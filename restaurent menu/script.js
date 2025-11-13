// JavaScript for Restaurant Menu Card interactivity

// Add hover effects for dish items
document.querySelectorAll('.dish-item').forEach(item => {
  item.addEventListener('mouseenter', function() {
    this.style.backgroundColor = 'rgba(217, 151, 68, 0.1)'; // Light gold background on hover
    this.style.transition = 'background-color 0.3s ease';
  });
  
  item.addEventListener('mouseleave', function() {
    this.style.backgroundColor = 'transparent';
  });
});

// Smooth scroll to categories (if navigation is added later)
document.querySelectorAll('.category-title').forEach(title => {
  title.addEventListener('click', function() {
    // Placeholder for smooth scrolling to sections
    console.log('Category clicked:', this.textContent);
  });
});

// Print functionality for menu card
document.addEventListener('keydown', function(event) {
  if (event.ctrlKey && event.key === 'p') {
    // Allow default print behavior
    return;
  }
});
