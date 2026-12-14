const BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function request(path, options = {}) {
    let response;
    try {
        response = await fetch(`${BASE_URL}${path}`, options);
    } catch {
        throw new Error("Backend nicht erreichbar. Läuft ./mvnw spring-boot:run?");
    }

    const body = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(body?.error ?? `Anfrage fehlgeschlagen (Status ${response.status})`);
    }

    return body;
}

function post(path, data) {
    return request(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: data === undefined ? undefined : JSON.stringify(data),
    });
}

export const createAccount = (type, data) => post(`/accounts/${type}`, data);

export const getBalance = (id) =>
    request(`/accounts/${encodeURIComponent(id)}/balance`);

export const deposit = (id, amount) =>
    post(`/accounts/${encodeURIComponent(id)}/deposit`, { amount });

export const withdraw = (id, amount) =>
    post(`/accounts/${encodeURIComponent(id)}/withdraw`, { amount });