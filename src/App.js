import { useState, useEffect } from "react";
import FormattedTime from "./components/FormattedTime/FormattedTime";
import styles from "./App.module.scss";

const App = () => {
  const [time, setTime] = useState(0);
  const [timer, setTimer] = useState(null);

  const start = () => {
    if (!timer) {
      setTimer(
        setInterval(() => {
          setTime((prevTime) => prevTime + 1);
        }, 1),
      );
    }
  };
  const stop = () => {
    clearInterval(timer);
    setTimer(null);
  };
  const reset = () => {
    clearInterval(timer);
    setTimer(null);
    setTime(0);
  };
  useEffect(() => {
    return () => {
      if (timer) {
        clearInterval(timer);
      }
    };
  }, [timer]);

  return (
    <div className={styles.app}>
      <FormattedTime time={time} />

      <div className={styles.buttons}>
        <button onClick={start}>Start</button>
        <button onClick={stop}>Stop</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
};
export default App;
