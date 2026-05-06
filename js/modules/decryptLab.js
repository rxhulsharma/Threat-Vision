export function loadDecryptLab(content) {

    content.innerHTML = `
        <div class="page">
            <h1>Decrypt Lab (Auto Mode)</h1>

            <div class="card">

                <textarea id="inputText" placeholder="Paste anything (hash / encoded / cipher)"></textarea>

                <button class="btn big-btn" id="analyzeAll">🚀 Analyze</button>

            </div>

            <div class="card">
                <h3>Results</h3>
                <div id="resultBox">Results will appear here...</div>
            </div>
        </div>
    `;
}

document.addEventListener("click", (e) => {

    if (e.target.id !== "analyzeAll") return;

    const text = document.getElementById("inputText")?.value.trim();
    const resultBox = document.getElementById("resultBox");

    if (!text) {
        resultBox.innerHTML = "Enter something first";
        return;
    }

    let sections = [];

    // ================= HELPER =================
    function isReadable(str) {
        return /^[\x20-\x7E\s]+$/.test(str); // printable text only
    }

    function createBlock(title, content, highlight = false) {
        return `
            <div style="
                padding:12px;
                border-radius:10px;
                margin-bottom:10px;
                background:${highlight ? "rgba(34,197,94,0.15)" : "rgba(255,255,255,0.04)"};
                border:1px solid ${highlight ? "#22c55e" : "rgba(96,165,250,0.1)"};
            ">
                <b>${title}</b><br>
                <span>${content}</span>
            </div>
        `;
    }

    // ================= HASH =================
    if (/^[a-f0-9]{32}$/i.test(text)) {
        sections.push(createBlock("🔐 MD5 Hash", text));
    } else if (/^[a-f0-9]{40}$/i.test(text)) {
        sections.push(createBlock("🔐 SHA1 Hash", text));
    } else if (/^[a-f0-9]{64}$/i.test(text)) {
        sections.push(createBlock("🔐 SHA256 Hash", text));
    }

    // ================= BASE64 =================
    try {
        const decoded = atob(text);
        if (isReadable(decoded)) {
            sections.unshift(createBlock("📥 Base64 Decode (Best Match)", decoded, true));
        }
    } catch {}

    // ================= HEX =================
    if (/^[0-9a-fA-F]+$/.test(text) && text.length % 2 === 0) {
        try {
            const hexDecoded = text
                .match(/.{1,2}/g)
                .map(b => String.fromCharCode(parseInt(b, 16)))
                .join("");

            if (isReadable(hexDecoded)) {
                sections.push(createBlock("🧬 HEX Decode", hexDecoded));
            }
        } catch {}
    }

    // ================= URL =================
    try {
        const urlDecoded = decodeURIComponent(text);
        if (urlDecoded !== text && isReadable(urlDecoded)) {
            sections.push(createBlock("🌐 URL Decode", urlDecoded));
        }
    } catch {}

    // ================= CAESAR (SMART) =================
    let caesarHits = [];

    for (let shift = 1; shift <= 5; shift++) {
        const result = text.split("").map(c => {
            if (/[a-z]/i.test(c)) {
                const base = c === c.toUpperCase() ? 65 : 97;
                return String.fromCharCode(
                    (c.charCodeAt(0) - base - shift + 26) % 26 + base
                );
            }
            return c;
        }).join("");

        if (isReadable(result) && result !== text) {
            caesarHits.push(`Shift ${shift}: ${result}`);
        }
    }

    if (caesarHits.length) {
        sections.push(createBlock("🔡 Caesar Matches", caesarHits.join("<br>")));
    }

    // ================= FINAL =================
    resultBox.innerHTML = sections.length
        ? sections.join("")
        : "No meaningful decoding found";
});