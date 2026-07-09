import React from 'react';
import { getWeatherIcon } from './WeatherCard';
import { Wind, Droplets } from 'lucide-react';

const Forecast = ({ data, unit }) => {
  if (!data || !data.list) return null;

  const formatTemp = (tempC) => {
    if (unit === 'C') {
      return `${Math.round(tempC)}°`;
    }
    return `${Math.round(tempC * 9/5 + 32)}°`;
  };

  // Process raw list of 40 forecasts (3-hourly) into 5 daily summaries
  const getDailyForecasts = () => {
    const list = data.list;
    const daysMap = {};

    list.forEach(item => {
      const date = item.dt_txt.split(' ')[0]; // "YYYY-MM-DD"
      if (!daysMap[date]) {
        daysMap[date] = [];
      }
      daysMap[date].push(item);
    });

    const daily = [];
    const dateKeys = Object.keys(daysMap);

    // Filter to 5 days, starting from tomorrow to get true forecast
    // (or include today if it's early, but typically tomorrow onwards looks better)
    // Let's just take the first 5 dates from the API payload
    dateKeys.slice(1, 6).forEach(dateStr => {
      const dayItems = daysMap[dateStr];
      const temps = dayItems.map(item => item.main.temp);
      const minTemp = Math.min(...temps);
      const maxTemp = Math.max(...temps);
      
      // Attempt to find midday forecast (12:00:00) for general condition, or fallback to middle item
      const midDayForecast = dayItems.find(item => item.dt_txt.includes('12:00:00')) || dayItems[Math.floor(dayItems.length / 2)];
      
      daily.push({
        dateStr,
        temp_min: minTemp,
        temp_max: maxTemp,
        weather: midDayForecast.weather[0],
        humidity: midDayForecast.main.humidity,
        wind: midDayForecast.wind
      });
    });

    return daily;
  };

  const forecasts = getDailyForecasts();

  const getWeekdayName = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <div className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-8 text-white shadow-2xl transition-all duration-500 hover:shadow-white/5 hover:border-white/30 mt-6 animate-fade-in">
      <h3 className="text-xl font-bold tracking-tight mb-6 drop-shadow-sm flex items-center gap-2">
        <span>5-Day Forecast</span>
      </h3>
      
      <div className="flex flex-col gap-4">
        {forecasts.map((day, idx) => (
          <div 
            key={idx}
            className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-white/10 transition-all duration-300 gap-4"
          >
            {/* Date */}
            <div className="sm:w-32">
              <span className="font-semibold text-base block sm:inline">
                {getWeekdayName(day.dateStr)}
              </span>
            </div>

            {/* Icon + Description */}
            <div className="flex items-center gap-3 sm:w-48">
              <div className="shrink-0">
                {getWeatherIcon(day.weather.icon, 36)}
              </div>
              <span className="text-sm font-medium capitalize text-white/80">
                {day.weather.description}
              </span>
            </div>

            {/* Stats: Humidity and Wind */}
            <div className="flex items-center gap-4 text-xs text-white/60">
              <span className="flex items-center gap-1">
                <Droplets size={14} className="text-cyan-400" />
                {day.humidity}%
              </span>
              <span className="flex items-center gap-1">
                <Wind size={14} className="text-teal-400" />
                {Math.round(day.wind.speed * 3.6)} km/h
              </span>
            </div>

            {/* Min / Max Temp Bar */}
            <div className="flex items-center gap-3 justify-end sm:w-40">
              <span className="text-sm font-medium text-white/50 w-8 text-right">
                {formatTemp(day.temp_min)}
              </span>
              
              {/* Sleek Gradient Temperature Bar */}
              <div className="h-1.5 w-16 bg-white/10 rounded-full overflow-hidden relative">
                <div 
                  className="absolute h-full rounded-full bg-linear-to-r from-sky-400 to-rose-400"
                  style={{
                    left: '20%',
                    right: '20%'
                  }}
                />
              </div>

              <span className="text-sm font-bold text-white w-8 text-right">
                {formatTemp(day.temp_max)}
              </span>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;
