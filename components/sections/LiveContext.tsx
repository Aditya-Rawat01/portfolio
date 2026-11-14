"use client";

import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, MapPin, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type CurrentWeather = { temperature: number; code: number };

function weatherLabel(code: number) {
  if (code === 0) return "clear";
  if (code === 1) return "mostly clear";
  if (code === 2) return "partly cloudy";
  if (code === 3) return "overcast";
  if (code === 45 || code === 48) return "foggy";
  if (code >= 51 && code <= 57) return "drizzle";
  if (code >= 61 && code <= 67) return "rain";
  if (code >= 71 && code <= 77) return "snow";
  if (code === 80 || code === 81 || code === 82) return "rain showers";
  if (code === 85 || code === 86) return "snow showers";
  if (code === 95 || code === 96 || code === 99) return "thunderstorms";
  return "conditions unavailable";
}

function WeatherIcon({ code }: { code: number }) {
  const Icon = code === 0 || code === 1 ? Sun
    : code === 45 || code === 48 ? CloudFog
      : code >= 51 && code <= 57 ? CloudDrizzle
        : code >= 61 && code <= 67 || (code >= 80 && code <= 82) ? CloudRain
          : code >= 71 && code <= 77 || code === 85 || code === 86 ? CloudSnow
            : code >= 95 ? CloudLightning
              : code === 2 || code === 3 ? Cloud
                : Cloud;
  return <Icon size={14} aria-hidden="true" />;
}

const API_URL = "https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current=temperature_2m,weather_code&timezone=Asia%2FKolkata";

export function LiveContext() {
  const [time, setTime] = useState("");
  const [weather, setWeather] = useState<CurrentWeather | null>(null);
  const [weatherUnavailable, setWeatherUnavailable] = useState(false);

  useEffect(() => {
    const updateTime = () => setTime(new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).format(new Date()));
    updateTime();
    const clockTimer = window.setInterval(updateTime, 60_000);
    let disposed = false;
    let controller: AbortController | null = null;

    const updateWeather = async () => {
      controller?.abort();
      const requestController = new AbortController();
      controller = requestController;
      let timedOut = false;
      const requestTimeout = window.setTimeout(() => {
        timedOut = true;
        requestController.abort();
      }, 12_000);
      try {
        const response = await fetch(API_URL, { signal: requestController.signal, cache: "no-store" });
        if (!response.ok) throw new Error("Weather request failed");
        const payload = await response.json() as { current?: { temperature_2m?: number; weather_code?: number } };
        const temperature = payload.current?.temperature_2m;
        const code = payload.current?.weather_code;
        if (typeof temperature !== "number" || typeof code !== "number") throw new Error("Weather data unavailable");
        if (!disposed) {
          setWeather({ temperature, code });
          setWeatherUnavailable(false);
        }
      } catch (error) {
        if (!disposed && (timedOut || !(error instanceof DOMException && error.name === "AbortError"))) {
          setWeather(null);
          setWeatherUnavailable(true);
        }
      } finally {
        window.clearTimeout(requestTimeout);
      }
    };

    void updateWeather();
    const weatherTimer = window.setInterval(() => void updateWeather(), 30 * 60_000);
    return () => {
      disposed = true;
      controller?.abort();
      window.clearInterval(clockTimer);
      window.clearInterval(weatherTimer);
    };
  }, []);

  return <div className="live-context" role="group" aria-label="Local time and current weather in New Delhi">
    <MapPin size={14} aria-hidden="true" />
    <span>New Delhi, India</span>
    <span className="live-separator" aria-hidden="true">·</span>
    <span>{time ? `${time} local` : "local time"}</span>
    <span className="live-separator" aria-hidden="true">·</span>
    {weather ? <span className="weather-current"><WeatherIcon code={weather.code} />{Math.round(weather.temperature)}°C and {weatherLabel(weather.code)}</span>
      : <span>{weatherUnavailable ? "weather unavailable" : "weather loading"}</span>}
    <a className="weather-attribution" href="https://open-meteo.com/en/license" target="_blank" rel="noreferrer" aria-label="Weather data by Open-Meteo; attribution and license">Weather data by Open-Meteo</a>
  </div>;
}
