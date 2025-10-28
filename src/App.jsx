import React, { useEffect, useState } from "react";
import Weatherbox from "./component/Weatherbox";
import "./index.css";

function App() {
  const [city, setCity] = useState(""); 
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [weatherdata, setWeatherdata] = useState({});

  //Fetch latitude & longitude only if city is valid
  const getCityCoordinates = async (cityName) => {
    if (!cityName || cityName.trim() === "") return; // skip if empty

    try {
      const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}`);
      const data = await response.json();

      if (data.results && data.results.length > 0) {
        const { latitude, longitude } = data.results[0];
        setLatitude(latitude);
        setLongitude(longitude);
      } else {
        alert("City not found");
      }
    } catch (error) {
      console.error("Error fetching coordinates:", error);
    }
  };

  //Fetch coordinates only when user updates city
  useEffect(() => {
    if (city && city.trim() !== "") {
      getCityCoordinates(city);
    }
  }, [city]);

  //Fetch weather when lat/lon are ready
  useEffect(() => {
    const fetchWeather = async () => {
      if (!latitude || !longitude) return; // skip until both exist

      try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );
        const data = await response.json();
        if (data.current_weather) {
          setWeatherdata({
            temperature: data.current_weather.temperature,
            windspeed: data.current_weather.windspeed,
            winddirection: data.current_weather.winddirection
          });
        }
      } catch (error) {
        console.error("Error fetching weather:", error);
      }
    };

    fetchWeather();
  }, [latitude, longitude]);

  return (
    <div className="app">
      <Weatherbox
        weatherdata={weatherdata}
        setCity={setCity}
      />
    </div>
  );
}

export default App;
