const API_KEY = 'ace6bc5babfae7d865eb796db3c25d88s'; // Reemplaza con tu API key de OpenWeatherMap
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const argentineCities = [
    'Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'La Plata', 
    'San Miguel de Tucumán', 'Mar del Plata', 'Salta', 'Santa Fe', 
    'San Juan', 'Resistencia', 'Neuquén', 'Santiago del Estero',
    'Corrientes', 'Posadas', 'Bahía Blanca', 'Paraná', 'Formosa'
];

async function getWeather() {
    const city = document.getElementById('cityInput').value.trim();
    
    if (!city) {
        showError('Por favor ingresa una ciudad');
        return;
    }

    if (!argentineCities.some(c => c.toLowerCase().includes(city.toLowerCase()))) {
        showError('Por favor ingresa una ciudad argentina válida');
        return;
    }

    // Demo data if no API key
    if (API_KEY === 'ace6bc5babfae7d865eb796db3c25d88s') {
        const demoData = {
            name: city,
            main: {
                temp: 22,
                humidity: 65
            },
            weather: [{
                description: 'parcialmente nublado'
            }],
            wind: {
                speed: 2.5
            }
        };
        displayWeather(demoData);
        return;
    }

    try {
        const response = await fetch(`${API_URL}?q=${city},AR&appid=${API_KEY}&units=metric&lang=es`);
        
        if (!response.ok) {
            throw new Error('Ciudad no encontrada');
        }

        const data = await response.json();
        displayWeather(data);
        
    } catch (error) {
        showError('Error al obtener el clima. Verifica la ciudad o tu conexión.');
    }
}

function displayWeather(data) {
    document.getElementById('city-name').textContent = data.name;
    document.getElementById('temperature').textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById('description').textContent = data.weather[0].description;
    document.getElementById('humidity').textContent = data.main.humidity;
    document.getElementById('wind').textContent = Math.round(data.wind.speed * 3.6);

    document.getElementById('weather-info').classList.remove('hidden');
    document.getElementById('error').classList.add('hidden');
}

function showError(message) {
    document.getElementById('error').textContent = message;
    document.getElementById('error').classList.remove('hidden');
    document.getElementById('weather-info').classList.add('hidden');
}

document.getElementById('cityInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        getWeather();
    }
});

// Demo con datos simulados si no hay API key
if (API_KEY === 'ace6bc5babfae7d865eb796db3c25d88s') {
    console.log('Modo demo activado. Para datos reales, obtén una API key en https://openweathermap.org/api');
}