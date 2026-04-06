document.addEventListener('DOMContentLoaded', () => {
  // Load concert data
  const concertData = JSON.parse(localStorage.getItem('selectedConcert') || '{}');
  const ticketType = localStorage.getItem('selectedTicketType') || 'vip';

  if (concertData.title) {
    document.getElementById('order-image').src = concertData.image;
    document.getElementById('order-title').textContent = concertData.title;
    document.getElementById('order-artist').textContent = concertData.artist;
    document.getElementById('order-date').textContent = concertData.date;
    document.getElementById('order-venue').textContent = concertData.venue;
    document.getElementById('order-type').textContent = ticketType === 'vip' ? 'VIP ticket' : 'Regular ticket';
    document.getElementById('order-type-pill').textContent = ticketType.toUpperCase();
  }

  // Quantity and pricing logic
  let quantity = 1;
  const qtyValue = document.getElementById('qty-value');
  const subtotalEl = document.getElementById('subtotal');
  const taxEl = document.getElementById('tax');
  const totalEl = document.getElementById('total');

  const basePrice = ticketType === 'vip' ? parseInt(concertData.priceVip) : parseInt(concertData.priceRegular);
  const platformFee = 5000;

  function updatePricing() {
    const subtotal = basePrice * quantity;
    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax + platformFee;

    subtotalEl.textContent = 'Rp ' + subtotal.toLocaleString('id-ID');
    taxEl.textContent = 'Rp ' + tax.toLocaleString('id-ID');
    totalEl.textContent = 'Rp ' + total.toLocaleString('id-ID');
  }

  updatePricing();

  document.getElementById('qty-minus').addEventListener('click', () => {
    if (quantity > 1) {
      quantity--;
      qtyValue.textContent = quantity;
      updatePricing();
    }
  });

  document.getElementById('qty-plus').addEventListener('click', () => {
    quantity++;
    qtyValue.textContent = quantity;
    updatePricing();
  });
});