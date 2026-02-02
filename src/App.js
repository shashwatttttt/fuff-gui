import React, { useState } from "react";

export default function App() {
  const [url, setUrl] = useState("");
  const [wordlistFile, setWordlistFile] = useState(null);
  const [threads, setThreads] = useState(40);
  const [headers, setHeaders] = useState([{ key: "", value: "" }]);
  const [output, setOutput] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRun = async () => {
    if (!wordlistFile) {
      alert("Please upload a wordlist file.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("url", url);
    formData.append("threads", threads);
    formData.append("headers", JSON.stringify(headers.filter(h => h.key && h.value)));
    formData.append("wordlist", wordlistFile);

    const response = await fetch("http://localhost:5000/api/run-ffuf", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    setOutput(data.output || data.error);
    setLoading(false);
  };

  const handleHeaderChange = (index, field, value) => {
    const updatedHeaders = [...headers];
    updatedHeaders[index][field] = value;
    setHeaders(updatedHeaders);
  };

  const addHeaderField = () => {
    setHeaders([...headers, { key: "", value: "" }]);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">FFUF GUI Version 0.0.1 by Shashwat</h1>
      <div className="grid grid-cols-1 gap-4">
        <input
          type="text"
          placeholder="Target URL (e.g. https://site.com/FUZZ)"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="p-2 border rounded"
        />

        <input
          type="file"
          accept=".txt"
          onChange={(e) => setWordlistFile(e.target.files[0])}
          className="p-2 border rounded"
        />

        <input
          type="number"
          placeholder="Threads"
          value={threads}
          onChange={(e) => setThreads(e.target.value)}
          className="p-2 border rounded"
        />

        {headers.map((header, index) => (
          <div key={index} className="flex gap-2">
            <input
              type="text"
              placeholder="Header Key"
              value={header.key}
              onChange={(e) => handleHeaderChange(index, "key", e.target.value)}
              className="p-2 border rounded w-1/2"
            />
            <input
              type="text"
              placeholder="Header Value"
              value={header.value}
              onChange={(e) => handleHeaderChange(index, "value", e.target.value)}
              className="p-2 border rounded w-1/2"
            />
          </div>
        ))}

        <button onClick={addHeaderField} className="p-2 bg-blue-500 text-white rounded">
          + Add Header
        </button>

        <button
          onClick={handleRun}
          className="p-2 bg-green-600 text-white rounded"
          disabled={loading}
        >
          {loading ? "Running..." : "Run FFUF"}
        </button>

        {output && (
          <pre className="mt-4 p-4 bg-gray-800 text-white rounded overflow-x-auto max-h-96">
            {output}
          </pre>
        )}
      </div>
    </div>
  );
}