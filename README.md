# Node2Know — Express Unhandled Routes (404)

A minimal Express app demonstrating a **404 catch-all** handler.

Express matches routes **top-to-bottom**.  
If nothing matches, the request keeps “driving” until it hits the final handler.

This repo adds a single key pattern:

```js
app.all("*", (req, res) => {
  res.status(404).send("404: You seem to be off the map, friend.");
});
```

Put it **last**.

---

## ✅ Prereqs

- **Node.js**
- **npm**

Check:

```bash
node -v
npm -v
```

---

## 📦 Install

```bash
npm install
```

---

## ▶️ Run

```bash
npm start
```

---

## 🧪 Try it

Known routes:

- `http://localhost:3000/`
- `http://localhost:3000/things`
- `http://localhost:3000/search?keyword=turbo`

Unknown route (should 404):

- `http://localhost:3000/nope`

---

## 👀 Watch mode

```bash
npm run watch
```

Stop with:
- `Ctrl + C`

---

## 🧠 Key idea

The 404 handler works because it’s the **last** matching attempt.  
If you place it earlier, it will catch everything and your other routes won’t run.

---

## 📁 Project Structure

```txt
.
├── app.js
├── package.json
└── README.md
```

---

## Repo

- https://github.com/ProfessorSolo/Node2Know-ExpressUnhandledRoutes.git

---

## License

**Node2Know-LEARN-1.0**
