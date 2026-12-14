export default function BalanceLookup({
                                          accountId,
                                          onAccountIdChange,
                                          onLookup,
                                          balance,
                                          loading,
                                      }) {
    function handleSubmit(event) {
        event.preventDefault();
        onLookup();
    }

    return (
        <section>
            <h2>Konto</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="account-id">Kontonummer</label>
                <input
                    id="account-id"
                    placeholder="z. B. S-1000"
                    required
                    value={accountId}
                    onChange={(event) => onAccountIdChange(event.target.value)}
                />
                <button type="submit" disabled={loading}>
                    {loading ? "Lädt…" : "Saldo abfragen"}
                </button>
            </form>

            {balance !== null && <p>Saldo: CHF {(balance / 100_000).toFixed(2)}</p>}
        </section>
    );
}