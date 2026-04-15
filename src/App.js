import { useState, useEffect } from "react";

function App() {

  // 1. State
  const [rates, setRates] = useState(null);

  // 2. useEffect (jab page load ho)
  useEffect(() => {
    fetch("https://api.exchangerate-api.com/v4/latest/PKR")
      .then(res => res.json())
      .then(data => {
        setRates(data.rates); // data save
      });
  }, []); // ⚠️ ye zaroor likhna

  return (
    <div>

      <h1>💱 Exchange Rates</h1>

      {/* 3. CONDITION */}
      {!rates ? (
        <h2>Fetching live rates...</h2>
      ) : (
        <div>
          <p>USD: {rates.USD}</p>
          <p>EUR: {rates.EUR}</p>
          <p>GBP: {rates.GBP}</p>
        </div>
      )}

    </div>
  );
}

export default App;