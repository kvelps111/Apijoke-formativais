//btn = document.getElementById('newJokeBtn');
setupEl = document.getElementById('joke-part');
  punchEl = document.getElementById('joke-part punchline');

function loadJoke() {
  setupEl.classList.add('hidden');
  punchEl.classList.add('hidden');
  console.log('fEfa');

  

  try {
    const response = fetch('https://v2.jokeapi.dev/joke/Any?type=twopart');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);



    const data = response.json();

    setupEl.textContent   = data;
    punchEl.textContent   = data;
    //cardEl.classList.remove('hidden');

  } catch (err) {
    console.error(err);
    '❗️ Something went wrong. Please try again.';
  }
}


//btn.addEventListener('click', loadJoke());
