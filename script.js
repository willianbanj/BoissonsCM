// Charge produits.json, affiche les cartes, gère recherche & filtre
// ================= PRODUITS =================
async function getProduits() {
  try {
    const res = await fetch('produits.json');
    if (!res.ok) throw new Error('Impossible de charger produits.json');
    return await res.json();
  } catch (e) {
    console.error(e);
    return [];
  }
}

function creerCarte(p) {
  const tagColor = p.color || '#e63946';

  return `
    <article class="card" data-type="${p.type || ''}">
      <div class="color-tag" style="background:${tagColor}">
        ${p.badge || ''}
      </div>
      <div class="card-media">
        <img src="${p.image}" alt="${p.nom}" loading="lazy">
      </div>
      <div class="card-body">
        <h3>${p.nom}</h3>
        <div class="meta">${p.description || ''}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
          <div class="price">${p.prix} FCFA</div>
          <button class="btn primary order"
            data-nom="${p.nom}"
            data-prix="${p.prix}">
            Commander
          </button>
        </div>
      </div>
    </article>
  `;
}

function render(produits) {
  const container = document.getElementById('produits');
  container.innerHTML = produits.map(creerCarte).join('');
}

// ================= PANIER =================
let cart = [];

function updateCart() {
  const items = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  const countEl = document.getElementById('cart-count');

  items.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    total += item.prix;
    items.innerHTML += `
      <div class="cart-item">
        <span>${item.nom}</span>
        <span>${item.prix} FCFA</span>
      </div>
    `;
  });

  totalEl.textContent = total;
  countEl.textContent = cart.length;
}

// Ajouter au panier
document.addEventListener('click', e => {
  if (e.target.classList.contains('order')) {
    cart.push({
      nom: e.target.dataset.nom,
      prix: Number(e.target.dataset.prix)
    });
    updateCart();
  }
});

// ================= INIT =================
(async function init() {
  const produits = await getProduits();
  let current = produits.slice();
  render(current);

  // Recherche
  document.getElementById('search').addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    current = produits.filter(p =>
      p.nom.toLowerCase().includes(q) ||
      (p.description && p.description.toLowerCase().includes(q))
    );
    render(current);
  });

  // Filtre
  document.getElementById('filter').addEventListener('change', e => {
    const val = e.target.value;
    current = val === 'all'
      ? produits
      : produits.filter(p => p.type === val);
    render(current);
  });

  document.getElementById('annee').textContent = new Date().getFullYear();
})();

// ================= FORMULAIRE WHATSAPP =================
document.getElementById('order-form').addEventListener('submit', e => {
  e.preventDefault();

  if (cart.length === 0) {
    alert("Votre panier est vide !");
    return;
  }

  const name = document.getElementById('name').value;
  const phoneClient = document.getElementById('phone').value;
  const address = document.getElementById('address').value;

  let message = "Bonjour je souhaite commander :\n";

  cart.forEach(i => {
    message += - '${i.nom} (${i.prix} FCFA)\n;'
  });

  const total = cart.reduce((s, i) => s + i.prix, 0);
  message += '\nTotal : ${total} FCFA\n;'
  message += Nom; '${name}\nTéléphone : ${phoneClient}\nAdresse : ${address};'

  const phone = '237689746455';
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
});

// ================= SLOGAN =================
const slogan = "Des recettes fraîches, pressées avec amour. Choisis, commande, savoure.";
const sloganEl = document.getElementById("slogan");
let i = 0;

function typeWriter() {
  if (i < slogan.length) {
    sloganEl.textContent += slogan[i++];
    setTimeout(typeWriter, 50);
  }
}
typeWriter();
fetch('produits.json')
