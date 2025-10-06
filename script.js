// Simple alert when "Order Now" buttons are clicked
const orderBtns = document.querySelectorAll('.order-btn');

orderBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        alert("Your order has been placed!");
    });
});
