const trilogies = [
    {
        name: "The Lord of the Rings",
        poster:"IMAGES/LOTR.jpg",
        movies: [
            {title: "The fellowship of the ring", imdb: 8.9, rt: 91, letterboxd: 4.4},
            {title: "The two Towers", imdb: 8.8, rt: 95, letterboxd: 4.4},
            {title: "The Return of the King", imdb: 9, rt: 94, letterboxd: 4.6}
        ]
    },
    {
        name: "The Dark Knight",
        poster: "IMAGES/THE DARK KNIGHT.jpg",
        movies: [
            {title:"Batman Begins", imdb: 8.2, rt: 85, letterboxd: 3.9 },
            {title:"The Dark Knight", imdb: 9.1, rt: 94, letterboxd: 4.5 },
            {title:"The Dark Knight Rises", imdb: 8.4, rt: 87, letterboxd: 3.8 }
        ]
    },
    {
        name: "Blade",
        poster: "IMAGES/BLADE.jpg",
        movies: [
            {title:"Blade", imdb: 7.1, rt: 59, letterboxd: 3.5 },
            {title:"Blade II", imdb: 6.7, rt: 56, letterboxd: 3.3},
            {title:"Blade:Trinity", imdb: 5.8, rt: 24, letterboxd: 2.4 }
        ]
    },
    {
        name: "Spider-Man",
        poster: "IMAGES/SPIDER-MAN.jpg",
        movies: [
            {title: "Spider-Man", imdb: 7.5, rt: 90, letterboxd: 3.9},
            {title: "Spider-Man 2", imdb: 7.5, rt: 93, letterboxd: 3.9},
            {title: "Spider-Man 3", imdb: 6.3, rt: 62, letterboxd: 3.3}
    ]
  },
  {
    name: "The Matrix",
    poster: "IMAGES/MATRIX.jpg",
    movies: [
            {title: "The Matrix", imdb: 8.7, rt: 83, letterboxd: 4.2},
            {title: "The Matrix Reloaded", imdb: 7.2, rt: 73, letterboxd:3.5},
            {title: "The Matrix Revolutios", imdb: 6.8, rt: 34, letterboxd: 3.2}
    ]
  },
  { name: "The Hobbit",
    poster: "IMAGES/HOBBIT.jpg",  
    movies: [
        {title: "The Hobbit: An Unexpected journey", imdb:7.8, rt:64, letterboxd: 3.6 },
        {title: "The Hobbit: An Unexpected journey", imdb:7.8, rt:74, letterboxd: 3.6 },
        {title: "The Hobbit: An Unexpected journey", imdb:7.4, rt:59, letterboxd: 3.6 }
    ]
  },
    {
    name: "Cars",
    poster: "IMAGES/CARS.jpg",
    movies: [
      {title: "Cars", imdb: 7.3, rt: 75, letterboxd: 4.0},
      {title: "Cars 2", imdb: 6.2, rt: 40, letterboxd: 3.2},
      {title: "Cars 3", imdb: 6.7, rt: 70, letterboxd: 3.2}
    ]
  },
    {
    name: "How to Train Your Dragon",
    poster: "IMAGES/How to Train Your Dragon.jpg",
    movies: [
      {title: "How to Train Your Dragon", imdb: 8.1, rt: 99, letterboxd: 4.2},
      {title: "How to Train Your Dragon 2", imdb: 7.8, rt: 92, letterboxd: 3.9},
      {title: "How to Train Your Dragon:The Hidden World", imdb: 7.4, rt: 90, letterboxd: 3.7}
    ]
  },
    {
    name: "Back to the Future",
    poster: "IMAGES/BACK TO THE FUTURE.jpg",
    movies: [
      {title: "Back to the Future ", imdb: 8.5, rt: 93, letterboxd: 4.2},
      {title: "Back to the Future Part II", imdb: 7.8, rt: 63, letterboxd: 3.9},
      {title: "Back to the Future Part III", imdb: 7.5, rt: 78, letterboxd: 3.6}
    ]
  },
    {
    name: "Captain America",
    poster: "IMAGES/CAPTAIN AMERICA.jpg",
    movies: [
      {title: "Captain America: The First Avenger", imdb: 6.9, rt: 80, letterboxd: 3.4},
      {title: "Captain America: The  Winter Soldier", imdb: 7.7, rt: 90, letterboxd: 3.8},
      {title: "Captain America: Civil War", imdb: 7.8, rt: 90, letterboxd: 3.7}
    ]
  },
    {
    name: "Planet of the Apes",
    poster: "IMAGES/PLANET OF APES.jpg",
    movies: [
      {title: "Rise of the Planet of the Apes", imdb: 7.6, rt: 82, letterboxd: 3.7},
      {title: "Dawn of the Planet of the Apes", imdb: 7.6, rt: 91, letterboxd: 3.9},
      {title: "War for the Planet of the Apes", imdb: 7.4, rt: 94, letterboxd: 3.8}
    ]
  },
    {
    name: "Iron Man",
    poster: "IMAGES/IRON MAN.jpg",
    movies: [
      {title: "Iron Man", imdb: 7.9, rt: 94, letterboxd: 3.8},
      {title: "Iron Man 2", imdb: 6.9, rt: 72, letterboxd: 3.1},
      {title: "Iron Man 3", imdb: 7.1, rt: 78, letterboxd: 3.2}
    ]
  },
    {
    name: "Star Wars original trilogy",
    poster: "IMAGES/star wars.jpg",
    movies: [
      {title: "Episode IV: A New Hope", imdb: 8.6, rt: 93, letterboxd: 4.2},
      {title: "Episode V: The Empire Strikes Back", imdb: 8.7, rt: 93, letterboxd: 4.4},
      {title: "Episode VI: Return of the Jedi ", imdb: 8.3, rt: 83, letterboxd: 4.1}
    ]
  },
    {
    name: "Star Wars prequel trilogy",
    poster: "IMAGES/star.jpg",
    movies: [
      {title: "Star Wars: Episode I: The Phantom Menace", imdb: 6.5, rt: 54, letterboxd: 2.8},
      {title: "Star Wars: Episode II: Attack of the Clones", imdb: 6.6, rt: 62, letterboxd: 2.8},
      {title: "Star Wars: Episode III: Revenge of the Sith", imdb: 7.7, rt: 79, letterboxd: 4.1}
    ]
  },
    {
    name: "The Vengeance Trilogy",
    poster: "IMAGES/old.jpg",
    movies: [
      {title: "Sympathy for Mr. Vengeance", imdb: 7.5, rt: 54, letterboxd: 4.0},
      {title: "Oldboy", imdb: 8.3, rt: 82, letterboxd: 4.4},
      {title: "Lady Vengeance", imdb: 7.5, rt: 76, letterboxd: 4.1}
    ]
  },
    {
    name: "Kung Fu Panda",
    poster: "IMAGES/Kung Fu Panda.jpg",
    movies: [
      {title: "Kung Fu Panda", imdb: 7.6, rt: 87, letterboxd: 3.8},
      {title: "Kung Fu Panda 2", imdb: 7.3, rt: 82, letterboxd: 3.8},
      {title: "Kung Fu Panda 3", imdb: 7.1, rt: 87, letterboxd: 3.3}
    ]
  },
    {
    name: "The Godfather",
    poster: "IMAGES/The Godfather.jpg",
    movies: [
      {title: "The Godfather", imdb: 9.2, rt: 97, letterboxd: 4.5},
      {title: "The Godfather Part II ", imdb: 9.0, rt: 96, letterboxd: 4.6},
      {title: "The Godfather Part III", imdb: 7.5, rt: 68, letterboxd: 3.5}
    ]
  },
    {
    name: "Sergio Leone's Dollars Trilogy (also known as the Man with No Name Trilogy)",
    poster: "IMAGES/Dollars Trilogy.jpg",
    movies: [
      {title: "A Fistful of Dollars", imdb: 7.9, rt: 98, letterboxd: 4.0},
      {title: "For a Few Dollars More ", imdb:8.2, rt: 92, letterboxd: 4.3},
      {title: "The Good, the Bad and the Ugly", imdb: 8.8, rt: 92, letterboxd: 4.5}
    ]
  }
];


