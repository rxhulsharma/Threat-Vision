export function loadHome(content) {

    content.innerHTML = `
        <div class="page">

            <div class="hero-real">
                <div class="hero-overlay"></div>

                <div class="hero-content">
                    <h1>Think Your System Is Safe? Think Again.</h1>

                    <p>
                        Check risks, scan systems, and stay aware of modern cyber threats.
                    </p>

                    <div class="hero-buttons">
                        <button onclick="window.location.hash='#safety'" class="btn">
                            Check Website
                        </button>

                        <button onclick="window.location.hash='#network'" class="btn secondary">
                            Scan Network
                        </button>
                    </div>
                </div>
            </div>

            <div class="large-card threat-card">
<div class="card ">
                <h2>What is Threat Vision?</h2>

                <p>
                    A simple cybersecurity toolkit for checking websites, networks,
                    breaches, and suspicious files — all in one place.
                </p>
</div>
                <div class="card-grid">

                    <div class="card">
                        <h3>🌐 Website Checker</h3>
                        <p>Detect phishing & unsafe domains</p>
                    </div>

                    <div class="card">
                        <h3>📡 Network Scanner</h3>
                        <p>Find open ports & weak points</p>
                    </div>

                    <div class="card">
                        <h3>⚠️ Breach Checker</h3>
                        <p>Check leaked emails & passwords</p>
                    </div>

                    <div class="card">
                        <h3>📁 File Analyzer</h3>
                        <p>Scan files for malware patterns</p>
                    </div>

                    <div class="card">
                        <h3>🗺️ Login Map</h3>
                        <p>Track suspicious login activity</p>
                    </div>

                    <div class="card">
                        <h3>🛡️ Awareness</h3>
                        <p>Learn real-world cyber threats</p>
                    </div>

                </div>

            </div>

            <!-- 🔥 INCIDENTS (2 COLUMN FIXED) -->
            <div class="large-card">

                <h2>🔎 Selected Recent Incidents</h2>

                <div class="incident-grid">

                    <div class="card">
                        <h3>Mass Credentials Leak</h3>
                        <p>Billions of login credentials exposed via infostealer malware.</p>
                        <p><b>Impact:</b> Credential stuffing attacks increased globally.</p>
                    </div>

                    <div class="card">
                        <h3>Password Hash Cracking</h3>
                        <p>Weak hashing allowed attackers to crack enterprise passwords.</p>
                        <p><b>Impact:</b> Internal systems compromised.</p>
                    </div>

                    <div class="card">
                        <h3>Infostealer Malware Spread</h3>
                        <p>Malware stealing browser-stored passwords and autofill data.</p>
                        <p><b>Lesson:</b> Device security is critical.</p>
                    </div>

                    <div class="card">
                        <h3>Ransomware via Weak Password</h3>
                        <p>Single weak login triggered full system encryption.</p>
                        <p><b>Lesson:</b> Strong passwords are essential.</p>
                    </div>

                </div>

                <!-- 🔽 SECOND ROW (SMALL INSIGHTS) -->
                <div class="incident-bottom">

                    <div class="card">
                        <h3>🔐 Key Takeaways</h3>
                        <ul>
                            <li>Password reuse is risky</li>
                            <li>Endpoints need protection</li>
                            <li>Human errors cause breaches</li>
                        </ul>
                    </div>

                    <div class="card">
                        <h3>⚠️ Common Attack Paths</h3>
                        <ul>
                            <li>Phishing emails</li>
                            <li>Fake websites</li>
                            <li>Malicious downloads</li>
                        </ul>
                    </div>

                    <div class="card">
                        <h3>🛡️ Prevention Focus</h3>
                        <ul>
                            <li>Enable 2FA</li>
                            <li>Monitor logins</li>
                            <li>Use unique passwords</li>
                        </ul>
                    </div>

                </div>

            </div>

            <div class="card-grid">

    <div class="large-card">
        <h2>Recent Cyber Threat Trends</h2>
        <ul>
            <li>Fake login pages stealing credentials</li>
            <li>Ransomware locking personal data</li>
            <li>Leaked passwords reused across sites</li>
            <li>Malicious files disguised as downloads</li>
            <li>Public WiFi attacks capturing traffic</li>
        </ul>
    </div>

    <div class="large-card">
        <h2>How Threat Vision Helps</h2>
        <ul>
            <li>Verify websites before entering data</li>
            <li>Detect open network vulnerabilities</li>
            <li>Check exposure in data breaches</li>
            <li>Analyze suspicious files quickly</li>
            <li>Improve awareness with real checks</li>
        </ul>
    </div>

</div>

            <div class="card-grid">

                <div class="card">
                    <h3>🔐 Password Safety</h3>
                    <p>Use unique passwords + 2FA</p>
                </div>

                <div class="card">
                    <h3>📧 Email Awareness</h3>
                    <p>Avoid unknown links & attachments</p>
                </div>

                <div class="card">
                    <h3>🌍 Safe Browsing</h3>
                    <p>Check HTTPS & domain spelling</p>
                </div>

                <div class="card">
                    <h3>📶 Public WiFi</h3>
                    <p>Avoid sensitive logins on open networks</p>
                </div>

                <div class="card">
                    <h3>🔄 Updates</h3>
                    <p>Keep system & apps updated</p>
                </div>

                <div class="card">
                    <h3>🚫 Unknown Files</h3>
                    <p>Don’t open files from unknown sources</p>
                </div>

            </div>

        </div>
    `;
}