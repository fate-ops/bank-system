import { useState } from "react";
import "./App.css";

function App() {
  const [account, setAccount] = useState(null);
  const [amount, setAmount] = useState("");

  async function handleOpenAccount() {
    const response = await fetch("http://localhost:8080/accounts/savings", {
      method: "POST",
    });

    if (!response.ok) {
      console.error("Konto konnte nicht eröffnet werden:", response.status);
      return;
    }

    const { id } = await response.json();

    const balanceResponse = await fetch(
      `http://localhost:8080/accounts/${encodeURIComponent(id)}/balance`,
    );

    if (!balanceResponse.ok) {
      console.error(
        "Saldo konnte nicht geladen werden:",
        balanceResponse.status,
      );
      return;
    }

    const { balance } = await balanceResponse.json();
    setAccount({ id, balance });
  }

  async function handleDeposit(event) {
    event.preventDefault();

    const id = account.id;
    const amountInMillirappen = Math.round(Number(amount) * 100_000);

    if (
      !Number.isSafeInteger(amountInMillirappen) ||
      amountInMillirappen <= 0
    ) {
      return;
    }

    const response = await fetch(
      `http://localhost:8080/accounts/${encodeURIComponent(id)}/deposit`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: amountInMillirappen }),
      },
    );

    if (!response.ok) {
      console.error("Einzahlung fehlgeschlagen:", response.status);
      return;
    }

    const { balance } = await response.json();
    setAccount((current) =>
      current?.id === id ? { ...current, balance } : current,
    );
    setAmount("");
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
          <p>Saldo: CHF {(account.balance / 100_000).toFixed(2)}</p>

          <form onSubmit={handleDeposit}>
            <label htmlFor="deposit-amount">Betrag in CHF</label>
            <input
              id="deposit-amount"
              type="number"
              min="0.01"
              step="0.01"
              required
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
            <button type="submit">Einzahlen</button>
          </form>
        </div>
      )}
    </>
  );
}

export default App;
