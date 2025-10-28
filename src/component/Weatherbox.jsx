import "./Weather.css";
import search_icon from "../assets/search.png";
import clear_icon from "../assets/cloud.png";
import wind_icon from "../assets/wind.png";
import humidity_icon from "../assets/humidity.png";
import { useState } from "react";

const Weatherbox = ({ weatherdata, setCity }) => {
  const [inputCity, setInputCity] = useState("");

  const handleSearch = () => {
    if (inputCity.trim() !== "") {
      setCity(inputCity);
    } else {
      alert("Please enter a city name");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="weather">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter city name..."
          value={inputCity}
          onChange={(e) => setInputCity(e.target.value)}
          onKeyDown={handleKeyPress} // ✅ Press Enter to search
        />
        <img
          src={search_icon}
          alt="search"
          onClick={handleSearch}
          style={{ cursor: "pointer" }}
        />
      </div>

      {weatherdata.temperature ? (
        <>
          <img src={clear_icon} alt="" className="weather-icon" />
          <p className="temperature">{weatherdata.temperature}°C</p>
          <p className="location">{weatherdata.city}</p>

          <div className="weather-data">
            <div className="col">
              <img src={humidity_icon} alt="" />
              <div>
                <p>{weatherdata.winddirection} !</p>
                <span>Wind Direction</span>
              </div>
            </div>
            <div className="col">
              <img src={wind_icon} alt="" />
              <div>
                <p>{weatherdata.windspeed} km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>
      ) : (
        <p style={{ marginTop: "20px" }}>Search for a city to see weather 🌤️</p>
      )}
    </div>
  );
};

export default Weatherbox;
