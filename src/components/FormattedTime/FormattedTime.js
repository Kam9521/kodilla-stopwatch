import styles from "./FormattedTime.module.scss";
const FormattedTime = (props) => {
  const formatTime = (milliseconds) => {
    const ms = milliseconds % 1000;

    const seconds = Math.floor(milliseconds / 1000) % 60;

    const minutes = Math.floor(milliseconds / (1000 * 60)) % 60;

    const hours = Math.floor(milliseconds / (1000 * 60 * 60));

    return (
      String(hours).padStart(2, "0") +
      ":" +
      String(minutes).padStart(2, "0") +
      ":" +
      String(seconds).padStart(2, "0") +
      "." +
      String(ms).padStart(3, "0")
    );
  };

  return <div className={styles.time}>{formatTime(props.time)}</div>;
};

export default FormattedTime;
