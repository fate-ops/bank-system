export default function AccountCreateForm({ onCreate, loading }) {
    return (
        <section>
            <h2>Konto eröffnen</h2>
            <button type="button" onClick={() => onCreate("savings")} disabled={loading}>
                {loading ? "Wird eröffnet…" : "Sparkonto eröffnen"}
            </button>
        </section>
    );
}