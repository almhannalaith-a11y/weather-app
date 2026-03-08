import { ctoF } from "../services/converters";
import { MetricsCard } from "./MetricsCard";
import styles from "./MetricsBox.module.css";


export const MetricsBox = ({ weatherData, unitSystem }) => {
  const current = weatherData?.current;
  return (
    <div className={styles.wrapper}>
      <MetricsCard className={styles.humidity}
        title="Humidity"
        iconSrc="/icons/humidity.png"
        metric={current?.relative_humidity_2m}
        unit="%"
      />
     <div className={styles.feel}> 
      <MetricsCard
      title="Feels Like"
      iconSrc="/icons/feel.png"
      metric={unitSystem === "metric"
        ? Math.round(current?.apparent_temperature) 
        : Math.round(ctoF(current?.apparent_temperature))}
      unit={unitSystem === "metric" ? "°C" : "°F"}
      />
      </div>
    </div>
  );
};