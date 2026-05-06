const BASE_URL = "http://127.0.0.1:5000/api";

export async function checkWebsite(url) {
  try {
    const res = await fetch(`${BASE_URL}/safety/check`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ url })
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Request failed");
    }

    return data;

  } catch (err) {
    console.error("Safety API Error:", err);
    return {
      error: "Failed to check website"
    };
  }
}