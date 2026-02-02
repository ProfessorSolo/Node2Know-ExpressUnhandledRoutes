"use strict";

/**
 * Node2Know — Express Unhandled Routes (404)
 *
 * Express matches routes top-to-bottom.
 * If nothing matches, the request keeps “driving” until it hits the last handler.
 *
 * This repo demonstrates a clean 404 catch-all using:
 *   app.all("*", ...)
 *
 * Put it LAST.
 */

const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// A couple of known routes (so we can prove the 404 handler only catches the rest)
app.get("/", (req, res) => {
  res.send("Home base. Try /things or /search.");
});

app.get("/things", (req, res) => {
  res.send("Here are the things. (Pretend this is meaningful.)");
});

app.get("/search", (req, res) => {
  const { keyword } = req.query;
  res.send(keyword ? `Searching for: ${keyword}` : "Provide ?keyword=something");
});

// ... all other routes above ...

// The "Lost Driver" Handler
app.all("*", (req, res) => {
  res.status(404).send("404: You seem to be off the map, friend.");
});

app.listen(PORT, () => {
  console.log(`Created process at PID: ${process.pid}`);
  console.log(`Listening on port: ${PORT}`);
  console.log(`Try: http://localhost:${PORT}/`);
  console.log(`Try: http://localhost:${PORT}/things`);
  console.log(`Try: http://localhost:${PORT}/nope (404)`);
});
