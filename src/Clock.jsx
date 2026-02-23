import { useState, useEffect } from "react";
import { format } from "date-fns";

function Clock() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock-container">
      <h1>Study Clock</h1>
      <div className="clock">
        {format(currentTime, "EEEE, MMMM do yyyy")}
        <br />
        {format(currentTime, "hh:mm:ss a")}
      </div>
    </div>
  );
}

export default Clock;
