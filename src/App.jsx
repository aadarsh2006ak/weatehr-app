import React, { useState, useEffect } from 'react';
import { Search, MapPin, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { Routes, Route, Navigate, useParams, useNavigate } from 'react-router-dom';
import WeatherCard from './components/WeatherCard';
import Forecast from './components/Forecast';
import HourlyForecast from './components/HourlyForecast';
import Favorites from './components/Favorites';

// Mock weather data database for Demo Mode
const MOCK_WEATHER_DATA = {
  "tokyo": {
    current: {
      name: "Tokyo",
      sys: { country: "JP", sunrise: 1782782400, sunset: 1782834000 },
      main: { temp: 22.4, feels_like: 22.1, temp_min: 19.8, temp_max: 24.2, pressure: 1012, humidity: 64 },
      weather: [{ id: 803, main: "Clouds", description: "broken clouds", icon: "04d" }],
      wind: { speed: 3.6 },
      visibility: 10000,
      timezone: 32400
    },
    forecast: {
      list: [
        { dt: 1782840000, dt_txt: "2026-07-01 12:00:00", main: { temp: 23.5, temp_min: 19.8, temp_max: 24.2, humidity: 62 }, weather: [{ icon: "02d", description: "few clouds" }], wind: { speed: 3.2 }, pop: 0.1 },
        { dt: 1782926400, dt_txt: "2026-07-02 12:00:00", main: { temp: 25.1, temp_min: 21.0, temp_max: 26.5, humidity: 58 }, weather: [{ icon: "01d", description: "clear sky" }], wind: { speed: 2.8 }, pop: 0.0 },
        { dt: 1783012800, dt_txt: "2026-07-03 12:00:00", main: { temp: 20.8, temp_min: 18.2, temp_max: 22.0, humidity: 82 }, weather: [{ icon: "10d", description: "moderate rain" }], wind: { speed: 5.1 }, pop: 0.8 },
        { dt: 1783099200, dt_txt: "2026-07-04 12:00:00", main: { temp: 19.5, temp_min: 17.0, temp_max: 21.4, humidity: 75 }, weather: [{ icon: "03d", description: "scattered clouds" }], wind: { speed: 4.0 }, pop: 0.3 },
        { dt: 1783185600, dt_txt: "2026-07-05 12:00:00", main: { temp: 21.0, temp_min: 18.5, temp_max: 23.0, humidity: 68 }, weather: [{ icon: "01d", description: "clear sky" }], wind: { speed: 3.0 }, pop: 0.0 },
        // Hourly mock intervals (first 8 entries double as hourly)
        { dt: 1782782400 + 3600 * 3, dt_txt: "2026-07-01 15:00:00", main: { temp: 23.0, humidity: 62 }, weather: [{ icon: "02d" }], wind: { speed: 3.2 }, pop: 0.1 },
        { dt: 1782782400 + 3600 * 6, dt_txt: "2026-07-01 18:00:00", main: { temp: 21.5, humidity: 65 }, weather: [{ icon: "02n" }], wind: { speed: 2.5 }, pop: 0.0 },
        { dt: 1782782400 + 3600 * 9, dt_txt: "2026-07-01 21:00:00", main: { temp: 20.0, humidity: 70 }, weather: [{ icon: "03n" }], wind: { speed: 2.0 }, pop: 0.0 },
        { dt: 1782782400 + 3600 * 12, dt_txt: "2026-07-02 00:00:00", main: { temp: 19.5, humidity: 72 }, weather: [{ icon: "03n" }], wind: { speed: 1.8 }, pop: 0.0 },
        { dt: 1782782400 + 3600 * 15, dt_txt: "2026-07-02 03:00:00", main: { temp: 19.0, humidity: 75 }, weather: [{ icon: "04n" }], wind: { speed: 2.0 }, pop: 0.1 },
        { dt: 1782782400 + 3600 * 18, dt_txt: "2026-07-02 06:00:00", main: { temp: 20.5, humidity: 70 }, weather: [{ icon: "02d" }], wind: { speed: 2.5 }, pop: 0.0 },
        { dt: 1782782400 + 3600 * 21, dt_txt: "2026-07-02 09:00:00", main: { temp: 22.0, humidity: 66 }, weather: [{ icon: "01d" }], wind: { speed: 3.0 }, pop: 0.0 },
        { dt: 1782782400 + 3600 * 24, dt_txt: "2026-07-02 12:00:00", main: { temp: 25.1, humidity: 58 }, weather: [{ icon: "01d" }], wind: { speed: 2.8 }, pop: 0.0 }
      ]
    }
  },
  "london": {
    current: {
      name: "London",
      sys: { country: "GB", sunrise: 1782792600, sunset: 1782850800 },
      main: { temp: 16.2, feels_like: 15.4, temp_min: 13.5, temp_max: 18.0, pressure: 1018, humidity: 72 },
      weather: [{ id: 500, main: "Rain", description: "light rain", icon: "10d" }],
      wind: { speed: 4.8 },
      visibility: 9000,
      timezone: 3600
    },
    forecast: {
      list: [
        { dt: 1782840000, dt_txt: "2026-07-01 12:00:00", main: { temp: 17.0, temp_min: 13.5, temp_max: 18.0, humidity: 68 }, weather: [{ icon: "10d", description: "light rain" }], wind: { speed: 4.2 }, pop: 0.4 },
        { dt: 1782926400, dt_txt: "2026-07-02 12:00:00", main: { temp: 18.5, temp_min: 14.0, temp_max: 19.5, humidity: 60 }, weather: [{ icon: "02d", description: "few clouds" }], wind: { speed: 3.5 }, pop: 0.1 },
        { dt: 1783012800, dt_txt: "2026-07-03 12:00:00", main: { temp: 15.2, temp_min: 12.0, temp_max: 16.5, humidity: 85 }, weather: [{ icon: "09d", description: "shower rain" }], wind: { speed: 6.0 }, pop: 0.9 },
        { dt: 1783099200, dt_txt: "2026-07-04 12:00:00", main: { temp: 16.8, temp_min: 13.0, temp_max: 17.8, humidity: 70 }, weather: [{ icon: "04d", description: "broken clouds" }], wind: { speed: 3.8 }, pop: 0.2 },
        { dt: 1783185600, dt_txt: "2026-07-05 12:00:00", main: { temp: 19.2, temp_min: 14.5, temp_max: 20.8, humidity: 64 }, weather: [{ icon: "01d", description: "clear sky" }], wind: { speed: 3.1 }, pop: 0.0 },
        // Hourly mock intervals
        { dt: 1782782400 + 3600 * 3, dt_txt: "2026-07-01 15:00:00", main: { temp: 16.5, humidity: 72 }, weather: [{ icon: "10d" }], wind: { speed: 4.8 }, pop: 0.6 },
        { dt: 1782782400 + 3600 * 6, dt_txt: "2026-07-01 18:00:00", main: { temp: 15.8, humidity: 75 }, weather: [{ icon: "10d" }], wind: { speed: 4.5 }, pop: 0.5 },
        { dt: 1782782400 + 3600 * 9, dt_txt: "2026-07-01 21:00:00", main: { temp: 14.5, humidity: 80 }, weather: [{ icon: "03n" }], wind: { speed: 4.0 }, pop: 0.2 },
        { dt: 1782782400 + 3600 * 12, dt_txt: "2026-07-02 00:00:00", main: { temp: 13.8, humidity: 85 }, weather: [{ icon: "03n" }], wind: { speed: 3.5 }, pop: 0.1 },
        { dt: 1782782400 + 3600 * 15, dt_txt: "2026-07-02 03:00:00", main: { temp: 13.5, humidity: 88 }, weather: [{ icon: "04n" }], wind: { speed: 3.2 }, pop: 0.1 },
        { dt: 1782782400 + 3600 * 18, dt_txt: "2026-07-02 06:00:00", main: { temp: 14.0, humidity: 82 }, weather: [{ icon: "10d" }], wind: { speed: 3.8 }, pop: 0.4 },
        { dt: 1782782400 + 3600 * 21, dt_txt: "2026-07-02 09:00:00", main: { temp: 15.5, humidity: 76 }, weather: [{ icon: "02d" }], wind: { speed: 4.0 }, pop: 0.2 },
        { dt: 1782782400 + 3600 * 24, dt_txt: "2026-07-02 12:00:00", main: { temp: 18.5, humidity: 60 }, weather: [{ icon: "02d" }], wind: { speed: 3.5 }, pop: 0.1 }
      ]
    }
  },
  "new york": {
    current: {
      name: "New York",
      sys: { country: "US", sunrise: 1782811400, sunset: 1782864800 },
      main: { temp: 28.5, feels_like: 30.2, temp_min: 25.0, temp_max: 31.5, pressure: 1009, humidity: 55 },
      weather: [{ id: 800, main: "Clear", description: "clear sky", icon: "01d" }],
      wind: { speed: 2.5 },
      visibility: 10000,
      timezone: -14400
    },
    forecast: {
      list: [
        { dt: 1782840000, dt_txt: "2026-07-01 12:00:00", main: { temp: 29.0, temp_min: 25.0, temp_max: 31.5, humidity: 52 }, weather: [{ icon: "01d", description: "clear sky" }], wind: { speed: 2.8 }, pop: 0.0 },
        { dt: 1782926400, dt_txt: "2026-07-02 12:00:00", main: { temp: 30.5, temp_min: 26.0, temp_max: 32.8, humidity: 50 }, weather: [{ icon: "02d", description: "few clouds" }], wind: { speed: 3.2 }, pop: 0.1 },
        { dt: 1783012800, dt_txt: "2026-07-03 12:00:00", main: { temp: 32.0, temp_min: 27.5, temp_max: 34.0, humidity: 55 }, weather: [{ icon: "11d", description: "thunderstorm" }], wind: { speed: 5.5 }, pop: 0.75 },
        { dt: 1783099200, dt_txt: "2026-07-04 12:00:00", main: { temp: 27.5, temp_min: 24.0, temp_max: 29.8, humidity: 65 }, weather: [{ icon: "10d", description: "light rain" }], wind: { speed: 3.0 }, pop: 0.5 },
        { dt: 1783185600, dt_txt: "2026-07-05 12:00:00", main: { temp: 26.0, temp_min: 22.5, temp_max: 28.0, humidity: 60 }, weather: [{ icon: "03d", description: "scattered clouds" }], wind: { speed: 2.5 }, pop: 0.2 },
        // Hourly mock intervals
        { dt: 1782782400 + 3600 * 3, dt_txt: "2026-07-01 15:00:00", main: { temp: 29.5, humidity: 53 }, weather: [{ icon: "01d" }], wind: { speed: 2.5 }, pop: 0.0 },
        { dt: 1782782400 + 3600 * 6, dt_txt: "2026-07-01 18:00:00", main: { temp: 28.0, humidity: 56 }, weather: [{ icon: "01d" }], wind: { speed: 2.2 }, pop: 0.0 },
        { dt: 1782782400 + 3600 * 9, dt_txt: "2026-07-01 21:00:00", main: { temp: 26.5, humidity: 60 }, weather: [{ icon: "01n" }], wind: { speed: 2.0 }, pop: 0.0 },
        { dt: 1782782400 + 3600 * 12, dt_txt: "2026-07-02 00:00:00", main: { temp: 25.8, humidity: 64 }, weather: [{ icon: "02n" }], wind: { speed: 1.8 }, pop: 0.0 },
        { dt: 1782782400 + 3600 * 15, dt_txt: "2026-07-02 03:00:00", main: { temp: 25.0, humidity: 68 }, weather: [{ icon: "02n" }], wind: { speed: 1.5 }, pop: 0.0 },
        { dt: 1782782400 + 3600 * 18, dt_txt: "2026-07-02 06:00:00", main: { temp: 26.2, humidity: 62 }, weather: [{ icon: "01d" }], wind: { speed: 2.0 }, pop: 0.0 },
        { dt: 1782782400 + 3600 * 21, dt_txt: "2026-07-02 09:00:00", main: { temp: 28.0, humidity: 55 }, weather: [{ icon: "01d" }], wind: { speed: 2.4 }, pop: 0.0 },
        { dt: 1782782400 + 3600 * 24, dt_txt: "2026-07-02 12:00:00", main: { temp: 30.5, humidity: 50 }, weather: [{ icon: "02d" }], wind: { speed: 3.2 }, pop: 0.1 }
      ]
    }
  }
};

const getBackgroundGradient = (iconCode) => {
  if (!iconCode) return "from-indigo-900 via-purple-800 to-pink-900";
  const code = iconCode.substring(0, 2);
  const isNight = iconCode.endsWith('n');
  
  if (isNight) {
    return "from-slate-950 via-slate-900 to-indigo-950";
  }
  
  switch (code) {
    case '01': // Clear
      return "from-sky-400 via-blue-500 to-indigo-600";
    case '02': // Few clouds
      return "from-sky-400 via-blue-600 to-slate-700";
    case '03': // Scattered clouds
    case '04': // Broken clouds
      return "from-slate-600 via-slate-700 to-blue-900";
    case '09': // Shower rain
    case '10': // Rain
      return "from-slate-700 via-blue-950 to-slate-900";
    case '11': // Thunderstorm
      return "from-slate-900 via-zinc-900 to-purple-950";
    case '13': // Snow
      return "from-sky-200 via-sky-500 to-indigo-900";
    case '50': // Mist
      return "from-teal-800 via-slate-800 to-slate-950";
    default:
      return "from-indigo-900 via-purple-800 to-pink-900";
  }
};

const WeatherDashboard = ({
  unit,
  setUnit,
  favorites,
  handleToggleFavorite,
  handleRemoveFavorite,
  isDemoMode,
  apiKey
}) => {
  const { cityName } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch weather data when route parameter changes
  useEffect(() => {
    if (cityName) {
      fetchWeatherData(cityName);
    }
  }, [cityName]);

  const fetchWeatherData = async (targetCity) => {
    setLoading(true);
    setError('');

    const formattedCity = targetCity.trim().toLowerCase();

    if (isDemoMode) {
      // Demo Mode: Fetch from local mock database
      setTimeout(() => {
        if (MOCK_WEATHER_DATA[formattedCity]) {
          setWeatherData(MOCK_WEATHER_DATA[formattedCity].current);
          setForecastData(MOCK_WEATHER_DATA[formattedCity].forecast);
          setError('');
        } else {
          setError(`City "${targetCity}" not found in mock database. Search is limited to London, Tokyo, and New York in demo mode. Configure your OWM API Key in .env for full search capabilities!`);
          setWeatherData(null);
          setForecastData(null);
        }
        setLoading(false);
      }, 500); // Simulate API latency
      return;
    }

    // Live Mode: Fetch from OpenWeatherMap API
    try {
      // 1. Current Weather
      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(targetCity)}&appid=${apiKey}&units=metric`;
      const weatherRes = await fetch(weatherUrl);
      
      if (!weatherRes.ok) {
        if (weatherRes.status === 404) {
          throw new Error(`City "${targetCity}" not found. Please check spelling.`);
        } else if (weatherRes.status === 401) {
          throw new Error("Invalid API key. Please check your .env file.");
        } else {
          throw new Error("An error occurred while fetching weather data.");
        }
      }
      const weatherJson = await weatherRes.json();

      // 2. 5-Day Forecast
      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(targetCity)}&appid=${apiKey}&units=metric`;
      const forecastRes = await fetch(forecastUrl);
      
      if (!forecastRes.ok) {
        throw new Error("Failed to retrieve forecast data.");
      }
      const forecastJson = await forecastRes.json();

      setWeatherData(weatherJson);
      setForecastData(forecastJson);
      setError('');
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
      setForecastData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/weather/${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleGeolocation = () => {
    if (isDemoMode) {
      setError("Geolocation is disabled in demo mode. Please configure your OWM API Key in .env to locate your device!");
      return;
    }

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          // Fetch weather by coordinates to resolve the city name
          const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;
          const weatherRes = await fetch(weatherUrl);
          if (!weatherRes.ok) throw new Error("Failed to fetch weather at your location.");
          const weatherJson = await weatherRes.json();

          // Navigate to the resolved city's route (let the route parameter trigger the actual data fetches)
          navigate(`/weather/${weatherJson.name}`);
        } catch (err) {
          setError(err.message);
          setLoading(false);
        }
      },
      (err) => {
        setError("Unable to retrieve location. Please check your browser permission.");
        setLoading(false);
      }
    );
  };

  // Get background based on the current weather condition icon
  const currentIconCode = weatherData?.weather?.[0]?.icon || null;
  const gradientClasses = getBackgroundGradient(currentIconCode);

  return (
    <div className={`min-h-screen w-full bg-linear-to-br ${gradientClasses} transition-all duration-1000 ease-in-out font-sans flex flex-col items-center py-8 px-4`}>
      
      <div className="w-full max-w-4xl flex flex-col gap-6">
        
        {/* Header section: Title and unit selector */}
        <header className="flex flex-col sm:flex-row justify-between items-center gap-4 text-white">
          <div className="flex items-center gap-2 select-none">
            <div className="p-2.5 bg-white/10 rounded-2xl border border-white/20 shadow-lg">
              <Sparkles size={24} className="text-amber-300 animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight drop-shadow-md">WEATHER</h1>
              <p className="text-[10px] uppercase font-bold tracking-widest text-white/60">Weather Dashboard</p>
            </div>
          </div>

          {/* Unit Toggle Button */}
          <div className="relative flex bg-white/5 border border-white/10 rounded-2xl p-1 backdrop-blur-md">
            <button
              onClick={() => setUnit('C')}
              className={`px-4 py-2 text-sm font-bold rounded-xl transition-all duration-300 ${
                unit === 'C' 
                  ? 'bg-white text-indigo-950 shadow-md scale-100' 
                  : 'text-white/70 hover:text-white'
              }`}
            >
              °C
            </button>
            <button
              onClick={() => setUnit('F')}
              className={`px-4 py-2 text-sm font-bold rounded-xl transition-all duration-300 ${
                unit === 'F' 
                  ? 'bg-white text-indigo-950 shadow-md scale-100' 
                  : 'text-white/70 hover:text-white'
              }`}
            >
              °F
            </button>
          </div>
        </header>

        {/* Demo Mode alert banner */}
        {isDemoMode && (
          <div className="w-full flex items-start gap-3 p-4 bg-amber-500/10 backdrop-blur-md border border-amber-500/20 rounded-3xl text-amber-200 text-sm shadow-xl animate-fade-in">
            <AlertCircle className="shrink-0 mt-0.5" size={18} />
            <div>
              <span className="font-bold">Demo Mode:</span> Showing mockup data for <span className="underline decoration-dotted">London</span>, <span className="underline decoration-dotted">Tokyo</span>, and <span className="underline decoration-dotted">New York</span>. Configure a live weather API key by adding your OpenWeatherMap key to <code className="bg-white/10 px-1.5 py-0.5 rounded font-mono text-xs">VITE_WEATHER_API_KEY</code> in the <code className="bg-white/10 px-1.5 py-0.5 rounded font-mono text-xs">weather/.env</code> file for worldwide real-time data!
            </div>
          </div>
        )}

        {/* Search Bar section */}
        <form onSubmit={handleSearchSubmit} className="w-full flex gap-3">
          <div className="grow relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-1.5 flex items-center shadow-2xl transition-all duration-300 focus-within:border-white/40 focus-within:shadow-white/5">
            <Search className="text-white/60 ml-3.5" size={20} />
            <input
              type="text"
              placeholder={isDemoMode ? "Try searching 'Tokyo', 'London', or 'New York'..." : "Search for a city (e.g. Sydney, Paris)..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-0 outline-none text-white placeholder-white/55 px-3 py-2 text-base font-medium font-sans"
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="px-6 bg-white/10 hover:bg-white/20 border border-white/20 rounded-3xl text-white font-bold flex items-center justify-center transition-all active:scale-95 shadow-2xl disabled:opacity-50"
          >
            Search
          </button>
          
          <button
            type="button"
            onClick={handleGeolocation}
            disabled={loading}
            className="p-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-3xl text-white flex items-center justify-center transition-all active:scale-95 shadow-2xl disabled:opacity-50"
            title="Use current location"
          >
            <MapPin size={20} />
          </button>
        </form>

        {/* Loading Spinner */}
        {loading && (
          <div className="w-full flex flex-col items-center justify-center py-20 text-white gap-4">
            <Loader2 className="animate-spin text-white/80" size={48} />
            <p className="text-sm font-semibold tracking-wide text-white/70 animate-pulse">
              Retrieving atmospheric conditions...
            </p>
          </div>
        )}

        {/* Error message */}
        {!loading && error && (
          <div className="w-full p-6 bg-rose-500/10 backdrop-blur-md border border-rose-500/20 rounded-3xl text-center text-rose-200 shadow-2xl animate-fade-in">
            <p className="font-bold text-lg mb-2">Notice</p>
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {/* Main Weather Information Display */}
        {!loading && !error && weatherData && (
          <main className="flex flex-col gap-6 animate-fade-in">
            
            {/* Current Weather Card */}
            <WeatherCard 
              data={weatherData} 
              unit={unit}
              isFavorite={favorites.includes(weatherData.name)}
              onToggleFavorite={handleToggleFavorite}
            />
            
            {/* 24h Hourly Forecast */}
            {forecastData && (
              <HourlyForecast 
                data={forecastData} 
                unit={unit}
              />
            )}
            
            {/* 5-Day forecast */}
            {forecastData && (
              <Forecast 
                data={forecastData} 
                unit={unit}
              />
            )}

          </main>
        )}

        {/* Favorites Section */}
        <Favorites 
          favorites={favorites} 
          onSelectCity={(cityName) => {
            navigate(`/weather/${encodeURIComponent(cityName)}`);
            setSearchQuery('');
          }}
          onRemoveFavorite={handleRemoveFavorite}
        />

      </div>
    </div>
  );
};

const App = () => {
  const [unit, setUnit] = useState('C'); // 'C' or 'F'
  
  // Load favorites from localstorage
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('weather_favorites');
    return saved ? JSON.parse(saved) : ["New York", "London", "Tokyo"];
  });

  // Check if OWM API Key is configured
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
  const isDemoMode = !apiKey || apiKey === 'YOUR_OPENWEATHERMAP_API_KEY' || apiKey.trim() === '';

  // Persist favorites
  useEffect(() => {
    localStorage.setItem('weather_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleToggleFavorite = (cityName) => {
    if (favorites.includes(cityName)) {
      setFavorites(favorites.filter(c => c !== cityName));
    } else {
      setFavorites([...favorites, cityName]);
    }
  };

  const handleRemoveFavorite = (cityName) => {
    setFavorites(favorites.filter(c => c !== cityName));
  };

  return (
    <Routes>
      {/* Home redirects to default New York */}
      <Route path="/" element={<Navigate to="/weather/New York" replace />} />
      
      {/* Weather Route */}
      <Route 
        path="/weather/:cityName" 
        element={
          <WeatherDashboard 
            unit={unit}
            setUnit={setUnit}
            favorites={favorites}
            handleToggleFavorite={handleToggleFavorite}
            handleRemoveFavorite={handleRemoveFavorite}
            isDemoMode={isDemoMode}
            apiKey={apiKey}
          />
        } 
      />

      {/* Fallback Catch-All */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;