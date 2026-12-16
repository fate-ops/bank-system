import { useState } from "react";
import * as bankApi from "../api/bankApi";
import AccountCreateForm from "../components/AccountCreateForm";
import BalanceLookup from "../components/BalanceLookup";
import TransactionForm from "../components/TransactionForm";
import ErrorMessage from "../components/ErrorMessage";

export default function BankPage() {
    const [accountId, setAccountId] = useState("");
    const [balance, setBalance] = useState(null);
    const [loading, setLoading] = useState(null);
    const [error, setError] = useState("");

    async function run(action, apiCall) {
        setLoading(action);
        setError("");
        try {
            return await apiCall();
        } catch (err) {
            setError(err.message);
            return null;
        } finally {
            setLoading(null);
        }
    }

    async function handleCreate(type) {
        const result = await run("create", async () => {
            const { id } = await bankApi.createAccount(type);
            const { balance } = await bankApi.getBalance(id);
            return { id, balance };
        });
        if (!result) return;
        setAccountId(result.id);
        setBalance(result.balance);
    }

    async function handleLookup() {
        setBalance(null);
        const result = await run("lookup", () => bankApi.getBalance(accountId.trim()));
        if (result) setBalance(result.balance);
    }

    async function handleTransaction(type, amountChf) {
        const amount = Math.round(Number(amountChf) * 100_000);
        if (!Number.isSafeInteger(amount) || amount <= 0) {
            setError("Gib einen Betrag grösser als 0 ein.");
            return false;
        }

        const apiCall = type === "withdraw" ? bankApi.withdraw : bankApi.deposit;
        const result = await run("transaction", () => apiCall(accountId.trim(), amount));
        if (!result) return false;

        setBalance(result.balance);
        return true;
    }

    function handleAccountIdChange(id) {
        setAccountId(id);
        setBalance(null);
    }

    return (
        <main>
            <h1>Fatlind-Hassan Bank</h1>
            <AccountCreateForm onCreate={handleCreate} loading={loading === "create"} />
            <BalanceLookup
                accountId={accountId}
                onAccountIdChange={handleAccountIdChange}
                onLookup={handleLookup}
                balance={balance}
                loading={loading === "lookup"}
            />
            <TransactionForm
                onTransaction={handleTransaction}
                loading={loading === "transaction"}
                disabled={!accountId.trim()}
            />
            <ErrorMessage message={error} />
        </main>
    );
}