import React, { useState, useEffect } from "react";
import UserCountBadge from "./components/UserCountBadge";

function App() {
  const [count, setCount] = useState(0);
  const [prevCount, setPrevCount] = useState(0);

  const fetchCount = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/api/users/count");
      const data = await res.json();
      setPrevCount(count);
      setCount(data.count);
    } catch (err) {
      console.error("Error fetching count:", err);
    }
  };

  useEffect(() => {
    fetchCount(); // initial fetch
    const interval = setInterval(fetchCount, 5000); // poll every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const isIncrement = count > prevCount;

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Live User Count Tracker</h1>
      <UserCountBadge count={count} isIncrement={isIncrement} />
    </div>
  );
}

export default App;
