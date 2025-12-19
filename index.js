
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const tabName = btn.dataset.tab;
    
    
    tabButtons.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));
    
    
    btn.classList.add('active');
    document.getElementById(tabName).classList.add('active');
  });
});


const quizData = [
  {
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correct: 2
  },
  {
    question: "Which planet is closest to the Sun?",
    options: ["Venus", "Mercury", "Earth", "Mars"],
    correct: 1
  },
  {
    question: "What is 15 × 8?",
    options: ["100", "110", "120", "130"],
    correct: 2
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Jane Austen", "Charles Dickens", "William Shakespeare", "Mark Twain"],
    correct: 2
  },
  {
    question: "What is the largest ocean?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    correct: 3
  }
];

let userAnswers = [];
let quizStarted = false;

function renderQuiz() {
  const quizContainer = document.getElementById('quizContainer');
  quizContainer.innerHTML = '';
  userAnswers = [];

  quizData.forEach((q, index) => {
    const questionDiv = document.createElement('div');
    questionDiv.className = 'quiz-question';
    questionDiv.innerHTML = `<h3>Question ${index + 1}: ${q.question}</h3>`;

    q.options.forEach((option, optIndex) => {
      const optionDiv = document.createElement('div');
      optionDiv.className = 'option';
      optionDiv.textContent = option;
      optionDiv.dataset.question = index;
      optionDiv.dataset.option = optIndex;

      optionDiv.addEventListener('click', () => {
        
        document.querySelectorAll(`[data-question="${index}"]`).forEach(el => {
          el.classList.remove('selected');
        });
        optionDiv.classList.add('selected');
        userAnswers[index] = optIndex;
        updateProgress();
      });

      questionDiv.appendChild(optionDiv);
    });

    quizContainer.appendChild(questionDiv);
  });

  quizStarted = true;
  updateProgress();
}

function updateProgress() {
  const progress = (userAnswers.filter(a => a !== undefined).length / quizData.length) * 100;
  document.getElementById('quizProgress').style.width = progress + '%';
}

function submitQuiz() {
  let correct = 0;
  const resultDiv = document.getElementById('quizResult');
  
  document.querySelectorAll('.option').forEach((option) => {
    const question = parseInt(option.dataset.question);
    const optIndex = parseInt(option.dataset.option);
    
    option.classList.remove('selected');
    
    if (optIndex === quizData[question].correct) {
      option.classList.add('correct');
      if (userAnswers[question] === optIndex) correct++;
    } else if (userAnswers[question] === optIndex) {
      option.classList.add('incorrect');
    }
  });

  resultDiv.classList.add('show');
  resultDiv.innerHTML = `
    <h3>Quiz Complete!</h3>
    <p>You scored <strong>${correct} out of ${quizData.length}</strong> (${Math.round((correct/quizData.length)*100)}%)</p>
    ${correct === quizData.length ? '<p>🎉 Perfect Score!</p>' : '<p>Keep practicing to improve!</p>'}
  `;
}

document.getElementById('submitQuizBtn').addEventListener('click', submitQuiz);
document.getElementById('resetQuizBtn').addEventListener('click', () => {
  renderQuiz();
  document.getElementById('quizResult').classList.remove('show');
});


renderQuiz();


const images = [
  'https://picsum.photos/500/300?random=1',
  'https://picsum.photos/500/300?random=2',
  'https://picsum.photos/500/300?random=3',
  'https://picsum.photos/500/300?random=4',
  'https://picsum.photos/500/300?random=5',
  'https://picsum.photos/500/300?random=6'
];

let currentIndex = 0;

function initCarousel() {
  const carouselImg = document.getElementById('carouselImg');
  carouselImg.src = images[0];
  
  const dotsContainer = document.getElementById('carouselDots');
  images.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (index === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });

  document.getElementById('carouselTotal').textContent = images.length;
}

function goToSlide(index) {
  currentIndex = (index + images.length) % images.length;
  updateCarousel();
}

function updateCarousel() {
  document.getElementById('carouselImg').src = images[currentIndex];
  document.getElementById('carouselCurrent').textContent = currentIndex + 1;
  
  document.querySelectorAll('.dot').forEach((dot, index) => {
    dot.classList.toggle('active', index === currentIndex);
  });
}

document.getElementById('prevBtn').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateCarousel();
});

document.getElementById('nextBtn').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateCarousel();
});

initCarousel();




document.getElementById('jokeFetchBtn').addEventListener('click', async () => {
  const container = document.getElementById('jokeContainer');
  container.innerHTML = '<p class="loading">Fetching joke...</p>';

  try {
    const response = await fetch('https://api.jokes.one/joke');
    const data = await response.json();
    const joke = data.contents.jokes[0].joke.text;
    
    container.innerHTML = `<p class="joke-text">${joke}</p>`;
  } catch (error) {
    container.innerHTML = `<p class="error">Error fetching joke. Please try again.</p>`;
    console.error(error);
  }
});


document.getElementById('weatherBtn').addEventListener('click', async () => {
  const city = document.getElementById('cityInput').value.trim();
  const container = document.getElementById('weatherContainer');

  if (!city) {
    container.innerHTML = '<p class="error">Please enter a city name</p>';
    return;
  }

  container.innerHTML = '<p class="loading">Fetching weather...</p>';

  try {
    
    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`);
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error('City not found');
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,weather_description&temperature_unit=fahrenheit`);
    const weatherData = await weatherResponse.json();

    const current = weatherData.current;
    const temp = Math.round(current.temperature_2m);
    const desc = current.weather_description;

    container.innerHTML = `
      <h3>${name}, ${country}</h3>
      <div class="weather-temp">${temp}°F</div>
      <div class="weather-desc">${desc}</div>
    `;
  } catch (error) {
    container.innerHTML = `<p class="error">Error fetching weather: ${error.message}</p>`;
    console.error(error);
  }
});


document.getElementById('cityInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('weatherBtn').click();
  }
});