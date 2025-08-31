// ------------------ Auth ------------------
// Signup
function signup() {
  let user = document.getElementById("signupUser").value.trim();
  let pass = document.getElementById("signupPass").value.trim();
  if(localStorage.getItem(user)) {
    alert("User already exists!");
  } else {
    localStorage.setItem(user, JSON.stringify({password: pass, books: [], movies: [], anime: []}));
    alert("Signup successful!");
    window.location.href = "index.html";
  }
}

// Login
function login() {
  let user = document.getElementById("loginUser").value.trim();
  let pass = document.getElementById("loginPass").value.trim();
  let data = JSON.parse(localStorage.getItem(user));
  if(data && data.password === pass) {
    localStorage.setItem("currentUser", user);
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid login!");
  }
}

// Logout
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

// ------------------ Dashboard ------------------
function loadDashboard() {
  let user = localStorage.getItem("currentUser");
  if(!user) { window.location.href = "index.html"; return; }
  let data = JSON.parse(localStorage.getItem(user));
  document.getElementById("username").innerText = user;

  let books = data.books.filter(b => b.completed).length;
  let movies = data.movies.filter(m => m.completed).length;
  let anime = data.anime.filter(a => a.completed).length;

  document.getElementById("bookCount")?.innerText = books;
  document.getElementById("movieCount")?.innerText = movies;
  document.getElementById("animeCount")?.innerText = anime;

  let totalItems = data.books.length + data.movies.length + data.anime.length;
  let totalCompleted = books + movies + anime;
  document.getElementById("progressBar")?.setAttribute('value', totalItems ? (totalCompleted / totalItems) * 100 : 0);
}

// ------------------ Books ------------------
function addBook() {
  let user = localStorage.getItem("currentUser");
  let data = JSON.parse(localStorage.getItem(user));
  let title = document.getElementById("bookTitle").value.trim();
  if(title) {
    data.books.push({title, completed:false});
    localStorage.setItem(user, JSON.stringify(data));
    document.getElementById("bookTitle").value = "";
    loadBooks();
  }
}

function loadBooks() {
  let user = localStorage.getItem("currentUser");
  let data = JSON.parse(localStorage.getItem(user));
  let list = document.getElementById("bookList");
  if(list) list.innerHTML = "";
  data.books.forEach((b, i) => {
    let li = document.createElement("li");
    li.textContent = b.title;
    let btn = document.createElement("button");
    btn.textContent = b.completed ? "Undo" : "Complete";
    btn.onclick = () => toggleBook(i);
    let del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => deleteBook(i);
    li.appendChild(btn);
    li.appendChild(del);
    if(b.completed) li.style.textDecoration = "line-through";
    list.appendChild(li);
  });
}

function toggleBook(i) {
  let user = localStorage.getItem("currentUser");
  let data = JSON.parse(localStorage.getItem(user));
  data.books[i].completed = !data.books[i].completed;
  localStorage.setItem(user, JSON.stringify(data));
  loadBooks();
}

function deleteBook(i) {
  let user = localStorage.getItem("currentUser");
  let data = JSON.parse(localStorage.getItem(user));
  data.books.splice(i,1);
  localStorage.setItem(user, JSON.stringify(data));
  loadBooks();
}

// ------------------ Movies ------------------
function addMovie() {
  let user = localStorage.getItem("currentUser");
  let data = JSON.parse(localStorage.getItem(user));
  let title = document.getElementById("movieTitle").value.trim();
  if(title) {
    data.movies.push({title, completed:false});
    localStorage.setItem(user, JSON.stringify(data));
    document.getElementById("movieTitle").value = "";
    loadMovies();
  }
}

function loadMovies() {
  let user = localStorage.getItem("currentUser");
  let data = JSON.parse(localStorage.getItem(user));
  let list = document.getElementById("movieList");
  if(list) list.innerHTML = "";
  data.movies.forEach((m, i) => {
    let li = document.createElement("li");
    li.textContent = m.title;
    let btn = document.createElement("button");
    btn.textContent = m.completed ? "Undo" : "Complete";
    btn.onclick = () => toggleMovie(i);
    let del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => deleteMovie(i);
    li.appendChild(btn);
    li.appendChild(del);
    if(m.completed) li.style.textDecoration = "line-through";
    list.appendChild(li);
  });
}

function toggleMovie(i) {
  let user = localStorage.getItem("currentUser");
  let data = JSON.parse(localStorage.getItem(user));
  data.movies[i].completed = !data.movies[i].completed;
  localStorage.setItem(user, JSON.stringify(data));
  loadMovies();
}

function deleteMovie(i) {
  let user = localStorage.getItem("currentUser");
  let data = JSON.parse(localStorage.getItem(user));
  data.movies.splice(i,1);
  localStorage.setItem(user, JSON.stringify(data));
  loadMovies();
}

// ------------------ Anime ------------------
function addAnime() {
  let user = localStorage.getItem("currentUser");
  let data = JSON.parse(localStorage.getItem(user));
  let title = document.getElementById("animeTitle").value.trim();
  if(title) {
    data.anime.push({title, completed:false});
    localStorage.setItem(user, JSON.stringify(data));
    document.getElementById("animeTitle").value = "";
    loadAnime();
  }
}

function loadAnime() {
  let user = localStorage.getItem("currentUser");
  let data = JSON.parse(localStorage.getItem(user));
  let list = document.getElementById("animeList");
  if(list) list.innerHTML = "";
  data.anime.forEach((a, i) => {
    let li = document.createElement("li");
    li.textContent = a.title;
    let btn = document.createElement("button");
    btn.textContent = a.completed ? "Undo" : "Complete";
    btn.onclick = () => toggleAnime(i);
    let del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => deleteAnime(i);
    li.appendChild(btn);
    li.appendChild(del);
    if(a.completed) li.style.textDecoration = "line-through";
    list.appendChild(li);
  });
}

function toggleAnime(i) {
  let user = localStorage.getItem("currentUser");
  let data = JSON.parse(localStorage.getItem(user));
  data.anime[i].completed = !data.anime[i].completed;
  localStorage.setItem(user, JSON.stringify(data));
  loadAnime();
}

function deleteAnime(i) {
  let user = localStorage.getItem("currentUser");
  let data = JSON.parse(localStorage.getItem(user));
  data.anime.splice(i,1);
  localStorage.setItem(user, JSON.stringify(data));
  loadAnime();
}

// ------------------ Search (placeholder) ------------------
function searchBooks() { alert("Book search not implemented yet."); }
function searchMovies() { alert("Movie search not implemented yet."); }
function searchAnime() { alert("Anime search not implemented yet."); }
