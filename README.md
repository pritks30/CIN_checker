# CIN and LLPIN Format Checker

A calm, browser-only tool for CAs, lawyers, and business owners to check Indian CIN (21-character) and LLPIN (`AAA-1234`) formats in bulk.

**This page checks format only.** It does not verify whether a company or LLP is registered or active on MCA.

## Privacy

- No login, accounts, database, cookies, analytics, or external fonts/scripts.
- Pasted numbers never leave your browser. Nothing is stored.
- CSV exports are generated locally inside your browser.

## Files

- `rules.js` — pure checking rules, lookup tables, duplicate detection, sorting, and CSV export. Contains no screen/DOM code and runs in both the browser and Node.js.
- `rules.test.js` — automated unit tests using Node's built-in test runner (`node:test`).
- `index.html` — page structure.
- `styles.css` — responsive styles (table on laptop, cards on phone, no emoji or gradients, accessible character highlighting that never relies on colour alone).
- `app.js` — screen logic connecting the textarea, results view, sort toggle, example loader, and CSV download to `rules.js`.

## How to run

### In the browser
Open `index.html` directly in any browser. No server or build step is needed.

### Run the tests
Requires Node.js 18+:

```bash
node --test rules.test.js
```

### Host on GitHub Pages
1. Push this repository to GitHub.
2. Go to **Settings > Pages**.
3. Under **Source**, choose **Deploy from a branch** and select `main` / `/ (root)`.
4. Save. GitHub Pages serves `index.html`, `styles.css`, `app.js`, and `rules.js` with zero build step.

## Decisions

- **Problems first:** Results default to `wrong`, then `check this`, then `looks right`, keeping pasted order inside each group. Users can switch to **Pasted order** at any time.
- **Tidy safely, never fix silently:**
  - Outer spaces and lowercase letters are tidied automatically and the UI tells the user what changed.
  - Internal spaces and letter `O` typed instead of digit `0` are marked **wrong** with exact character highlights and a **suggested fix**. The letter `O` is only flagged in digit positions, so valid letters like `OD`, `OR`, `OPC`, and `GOI` are never falsely flagged.
- **State and registrar codes:** Every valid CIN displays a state or union territory. Registrar (ROC) codes display the state plus the office note:
  - `PN` — Maharashtra (registrar: Pune)
  - `TZ` — Tamil Nadu (registrar: Coimbatore)
  - `DC` — Delhi (registrar: Delhi-II)
  - `MR` — Maharashtra (registrar: Mumbai-II)
  - `ME` — Maharashtra (registrar: Nagpur)
  - `UW` — Uttar Pradesh (registrar: Uttar Pradesh-II)
  - `WR` — West Bengal (registrar: Kolkata-II)
- **Telangana and legacy codes:** Both `TG` and `TS` pass as `Telangana`. `OR`, `UR`, `DD`, and `DN` stay `looks right` with a short note.
- **Company type wording:**
  - `FLC` is shown as **Financial Lease Company**.
  - `GAP` is shown as **Public guarantee and association company**.
  - `GAT` is shown as **Private guarantee and association company**.
- **Possible-but-odd (`check this`, never `wrong`):**
  - `L` with `PTC` or `OPC`.
  - `L` with `FTC` or `NPL` (*"Unusual for this company type to be listed."*).
  - `OPC` with a year before `2014` (*"One Person Companies started in 2014. This is possible if an older company converted."*).
  - CIN registration number `000000`.
  - LLPIN missing its hyphen (`AAA1234`), with suggestion `AAA-1234`.
  - LLPIN ending in `0000` (*"Numbers normally don't end in all zeros."*).
  - Industry division (first two digits) not present in either NIC 2004 or NIC 2008.
- **Foreign company numbers (`F` + digits):** Marked `wrong` with type **Not a CIN or LLPIN**, company type and registration number left blank, and an explanation that it may be a foreign company number (FCRN).
- **Industry code on the CIN:** Kept out of the main table inside each row's expandable details. Shows both NIC 2004 and NIC 2008 meanings for the first two digits (or e.g. `No division 40 in NIC 2008` when absent from a standard), notes that the CIN does not show which version was used, and notes *"This may not match what the company does today."* The same wording is used in the CSV export.
- **Duplicates:** The first copy is left unmarked. Later copies are marked **Repeat of line N**. LLPINs ignore spaces and hyphens when matching duplicates, so `AAA-1234` and `AAA1234` count as the same LLP.
- **Line limit:** Maximum **5,000 non-blank lines**. Blank lines do not count toward the limit; original line numbers are still preserved.
- **Excel-safe CSV export:** Pure numeric **Industry Code** and **Registration Number** values are wrapped as `="..."` so Excel preserves leading zeros as text. Any untrusted pasted value starting with `=`, `+`, `-`, or `@` is prefixed with `'` so Excel treats it as text rather than a formula.
- **XSS safety:** `app.js` uses `document.createElement` and `textContent` rather than inserting pasted input as raw HTML.
- **Accessible highlights:** Wrong/check characters use background tint, border/underline style, and hover tooltips — never colour alone. Overlapping highlight ranges are resolved per character so every character renders once.

## Sources

- **NIC 2008 (88 two-digit divisions):** Verified verbatim against the official Central Statistical Organisation / MoSPI publication *National Industrial Classification (All Economic Activities) 2008*, September 2008 (Broad Structure, printed pp. 13–24; Division 16 full title from Detailed Structure p. 47 / Explanatory Notes p. 150).
- **NIC 2004 (62 two-digit divisions):** Division code set (62 codes) cross-checked against the 4-digit Concordance Table in the NIC-2008 PDF (printed pp. 129–141). Aligned with ISIC Rev. 3.1.
- **CIN / LLPIN / ROC / Company type rules:** Project specification and standard Ministry of Corporate Affairs (MCA) numbering conventions.

## Assumptions and open doubts

- **Assumption — LLPIN ending `0000`:** Flagged as `check this` with *"Numbers normally don't end in all zeros."* MCA assigns LLPINs sequentially starting from `0001` within each 3-letter block, so `0000` is treated as unusual rather than definitively invalid.
- **NIC 2004 title text:** The attached NIC-2008 PDF confirms all 62 NIC-2004 division *codes* via its concordance table, but does not print the NIC-2004 division *titles*. Spot-checking those titles against the official NIC-2004 PDF is recommended before launch.
- **Company type abbreviations:** `FLC` is labelled *Financial Lease Company* and `GAP`/`GAT` as *guarantee and association company* per project decisions.
- **Year upper bound:** Checked dynamically against the user's current calendar year (`new Date().getFullYear()`). Tests pass `currentYear: 2026` explicitly so they remain deterministic.

## Simple interview summary

- **Why separate `rules.js` from `app.js`?** So the business rules can be tested directly with Node (`node --test`) without a browser, reused anywhere, and changed without risking UI bugs.
- **Why zero build step and zero server?** Faster, free to host on GitHub Pages, nothing to break or patch, and pasted client CINs/LLPINs stay 100% private on the user's device.
- **What edge case are you proudest of?** Handling internal spaces + `O`-for-`0` typos *together*: `compactWithMap()` remembers original character positions so highlights stay accurate, and `O` is only flagged in digit positions (never breaking `OD`, `OR`, `OPC`, or `GOI`).
- **How do you handle security?** `textContent` prevents XSS when displaying pasted input, CSV cells guard against formula injection, and there are zero external network requests.
