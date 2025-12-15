import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getDatabase, ref, push, onValue, remove } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBxA_Xkj-U5XNcAiWQ2ESq1w8cTjdvV6WQ",
  authDomain: "naida1.firebaseapp.com",
  databaseURL: "https://naida1-default-rtdb.firebaseio.com",
  projectId: "naida1",
  storageBucket: "naida1.appspot.com",
  messagingSenderId: "570892333690",
  appId: "1:570892333690:web:199d9e4213ef3682f2c1c3"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);


const formaKnjiga = document.getElementById('formaKnjiga');
const nazivKnjige = document.getElementById('nazivKnjige');
const autorKnjige = document.getElementById('autorKnjige');
const tijeloTabele = document.getElementById('tijeloTabele');


formaKnjiga.addEventListener('submit', (e) => {
  e.preventDefault();

  const naziv = nazivKnjige.value.trim();
  const autor = autorKnjige.value.trim();

  if (naziv === '' || autor === '') return;

  push(ref(db, 'knjige'), { naziv, autor });

  formaKnjiga.reset();
});


onValue(ref(db, 'knjige'), (snapshot) => {
  tijeloTabele.innerHTML = '';

  snapshot.forEach(child => {
    const knjiga = child.val();
    const red = document.createElement('tr');

    red.innerHTML = `
      <td>${knjiga.naziv}</td>
      <td>${knjiga.autor}</td>
      <td><button class="btn btn-danger btn-sm">Obriši</button></td>
    `;

    red.querySelector('button').addEventListener('click', () => {
      remove(ref(db, 'knjige/' + child.key));
    });

    tijeloTabele.appendChild(red);
  });
});

