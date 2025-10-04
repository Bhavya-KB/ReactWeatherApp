
import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const apiKey = '76aa5fe639f3e8d182394a016795d1bb';

  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      if (!response.ok) throw new Error("City not found");

      const data = await response.json();

      const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
      const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString();

      setWeather({
        name: data.name,
        country: data.sys.country,
        temp: data.main.temp,
        feels_like: data.main.feels_like,
        humidity: data.main.humidity,
        pressure: data.main.pressure,
        wind_speed: data.wind.speed,
        wind_deg: data.wind.deg,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        sunrise,
        sunset,
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{ background: "linear-gradient(135deg, #ff9a9e, #fad0c4)" }}
    >
      <div
        className="card shadow-lg text-center text-white p-4 "
        style={{
          width: "28rem",
          borderRadius: "20px",
          background: "linear-gradient(135deg, #36d1dc, #5b86e5)",
        }}
      >
        <h2 className="mb-3 fw-bold" style={{ color: "#FFD700" }}>
          🌤 Weather App
        </h2>

        {/* Input */}
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="form-control mb-2"
        />
        <button
          onClick={getWeather}
          className="btn mb-3 text-white"
          style={{
            background: "linear-gradient(45deg, #ff512f, #dd2476)",
            border: "none",
          }}
        >
          Get Weather
        </button>

        {/* Error */}
        {error && <p className="text-warning fw-bold">{error}</p>}

        {/* Weather info */}
        {weather && (
          <div className="mt-3">
            <img
              src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
              alt="icon"
              className="mb-2"
            />
            <h4 className="fw-bold" style={{ color: "#641a0fff",fontSize:"40px" }}>
              {weather.name}
            </h4>

            <p style={{ color: "#b47c29ff",fontWeight:"bolder" }}>🌡 Temp: {weather.temp} °C</p>
           
            <p style={{ color: "#dcdddfff",fontWeight:"bolder" }}>💧 Humidity: {weather.humidity}%</p>
            <p style={{ color: "#832c59ff",fontWeight:"bolder" }}>
              📊 Pressure: {weather.pressure} hPa
            </p>
           
            <p style={{ color: "#FFB6C1" ,fontWeight:"bolder"}}>
              ☁️ Condition: {weather.description}
            </p>
            <p style={{ color: "#FFD700",fontWeight:"bolder" }}>🌅 Sunrise: {weather.sunrise}</p>
            <p style={{ color: "#FF4500",fontWeight:"bolder" }}>🌇 Sunset: {weather.sunset}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

