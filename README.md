# Amrita Sai Arts Club — Festival Roadmap

Interactive festival roadmap and poster-prep planner for **Amrita Sai Arts Club**.

## Project Structure

```text
├── backend/
│   ├── data/
│   │   └── festivals.json   # Festival calendar dataset
│   └── server.js            # Node.js HTTP server & /api/festivals endpoint
├── frontend/
│   ├── css/
│   │   └── styles.css       # Natural UI, bright animated pipes & square modal
│   ├── js/
│   │   ├── app.js           # Roadmap rendering, Pre-Saturday logic & photo loader
│   │   └── festivals.js     # Client fallback dataset
│   └── index.html           # Main page with embedded club logo
├── package.json
└── README.md
```

## Run Locally

```bash
npm start
```

Then open `http://localhost:3000` in your browser.
