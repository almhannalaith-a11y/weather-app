import Image from "next/image";
import styles from "./MetricsCard.module.css";

export const MetricsCard = ({ title, iconSrc, metric, unit }) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <Image width={35} height={35} src={iconSrc} alt={title} />
        <div>
          <h2 className={styles.metric}>{metric}{unit}</h2>
          <p className={styles.title}>{title}</p>
        </div>
      </div>
    </div>
  );
};