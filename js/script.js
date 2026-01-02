document.addEventListener('DOMContentLoaded', function () {
    const searchBtn = document.getElementById('search-btn');
    const cityInput = document.getElementById('city-input');
    const weatherDisplay = document.getElementById('weather-display');
    const loading = document.querySelector('.loading');
    const errorMessage = document.getElementById('error-message');

    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('date').textContent = now.toLocaleDateString('en-US', options);

    searchBtn.addEventListener('click', searchWeather);
    cityInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            searchWeather();
        }
    });

    function searchWeather() {
        const city = cityInput.value.trim();
        if (city === '') {
            showError('Please enter a city name');
            return;
        }

        loading.style.display = 'block';
        weatherDisplay.style.display = 'none';
        errorMessage.style.display = 'none';

        setTimeout(() => {
            const weatherData = simulateWeatherData(city);
            if (weatherData) {
                updateWeatherUI(weatherData);
                loading.style.display = 'none';
                weatherDisplay.style.display = 'block';
            } else {
                showError('City not found. Please try another location.');
                loading.style.display = 'none';
            }
        }, 1500);
    }

    function simulateWeatherData(city) {
        const descriptions = ['Sunny', 'Cloudy', 'Rainy', 'Thunderstorm', 'Snowy'];
        const description = descriptions[Math.floor(Math.random() * descriptions.length)];

        const iconMap = {
            Sunny: 'https://cdn-icons-png.flaticon.com/512/869/869869.png',
            Cloudy: 'https://cdn-icons-png.flaticon.com/512/1163/1163624.png',
            Rainy: 'https://cdn-icons-png.flaticon.com/512/1163/1163657.png',
            Thunderstorm: 'https://cdn-icons-png.flaticon.com/512/1146/1146860.png',
            Snowy: 'https://cdn-icons-png.flaticon.com/512/642/642102.png'
        };

        return {
            city: city,
            country: 'US',
            temp: Math.floor(Math.random() * 30) + 10,
            feels_like: Math.floor(Math.random() * 30) + 10,
            humidity: Math.floor(Math.random() * 50) + 30,
            wind_speed: Math.floor(Math.random() * 20) + 5,
            pressure: Math.floor(Math.random() * 20) + 1000,
            description: description,
            icon: iconMap[description] || iconMap['Sunny']
        };
    }

    function updateWeatherUI(data) {
        document.getElementById('location').textContent = `${data.city}, ${data.country}`;
        document.getElementById('temp').textContent = data.temp;
        document.getElementById('feels-like').textContent = `${data.feels_like}°C`;
        document.getElementById('humidity').textContent = `${data.humidity}%`;
        document.getElementById('wind-speed').textContent = `${data.wind_speed} km/h`;
        document.getElementById('pressure').textContent = `${data.pressure} hPa`;
        document.getElementById('description').textContent = data.description;

        const weatherIcon = document.getElementById('weather-icon');
        weatherIcon.src = data.icon;
        weatherIcon.alt = `${data.description} weather condition`;

        updateWeatherAdvice(data.description, data.temp);
    }

    function updateWeatherAdvice(description, temp) {
        const adviceText = document.getElementById('advice-text');
        let advice = '';

        if (description.includes('Rain')) {
            advice = `It's raining outside! Don't forget to take your umbrella and wear waterproof shoes.`;
        } else if (description.includes('Snow')) {
            advice = `Brrr! It's snowing. Bundle up with warm clothes and be careful on slippery surfaces.`;
        } else if (description.includes('Thunderstorm')) {
            advice = `Thunderstorm alert! Stay indoors if possible and avoid open areas.`;
        } else if (temp > 30) {
            advice = `Hot day ahead! Stay hydrated, wear light clothing, and avoid prolonged sun exposure.`;
        } else if (temp < 10) {
            advice = `Chilly weather! Wear warm layers and consider hot drinks to stay cozy.`;
        } else {
            advice = `Lovely weather! Perfect for outdoor activities. Enjoy your day!`;
        }

        adviceText.textContent = advice;
    }

    function showError(message) {
        errorMessage.style.display = 'block';
        document.getElementById('error-text').textContent = message;
        weatherDisplay.style.display = 'none';
        loading.style.display = 'none';

        errorMessage.style.animation = 'none';
        setTimeout(() => {
            errorMessage.style.animation = 'shake 0.5s ease';
        }, 10);
    }
});
