import { useState } from "react";
import "./App.css";

function App() {
  const [account, setAccount] = useState(null);

  async function handleOpenAccount() {
    const response = await fetch("http://localhost:8080/accounts/savings", {
      method: "POST",
    });

    if (!response.ok) {
      console.error("Konto konnte nicht eröffnet werden:", response.status);
      return;
    }

    const data = await response.json();
    setAccount({ id: data.id, balance: 0 });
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
