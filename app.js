
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";

  const firebaseConfig = {
    apiKey: "AIzaSyCE00Iq-vCIz19uuD_CsB5S9TeJs9MKLgM",
    authDomain: "real-time-database-8ca56.firebaseapp.com",
    databaseURL: "https://real-time-database-8ca56-default-rtdb.firebaseio.com",
    projectId: "real-time-database-8ca56",
    storageBucket: "real-time-database-8ca56.firebasestorage.app",
    messagingSenderId: "395187705387",
    appId: "1:395187705387:web:f684c1a85c787a9b6afc6e",
    measurementId: "G-F0H8YG0NQQ"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const db = getDatabase(app)
  const counterRef = ref(db ,"counter")

  function updateCounter(value) {
    set(counterRef, value)
  }


 document.getElementById('increament').addEventListener('click', function(){
    let count = Number(document.getElementById('counter').innerText)
    updateCounter( count + 1)
 })

 document.getElementById('decreament').addEventListener('click', function(){
    let count = Number(document.getElementById('counter').innerText)
    updateCounter( count - 1)
 })

 onValue(counterRef, function (snapshot){
    document.getElementById('counter').innerText = snapshot.val()
 })