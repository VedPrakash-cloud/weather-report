import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [data, setData] = useState(null);
  const [city, setCity] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!query) return;
      setLoading(true);
      setData(null);
      try {
        const res = await axios.get(
          `https://api.weatherapi.com/v1/current.json`,
          {
            params: {
              key: "48c30176b2064b6e86b111614251804",
              q: query,
            },
          }
        );
        setData(res.data);
      } catch (err) {
        console.error("Failed to load data", err);
        alert("Failed to fetch weather data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [query]);

  return (
    <div className="App">
      <input
        type="text"
        value={city}
        placeholder="Enter city name"
        onChange={(e) => setCity(e.target.value)}
        required
      />
      <button type="submit" onClick={() => setQuery(city)}>
        Search
      </button>
      {loading && <p>Loading data...</p>}
      {data && !loading && (
        <div className="weather-cards">
          <div className="weather-card">
            <h5>Temperature</h5>
            <p>{data.current.temp_c}°C</p>
          </div>
          <div className="weather-card">
            <h5>Humidity</h5>
            <p>{data.current.humidity}%</p>
          </div>
          <div className="weather-card">
            <h5>Condition</h5>
            <p>{data.current.condition.text}</p>
          </div>
          <div className="weather-card">
            <h5>Wind Speed</h5>
            <p>{data.current.wind_kph} kph</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
