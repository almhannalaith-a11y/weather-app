import Image from "next/image";
import styles from "./MainCard.module.css";
import { ctoF } from "../services/converters";

export const MainCard = ({ city, weatherData, unitSystem }) => {
  const current = weatherData?.current;
  const isDay = current?.is_day === 1;
  const getWeatherIcon = (code) => {
  const weatherIcons = isDay ? "d" : "n";
  const states = {
      0: {  icon: `01${weatherIcons}.svg` },
      1: {  icon: `02${weatherIcons}.svg` },
      2: {  icon: `02${weatherIcons}.svg` },
      3: {  icon: `03${weatherIcons}.svg` },
      45: {  icon: `50${weatherIcons}.svg` },
      48: {  icon: `50${weatherIcons}.svg` },
      51: {  icon: `09${weatherIcons}.svg` },
      53: { icon: `09${weatherIcons}.svg` },
      55: {  icon: `09${weatherIcons}.svg` },
      61: {  icon: `10${weatherIcons}.svg` },
      63: {  icon: `10${weatherIcons}.svg` },
      65: {  icon: `10${weatherIcons}.svg` },
      71: { icon: `13${weatherIcons}.svg` },
      73: { icon: `13${weatherIcons}.svg` },
      75: { icon: `13${weatherIcons}.svg` },
      77: { icon: `13${weatherIcons}.svg` },
      80: {  icon: `09${weatherIcons}.svg` },
      81: {  icon: `09${weatherIcons}.svg` },
      82: { icon: `09${weatherIcons}.svg` },
      95: {icon: `11${weatherIcons}.svg` },
      96: {  icon: `11${weatherIcons}.svg` },
      99: { icon: `11${weatherIcons}.svg` },
  };
   return states[code] || {desc: "unknown", icon: `01${weatherIcons}.svg`};

  };

  const weatherInfo = getWeatherIcon(current?.weather_code);

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span>←</span>
        <p>Weather App</p>
      </div>
      <div className={styles.iconContainer}>
        <Image 
          src={`/icons/${weatherInfo.icon}`} 
          width={150} 
          height={150} 
          alt="Weather Icon"
          priority
        />
      </div>
       <h1 className={styles.temperature}>
        {unitSystem == "metric"
          ? Math.round(current?.temperature_2m || 0) 
          : Math.round(ctoF(current?.temperature_2m || 0))} 
        °{unitSystem == "metric" ? "C" : "F"}
      </h1>
      <p className={styles.description}>{weatherInfo.desc} {isDay ? "Day" : "Night"}</p>
      <div className={styles.location}>
       {city}, {current?.time.split("T")[0]}
      </div>
      <div className={styles.time}>
        <p> {current?.time.split("T")[1].slice(0, 5)}</p>
      </div>
    </div>
  );
};