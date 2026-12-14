import { useState } from "react";

export default function TransactionForm({ onTransaction, loading, disabled }) {
    const [amount, setAmount] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();
        const type = event.nativeEvent.submitter?.value;
        const success = await onTransaction(type, amount);
        if (success) setAmount("");
    }

    return (
        <section>
            <h2>Ein- und Auszahlung</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="transaction-amount">Betrag in CHF</label>
                <input
                    id="transaction-amount"
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                />
                <button type="submit" value="deposit" disabled={loading || disabled}>
                    Einzahlen
                </button>
                <button type="submit" value="withdraw" disabled={loading || disabled}>
                    Abheben
                </button>
            </form>
            {loading && <p>Buchung läuft…</p>}
        </section>
    );
}