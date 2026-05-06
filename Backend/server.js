const express = require("express");
const multer = require("multer");
const cors = require("cors");
const crypto = require("crypto");
const axios = require("axios");

const app = express();
app.use(cors());

const upload = multer({ storage: multer.memoryStorage() });

// 🔥 PUT YOUR VIRUSTOTAL API KEY HERE
const API_KEY = "YOUR_API_KEY";

app.post("/scan", upload.single("file"), async (req, res) => {
    try {
        const file = req.file;

        const hash = crypto
            .createHash("sha256")
            .update(file.buffer)
            .digest("hex");

        let harmless = 0, malicious = 0, suspicious = 0;

        try {
            const vtRes = await axios.get(
                `https://www.virustotal.com/api/v3/files/${hash}`,
                {
                    headers: { "x-apikey": API_KEY }
                }
            );

            const stats = vtRes.data.data.attributes.last_analysis_stats;

            harmless = stats.harmless;
            malicious = stats.malicious;
            suspicious = stats.suspicious;

        } catch {
            // hash not found in VT
        }

        // 🔥 risk logic
        let risk = "SAFE";
        if (malicious > 0) risk = "DANGEROUS";
        else if (suspicious > 0) risk = "SUSPICIOUS";

        res.json({
            filename: file.originalname,
            type: file.mimetype,
            size_kb: (file.size / 1024).toFixed(2),
            hash,
            harmless,
            malicious,
            suspicious,
            risk
        });

    } catch (err) {
        res.json({ error: "Scan failed" });
    }
});

app.listen(5000, () => console.log("Server running on port 5000"));