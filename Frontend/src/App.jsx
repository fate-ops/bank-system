import { useState } from "react";
import "./App.css";

function App() {
  const [account, setAccount] = useState(null);

  function handleOpenAccount() {
    setAccount({ id: "S-1000", balance: 0 });
  }

  return (
    <>
      <h1>Fatlind-Hassan Bank</h1>
      <button type="button" onClick={handleOpenAccount}>
        Sparkonto eröffnen
      </button>

      {account && (
        <div>
          <p>Kontonummer: {account.id}</p>
          <p>Saldo: CHF {account.balance}</p>
        </div>
      )}
    </>
  );
}

export default App;
