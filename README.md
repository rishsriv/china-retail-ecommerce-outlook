# China Consumer Monitor

An evidence-led assessment of China's retail and e-commerce economy as of 21 August 2026.

**Published report:** https://rishsriv.github.io/china-retail-ecommerce-outlook/

The site combines historical NBS series queried through FactIQ with the latest official NBS release and primary company filings from Alibaba, JD.com, PDD Holdings, and Meituan. It includes interactive charts, scenario tests, full citations, and machine-readable calculation lineage.

## Files

- `index.html` — report structure and citations
- `styles.css` — responsive light/dark presentation
- `app.js` — charts and scenario interactions
- `data/methodology.json` — series IDs, formulas, caveats, and source lineage
- `data/raw/` — exact FactIQ query outputs, including SQL and constituent-series metadata

## Run locally

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Analytical conclusion

China is likely close to a trough in headline year-on-year retail growth because late-2025 comparisons become easier. It is not yet at a durable household-demand bottom: seasonally adjusted retail has been flat, durables remain deeply negative, and property and private investment are still deteriorating. Online goods and services are cushioning the cycle, while e-commerce platform margins are healing earlier than broad merchant demand.

This is independent research, not investment advice.
