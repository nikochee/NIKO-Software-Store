// Smooth hover animasiya
const products = document.querySelectorAll('.product');
products.forEach(product => {
  product.addEventListener('mouseover', () => {
    product.style.transform = 'translateY(-10px)';
  });
  product.addEventListener('mouseout', () => {
    product.style.transform = 'translateY(0)';
  });
});

// Button click effektləri
const buttons = document.querySelectorAll('.btn');
buttons.forEach(btn => {
  btn.addEventListener('mousedown', () => {
    btn.style.transform = 'scale(0.95)';
  });
  btn.addEventListener('mouseup', () => {
    btn.style.transform = 'scale(1)';
  });
});

// Satın al düyməsi klik sonrası alert nümunəsi
const buyBtns = document.querySelectorAll('.buy-btn');
buyBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    alert("Siz PayPal pəncərəsində ödəniş edəcəksiniz.");
  });
});