function movieAverage(movie) {
    return(movie.imdb*10 + movie.rt + movie.letterboxd*20) / 3;
}

function movieScore(movie, site) {
  if (site === "imdb") return movie.imdb * 10;
  if (site === "rt") return movie.rt;
  if (site === "letterboxd") return movie.letterboxd * 20;
  return movieAverage(movie);
}

function trilogyScore(trilogy, site) {
  let total = 0;
  for (const movie of trilogy.movies) {
    total += movieScore(movie, site);
  }
  return total / trilogy.movies.length;
}

const list = document.getElementById("list");

function render(site) {
  list.innerHTML = "";

  const sorted = [...trilogies].sort(
    (a, b) => trilogyScore(b, site) - trilogyScore(a, site)
  );

  sorted.forEach((trilogy, index) => {
    const card = document.createElement("div");
    card.className = "card";

    const rank = document.createElement("span");
    rank.className = "rank";
    rank.textContent = "#" + (index + 1);

    const title = document.createElement("h2");
    title.textContent = trilogy.name;

    const score = document.createElement("p");
    score.textContent = "Score: " + trilogyScore(trilogy, site).toFixed(1);

    const movieList = document.createElement("ul");
    movieList.className = "movies";

    trilogy.movies.forEach((movie) => {
        const li = document.createElement("li");
        li.textContent = movie.title + " (" + movieScore(movie, site).toFixed(0) + ")";
        movieList.appendChild(li);
});

    card.append(rank, title, score, movieList);
    
    if (trilogy.poster) {
      const img = document.createElement("img");
      img.src = trilogy.poster;
      img.alt = trilogy.name + " poster";
      card.prepend(img);
    }

    list.appendChild(card);
  });
}

document.getElementById("sort").addEventListener("change", (event) => {
  render(event.target.value);
});

render("all");








