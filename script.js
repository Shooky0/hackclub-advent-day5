const cards = document.querySelectorAll('.stage');

document.addEventListener('mousemove', (e) => {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  cards.forEach((card) => {
    // Read the custom speed for each card, or default to 0.03
    const speed = card.getAttribute('data-speed') || -0.01;
    
    const deltaX = (e.clientX - centerX) * speed;
    const deltaY = (e.clientY - centerY) * speed;

    card.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
  });
});