document.addEventListener('DOMContentLoaded', () => {
  // Load concert data
  const concertData = JSON.parse(localStorage.getItem('selectedConcert') || '{}');
  if (concertData.title) {
    document.getElementById('concert-title-vip').textContent = concertData.title;
    document.getElementById('concert-title-regular').textContent = concertData.title;
    document.getElementById('concert-artist-vip').textContent = concertData.artist;
    document.getElementById('concert-artist-regular').textContent = concertData.artist;
    document.getElementById('concert-date-vip').textContent = concertData.date;
    document.getElementById('concert-date-regular').textContent = concertData.date;
    document.getElementById('concert-venue-vip').textContent = concertData.venue;
    document.getElementById('concert-venue-regular').textContent = concertData.venue;
    document.getElementById('concert-image-vip').src = concertData.image;
    document.getElementById('concert-image-regular').src = concertData.image;
    document.getElementById('vip-price').textContent = 'Rp ' + parseInt(concertData.priceVip).toLocaleString('id-ID');
    document.getElementById('regular-price').textContent = 'Rp ' + parseInt(concertData.priceRegular).toLocaleString('id-ID');
  }

  // Switch between VIP and Regular
  const switchButtons = document.querySelectorAll('.detail-switch-btn');
  const views = document.querySelectorAll('.detail-card-inner');

  switchButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;

      switchButtons.forEach(item => item.classList.remove('active'));
      views.forEach(view => view.classList.remove('detail-view-active'));

      btn.classList.add('active');
      document.getElementById(target).classList.add('detail-view-active');

      // Store selected ticket type
      localStorage.setItem('selectedTicketType', target === 'vip-card' ? 'vip' : 'regular');
    });
  });

  // Set default ticket type
  localStorage.setItem('selectedTicketType', 'vip');
});