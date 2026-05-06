export function loadSafety(content) {

    content.innerHTML = `
        <div class="page">

            <h1>Website Safety Checker</h1>

            <div class="card">
                <input id="urlInput" placeholder="Enter website URL (e.g. google.com)">
                <button id="checkBtn" class="btn">Check</button>
            </div>

            <div class="card">
                <h3>Result</h3>
                <div id="result">Enter a URL to analyze...</div>
            </div>

        </div>
    `;

    const input = document.getElementById("urlInput");
    const btn = document.getElementById("checkBtn");
    const result = document.getElementById("result");

    btn.addEventListener("click", () => {

        let url = input.value.trim();

        if (!url) {
            result.innerHTML = "⚠️ Enter a URL";
            return;
        }

        if (!url.startsWith("http")) {
            url = "https://" + url;
        }

        result.innerHTML = "🔍 Analyzing...";

        try {
            const parsed = new URL(url);
            const host = parsed.hostname.toLowerCase();

            let score = 0;
            let reasons = [];

            // HTTP check
            if (parsed.protocol !== "https:") {
                score += 3;
                reasons.push("Uses HTTP (not secure)");
            }

            // suspicious keywords
            if (/(login|verify|secure|account|update|bank)/i.test(host)) {
                score += 2;
                reasons.push("Suspicious keywords in domain");
            }

            // too many subdomains
            if (host.split(".").length > 3) {
                score += 2;
                reasons.push("Too many subdomains (possible masking)");
            }

            // numbers or hyphens
            if (/\d/.test(host) || host.includes("-")) {
                score += 1;
                reasons.push("Unusual domain pattern");
            }

            // long domain
            if (host.length > 25) {
                score += 1;
                reasons.push("Unusually long domain name");
            }

            // repeated letters (goooooogle)
            if (/(.)\1{2,}/.test(host)) {
                score += 2;
                reasons.push("Repeated letters (possible fake domain)");
            }

            // known brands check
            const legitDomains = ["google.com", "facebook.com", "amazon.com", "paypal.com"];

            function similarity(a, b) {
                let matches = 0;
                for (let i = 0; i < Math.min(a.length, b.length); i++) {
                    if (a[i] === b[i]) matches++;
                }
                return matches / Math.max(a.length, b.length);
            }

            for (let legit of legitDomains) {
                const name = legit.split(".")[0];

                if (host.includes(name) && host !== legit) {
                    score += 2;
                    reasons.push("Mimics a known brand name");
                }

                if (similarity(host, legit) > 0.7 && host !== legit) {
                    score += 3;
                    reasons.push("Highly similar to trusted domain (possible phishing)");
                }
            }

            // FINAL RESULT
            let risk = "LOW";
let color = "#22c55e";

// 🚨 CRITICAL CONDITIONS → always HIGH
if (
    parsed.protocol !== "https:" ||
    /(.)\1{2,}/.test(host) ||
    /(gooogle|faceboook|amaz0n|paypa1)/i.test(host)
) {
    risk = "HIGH";
    color = "#ef4444";
}

// 🟠 fallback scoring
else if (score >= 4) {
    risk = "MEDIUM";
    color = "#f59e0b";
}

            result.innerHTML = `
                <div style="
                    padding:14px;
                    border-radius:10px;
                    background: rgba(20,30,50,0.9);
                    border:1px solid ${color};
                ">
                    <b>URL:</b> ${url}<br><br>

                    <b>Risk:</b> 
                    <span style="color:${color}; font-weight:bold">
                        ${risk}
                    </span>
                    <br><br>

                    <b>Analysis:</b><br>
                    ${
                        reasons.length
                        ? reasons.map(r => "• " + r).join("<br>")
                        : "No major issues detected"
                    }
                </div>
            `;

        } catch {
            result.innerHTML = "❌ Invalid URL";
        }

    });
}