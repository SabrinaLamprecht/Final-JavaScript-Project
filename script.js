// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", () => {
  // --- Dog App ------------------------------------------------------------------
  // Select the button and container
  const dogButton = document.querySelector("#dog-api button");
  const dogContainer = document.getElementById("dog-output");

  // Function to fetch and display a random dog image
  async function getDogImage() {
    try {
      const response = await fetch("https://dog.ceo/api/breeds/image/random");
      const data = await response.json();

      // Clear previous image
      dogContainer.innerHTML = "";

      // Create an image element and set its source
      const img = document.createElement("img");
      img.src = data.message;
      img.alt = "A Random Dog";
      img.style.maxWidth = "100%";

      // Append the image to the container
      dogContainer.appendChild(img);
    } catch (error) {
      dogContainer.innerHTML = "Failed to load dog image.";
      console.error("Dog API error:", error);
    }
  }

  // Add event listener to button
  dogButton.addEventListener("click", getDogImage);

  // --- Cat App ------------------------------------------------------------------
  // Select the button and container
  const catButton = document.querySelector("#cat-api button");
  const catContainer = document.getElementById("cat-output");

  // Function to fetch and display a random cat image
  async function getCatImage() {
    try {
      const response = await fetch(
        "https://api.thecatapi.com/v1/images/search"
      );
      const data = await response.json();

      // Clear previous image
      catContainer.innerHTML = "";

      // Create an image element and set its source
      const img = document.createElement("img");
      img.src = data[0].url;
      img.alt = "A Random Cat";
      img.style.maxWidth = "100%";

      // Append the image to the container
      catContainer.appendChild(img);
    } catch (error) {
      catContainer.innerHTML = "Failed to load cat image.";
      console.error("Cat API error:", error);
    }
  }

  // Add event listener to button
  catButton.addEventListener("click", getCatImage);

  // --- Weather App ------------------------------------------------------------------

  // Select the input, button, and container
  const weatherButton = document.querySelector("#weather-api button");
  const weatherContainer = document.getElementById("weather-output");
  const weatherInput = document.getElementById("weather-search");
  const API_KEY = "228d229d440490209034195959a6eee9";

  // Function to fetch and display weather info
  async function getWeather() {
    const city = weatherInput.value.trim(); // Get the city name from input

    if (!city) {
      weatherContainer.innerHTML = "Please enter a city name.";
      return;
    }

    try {
      const response = await fetch(
        `https://api.weatherstack.com/current?access_key=${API_KEY}&query=${encodeURIComponent(
          city
        )}&units=f`
      );

      const data = await response.json();

      // Handle error from API (e.g., invalid city or API limit exceeded)
      if (data.success === false) {
        weatherContainer.innerHTML = `Error: ${data.error.info}`;
        return;
      }

      // Display the following weather information
      weatherContainer.innerHTML = `
      <p><strong>${data.location.name}, ${data.location.country}</strong></p>
      <p>${data.current.weather_descriptions[0]}</p>
      <p>🌡️ Temp: ${data.current.temperature}°F</p>
      <p>🌬️ Wind: ${data.current.wind_speed} mph</p>
      <img src="${data.current.weather_icons[0]}" alt="Weather icon" style="max-width: 100px;" />
    `;
    } catch (error) {
      // Handle fetch or network error
      weatherContainer.innerHTML = "Failed to load weather.";
      console.error("Weather API error:", error);
    }
  }

  // Add event listener to weather button
  weatherButton.addEventListener("click", getWeather);

  // --- Currency App ------------------------------------------------------------------
  // Select the input, button, and container
  const fromInput = document.getElementById("currency-from");
  const toInput = document.getElementById("currency-to");
  const amountInput = document.getElementById("currency-amount");
  const currencyButton = document.querySelector("#currency-api button");
  const currencyContainer = document.getElementById("currency-output");
  const CURRENCY_API_KEY = "6ec45756031e3964838ee956";

  // Function to fetch and display currency info
  async function getExchangeRates() {
    const from = fromInput.value.trim().toUpperCase();
    const to = toInput.value.trim().toUpperCase();
    const amount = parseFloat(amountInput.value);

    if (!from || !to || isNaN(amount)) {
      currencyContainer.innerHTML = "Please enter valid From, To, and Amount.";
      return;
    }

    try {
      const response = await fetch(
        `https://v6.exchangerate-api.com/v6/${CURRENCY_API_KEY}/latest/${from}`
      );

      const data = await response.json();

      if (!data.conversion_rates || !data.conversion_rates[to]) {
        currencyContainer.innerHTML = "Invalid currency code.";
        return;
      }

      const rate = data.conversion_rates[to];
      const converted = (amount * rate).toFixed(2);

      currencyContainer.innerHTML = `
      <p><strong>${amount} ${from} = ${converted} ${to}</strong></p>
    `;
    } catch (error) {
      currencyContainer.innerHTML = "Failed to load currency data.";
      console.error("Currency API error:", error);
    }
  }

  // Add event listener to button
  currencyButton.addEventListener("click", getExchangeRates);

  // --- Movies App ------------------------------------------------------------------
  // Select the button and container
  const moviesButton = document.querySelector("#movies-api button");
  const moviesContainer = document.getElementById("movies-output");
  const MOVIES_API_KEY = "b4706003efabcb40b237f0188d91bac9";

  // Function to fetch and display movie info
  async function getMovies() {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${MOVIES_API_KEY}&language=en-US&page=1`
      );
      const data = await response.json();

      if (!data.results || data.results.length === 0) {
        moviesContainer.innerHTML = "No movies found.";
        return;
      }

      moviesContainer.innerHTML = "";

      data.results.forEach((movie) => {
        const div = document.createElement("div");
        div.style.marginBottom = "12px";

        div.innerHTML = `
        <strong>${movie.title}</strong> (${
          movie.release_date?.slice(0, 4) || "N/A"
        })<br>
        ⭐ Rating: ${movie.vote_average}/10
      `;

        moviesContainer.appendChild(div);
      });
    } catch (error) {
      moviesContainer.innerHTML = "Failed to load movies.";
      console.error("Movies API error:", error);
    }
  }

  // Add event listener to button
  moviesButton.addEventListener("click", getMovies);

  // --- GitHub App ------------------------------------------------------------------
  // Select the input, button, and container
  const getUserButton = document.querySelector("#github-api button");
  const gitHubContainer = document.getElementById("github-output");
  const gitHubInput = document.getElementById("github-username");

  // Function to fetch and display a GitHub user
  async function getUser() {
    const query = gitHubInput.value.trim();
    if (!query) {
      gitHubContainer.innerHTML = "Please enter a username.";
      return;
    }

    try {
      const response = await fetch(
        `https://api.github.com/search/users?q=${encodeURIComponent(query)}`
      );
      const data = await response.json();

      gitHubContainer.innerHTML = "";
      if (data.total_count === 0) {
        gitHubContainer.innerHTML = "No user found.";
        return;
      }

      // Create a GitHub element and set its source
      const user = data.items[0];
      const userDiv = document.createElement("div");
      userDiv.innerHTML = `
      <img src="${user.avatar_url}" alt="${user.login}" width="100">
      <p><strong>${user.login}</strong></p>
      <p><a href="${user.html_url}" target="_blank">View Profile</a></p>
    `;

      // Append the GitHub user to the container
      gitHubContainer.appendChild(userDiv);
    } catch (error) {
      gitHubContainer.innerHTML = "Failed to load GitHub user.";
      console.error("GitHub API error:", error);
    }
  }

  // Add event listener to button
  getUserButton.addEventListener("click", getUser);

  // --- Joke App ------------------------------------------------------------------
  // Select the button and container
  const jokeButton = document.querySelector("#joke-api button");
  const jokeContainer = document.getElementById("joke-output");

  // Function to fetch and display a random joke
  async function getJoke() {
    try {
      const response = await fetch(
        "https://v2.jokeapi.dev/joke/Any?type=single&safe-mode"
      );
      const data = await response.json();

      // Clear previous joke
      jokeContainer.innerHTML = "";

      // Create a joke element and set its source
      const p = document.createElement("p");
      p.textContent = data.joke;

      // Append the joke to the container
      jokeContainer.appendChild(p);
    } catch (error) {
      jokeContainer.innerHTML = "Failed to load joke.";
      console.error("Joke API error:", error);
    }
  }

  // Add event listener to button
  jokeButton.addEventListener("click", getJoke);
});

// --- Fox App ------------------------------------------------------------------
// Select the button and container
const foxButton = document.querySelector("#fox-api button");
const foxContainer = document.getElementById("fox-output");

// Function to fetch and display a random fox image
async function getFoxImage() {
  try {
    const response = await fetch("https://randomfox.ca/floof/");
    const data = await response.json();

    // Clear previous image
    foxContainer.innerHTML = "";

    // Create an image element and set its source
    const img = document.createElement("img");
    img.src = data.image;
    img.alt = "A Random Fox";
    img.style.maxWidth = "100%";

    // Append the image to the container
    foxContainer.appendChild(img);
  } catch (error) {
    foxContainer.innerHTML = "Failed to load dog image.";
    console.error("Fox API error:", error);
  }
}

// Add event listener to fox button
foxButton.addEventListener("click", getFoxImage);
