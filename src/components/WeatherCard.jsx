import React from 'react';
import { 
  Thermometer, 
  Wind, 
  Droplets, 
  Eye, 
  Gauge, 
  Sunrise, 
  Sunset,
  Heart,
  Cloud,
  CloudSun,
  Sun,
  Moon,
  CloudRain,
  CloudLightning,
  Snowflake,
  CloudFog
} from 'lucide-react';

export const getWeatherIcon = (iconCode, size = 64, className = "") => {
  if (!iconCode) return <Sun size={size} className={className} />;
  const code = iconCode.substring(0, 2);
  const isNight = iconCode.endsWith('n');
  
  switch (code) {
    case '01':
      return isNight ? <Moon size={size} className={`${className} text-indigo-200 drop-shadow-[0_0_10px_rgba(165,180,252,0.5)]`} /> 
                     : <Sun size={size} className={`${className} text-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.6)] animate-pulse`} />;
    case '02':
      return isNight ? <Cloud size={size} className={`${className} text-slate-300 drop-shadow-[0_0_8px_rgba(203,213,225,0.4)]`} /> 
                     : <CloudSun size={size} className={`${className} text-amber-300 drop-shadow-[0_0_8px_rgba(252,211,77,0.4)]`} />;
    case '03':
    case '04':
      return <Cloud size={size} className={`${className} text-slate-200 drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]`} />;
    case '09':
    case '10':
      return <CloudRain size={size} className={`${className} text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.4)]`} />;
    case '11':
      return <CloudLightning size={size} className={`${className} text-yellow-400 drop-shadow-[0_0_12px_rgba(250,204,21,0.5)]`} />;
    case '13':
      return <Snowflake size={size} className={`${className} text-sky-200 drop-shadow-[0_0_10px_rgba(186,230,253,0.5)]`} />;
    case '50':
      return <CloudFog size={size} className={`${className} text-teal-300 drop-shadow-[0_0_8px_rgba(115,237,216,0.3)]`} />;
    default:
      return <Sun size={size} className={`${className} text-amber-400`} />;
  }
};

const WeatherCard = ({ data, unit, isFavorite, onToggleFavorite }) => {
  const { name, sys, main, weather, wind, visibility, timezone } = data;
  const weatherDetail = weather[0];

  const formatTemp = (tempC) => {
    if (unit === 'C') {
      return `${Math.round(tempC)}°C`;
    }
    return `${Math.round(tempC * 9/5 + 32)}°F`;
  };

  const formatTime = (timestamp, offsetSec) => {
    if (!timestamp) return "";
    // OWM timestamp is in UTC. OffsetSec is timezone offset from UTC in seconds.
    // Let's compute local time of the location
    const date = new Date((timestamp + offsetSec) * 1000);
    return date.toLocaleString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: 'UTC' // because we manually added the offset to timestamp
    });
  };

  const getLocalDate = (offsetSec) => {
    const utcDate = new Date();
    const localDate = new Date(utcDate.getTime() + offsetSec * 1000);
    return localDate.toLocaleString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC'
    });
  };

  return (
    <div className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-8 text-white shadow-2xl transition-all duration-500 hover:shadow-white/5 hover:border-white/30 animate-fade-in">
      
      {/* Top Section: City and Date */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight drop-shadow-md">
            {name}, <span className="text-white/80 text-2xl md:text-3xl font-medium">{sys.country}</span>
          </h2>
          <p className="text-sm text-white/70 mt-1 font-medium font-sans">
            {getLocalDate(timezone)}
          </p>
        </div>
        <button
          onClick={() => onToggleFavorite(name)}
          className={`p-3 rounded-2xl transition-all duration-300 backdrop-blur-md border ${
            isFavorite 
              ? 'bg-rose-500/20 border-rose-500/30 text-rose-500 hover:bg-rose-500/30 hover:scale-105' 
              : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-rose-400 hover:scale-105'
          }`}
          title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        >
          <Heart size={20} className={isFavorite ? "fill-rose-500" : ""} />
        </button>
      </div>

      {/* Temperature Display */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 py-4">
        <div className="flex items-center gap-6">
          <div className="transform hover:scale-105 transition-transform duration-300">
            {getWeatherIcon(weatherDetail.icon, 80)}
          </div>
          <div>
            <div className="text-6xl md:text-7xl font-black tracking-tighter drop-shadow-md select-none font-sans">
              {formatTemp(main.temp)}
            </div>
            <div className="text-lg md:text-xl font-semibold capitalize text-white/90 drop-shadow-sm mt-1">
              {weatherDetail.description}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 bg-white/5 border border-white/10 rounded-2xl p-4 md:w-48 backdrop-blur-md">
          <div className="flex items-center justify-between text-sm text-white/70">
            <span className="flex items-center gap-1.5"><Thermometer size={16} className="text-rose-400" /> High</span>
            <span className="font-bold text-white">{formatTemp(main.temp_max)}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-white/70 border-t border-white/5 pt-2">
            <span className="flex items-center gap-1.5"><Thermometer size={16} className="text-sky-400" /> Low</span>
            <span className="font-bold text-white">{formatTemp(main.temp_min)}</span>
          </div>
        </div>
      </div>

      {/* Grid of Weather stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        
        {/* Feels Like */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-between hover:bg-white/10 hover:border-white/20 transition-all duration-300">
          <div className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-2">
            <Thermometer size={16} className="text-rose-400" />
            Feels Like
          </div>
          <div className="text-lg font-bold">
            {formatTemp(main.feels_like)}
          </div>
        </div>

        {/* Humidity */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-between hover:bg-white/10 hover:border-white/20 transition-all duration-300">
          <div className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-2">
            <Droplets size={16} className="text-cyan-400" />
            Humidity
          </div>
          <div className="text-lg font-bold">
            {main.humidity}%
          </div>
        </div>

        {/* Wind Speed */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-between hover:bg-white/10 hover:border-white/20 transition-all duration-300">
          <div className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-2">
            <Wind size={16} className="text-teal-400" />
            Wind
          </div>
          <div className="text-lg font-bold">
            {Math.round(wind.speed * 3.6)} km/h
          </div>
        </div>

        {/* Visibility */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-between hover:bg-white/10 hover:border-white/20 transition-all duration-300">
          <div className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-2">
            <Eye size={16} className="text-indigo-400" />
            Visibility
          </div>
          <div className="text-lg font-bold">
            {Math.round(visibility / 1000)} km
          </div>
        </div>

        {/* Pressure */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-between hover:bg-white/10 hover:border-white/20 transition-all duration-300">
          <div className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-2">
            <Gauge size={16} className="text-purple-400" />
            Pressure
          </div>
          <div className="text-lg font-bold">
            {main.pressure} hPa
          </div>
        </div>

        {/* Sunrise / Sunset */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-between hover:bg-white/10 hover:border-white/20 transition-all duration-300">
          <div className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-2">
            <Sunset size={16} className="text-orange-400" />
            Sun
          </div>
          <div className="text-xs font-bold leading-tight">
            <div className="flex items-center gap-1 text-amber-300">
              <Sunrise size={12} />
              {formatTime(sys.sunrise, timezone)}
            </div>
            <div className="flex items-center gap-1 mt-1 text-orange-300">
              <Sunset size={12} />
              {formatTime(sys.sunset, timezone)}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default WeatherCard;
