const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();

// Read queries.json manually
const queries = JSON.parse(
    fs.readFileSync(path.join(__dirname, "data", "queries.json"), "utf8")
);

app.use(express.static(path.join(__dirname, "public")));

app.get("/suggest", (req, res) => {

    const q = req.query.q?.toLowerCase() || "";

    const results = queries.filter(item =>
        item.toLowerCase().startsWith(q)
    );

    res.json(results.slice(0, 10));
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});