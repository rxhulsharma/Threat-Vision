export function loadBreach(content) {

    content.innerHTML = `
        <div class="page">

            <div class="large-card">

                <h1>Password Strength Checker</h1>

                <input id="passInput" placeholder="Type your password..." />

                <p id="strengthText">Strength: Weak</p>

                <!-- POLICY -->
                <div class="card">
                    <h3>Password Policy</h3>
                    <p id="lengthRule">❌ At least 8 characters</p>
                    <p id="upperRule">❌ At least 1 uppercase</p>
                    <p id="lowerRule">❌ At least 1 lowercase</p>
                    <p id="numberRule">❌ At least 1 number</p>
                    <p id="specialRule">❌ At least 1 special</p>
                </div>

                <!-- RESULTS -->
                <div class="breach-grid">

                    <div class="card">
                        <h3>Breach Check</h3>
                        <div id="breachBox">—</div>
                    </div>

                    <div class="card">
                        <h3>Entropy & Crack Time</h3>
                        <div id="entropyBox">—</div>
                    </div>

                </div>

            </div>
        </div>
    `;

    attachLogic();
}
function attachLogic() {

    const input = document.getElementById("passInput");
    const breachBox = document.getElementById("breachBox");
    const entropyBox = document.getElementById("entropyBox");
    const strengthText = document.getElementById("strengthText");

    let timer;

    input.addEventListener("input", () => {

        const pass = input.value;

        updatePolicy(pass);

        // 🔹 Strength
        let strength = "Weak";
        if (pass.length > 10) strength = "Medium";
        if (pass.length > 14 && /[^A-Za-z0-9]/.test(pass)) strength = "Strong";

        strengthText.innerText = `Strength: ${strength}`;

        // 🔹 Entropy
        const { entropy, crackTime } = calculateEntropy(pass);

        entropyBox.innerHTML = `
            Entropy: ${entropy.toFixed(2)} bits<br>
            Crack time: ${crackTime}
        `;

        // 🔹 Breach
        clearTimeout(timer);

        if (!pass) {
            breachBox.innerHTML = "—";
            return;
        }

        breachBox.innerHTML = "Checking...";

        timer = setTimeout(async () => {

            const count = await checkPasswordBreach(pass);

            if (count > 0) {
                breachBox.innerHTML = `
                    <span style="color:red">⚠️ Found ${count.toLocaleString()} times</span>
                `;
            } else {
                breachBox.innerHTML = `
                    <span style="color:lightgreen">✅ Not found</span>
                `;
            }

        }, 500);
    });
}
async function checkPasswordBreach(password) {

    try {
        const enc = new TextEncoder();
        const data = enc.encode(password);

        const hashBuffer = await crypto.subtle.digest("SHA-1", data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, "0")).join("").toUpperCase();

        const prefix = hashHex.slice(0, 5);
        const suffix = hashHex.slice(5);

        const res = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
        const text = await res.text();

        const lines = text.split("\n");

        for (const line of lines) {
            const [suf, count] = line.trim().split(":");
            if (suf === suffix) {
                return parseInt(count, 10);
            }
        }

        return 0;

    } catch {
        return 0;
    }
}
function calculateEntropy(password) {

    if (!password) return { entropy: 0, crackTime: "0 sec" };

    let charset = 0;

    if (/[a-z]/.test(password)) charset += 26;
    if (/[A-Z]/.test(password)) charset += 26;
    if (/\d/.test(password)) charset += 10;
    if (/[^A-Za-z0-9]/.test(password)) charset += 33;

    if (charset === 0) charset = 1;

    const entropy = password.length * Math.log2(charset);
    const seconds = Math.pow(2, entropy) / 1e9;

    return {
        entropy,
        crackTime: formatTime(seconds)
    };
}

function formatTime(s) {

    if (!isFinite(s)) return "∞";

    if (s < 60) return `${s.toFixed(2)} sec`;
    if (s < 3600) return `${(s/60).toFixed(2)} min`;
    if (s < 86400) return `${(s/3600).toFixed(2)} hr`;
    if (s < 31557600) return `${(s/86400).toFixed(2)} days`;

    return `${(s/31557600).toExponential(2)} years`;
}
function updatePolicy(password) {

    const checks = {
        lengthRule: password.length >= 8,
        upperRule: /[A-Z]/.test(password),
        lowerRule: /[a-z]/.test(password),
        numberRule: /\d/.test(password),
        specialRule: /[^A-Za-z0-9]/.test(password),
    };

    Object.keys(checks).forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;

        if (checks[id]) {
            el.textContent = `✅ ${el.textContent.replace(/^✅ |^❌ /, '')}`;
        } else {
            el.textContent = `❌ ${el.textContent.replace(/^✅ |^❌ /, '')}`;
        }
    });
}