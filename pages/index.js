import { useState, useEffect } from "react";
import config from "../config.json";
import { MainCard } from "../components/MainCard";
import { ContentBox } from "../components/ContentBox";
import { Header } from "../components/Header";
import { DateAndTime } from "../components/DateAndTime";
import { Search } from "../components/Search";
import { MetricsBox } from "../components/MetricsBox";
import { UnitSwitch } from "../components/UnitSwitch";
import { LoadingScreen } from "../components/LoadingScreen";
import { ErrorScreen } from "../components/ErrorScreen";
import styles from "../styles/Home.module.css";



export const App = () => {
  const [cityInput, setCityInput] = useState(config.city);
  const [triggerFetch, setTriggerFetch] = useState(true);
  const [weatherData, setWeatherData] = useState();
  const [unitSystem, setUnitSystem] = useState("metric");

  useEffect(() => {
    const getData = async () => {
      const res = await fetch("api/data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cityInput }),
      });
      const data = await res.json();
      setWeatherData({ ...data });
    };
    getData();
  }, [triggerFetch]);

  const changeSystem = () =>
    unitSystem == "metric"
      ? setUnitSystem("imperial")
      : setUnitSystem("metric");

  if (!weatherData) return <LoadingScreen loadingMessage="Loading data..." />;
  if (weatherData.message) return <ErrorScreen errorMessage="City not found" />;
  return (
    <div className={styles.wrapper}>
      <MainCard
        city={config.city}
        unitSystem={unitSystem}
        weatherData={weatherData}
      />
      <div style={{ width: '100%', maxWidth: '980px' }}>
        <MetricsBox weatherData={weatherData} unitSystem={unitSystem} />
      </div>
      <UnitSwitch onClick={changeSystem} unitSystem={unitSystem} />
    </div>
  );
};

export default App;