export async function analyzeFile(file) {

    const formData = new FormData();
    formData.append("file", file);

    try {
        const res = await fetch("http://localhost:5000/scan", {
            method: "POST",
            body: formData
        });

        return await res.json();

    } catch (err) {
        return { error: "Server not running" };
    }
}