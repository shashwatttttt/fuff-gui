const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

const app = express();
app.use(cors());

// File upload config
const upload = multer({ dest: "uploads/" });

app.post("/api/run-ffuf", upload.single("wordlist"), (req, res) => {
  const { url, threads, headers } = req.body;
  const wordlistPath = req.file.path; //Uploaded file path
  const parsedHeaders = JSON.parse(headers || "[]");

  const headerArgs = parsedHeaders
    .map((h) => `-H "${h.key}: ${h.value}"`)
    .join(" ");

  const command = `ffuf -u "${url}" -w "${wordlistPath}" -t ${threads} ${headerArgs} -o -`;

  exec(command, (err, stdout, stderr) => {
    if (err) {
      return res.json({ error: stderr });
    }
    return res.json({ output: stdout });
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
//Thoda dekh lena run krne ke liye ffuf install krenga pdega and npm start
// node server.js 
//then it work fine