export async function checkBreach(email) {
    try {
        const res = await fetch("http://127.0.0.1:5000/api/breach/check", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email })
        });

        const data = await res.json();

        if (!res.ok) throw new Error(data.error);

        return data;

    } catch (err) {
        return { error: err.message };
    }
}