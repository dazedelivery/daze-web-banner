const MENU_URL = "https://your-dutchie-menu-url";

document.getElementById("menuBtn").href = MENU_URL;

// Load banners
fetch('data/banners.json')
  .then(res => res.json())
  .then(banners => {
    const banner = document.getElementById('banner');
    banner.innerHTML = banners.map(b => `
      <div class="banner-slide">
        <img src="${b.image}" alt="${b.title}">
        <div class="banner-text">
          <h2>${b.title}</h2>
          <p>${b.desc}</p>
          <a href="${b.href}" class="cta">${b.cta}</a>
        </div>
      </div>
    `).join('');
  });

// Load specials
fetch('data/specials.json')
  .then(res => res.json())
  .then(specials => {
    const specialsGrid = document.getElementById('specialsGrid');
    specialsGrid.innerHTML = specials.map(s => `
      <div class="special">
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <p><strong>${s.price}</strong></p>
        <p><small>${s.fineprint}</small></p>
        <a href="${s.href}" class="cta">Shop Now</a>
      </div>
    `).join('');
  });
