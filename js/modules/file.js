import { analyzeFile } from "../api/file_api.js";

export function loadFileAnalyzer(content) {

    content.innerHTML = `
        <div class="page">
            <h1>Secure File Analyzer</h1>

            <div class="card">
                <input type="file" id="fileInput">
                <button id="fileBtn" class="btn">Analyze</button>
            </div>

            <div class="card">
                <h3>Result</h3>
                <div id="fileResult">Upload a file...</div>
            </div>
        </div>
    `;
}

// 🔥 event delegation (works after dynamic load)
document.addEventListener("click", async (e) => {

    if (e.target.id === "fileBtn") {

        const fileInput = document.getElementById("fileInput");
        const resultBox = document.getElementById("fileResult");

        const file = fileInput.files[0];

        if (!file) {
            resultBox.innerHTML = "Please select a file";
            return;
        }

        resultBox.innerHTML = "🔍 Analyzing file...";

        try {
            const result = await analyzeFile(file);

            if (result.error) {
                resultBox.innerHTML = result.error;
                return;
            }

            // 🔥 risk color logic
            let riskColor = "green";
            if (result.malicious > 0) riskColor = "red";
            else if (result.suspicious > 0) riskColor = "orange";

            resultBox.innerHTML = `
                <p><b>Name:</b> ${result.filename}</p>
                <p><b>Type:</b> ${result.type}</p>
                <p><b>Size:</b> ${result.size_kb} KB</p>
                <p><b>SHA256:</b> ${result.hash}</p>
                <br>
                <p><b>Harmless:</b> ${result.harmless}</p>
                <p><b>Malicious:</b> ${result.malicious} ❗</p>
                <p><b>Suspicious:</b> ${result.suspicious} ⚠️</p>
                <br>
                <p><b>Risk:</b> <span style="color:${riskColor}">${result.risk}</span></p>
            `;

        } catch (err) {
            resultBox.innerHTML = "Error analyzing file";
        }
    }

});