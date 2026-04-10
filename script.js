let favorites = JSON.parse(localStorage.getItem('cineviaFavorites')) || [];



const movies = [
  { image: "1.webp", title: "Night School", category: "COMEDIE", director: "Nicholas Stoller", description: "Un groupe d'élèves déscolarisés s'inscrit à l'école du soir pour passer leur GED. Avec des aventures hilarantes et des leçons de vie inattendues, ils apprennent à surmonter leurs différences et à travailler ensemble." },
  { image: "2.jpg", title: "Statham Shelter", category: "DRAME", director: "Guy Ritchie", description: "Jason Statham incarne un travailleur d'abri qui protège les sans-abri d'un gang dangereux. Il doit utiliser ses compétences de combat pour sauver sa communauté tout en affrontant ses propres démons du passé." },
  { image: "3.webp", title: "Seoul Vibe", category: "ACTION", director: "Lee Hoon-jung", description: "Lors des JO de Séoul 1988, une équipe de pilotes découvre un réseau de fausse monnaie massif. Des poursuites effrénées et des courses automobiles explosives les mènent à une conspiration internationale." },
  { image: "4.webp", title: "Prisoner of War", category: "DRAME", director: "David Frankel", description: "Un prisonnier de guerre rentre chez lui, hanté par le TSPT. Il lutte pour reconstruire ses liens familiaux dans l'Amérique d'après-guerre tout en affrontant ses traumatismes intérieurs." },
  { image: "5.webp", title: "Oliver Twist", category: "DRAME", director: "Roman Polanski", description: "Oliver Twist, orphelin, survit dans l'underground londonien. Confronté à Fagin et Bill Sikes, il lutte pour échapper à la criminalité et trouver une vie honnête." },
  { image: "6.webp", title: "Jungle Book", category: "DRAME", director: "Jon Favreau", description: "Mowgli, élevé par des loups, affronte Shere Khan dans la jungle. Aidé de Baloo et Bagheera, il découvre sa vraie identité humaine au milieu des dangers." },
  { image: "7.png", title: "One Piece", category: "ACTION", director: "Eiichiro Oda", description: "Luffy et les Chapeaux de Paille chassent le One Piece. Leurs aventures en mer sont remplies de combats épiques, d'alliances inattendues et de mystères." },
  { image: "8.webp", title: "Gran Turismo", category: "DRAME", director: "Neill Blomkamp", description: "Jann Mardenborough, gamer, devient pilote pro grâce à Gran Turismo. Il défie les préjugés et prouve sa valeur sur circuit réel sous haute pression." },
  { image: "9.webp", title: "The Fallent", category: "DRAME", director: "Alex Garland", description: "Dans un monde post-apocalyptique, des anges déchus guident les survivants. Ils affrontent des dilemmes moraux et luttent pour la rédemption humaine." },
  { image: "10.webp", title: "Tuxedo", category: "DRAME", director: "Kevin Donovan", description: "Un serveur maladroit hérite d'un costume d'espion high-tech. Avec Jackie Chan, il doit arrêter un complot contre l'approvisionnement en eau." },
  { image: "11.webp", title: "Shingham", category: "COMEDIE", director: "Rohit Shetty", description: "Bajirao Singham, flic intrépide, combat la corruption. Avec action exagérée, humour et cascades folles, Rohit Shetty livre un masala explosif divertissant à souhait." },
  { image: "12.webp", title: "The Rip", category: "ACTION", director: "Joe Street", description: "Un flic infiltré pénètre un ring de combat clandestin brutal. Il doit survivre aux affrontements sanglants, gagner la confiance des criminels et démanteler leur réseau impitoyable depuis l'intérieur." }
];

function renderMovies(list = movies) {
  const container = document.getElementById("movies-container");
  container.innerHTML = "";

  list.forEach(movie => {
    container.innerHTML += `
      <div class="card">
        <img src="${movie.image}">
        <div class="info">
          <h3>${movie.title}</h3>
          <span class="category-tag">${movie.category}</span>
          <button class="details-btn" data-title="${movie.title}">
            Voir détails
          </button>
        </div>
      </div>
    `;
  });
}

function renderFavorites() {
  localStorage.setItem('cineviaFavorites', JSON.stringify(favorites));

  const favContainer = document.getElementById("favorites-container");
  favContainer.innerHTML = "";

  if (favorites.length === 0) {
    favContainer.innerHTML = "<p>Aucun film dans les favoris</p>";
    return;
  }

  favorites.forEach(movie => {
    favContainer.innerHTML += `
      <div class="card">
        <img src="${movie.image}">
        <div class="info">
          <h3>${movie.title}</h3>
          <button class="remove-btn" data-title="${movie.title}">
            Supprimer
          </button>
        </div>
      </div>
    `;
  });
}

function showDetails(movie) {
  const modal = document.getElementById('movie-modal');
  modal.style.display = 'flex';

  document.getElementById('modal-title').textContent = movie.title;
  document.getElementById('modal-image').src = movie.image;
  document.getElementById('modal-category').textContent = movie.category;
  document.getElementById('modal-director').textContent = movie.director;
  document.getElementById('modal-description').textContent = movie.description;

  const favBtn = document.getElementById('modal-fav-btn');

  // ✅ مهم: نحط title هنا
  favBtn.setAttribute('data-title', movie.title);

  const isFav = favorites.some(f => f.title === movie.title);

  if (isFav) {
    favBtn.textContent = 'Déjà en favoris ❤️';
    favBtn.classList.add('favorited');
  } else {
    favBtn.textContent = 'Ajouter aux favoris ⭐';
    favBtn.classList.remove('favorited');
  }
}

function closeModal() {
  document.getElementById('movie-modal').style.display = 'none';
}

// EVENTS
document.addEventListener('click', (e) => {

  // DETAILS
  if (e.target.matches('.details-btn')) {
    const title = e.target.dataset.title;
    const movie = movies.find(m => m.title === title);
    showDetails(movie);
  }

  // FAVORITES BUTTON (FIXED ✅)
  if (e.target.matches('#modal-fav-btn')) {
    const title = e.target.getAttribute('data-title');
    const movie = movies.find(m => m.title === title);

    if (!movie) return;

    const isFav = favorites.some(f => f.title === title);

    if (!isFav) {
      favorites.push(movie);
      e.target.textContent = 'Déjà en favoris ❤️';
      e.target.classList.add('favorited');
    } else {
      favorites = favorites.filter(f => f.title !== title);
      e.target.textContent = 'Ajouter aux favoris ⭐';
      e.target.classList.remove('favorited');
    }

    renderFavorites();
  }

  // REMOVE FROM FAVORITES
  if (e.target.matches('.remove-btn')) {
    const title = e.target.dataset.title;
    favorites = favorites.filter(m => m.title !== title);
    renderFavorites();
  }

  // CLOSE MODAL
  if (e.target.matches('.modal-close') || e.target.id === 'movie-modal') {
    closeModal();
  }
});

// SEARCH
document.getElementById('search-input').addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = movies.filter(movie =>
    movie.title.toLowerCase().includes(query)
  );
  renderMovies(filtered);
});

// CATEGORY
document.querySelectorAll('.category-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const category = btn.textContent;

    if (category === 'TOUS') {
      renderMovies(movies);
    } else {
      renderMovies(movies.filter(m => m.category === category));
    }

    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// INIT
renderMovies();
renderFavorites();