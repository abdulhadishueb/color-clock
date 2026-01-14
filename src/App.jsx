import { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import "./App.css";

export default function App() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => setNow(new Date()), 1000);

    return () => clearInterval(timerId);
  }, []);

  const backgroundStyle = useMemo(() => {
    const hh = format(now, "HH");
    const mm = format(now, "mm");
    const ss = format(now, "ss");
    const hex = `#${hh}${mm}${ss}`;

    return {
      background: `linear-gradient(135deg, ${hex}, #5b8cff)`,
    };
  }, [now]);

  return (
    <div className="page" style={backgroundStyle}>
      <div className="card">
        <h1 className="title">Color Clock</h1>

        {/* Render formatted date + time using date-fns */}
        <p className="time">{format(now, "EEEE, MMMM do yyyy • HH:mm:ss")}</p>

        <p className="hint">Updates every second. Background changes with time.</p>
      </div>
    </div>
  );
}
