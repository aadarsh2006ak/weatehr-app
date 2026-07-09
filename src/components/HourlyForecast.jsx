import React from 'react';
import { getWeatherIcon } from './WeatherCard';
import { CloudRain } from 'lucide-react';

const HourlyForecast = ({ data, unit }) => {
  if (!data || !data.list) return null;

  const formatTemp = (tempC) => {
    if (unit === 'C') {
      return `${Math.round(tempC)}°C`;
    }
    return `${Math.round(tempC * 9/5 + 32)}°F`;
  };

  const formatHour = (timestamp, idx) => {
    if (idx === 0) return "Now";
    const date = new Date(timestamp * 1000);
    return date.toLocaleString('en-US', {
      hour: 'numeric',
      hour12: true
    });
  };

  // Get the first 8 entries (representing 24 hours of 3-hour intervals)
  const hourlyItems = data.list.slice(0, 8);

  return (
    <div className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-8 text-white shadow-2xl transition-all duration-500 hover:shadow-white/5 hover:border-white/30 mt-6 animate-fade-in">
      <h3 className="text-xl font-bold tracking-tight mb-6 drop-shadow-sm">
        Hourly Forecast
      </h3>

      {/* Horizontally scrollable list */}
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent scroll-smooth snap-x">
        {hourlyItems.map((item, idx) => {
          const rainProb = item.pop ? Math.round(item.pop * 100) : 0;
          return (
            <div 
              key={idx}
              className="flex flex-col items-center justify-between min-w-[80px] p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-white/10 hover:-translate-y-1 transition-all duration-300 snap-center"
            >
              {/* Hour */}
              <span className="text-xs font-semibold text-white/70">
                {formatHour(item.dt, idx)}
              </span>

              {/* Icon */}
              <div className="my-3 transform hover:scale-110 transition-transform duration-300">
                {getWeatherIcon(item.weather[0].icon, 32)}
              </div>

              {/* Temp */}
              <span className="text-sm font-bold">
                {formatTemp(item.main.temp)}
              </span>

              {/* Rain Chance */}
              {rainProb > 0 ? (
                <span className="flex items-center gap-0.5 text-[10px] font-bold text-cyan-300 mt-2">
                  <CloudRain size={10} />
                  {rainProb}%
                </span>
              ) : (
                <span className="text-[10px] text-transparent mt-2 select-none">-</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HourlyForecast;
