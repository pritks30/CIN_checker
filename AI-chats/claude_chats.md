# FileSure CIN checker project

---

## 👤 Human

I'm not aware of CIN so teach me everything i need to know imagine yourself as i'm professor and someone who has already worked on CIN 

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll check the facts against current sources first, so I don't teach you codes from memory. I'll also check the time, because your brief's deadline is today.

**🔧 Tool: mcp__claude_ai__current_time**
```json
{}
```

**📋 Tool Result (mcp__claude_ai__current_time):**
```
{"current_date": "2026-12-29", "current_time": "unavailable", "time_zone": "unavailable"}
```

**🔧 Tool: WebSearch**
```json
{
  "mode": "standard",
  "query": "CIN 21 digit format structure listing status industry code state code year ownership code PLC PTC OPC GOI SGC FLC FTC NPL GAP GAT ULL ULT"
}
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "CIN 21 digit format structure listing status industry code state code year ownership code PLC PTC OPC GOI SGC FLC FTC NPL GAP GAT ULL ULT"

Links: [{"title":"Corporate Identification Number (CIN) Explained: Importance, Usage and More","url":"https://razorpay.com/rize/blogs/?p=789"},{"title":"cin number meaning","url":"https://www.indiafilings.com/learn/cin-number-meaning"},{"title":"Rs. 2 lakh – Rs. 2 crore","url":"https://www.bajajfinserv.in/what-is-cin"},{"title"...[truncated]
```

**🔧 Tool: WebSearch**
```json
{
  "mode": "standard",
  "query": "MCA CIN state codes list MH DL KA TN TG TS OR OD UR UK CT CH LA DN DD company registration ROC"
}
```

**🔧 Tool: WebSearch**
```json
{
  "mode": "standard",
  "query": "LLPIN format AAA-1234 LLP identification number MCA new format"
}
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "MCA CIN state codes list MH DL KA TN TG TS OR OD UR UK CT CH LA DN DD company registration ROC"

Links: [{"title":"cin number meaning format and state codes explained","url":"https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html"},{"title":"Registrar of Companies","url":"https://www.mca.gov.in/MinistryV2/registrarofcompanies.html"},{"title":"DIRLIST10 01900000 02050000","url":"https://www.mca.gov.in/LLP/dca/EES_Companies_List/DIR...[truncated]
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "LLPIN format AAA-1234 LLP identification number MCA new format"

Links: [{"title":"What Is an LLP Identification Number (LLPIN)?","url":"https://razorpay.com/rize/blogs/what-is-llpin-meaning-importance"},{"title":"What Is an LLP Identification Number (LLPIN)?","url":"https://razorpay.com/rize/blogs/?p=1097"},{"title":"LLP Registration Number in India — LLPIN Meaning, Format and How to Find It","url":"https://www.indiafilings.com/llp-registration/registration-number...[truncated]
```

<details>
<summary>💭 Thinking</summary>



</details>

**🔧 Tool: WebFetch**
```json
{
  "prompt": "List the CIN structure, every ownership code, every state code, verbatim.",
  "url": "https://taxguru.in/company-law/corporate-identity-number-cin-structure-cin.html"
}
```

**🔧 Tool: WebFetch**
```json
{
  "prompt": "List all state codes and ownership codes verbatim.",
  "url": "https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html"
}
```

**🔧 Tool: WebFetch**
```json
{
  "prompt": "CIN structure, state codes, ownership codes, industry code version, when CIN changes, caveats.",
  "url": "https://corpintel.io/guides/what-is-cin-corporate-identification-number"
}
```

**🔧 Tool: WebFetch**
```json
{
  "prompt": "LLPIN format, examples, FLLPIN, what it encodes.",
  "url": "https://www.incorpx.io/blog/llpin-llp-identification-number"
}
```

**📋 Tool Result (WebFetch):**
```
**CIN structure (21 characters):**
1. **First letter:** "tells whether company is listed or not" (L = listed, U = unlisted)
2. **Next five digits:** industry code of business
3. **Next two characters:** state of the registered office
4. **Next four digits:** year of incorporation
5. **Next three letters:** type of company
6. **Last six digits:** registration number

**Company type codes** (the page calls these "Type or nature of company," not ownership codes):
- PTC: Private company
- PLC: Publi...[truncated]
```

**📋 Tool Result (WebFetch):**
```
**LLPIN format:** Three letters, a hyphen, and four digits, such as AAA-1234 or ACB-5678. The Registrar's system assigns the numbers in sequence. Unlike a company's 21-character CIN, the LLPIN encodes nothing beyond a unique serial. It doesn't show the State, year, industry, or entity type, so it doesn't change when those facts do. The page notes it stays the same through name changes, office moves (including to another State), and partner changes.

**FLLPIN:** This is the Foreign LLP Identifica...[truncated]
```

**📋 Tool Result (WebFetch):**
```
**CIN structure (21 characters, six segments):**
1. **Listing status (1 char):** L = listed, U = unlisted.
2. **Industry (5 chars):** NIC activity code, based on what the company declared at incorporation.
3. **State (2 chars):** a state abbreviation. The page gives no full state-code table. "KA" appears only in the illustrative example.
4. **Incorporation year (4 chars).**
5. **Ownership type (3 chars):** PTC (private limited), PLC (public limited), OPC (one person company), NPL (Section 8 non-...[truncated]
```

**📋 Tool Result (WebFetch):**
```
The page doesn't have a list called "ownership codes." Its closest match is the company type codes, and GOI and SGC are the ones tied to ownership.

**State and UT codes (as listed on the page):**
- AN: Andaman and Nicobar Islands
- AP: Andhra Pradesh
- AR: Arunachal Pradesh
- AS: Assam
- BR: Bihar
- CH: Chandigarh
- CT: Chhattisgarh
- DN: Dadra and Nagar Haveli
- DD: Daman and Diu
- DL: Delhi (DC for ROC Delhi-II from 16 Feb 2026)
- GA: Goa
- GJ: Gujarat
- HR: Haryana
- HP: Himachal Pradesh
- J...[truncated]
```

<details>
<summary>💭 Thinking</summary>



</details>

**🔧 Tool: WebSearch**
```json
{
  "mode": "extended",
  "query": "MCA 2026 new Registrar of Companies ROC Delhi-II Mumbai-II Nagpur Pune Kolkata-II new CIN state code DC MR ME PN WR UW from 16 February 2026"
}
```

**🔧 Tool: WebSearch**
```json
{
  "mode": "standard",
  "query": "filesure.in CIN format new ROC codes 2026 company CIN example"
}
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "filesure.in CIN format new ROC codes 2026 company CIN example"

Links: [{"title":"CIN Number Format: How to Decode a CIN (With Example)","url":"https://www.ujjivansfb.bank.in/banking-blogs/banking-services/cin-number-format-decode-example"},{"title":"CIN number: meaning, format, and how to find it (2026 guide)","url":"https://myhq.in/blog/cin-number"},{"title":"cin number meaning format and state codes explained","url":"https://www.falconebiz.com/blogs/cin-number-m...[truncated]
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "MCA 2026 new Registrar of Companies ROC Delhi-II Mumbai-II Nagpur Pune Kolkata-II new CIN state code DC MR ME PN WR UW from 16 February 2026"

Links: [{"title":"How many companies were registered in India in October 2026? 17,622 new companies by state, type and industry - DEV Community","url":"https://dev.to/datadaemon/how-many-companies-were-registered-in-india-in-october-2026-17622-new-companies-by-state-type-2h9b"},{"title":"GitHub - areebaf29/cin-checker: Paste...[truncated]
```

<details>
<summary>💭 Thinking</summary>



</details>

**🔧 Tool: WebFetch**
```json
{
  "prompt": "All new ROCs in 2026, effective dates, and their CIN state codes, verbatim.",
  "url": "https://www.registercompanyinindia.com/insights/roc-jurisdiction-restructuring-2026"
}
```

**🔧 Tool: WebSearch**
```json
{
  "mode": "extended",
  "query": "company incorporated 2026 CIN \"DC2026PTC\" OR \"MR2026PTC\" OR \"PN2026PTC\" OR \"WR2026PTC\" new ROC code in CIN"
}
```

**🔧 Tool: WebFetch**
```json
{
  "prompt": "CIN structure and all codes.",
  "url": "https://en.wikipedia.org/wiki/Corporate_Identification_Number"
}
```

**📋 Tool Result (WebFetch):**
```
{"error_type":"ROBOTS_UNREACHABLE","source":"target","message":"This site's rules for automated access (robots.txt) could not be read, so the page was not fetched. Possible causes: the site had an error or did not answer in time, or the web address does not exist."}
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "company incorporated 2026 CIN "DC2026PTC" OR "MR2026PTC" OR "PN2026PTC" OR "WR2026PTC" new ROC code in CIN"

Links: [{"title":"DINE- CODE TECHNOLOGIES PRIVATE LIMITED - 2026 Company Profile - Tracxn","url":"https://tracxn.com/d/legal-entities/india/dine-code-technologies-private-limited/__DTVUxxPaDgkWfkplpNzt5SdENg6xSN-n4vMY1jATk_g"},{"title":"INCOMMON GLOBAL PRIVATE LIMITED","url":"https://www.indiafilings.com/search/incommon-global-private-limited-cin-U63999PN202...[truncated]
```

**📋 Tool Result (WebFetch):**
```
The page describes a 21-character alphanumeric Corporate Identification Number, issued by the Registrar of Companies under India's Ministry of Corporate Affairs. It has six sections:

1. Listing status
2. Industry code
3. State code
4. Year of incorporation
5. Ownership
6. Registration number

The page gives the example L01631KA2010PTC096843 but doesn't say which characters belong to which section or what each code value means. It doesn't list the full set of codes, so I can't provide them from ...[truncated]
```

<details>
<summary>💭 Thinking</summary>



</details>

**Deadline first:** your brief says submissions close **today, 29 December, at 11:59 pm India time**. Read this once, then we build.

## Lesson 1: What these numbers are

A **company** and an **LLP** (Limited Liability Partnership) are two kinds of registered business, both recorded by the Ministry of Corporate Affairs (MCA). A company has shareholders and directors. An LLP has partners.

- A company gets a **CIN**, which is 21 characters and describes the company.
- An LLP gets an **LLPIN**, which is only a serial number.

## Lesson 2: Reading a CIN

`L17110MH1973PLC019786` is the example in your brief (Reliance Industries).

| Position | Value | Meaning | Rule |
|---|---|---|---|
| 1 | `L` | Listed on a stock exchange | `L` or `U` |
| 2–6 | `17110` | Industry code (NIC) | 5 digits |
| 7–8 | `MH` | State or registrar of the registered office | known code |
| 9–12 | `1973` | Year of incorporation | 4 digits, not in the future |
| 13–15 | `PLC` | Company type | known code |
| 16–21 | `019786` | Registration number | 6 digits, keep leading zeros |

## Lesson 3: Company type codes

| Code | Meaning |
|---|---|
| `PLC` | Public limited company |
| `PTC` | Private limited company |
| `OPC` | One Person Company (a single shareholder) |
| `GOI` | Central government company |
| `SGC` | State government company |
| `NPL` | Non-profit (Section 8, formerly Section 25) |
| `FTC` | Private company, subsidiary of a foreign company |
| `FLC` | Sources disagree: "financial leasing company" or "public subsidiary of a foreign company" |
| `GAP` / `GAT` | Limited by guarantee, public / private |
| `ULL` / `ULT` | Unlimited liability, public / private |

## Lesson 4: State codes

**Usual codes:** AN, AP, AR, AS, BR, CH (Chandigarh), CT (Chhattisgarh), DD, DL, DN, GA, GJ, HP, HR, JH, JK, KA, KL, LD, MH, ML, MN, MP, MZ, NL, PB, PY, RJ, SK, TN, TR, WB

**Traps:**
- **Old and new spellings:** `OR`/`OD` (Odisha), `UR`/`UT` (Uttarakhand), `TG`/`TS` (Telangana). Ladakh appears as `LH`.
- **Registrar codes that aren't state names:** `PN` (Pune) and `TZ` (Coimbatore).
- **Newer registrar codes:** `DC` (Delhi), `MR` (Mumbai), `ME` (Nagpur), `UW` (Uttar Pradesh), `WR` (Kolkata).

A checker built from a textbook state list will wrongly reject real 2026 companies. I found listings with CINs containing `MR2026` and `PN2026`. The full list above comes from private websites, not an official MCA document.

## Lesson 5: LLPIN

The format is three letters, a hyphen and four digits: `AAA-1234`.

It tells you **nothing** about state or year. Your page should say "Not encoded in an LLPIN" and never guess. It can safely say "LLP" and "Unlisted", since LLPs can't list shares.

## Lesson 6: What practitioners know

1. **Valid format doesn't mean the company exists.** I know of no check digit, so a made-up CIN can pass. Label results "Format valid", not "Verified".
2. **Public isn't the same as listed.** `U…PLC` is a normal unlisted public company.
3. **Some combinations are suspicious,** such as `L` with `PTC` or `OPC`. I'd show a warning rather than reject it.
4. **A CIN can change,** for example when a company lists or moves its registered office to another state.
5. **Don't over-read the industry code.** It may be out of date.

## Lesson 7: Tricky inputs they may paste

- Lowercase letters or stray spaces
- Letter `O` typed for zero, or `I` for one
- 20 or 22 characters
- A year like `2099`
- An unknown state or type code
- `AAA1234` without the hyphen
- Blank lines, duplicates, commas, or thousands of rows

For each, say **what** is wrong and **where**: "Characters 9–12: year 2099 is in the future."

## Your viva question

What can you tell me about `U72200KA2014PTC075612`, and what **can't** you tell me? Answer in your own words. It's good practice for the video.

Then say **"build it"** and I'll make the page. Also save this chat as Markdown, because the brief requires every AI conversation, unedited.

Sources:
- [TaxGuru: CIN structure](https://taxguru.in/company-law/corporate-identity-number-cin-structure-cin.html)
- [Falcon eBiz: format and state codes](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html)
- [CorpIntel: CIN guide](https://corpintel.io/guides/what-is-cin-corporate-identification-number)
- [IncorpX: LLPIN](https://www.incorpx.io/blog/llpin-llp-identification-number)
- [IndiaFilings: an `MR2026` CIN](https://www.indiafilings.com/search/spti-private-limited-cin-U85499MR2026PTC473424)
- [IndiaFilings: a `PN2026` CIN](https://www.indiafilings.com/search/incommon-global-private-limited-cin-U63999PN2026PTC251509)

---

## 👤 Human

Is the CIN format officially documented by MCA? Find the relevant government documentation rather than relying on blogs.

---

## 🤖 Claude

**🔧 Tool: WebSearch**
```json
{
  "allowed_domains": [
    "mca.gov.in",
    "egazette.gov.in",
    "indiacode.nic.in",
    "pib.gov.in",
    "data.gov.in",
    "mospi.gov.in",
    "sebi.gov.in",
    "rbi.org.in"
  ],
  "mode": "extended",
  "query": "\"Corporate Identity Number\" 21 digit structure listing status industry code state code ownership official document"
}
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: ""Corporate Identity Number" 21 digit structure listing status industry code state code ownership official document"

Links: [{"title":"GOVERNMENT OF INDIA MINISTRY OF STATISTICS & PROGRAMME IMPLEMENTATION","url":"https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf"},{"title":"ASI Manual 2021-22","url":"https://mospi.gov.in/sites/default/files/publication_reports/ASI/ASI_Manual_2021-22.pdf"},{"title":"...[truncated]
```

**🔧 Tool: WebSearch**
```json
{
  "allowed_domains": [
    "mca.gov.in",
    "egazette.gov.in",
    "pib.gov.in",
    "indiacode.nic.in"
  ],
  "mode": "extended",
  "query": "MCA gazette notification 2026 establishment of new Registrar of Companies jurisdiction Delhi Mumbai Nagpur Kolkata Uttar Pradesh effective 16 February 2026"
}
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "MCA gazette notification 2026 establishment of new Registrar of Companies jurisdiction Delhi Mumbai Nagpur Kolkata Uttar Pradesh effective 16 February 2026"

Links: [{"title":"MCA to set up 03 new Regional Directorates (RDs) and 06 new Registrar of Companies (ROCs)","url":"https://www.pib.gov.in/PressReleasePage.aspx?PRID=2210213&reg=3&lang=1"},{"title":"HOME","url":"https://www.mca.gov.in/content/mca/global/en/home.html"},{"title":"Year-end review 2025: Ministry o...[truncated]
```

**🔧 Tool: WebSearch**
```json
{
  "allowed_domains": [
    "mca.gov.in",
    "egazette.gov.in",
    "indiacode.nic.in"
  ],
  "mode": "standard",
  "query": "Companies Act 2013 section 7(3) corporate identity number; section 12(3)(c) CIN; LLP Rules LLPIN definition"
}
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "Companies Act 2013 section 7(3) corporate identity number; section 12(3)(c) CIN; LLP Rules LLPIN definition"

Links: [{"title":"Ministry Of Corporate Affairs - run Servicer FAQ","url":"https://www.mca.gov.in/MinistryV2/runservicerfaq.html"},{"title":"1 [Published in the Gazette of India, Extraordinary Part II, section 3,","url":"https://www.mca.gov.in/Ministry/pdf/LLPRulesasnotified.pdf"},{"title":"1 THE COMPANIES ACT, 2013 __________________ ARRANGEMENT OF SECTION...[truncated]
```

<details>
<summary>💭 Thinking</summary>



</details>

**🔧 Tool: WebFetch**
```json
{
  "prompt": "Quote everything about CIN / Corporate Identification Number structure, state codes, ownership codes.",
  "url": "https://mospi.gov.in/sites/default/files/publication_reports/ASI/ASI_Manual_2021-22.pdf"
}
```

**🔧 Tool: WebFetch**
```json
{
  "prompt": "Quote everything about CIN structure.",
  "url": "https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf"
}
```

**🔧 Tool: WebFetch**
```json
{
  "prompt": "List new ROCs, jurisdictions, effective date; any mention of CIN codes.",
  "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2210213&reg=3&lang=1"
}
```

**🔧 Tool: WebFetch**
```json
{
  "prompt": "What is this notification? Any mention of ROC or CIN codes?",
  "url": "https://egazette.gov.in/WriteReadData/2026/278961.pdf"
}
```

**🔧 Tool: WebFetch**
```json
{
  "prompt": "What do the rules say about LLPIN / LLP identification number and its format?",
  "url": "https://www.mca.gov.in/Ministry/pdf/LLPRulesasnotified.pdf"
}
```

**📋 Tool Result (WebFetch):**
```
Not fetched: https://www.mca.gov.in/Ministry/pdf/LLPRulesasnotified.pdf failed at its site (client_error), and nothing of the page was retrieved.
```

**🔧 Tool: WebFetch**
```json
{
  "prompt": "Quote section 7(3) and section 12(3)(c) about corporate identity number.",
  "url": "https://www.mca.gov.in/content/dam/mca/pdf/CompaniesAct2013.pdf"
}
```

**📋 Tool Result (WebFetch):**
```
Not fetched: https://www.mca.gov.in/content/dam/mca/pdf/CompaniesAct2013.pdf failed at its site (client_error), and nothing of the page was retrieved.
```

**📋 Tool Result (WebFetch):**
```
This is a Ministry of Corporate Affairs notification (G.S.R. 1068(E), dated 16 December 2026) titled the Companies (Indian Accounting Standards) Second Amendment Rules, 2026. It amends the Companies (Indian Accounting Standards) Rules, 2015, issued under Section 133 of the Companies Act, 2013 after consulting the National Financial Reporting Authority. It takes effect on 1 April 2027.

The main changes concern the new Ind AS 118, "Presentation and Disclosure in Financial Statements," which repla...[truncated]
```

**📋 Tool Result (WebFetch):**
```
The page describes the Corporate Identity Number (CIN) in paragraph 9.3 of the Part I instructions. It is a 21-character alphanumeric code issued by the Ministry of Corporate Affairs when a unit is registered under the Companies Act. If no CIN exists, the filer must report why.

**Structure (in order):**
1. **Listing status (1 character):** "L" if the company is listed, "U" if it is not.
2. **Industry code (5 digits):** based on NIC-2004.
3. **State code (2 characters):** for example, "MH" for M...[truncated]
```

**📋 Tool Result (WebFetch):**
```
**New ROCs and jurisdictions** (effective 16 February 2026):

1. **RoC (NCT of Delhi-I)**, Delhi: South, Southwest, New Delhi, Southeast, and East Delhi districts.
2. **RoC (NCT of Delhi-II)**, Delhi: Central, West, North, Northwest, Northeast Delhi, and Shahdara.
3. **RoC (Haryana)**, Chandigarh: all districts of Haryana.
4. **RoC, Noida**: 17 westernmost districts of Uttar Pradesh, carved out of the Kanpur RoC.
5. **RoC, Mumbai-II**, Navi Mumbai: Aurangabad, Dhule, Jalgaon, Nandurbar, Nashik, ...[truncated]
```

**📋 Tool Result (WebFetch):**
```
**CIN structure (Section 3.3.3, Block B, item 3):**
- The CIN is a 21-digit alphanumeric code issued by the Ministry of Corporate Affairs when a unit is registered under the Companies Act. If it isn't available, the return should state why. The page says "CIN, a 21 digit alphanumeric code, provided by the M/o Corporate Affairs."
- The parts are:
  - **1st digit:** listing status. "L" means listed, "U" means not listed.
  - **Next 5 digits:** industry code, based on NIC-2004.
  - **Next 2 digits:...[truncated]
```

<details>
<summary>💭 Thinking</summary>



</details>

**🔧 Tool: WebFetch**
```json
{
  "prompt": "Any description of CIN structure, LLPIN format, or state codes? Quote it.",
  "url": "https://www.mca.gov.in/content/dam/mca/documents/inductionmaterial.pdf"
}
```

**📋 Tool Result (WebFetch):**
```
Not fetched: https://www.mca.gov.in/content/dam/mca/documents/inductionmaterial.pdf failed at its site (client_error), and nothing of the page was retrieved.
```

**🔧 Tool: WebSearch**
```json
{
  "mode": "extended",
  "query": "MCA \"CIN\" allotted new Registrar of Companies state code notification 2026 \"Companies (Registration Offices and Fees) Amendment Rules\" existing CIN shall continue"
}
```

**🔧 Tool: WebSearch**
```json
{
  "mode": "standard",
  "query": "Companies Act 2013 \"Corporate Identity Number\" section 7(3) \"allot to the company a corporate identity number\" India Code"
}
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "MCA "CIN" allotted new Registrar of Companies state code notification 2026 "Companies (Registration Offices and Fees) Amendment Rules" existing CIN shall continue"

Links: [{"title":"MCA Amends Companies Registration Offices & Fees Rules: Revises DIR-3 KYC Filing Fees [Read Order]","url":"https://www.taxscan.in/top-stories/mca-amends-companies-registration-offices-fees-rules-revises-dir-3-kyc-filing-fees-read-order-1445261"},{"title":"Companies (Registration Office...[truncated]
```

**🔧 Tool: WebSearch**
```json
{
  "mode": "standard",
  "query": "LLP Act rules \"LLPIN\" \"Limited Liability Partnership Identification Number\" means official definition mca.gov.in"
}
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "Companies Act 2013 "Corporate Identity Number" section 7(3) "allot to the company a corporate identity number" India Code"

Links: [{"title":"Legal Document View","url":"https://future.indiankanoon.org/doc/172526281/"},{"title":"faolex.fao.org","url":"https://faolex.fao.org/docs/pdf/IND214525.pdf"},{"title":"cin corporate identification number","url":"https://cleartax.in/s/cin-corporate-identification-number"},{"title":"Corporate Identification Number","url":"https...[truncated]
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "LLP Act rules "LLPIN" "Limited Liability Partnership Identification Number" means official definition mca.gov.in"

Links: [{"title":"navimumbai.icai.org","url":"https://navimumbai.icai.org/detail/11615.aspx"},{"title":"www.mca.gov.in","url":"https://www.mca.gov.in/mca/html/mcav2_en/home/actsandrules/limitedliabilitypartnershipact/llpact.html"},{"title":"What Is an LLP Identification Number (LLPIN)?","url":"https://razorpay.com/rize/blogs/what-is-llpin-meaning-impor...[truncated]
```

<details>
<summary>💭 Thinking</summary>



</details>

**🔧 Tool: WebFetch**
```json
{
  "prompt": "Quote section 7(3) and section 12(3)(c) of the Companies Act 2013.",
  "url": "https://faolex.fao.org/docs/pdf/IND214525.pdf"
}
```

**🔧 Tool: WebFetch**
```json
{
  "prompt": "What does it say about LLPIN, its format, FLLPIN?",
  "url": "https://www.mca.gov.in:443/content/dam/mca-aem-forms/instructionkits/Instruction%20Kit_Form%20FiLLiP.pdf"
}
```

**🔧 Tool: WebFetch**
```json
{
  "offset": 100000,
  "prompt": "Is there an annexure listing CIN state codes or ownership codes? Quote it.",
  "url": "https://mospi.gov.in/sites/default/files/publication_reports/ASI/ASI_Manual_2021-22.pdf"
}
```

**📋 Tool Result (WebFetch):**
```
**Section 7(3):** Once the certificate of incorporation is issued, the Registrar must allot the company "a corporate identity number," which is a distinct identity for the company and is also included in the certificate. This is paraphrased from the page.

**Section 12(3)(c):** The page cuts off at section 12(2), so I can't quote or summarize 12(3)(c). You would need the full text of the Act to check it.

[WebFetch note: the answer above covers characters 0 to 100000 of this page's 500000 charac...[truncated]
```

**📋 Tool Result (WebFetch):**
```
The page mentions LLPIN only briefly. It says that once the webform is processed and found complete, "an LLP is registered, PAN/TAN and LLPIN is allocated." It also says the Certificate of Incorporation or Registration on Conversion will be emailed "mentioning the LLPIN of the LLP."

The page says nothing about the LLPIN's format. It also doesn't mention "FLLPIN."

[WebFetch note: retrieved_at: unknown (stored copy)]
```

**📋 Tool Result (WebFetch):**
```
No. The visible text covers Annexure I (notice forms and Collection of Statistics Act extracts), Annexure II (ASI frame), and part of Annexure III (sampling design), and none of these list CIN state codes or ownership codes. The text is cut off mid-Annexure III, so a later annexure could still contain them, but I can't see that part.

[WebFetch note: the answer above covers characters 100000 to 200000 of this page's 354647 characters. Next offset: 200000.]
```

<details>
<summary>💭 Thinking</summary>



</details>

**🔧 Tool: WebFetch**
```json
{
  "offset": 200000,
  "prompt": "Is there any list of CIN state codes or ownership codes? Quote it.",
  "url": "https://mospi.gov.in/sites/default/files/publication_reports/ASI/ASI_Manual_2021-22.pdf"
}
```

**📋 Tool Result (WebFetch):**
```
No. This part of the page doesn't include a list of CIN state codes or ownership codes. Block B asks for "Type of organisation (code)" and a "Corporate Identification Number (CIN)" but doesn't define the codes. The page is also truncated, so a list could appear in the omitted portion.

[WebFetch note: the answer above covers characters 200000 to 300000 of this page's 354647 characters. Next offset: 300000.]
```

<details>
<summary>💭 Thinking</summary>



</details>

I've found government sources for the CIN structure and am writing up what they do and don't cover.

<details>
<summary>💭 Thinking</summary>



</details>

**Only partly.** Government documents do describe the structure, but the ones I found are from the statistics ministry (MoSPI), not the Ministry of Corporate Affairs (MCA).

| What | Government source | What it supports |
|---|---|---|
| CIN structure | [MoSPI survey instructions](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf) and [ASI Manual 2021-22](https://mospi.gov.in/sites/default/files/publication_reports/ASI/ASI_Manual_2021-22.pdf) | All six parts, 21 characters, `L`/`U`, industry code based on NIC-2004, and 11 company type codes |
| CIN's legal basis | [Companies Act 2013, section 7(3)](https://faolex.fao.org/docs/pdf/IND214525.pdf) (copy hosted by the UN's FAO) | The Registrar must allot a corporate identity number. I saw no format there |
| LLPIN | [MCA's LLP incorporation form instructions](https://www.mca.gov.in:443/content/dam/mca-aem-forms/instructionkits/Instruction%20Kit_Form%20FiLLiP.pdf) | An LLPIN is allotted at registration. No format given |
| New registrar offices | [Government press release (PIB)](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2210213&reg=3&lang=1) | New offices from 16 February 2026. No CIN codes given |

I found **no MCA document that sets out the CIN format**. That doesn't prove none exists, because several MCA files failed to open.

**Corrections to my lesson**
- **`FLC` and `FTC`:** MoSPI defines them as a **public** and a **private** limited foreign company incorporated in India. Use that wording, not "financial leasing" or "subsidiary".
- **`OPC`:** it isn't in MoSPI's list. My inference is that the list predates One Person Companies, so keep `OPC` but note that it rests on non-government sources.

**Still not officially confirmed**
- **State codes:** MoSPI gives only `MH` as an example. My full list comes from private websites.
- **New registrar codes** (`DC`, `MR`, `ME`, `UW`, `WR`): the press release confirms new offices, not these letters. It also names new Haryana and Noida offices, whose CIN codes I haven't established.
- **LLPIN format** (`AAA-1234`): your brief gives this example, and private sites describe the pattern.

**What this means for your page**
If a state code is unfamiliar but everything else is correct, show **"Unrecognised state code, please check"** rather than "Invalid". Our list may be incomplete, and wrongly rejecting a real company is a serious mistake for a CA or lawyer.

This is also a good point for your video: you asked for official sources, and it changed two definitions.

With the deadline tonight, I suggest we build now. Say **"build it"**.

---

## 👤 Human

What is the difference between a CIN being structurally valid and a company being officially registered?

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

**Structurally valid** means the number follows the pattern. **Officially registered** means the government's records actually contain a company with that number.

| | Structurally valid | Officially registered |
|---|---|---|
| Question it answers | "Is this written correctly?" | "Does this company exist?" |
| How you check | Apply rules to the text | Look it up in the MCA records |
| Needs a database? | No | Yes |
| What your page can do | Yes | No, unless you connect it to real data |

It's like a phone number: ten digits can be correctly formed, yet belong to nobody.

**Example**
`L17110MH1973PLC019786` is your brief's example and passes every format rule. Change the last digit to get `L17110MH1973PLC019787`, and it **still passes**. The format can't tell you whether that second number was ever issued, or to whom.

So a number can be:

- **Well formed but never issued**, by invention or a typing slip.
- **Well formed and wrong for this purpose**, because it belongs to a different company.
- **Registered but no longer operating**, for example struck off. The CIN alone doesn't show current status.
- **Out of date**, because the company has since been given a new CIN.

Even the decoded details are only what the number *says*. Someone who types `MH` and `1973` into a fake CIN will get "Maharashtra, 1973" back.

**What this means for your page**
- Say **"Format valid"**, never just "Valid" or "Verified".
- Add one plain line near the results: *"This checks how the number is written. It doesn't confirm that the company exists. Check the official record."*
- For each valid row, you could offer a way to look it up on FileSure or the MCA site.

This matters because a lawyer who reads "Valid" might assume the company is genuine. In the interview, you could put it this way: **"My tool reads the number. It doesn't verify the company."**

---

## 👤 Human

Can you research the complete list of state and Registrar of Companies codes used in CINs, including legacy codes?
Copy question

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll look for official lists first, then check the newer codes against real CINs.

**🔧 Tool: WebSearch**
```json
{
  "allowed_domains": [
    "gov.in",
    "nic.in"
  ],
  "mode": "extended",
  "query": "CIN state code list annexure Registrar of Companies codes official \"TZ\" \"PN\" \"UR\" \"CT\" \"OR\" company master data"
}
```

**🔧 Tool: WebSearch**
```json
{
  "mode": "extended",
  "query": "2026 private limited CIN new ROC Noida ROC Haryana ROC Nagpur ROC Kolkata-II ROC Delhi-II state code in CIN UW ME WR DC HR"
}
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "CIN state code list annexure Registrar of Companies codes official "TZ" "PN" "UR" "CT" "OR" company master data"

Links: [{"title":"CIN","url":"https://master-dpiit.digifootprint.gov.in/static/uploads/2025/07/f3bbc50c841d5f4f824d38b709f93ec0.pdf"},{"title":"CIN","url":"https://master-dpiit.digifootprint.gov.in/static/uploads/2025/07/4394432106f02b57cc273baeda7fea81.pdf"},{"title":"MasterCodes - nic.einvoice.web","url":"https://einvoice1.gst.gov.in/Others/MasterCode...[truncated]
```

**🔧 Tool: WebSearch**
```json
{
  "mode": "standard",
  "query": "github india CIN state codes list ROC codes legacy TG TS OR OD UR UK CT CG LH all codes dataset company master data"
}
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "2026 private limited CIN new ROC Noida ROC Haryana ROC Nagpur ROC Kolkata-II ROC Delhi-II state code in CIN UW ME WR DC HR"

Links: [{"title":"GitHub - anandkr30-glitch/cin-llpin-checker: Client-side Indian CIN & LLPIN format checker and decoder built for CAs, lawyers, and business owners. Paste bulk identifiers to validate syntax, decode state/RoC, year, listing status, and company type with exact error pinpointing. · GitHub","url":"https://github.com/anandkr30-gl...[truncated]
```

**🔧 Tool: WebFetch**
```json
{
  "prompt": "List all CIN state codes and ROC codes, legacy codes, and caveats.",
  "url": "https://corpintel.io/blog/state-code-in-cin-vs-operating-location"
}
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "github india CIN state codes list ROC codes legacy TG TS OR OD UR UK CT CG LH all codes dataset company master data"

Links: [{"title":"data for india","url":"https://github.com/iaseth/data-for-india"},{"title":"cin number meaning format and state codes explained","url":"https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html"},{"title":"Indian Flag","url":"https://aikosh.indiaai.gov.in/home/datasets/details/company_master_data.htm...[truncated]
```

**📋 Tool Result (WebFetch):**
```
The page doesn't list CIN state codes, ROC codes, or legacy codes. It only explains that a CIN has a state segment, and that this segment can change after a jurisdiction transfer, so it shouldn't be treated as a fixed incorporation-state field.

The page does give these caveats:

- **Registered office vs. operations:** The registered office is a legal correspondence location. Trading locations, factories, branches, and customer markets are different things, and a company can operate in several s...[truncated]
```

<details>
<summary>💭 Thinking</summary>



</details>

**🔧 Tool: WebFetch**
```json
{
  "prompt": "List each distinct CIN state code (characters 7-8) seen, with the ROC name and one example CIN.",
  "url": "https://www.mca.gov.in/bin/dms/getdocument?mds=NGeIyvcqnqZXLhcZZl51hA%3D%3D&type=open"
}
```

**📋 Tool Result (WebFetch):**
```
Not fetched: https://www.mca.gov.in/bin/dms/getdocument?mds=NGeIyvcqnqZXLhcZZl51hA%3D%3D&type=open failed at its site (client_error), and nothing of the page was retrieved.
```

**🔧 Tool: WebFetch**
```json
{
  "prompt": "List each distinct CIN state code (characters 7-8) seen, with one example CIN.",
  "url": "https://www.mca.gov.in/Ministry/pdf/List%20of%20Companies-2013.pdf"
}
```

**📋 Tool Result (WebFetch):**
```
Not fetched: https://www.mca.gov.in/Ministry/pdf/List%20of%20Companies-2013.pdf failed at its site (client_error), and nothing of the page was retrieved.
```

**🔧 Tool: WebFetch**
```json
{
  "prompt": "For each new ROC, what CIN code is used? Does existing CIN change? Official notification numbers.",
  "url": "https://protax.co.in/guide/new-roc-jurisdictions-2026-company-llp-mapping"
}
```

**🔧 Tool: WebFetch**
```json
{
  "prompt": "Are CIN state codes or ROC names listed?",
  "url": "https://www.data.gov.in/resource/registrars-companies-roc-wise-company-master-data"
}
```

**🔧 Tool: WebSearch**
```json
{
  "mode": "extended",
  "query": "\"2026PTC\" private limited CIN \"DC2026\" OR \"UW2026\" OR \"ME2026\" OR \"WR2026\" OR \"HR2026\" company incorporated Noida Nagpur Kolkata"
}
```

**📋 Tool Result (WebFetch):**
```
No. The page lists the fields (CORPORATE_IDENTIFICATION_NUMBER, DATE_OF_REGISTRATION, COMPANY_NAME, COMPANY_STATUS, COMPANY_CLASS, and others) and mentions "Registered State" and "Registrar of Companies" as data included, but it gives no CIN state codes and no list of ROC names.

[WebFetch note: retrieved_at: unknown (stored copy)]
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: ""2026PTC" private limited CIN "DC2026" OR "UW2026" OR "ME2026" OR "WR2026" OR "HR2026" company incorporated Noida Nagpur Kolkata"

Links: [{"title":"SITAC DC PRIVATE LIMITED - 2026 Company Profile - Tracxn","url":"https://tracxn.com/d/legal-entities/india/sitac-dc-private-limited/__ACTloZeyTMgZTUbBGD_mlRxMQo5k23N772nD7wa983M"},{"title":"SYNCOCEPT PRIVATE LIMITED - 2026 Company Profile - Tracxn","url":"https://tracxn.com/d/legal-entities/india/syncocept-private-limi...[truncated]
```

**📋 Tool Result (WebFetch):**
```
**New ROCs:** ROC Gurugram (Haryana) and ROC Nagpur (Vidarbha, Maharashtra).

**CIN codes:** The page does not give a separate CIN code for each ROC. The CIN's state code is what changes:
- **ROC Gurugram:** Haryana entities' state code changes from DL to HR. The page's example is U72200DL2020PTC123456 becoming U72200HR2020PTC123456.
- **ROC Nagpur:** The state code stays MH. Only the ROC shown in MCA master data changes.

**Do existing CINs change?** Only for Haryana companies, where DL becomes...[truncated]
```

<details>
<summary>💭 Thinking</summary>



</details>

**🔧 Tool: WebSearch**
```json
{
  "mode": "extended",
  "query": "filesure.in company private limited CIN DC2026PTC Delhi 2026"
}
```

**🔧 Tool: WebSearch**
```json
{
  "mode": "extended",
  "query": "filesure.in company private limited CIN UW2026PTC Noida 2026"
}
```

**🔧 Tool: WebSearch**
```json
{
  "mode": "extended",
  "query": "company private limited CIN HR2026PTC Haryana incorporated 2026; CIN \"LH2026\" OR \"TS2026\" OR \"CG2026\" OR \"UK2026\""
}
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "filesure.in company private limited CIN DC2026PTC Delhi 2026"

Links: [{"title":"Filesure India Financials","url":"https://www.tofler.in/filesure-india-private-limited/company/U62013MH2023PTC411571"},{"title":"Filesure India Private Limited - Company Profile","url":"https://www.thecompanycheck.com/company/filesure-india-private-limited/U62013MH2023PTC411571"},{"title":"Sitac Dc Infra Private Limited — Private company in New Delhi, 3 directors","url":"https://www.fi...[truncated]
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "filesure.in company private limited CIN UW2026PTC Noida 2026"

Links: [{"title":"Manthrix Industries Private Limited — Private company in Noida","url":"https://www.filesure.in/company/manthrix-industries-private-limited/U62011UW2026PTC254001"},{"title":"Mvw Estates Private Limited — Private company in Noida, 2 directors","url":"https://www.filesure.in/company/mvw-estates-private-limited/U68200UW2026PTC250724"},{"title":"Dssr Enterprises Private Limited — Private co...[truncated]
```

**📋 Tool Result (WebSearch):**
```
Web search results for query: "company private limited CIN HR2026PTC Haryana incorporated 2026; CIN "LH2026" OR "TS2026" OR "CG2026" OR "UK2026""

Links: [{"title":"HARVI INNOVATIONS PRIVATE LIMITED HAVING CIN U62010TS2026PTC225425 IS 1 MONTHS & 2 DAYS OLD PRIVATE COMPANY at Falcon Ebiz","url":"https://www.falconebiz.com/company/HARVI-INNOVATIONS-PRIVATE-LIMITED-U62010TS2026PTC225425"},{"title":"HYNERA ENERGY PRIVATE LIMITED HAVING CIN U35106TS2026PTC212713 IS 9 MONTHS & 18 DAYS OLD PRIVATE COMP...[truncated]
```

<details>
<summary>💭 Thinking</summary>



</details>

I can't promise a complete list, because I found **no official MCA list of these codes**. This is the best one I can put together, sorted by how much to trust it.

## Newer registrar codes (most important to get right)

| Code | Meaning | CINs seen on |
|---|---|---|
| `DC` | Delhi, second registrar (Delhi-II) | FileSure |
| `UW` | Uttar Pradesh, Noida registrar | FileSure |
| `WR` | West Bengal, Kolkata-II | FileSure, Falcon eBiz |
| `MR` | Maharashtra, Mumbai-II | IndiaFilings |
| `ME` | Maharashtra, Nagpur | Falcon eBiz |

All five appear in 2026 CINs. FileSure's own pages show `DC2026`, `UW2026` and `WR2026`, so **rejecting these would fail on the reviewers' own data**.

## Registrar codes that aren't state names
`PN` (Pune, Maharashtra) and `TZ` (Coimbatore, Tamil Nadu).

## State and union territory codes

`AN` Andaman & Nicobar · `AP` Andhra Pradesh · `AR` Arunachal · `AS` Assam · `BR` Bihar · `CH` Chandigarh · `CT` Chhattisgarh · `DL` Delhi · `GA` Goa · `GJ` Gujarat · `HP` Himachal · `HR` Haryana · `JH` Jharkhand · `JK` Jammu & Kashmir · `KA` Karnataka · `KL` Kerala · `LD` Lakshadweep · `MH` Maharashtra · `ML` Meghalaya · `MN` Manipur · `MP` Madhya Pradesh · `MZ` Mizoram · `NL` Nagaland · `PB` Punjab · `PY` Puducherry · `RJ` Rajasthan · `SK` Sikkim · `TN` Tamil Nadu · `TR` Tripura · `TS` Telangana · `UP` Uttar Pradesh · `WB` West Bengal

## Older codes and alternative spellings

| Accept | Meaning |
|---|---|
| `OR`, `OD` | Odisha |
| `UR`, `UT` | Uttarakhand |
| `TG` (as well as `TS`) | Telangana |
| `DN` | Dadra & Nagar Haveli |
| `DD` | Daman & Diu |
| `LH` | Ladakh |

The state list and older codes rest mainly on one private website (Falcon eBiz). I haven't checked each against a real CIN.

## How to use this in your page
- **Known code:** show the state, plus the registrar where it matters, such as "Maharashtra (Pune registrar)".
- **Unknown code:** show "Unrecognised code, please check", not "Invalid".
- **Keep the codes in one separate list,** so a new one can be added in one line. That's a good architecture point for your video, and an easy change to make in the live round.

The deadline is tonight, and you still need time to publish the page and record the video. Say **"build it"** now.

Sources:
- [PIB: new registrar offices](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2210213&reg=3&lang=1)
- [Falcon eBiz: state codes](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html)
- [FileSure: a `DC2026` company](https://www.filesure.in/company/bayworks-ai-private-limited/U62091DC2026PTC475864)
- [FileSure: a `UW2026` company](https://www.filesure.in/company/libzora-private-limited/U47912UW2026PTC261801)
- [FileSure: a `WR2026` company](https://www.filesure.in/company/nd-enterprises-private-limited/U13999WR2026PTC293039)
- [IndiaFilings: an `MR2026` company](https://www.indiafilings.com/search/spti-private-limited-cin-U85499MR2026PTC473424)
- [IndiaFilings: a `PN2026` company](https://www.indiafilings.com/search/incommon-global-private-limited-cin-U63999PN2026PTC251509)
- [Falcon eBiz: an `ME2026` company](https://www.falconebiz.com/company/TICKETWAY-PRIVATE-LIMITED-U90009ME2026PTC477852)

---

## 👤 Human

What edge cases could cause a valid CIN to be incorrectly rejected?

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

Most false rejections come from a checker being **stricter than reality**, or from not cleaning up pasted text.

## Rules that are too strict

| Edge case | Wrong assumption | Better behaviour |
|---|---|---|
| `DC`, `UW`, `WR`, `MR`, `ME`, `PN`, `TZ` | "Characters 7–8 must be a state" | Accept registrar codes |
| `OR`, `UR`, `TG`, `DD`, `DN` | "Only current state codes exist" | Accept older codes |
| A code missing from our list | "Our list is complete" | Warn, don't reject |
| `1890` or another very old year | "No company is older than 1956" | Allow old years |
| A company incorporated this year | The latest year is hard-coded as 2025 | Compare with today's date in India |
| `00000` as the industry code (worth allowing for) | "Industry code must be a real NIC code" | Only require 5 digits |
| `L` with `PTC` | "A private company can't be listed" | Warn about the unusual mix |
| `GOI`, `SGC`, `NPL`, `GAP`, `ULT` and others | "Only `PLC` and `PTC` exist" | Accept all known types |

## Messy but genuine input

| What gets pasted | Fix |
|---|---|
| `l17110mh1973plc019786` | Convert to capitals |
| Leading spaces, tabs, or invisible characters from Excel or PDF | Strip them |
| `L17110 MH 1973 PLC 019786` or with hyphens | Remove separators, then check |
| `CIN: L17110…` or `1. L17110…` | Remove the label or list number |
| Quotes or a trailing comma or full stop | Trim them |
| Several on one line | Split them, or say "one per line" |

Always **show what you changed**, for example "Removed spaces". Cleaning an LLPIN also needs care: keep its hyphen, and accept the long dashes that Word inserts.

## One thing not to "fix"
If someone types the letter `O` instead of zero, **don't silently correct it**. Say: "Character 16 is the letter O. Did you mean zero?" A silent guess could point to a different company.

## Test these
1. `L17110MH1973PLC019786`: passes.
2. The same in lowercase with spaces: passes, with a note.
3. `U62091DC2026PTC475864`: passes.
4. The first number with an invented state code `XX`: warning, not invalid.
5. The first number with year `2099`: rejected, with the reason.

A good principle to say in your video: **"Reject only what is definitely wrong. Warn about what is merely unfamiliar."**

The page doesn't exist yet and your deadline is tonight. Shall I build it now with these five as its tests?

---

## 👤 Human

Should lowercase input, spaces and hyphens be normalised or rejected? Explain the trade-offs.

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

**Normalise them, and say that you did.** These changes alter how a number looks, not which number it is.

| | Normalise | Reject |
|---|---|---|
| For the user | Paste and go | Must clean the list by hand |
| Main risk | Hides messy data, or misreads badly broken input | Real numbers look invalid |
| Best for | A lookup tool for people pasting from emails, PDFs and Excel | A form that stores records and demands an exact format |

Your page is a lookup tool, so normalising suits it. Treat each kind of change differently:

| Input | What to do | Why |
|---|---|---|
| Lowercase | Convert, no warning needed | Case doesn't change the number |
| Spaces at the start or end | Trim silently | Almost always from copying |
| Spaces inside | Remove and show a note | Usually harmless, but could signal a bad paste |
| Hyphens inside a CIN | Remove and show a note | The 21-character form has none |
| `AAA1234` (LLPIN without hyphen) | Add it and show a note | The meaning is still clear |
| Letter `O` for zero, `I` for one | **Don't correct.** Explain and suggest | That changes the content |
| A missing or extra character | **Reject** | You can't know which one is wrong |

**The catch:** removing spaces can join two numbers into one long string. If a line is far too long, check whether it holds two identifiers and say "Put each number on its own line."

**Always show both versions:** the cleaned number as the result, and the original underneath when they differ:

> `L17110MH1973PLC019786`
> You entered `l17110 mh 1973 plc 019786`. Spaces removed.

This lets a CA or lawyer confirm you read it correctly, and copy the clean version into their own documents.

**What to say in the video:** "I fix formatting, but I never guess content."

---

## 👤 Human

Should CIN parsing, LLPIN parsing and validation be separate functions?

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

**Yes.** CINs and LLPINs have different rules, and reading a number is a different job from judging it.

```
pasted text
   ↓ clean        capitals, spaces, hyphens (keep a note of changes)
   ↓ identify     CIN, LLPIN or unrecognised
   ├─ parseCIN    cut into six parts  → validateCIN
   └─ parseLLPIN  letters and number  → validateLLPIN
   ↓ describe     codes → plain words
   ↓ display      table or cards
```

| Piece | Its one job | Example |
|---|---|---|
| **Clean** | Tidy the text | `aaa 1234` → `AAA-1234` |
| **Parse** | Split it, without judging | state = `XX` |
| **Validate** | List what's wrong or unusual | "`XX` is an unrecognised code" |
| **Describe** | Look up meanings | `MH` → Maharashtra |
| **Display** | Show the result | colours, wording, layout |

**Why it helps**
- You can fix LLPIN rules without risking CIN rules.
- You can test the logic without opening the page.
- A new registrar code means adding one line to the code list.
- Changing the design can't break the checking.
- In the live round, you'll know where to make a change.

**Two details that matter**
- **Return every problem, not just the first.** For example: `{ type: "CIN", parts: {…}, errors: […], warnings: […] }`.
- **Don't cut up a CIN of the wrong length.** Every position would be shifted, so report "20 characters, expected 21" and stop there.

**Don't overdo it.** You don't need classes, a framework or a server. For one page, a few small functions are enough: a file for the codes, one for the logic and one for the display. All checking can happen in the browser, so the pasted list never has to leave the user's device.

**For the video**, trace one line: *"`l17110mh1973plc019786` is cleaned, recognised as a CIN, split, checked, translated into words and shown."* That answers the brief's "how the parts connect".

We've covered enough to build, and today is the deadline. Say **"build it"** and I'll write it this way, with tests.

---

## 👤 Human

What are the advantages and disadvantages of implementing this without a backend?

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

For this task, **no backend is the better choice**. Everything needed to decode a number is already in the number and your code list.

| Advantages | Disadvantages |
|---|---|
| **Private:** the pasted list can stay on the user's device | **Can't confirm a company exists** |
| **Fast:** results appear without waiting on a server | **No company details,** such as name, status or directors |
| **Free and simple to host** on GitHub Pages | **Code updates need a redeploy** when a new registrar code appears |
| **Less to break:** no server, database or secret keys | **Logic is visible** to anyone (no real problem here) |
| **Easy to explain** in your video and live round | **No shared history or usage records** |
| **Can keep working offline** once loaded, if nothing is fetched later | **Very large lists** can freeze the page on slower phones |

**Handling large lists**
- Set a clear limit, such as 5,000 lines, and say so if it's exceeded. That number is a suggestion, so test it on a phone.
- Show results in pages rather than drawing thousands of rows at once.

**Be careful with the privacy claim.** Say "Your list is checked in your browser and isn't uploaded" only if that's true. If you add analytics or other outside scripts, check what they send.

**When you would need a backend**
If filesure.in wanted to show the company name and current status beside each CIN, the page would have to query FileSure's records. That normally needs a server, to protect access keys and limit misuse. Your parsing code could stay as it is, with the lookup added after validation.

**What to say in the video**
> "I chose no backend because the task is reading the number, not verifying the company. The trade-off is that I can't say it exists. The next step would be a lookup against FileSure's records."

That is a decision, the thing you gave up, and what comes next, which is what the brief asks you to explain.

Now let's build it. Say **"build it"**; publishing and recording still have to happen before 11:59 pm India time.

---

## 👤 Human

How can I make batch validation efficient for thousands of identifiers?

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

Checking the numbers is the cheap part. **Drawing thousands of results on screen** is what usually makes a page freeze.

| Priority | Do this | Why |
|---|---|---|
| 1 | Show 50 or 100 results per page | The browser draws only what's visible |
| 2 | Build the visible rows once, then insert them together | Fewer screen updates |
| 3 | Check on a button press, not on every keystroke | Avoids rechecking 5,000 lines as someone types |
| 4 | Create the code lists and patterns once | No repeated setup for each line |
| 5 | Check each identifier once and reuse duplicates | Helps repetitive lists |

**The core loop** is one pass through the list:

```js
const seen = new Map();
const results = lines.map((line) => {
  const id = clean(line);
  if (!seen.has(id)) seen.set(id, check(id));
  return { input: line, ...seen.get(id) };
});
```

Keep each person's original text outside the saved result, because two differently typed lines can clean to the same number.

**For very large lists**
If testing shows the page stalls, process in chunks of about 500 and show progress, or move the checking to a **Web Worker** (a background thread). I wouldn't add either until a test shows the need.

**Make thousands of results useful**
- A summary: *4,812 format valid · 143 invalid · 45 warnings*
- Filters for **Invalid** and **Warnings**, so nobody hunts through pages
- A line number on every result, to find it in the original list
- **Export CSV** and **Copy results** that include *all* rows, not only the visible page
- Protection in the CSV export against pasted text that begins with `=`, `+`, `-` or `@`, which spreadsheets may run as a formula

**How to check it:** paste 10, 1,000 and 10,000 lines, on a laptop and a phone. Time each and note where it slows. Quote only numbers you measured.

**For today**, I'd do pagination, the summary, the filters and CSV export, and skip the Web Worker. Say **"build it"** and I'll include a test with thousands of lines.

---

## 👤 Human

Give me 20 tricky sample inputs to test my checker and explain the expected output for each.

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

**Paste this block** (line numbers match the table):

```
L17110MH1973PLC019786
l17110 mh 1973 plc 019786
  L17110-MH-1973-PLC-019786,
U62091DC2026PTC475864
U47912UW2026PTC261801
U63999PN2026PTC251509
U72200KA2014PTC075612
U72200XX2014PTC075612
U72200KA2099PTC075612
U72200KA2014PXC075612
X72200KA2014PTC075612
L72200KA2014PTC075612
U72200KA2014PTC07561
U72200KA2014PTC0756123
U722O0KA2014PTC075612
U72200KA2014PTC07561A
AAA-1234
aaa1234
AA-1234
L17110MH1973PLC019786 AAA-1234
```

**Valid** means format valid. **Warning** means the format is readable but something needs checking.

| # | Tests | Expected result |
|---|---|---|
| 1 | Normal CIN | **Valid:** listed, public, Maharashtra, 1973 |
| 2 | Lowercase and spaces | **Valid,** same as 1, note "Spaces removed" |
| 3 | Hyphens, padding, comma | **Valid,** same as 1, note the cleanup |
| 4 | Delhi-II code | **Valid:** unlisted, private, 2026 |
| 5 | Noida code | **Valid:** Uttar Pradesh, private, 2026 |
| 6 | Pune code | **Valid:** Maharashtra, private, 2026 |
| 7 | Ordinary private company | **Valid:** unlisted, Karnataka, 2014 |
| 8 | Unknown state `XX` | **Warning:** unrecognised state code |
| 9 | Year `2099` | **Invalid:** year is in the future |
| 10 | Unknown type `PXC` | **Warning:** unrecognised company type |
| 11 | Starts with `X` | **Invalid:** character 1 must be `L` or `U` |
| 12 | `L` with `PTC` | **Warning:** unusual for a private company to be listed |
| 13 | Too short | **Invalid:** 20 characters, expected 21 |
| 14 | Too long | **Invalid:** 22 characters, expected 21 |
| 15 | Letter `O` | **Invalid:** character 5 must be a digit; did you mean zero? |
| 16 | Letter at the end | **Invalid:** character 21 must be a digit |
| 17 | Normal LLPIN | **Valid:** LLP, unlisted; state and year not encoded |
| 18 | LLPIN without hyphen | **Valid,** shown as `AAA-1234`, with a note |
| 19 | Two letters only | **Invalid:** expected three letters and four digits |
| 20 | Two identifiers on one line | **Invalid:** put each on its own line |

Several of these are invented to test the rules, so don't treat them as real companies. Rows 8, 10, 12 and 20 reflect **design choices** we made, not official rules.

**Also test by hand:** an empty box (show a helpful prompt, not an error), only blank lines, and several thousand rows.

The list is ready, but there's still no page to test. Say **"build it"** and I'll turn these 20 into automated tests.

---

## 👤 Human

How can I test that my CIN parser doesn't confuse listed status with public or private company type?

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

Listed status comes **only from character 1**, and company type **only from characters 13–15**. To test that, change one and check that the other stays the same.

| CIN | Listed status | Company type |
|---|---|---|
| `L17110MH1973PLC019786` | Listed | Public |
| `U17110MH1973PLC019786` | **Unlisted** | **Public** |
| `U17110MH1973PTC019786` | Unlisted | Private |
| `L17110MH1973PTC019786` | Listed | Private, **with a warning** |

The second row is the important one. A lazy parser assumes "public means listed" and gets it wrong. Only the first number is the brief's example; the others are invented variations.

```js
const cases = [
  // prefix, type,  listed, class
  ["L", "PLC", true,  "public"],
  ["U", "PLC", false, "public"],
  ["U", "PTC", false, "private"],
  ["L", "PTC", true,  "private"],
];

for (const [prefix, type, listed, cls] of cases) {
  const r = parseCIN(`${prefix}17110MH1973${type}019786`);
  console.assert(r.listed === listed, `${prefix}/${type}: listed`);
  console.assert(r.companyClass === cls, `${prefix}/${type}: class`);
}
```

The names `parseCIN`, `listed` and `companyClass` are placeholders until the code exists.

**Also check**
- **Other types:** `OPC` should read "One Person Company". For `GOI` and `SGC`, don't infer public or private, because the code only says which government owns it.
- **The screen:** show "Listing: Unlisted" and "Type: Public limited" as separate labelled fields. A correct parser with a confusing label still misleads people.
- **That the test can fail:** temporarily derive "listed" from `PLC`, run the test, and confirm row 2 fails. Then undo it.

That last step is a good one to show in your video.

---

## 👤 Human

What assumptions did you make when suggesting the CIN validation rules?

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

Several of the rules rest on assumptions, some stronger than others.

| Assumption | How solid it is | If it's wrong |
|---|---|---|
| A CIN has 21 characters in six fixed parts | **Strong:** MoSPI, a government source | Every result is wrong |
| `FLC` and `FTC` are public and private foreign companies | **Good:** MoSPI, though the list looks old | Wrong company type |
| `OPC` is a valid type | **Weaker:** non-government sources | Wrong type shown |
| Characters 2–6 are always digits, and any five digits will do | **Partly:** MoSPI says industry code; accepting any digits is my choice | Nonsense codes pass |
| My state and older codes are right | **Weak:** mostly one private website | Wrong state, or false warnings |
| `DC`, `UW`, `WR`, `MR`, `ME` are genuine | **Fair:** seen in search-result titles and addresses; I didn't open those company pages | Wrong registrar |
| An LLPIN is three letters and four digits | **Fair:** your brief's example and private sites | Real LLPINs rejected |
| LLPs are always unlisted | My general knowledge, not checked here | Wrong listing status |
| There is no check digit | I know of none | I'm missing a validation |

**Choices of mine, not official rules**
- Unknown state or type codes get a warning, not a rejection.
- `L` with `PTC` or `OPC` gets a warning.
- Spaces, hyphens and lowercase are cleaned up.
- A future incorporation year is invalid.

**Gaps still to settle**
- **Earliest year:** we never set one. I suggest warning below 1850, not rejecting.
- **Registration number `000000`:** I'd warn, though I have no source saying it's impossible.
- **Newer codes with older years:** don't require `DC` or `UW` to have 2026 or later. An existing company's code may have changed when offices were reorganised.
- **Foreign LLPs and foreign companies:** they have other identifier types that we haven't researched. Say "Not a CIN or LLPIN" rather than just "Invalid".

**Check before submitting:** open a few of the newer-code company pages on FileSure and confirm the CIN and registrar. It takes a few minutes and tests the riskiest assumption that reviewers are likely to notice.

---

## 👤 Human

If you were reviewing this application as a senior engineer, what would you criticise first?

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

**There's no application yet.** We have a plan, sample inputs and test ideas, but no page, repository or link, and the deadline is tonight. I'd raise that before anything about code.

If it were built exactly as we've discussed, these would be my criticisms, in order:

1. **The code lists are poorly sourced.** The state codes rest mostly on one private website, and a wrong entry gives a confident wrong answer. Keep them in one file and note where each group came from.
2. **"Valid" can mislead.** A lawyer may read it as "this company exists". Say "Format valid".
3. **The plan is getting too big.** Pagination, filters, export and a Web Worker are extras. Get decoding, error messages and the phone layout right first.
4. **Cleanup could change meaning.** Removing spaces and hyphens is fine only if the user can see what changed.
5. **Nothing has been tested.** Expected results on paper aren't evidence.
6. **Design hasn't been discussed,** though the brief judges clarity, typography and phone use. Twenty-one characters and six decoded fields need careful layout on a narrow screen.

**What I'd build now**

| Must have | Only if time allows |
|---|---|
| Paste box with an example button | CSV export |
| Plain-language errors | Web Worker |
| Results readable on a phone | Offline support |
| Summary and invalid/warning filters | Fancy animations |
| Sensible empty and very long input states | |
| Automated tests and a short README | |

I can write the page, tests and README in about 10 minutes. You would still need to push it to GitHub, turn on hosting, check it on your phone, export your chats and record the video.

Keep your early chats as they are. Asking questions first is a fair way to work, and you can explain it honestly in the video.

**Reply "build it"** and I'll start.

---

## 👤 Human

What interface would make a CIN checker intuitive for chartered accountants, lawyers and business owners?

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

Use **one screen**: paste, press a button, read the answers. No instructions page, sign-in or settings.

```
CIN and LLPIN checker
Paste one number per line. Nothing is uploaded.
┌───────────────────────────────────────────┐
│ L17110MH1973PLC019786                     │
│ AAA-1234                                  │
└───────────────────────────────────────────┘
[ Check numbers ]   Try an example    Clear

3 checked · 1 valid · 1 warning · 1 invalid
[ All ] [ Invalid ] [ Warnings ]

✓ Format valid                       Line 1
L17110MH1973PLC019786               [ Copy ]
Company · Listed · Public limited
Maharashtra · Incorporated 1973
```

| Audience need | Design choice |
|---|---|
| CAs check long client lists | Summary, filters, line numbers, CSV export |
| Lawyers need precision | "Format valid", exact errors, original input shown |
| Business owners may not know the codes | "Private limited company", not just `PTC` |

**Errors should point to the problem**
> ✕ **Invalid** · Line 3
> `U722O0KA2014PTC075612`
> Character 5 is the letter O, but a number is needed. Did you mean zero?

Highlight that character too.

**Visual style**
- A calm, light page with one accent colour
- A monospaced font for identifiers, so `O` and `0` are easier to tell apart
- Green, amber and red **with icons and words**, never colour alone
- Optional "Show breakdown" that splits the CIN into its six labelled parts

**States to design**
- **Empty:** an example and a "Try an example" button
- **Very long list:** pages of results and a visible total
- **Unreadable input:** say what was expected, with a sample

**On a phone,** stack each result as a card, make buttons easy to tap and avoid sideways scrolling.

**Test it:** give it to someone who has never seen a CIN, say nothing, and watch whether they can check a number and explain the result.

This is enough to build from. **Say "build it"**; with today's deadline, the page matters more than further planning.

---

## 👤 Human

Give me an alternative implementation and compare its complexity with my current approach."

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I haven't seen any code of yours, so I'm comparing against the **approach we planned**: clean, identify, parse, validate, describe. The main alternative is **one regular expression**.

```js
const CIN = /^([LU])(\d{5})([A-Z]{2})(\d{4})([A-Z]{3})(\d{6})$/;
const LLPIN = /^[A-Z]{3}-\d{4}$/;

function check(id) {
  const m = id.match(CIN);
  if (m) {
    const [, listed, industry, state, year, type, reg] = m;
    return { kind: "CIN", listed: listed === "L", industry, state, year: +year, type, reg };
  }
  if (LLPIN.test(id)) return { kind: "LLPIN" };
  return { kind: "invalid" };
}
```

It expects cleaned input, and still needs code lookups and a future-year check.

| | One regex | Planned approach |
|---|---|---|
| Code size | Small | More |
| "Exactly what is wrong" | **No,** only pass or fail | Yes, position by position |
| Several errors at once | No | Yes, when the length is right |
| Changing a rule | Easy to break the whole pattern | Change one check |
| Explaining it live | Short but dense | Longer but clear |
| Time for `n` lines | Grows with `n` | Grows with `n` |

Both take roughly the same time per identifier because lengths are fixed, so **speed isn't a reason to choose**. The difference is how much code you maintain and how useful the errors are.

**My recommendation:** keep the planned approach, because the brief asks what is *exactly* wrong. You can keep it small by listing the parts once:

```js
const PARTS = [
  { name: "listing",  start: 0,  end: 1,  pattern: /^[LU]$/ },
  { name: "industry", start: 1,  end: 6,  pattern: /^\d{5}$/ },
  { name: "state",    start: 6,  end: 8,  pattern: /^[A-Z]{2}$/ },
  { name: "year",     start: 8,  end: 12, pattern: /^\d{4}$/ },
  { name: "type",     start: 12, end: 15, pattern: /^[A-Z]{3}$/ },
  { name: "number",   start: 15, end: 21, pattern: /^\d{6}$/ },
];
```

After checking the length, loop through these and report each part that fails. This is a middle ground: compact, clear and able to give precise errors.

---

## 👤 Human

If you were improving my CIN checker before making it live, what are the first three things you'd change and why? Are there any limitations I should be aware of?

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I haven't seen your checker, so I can't review what it actually does. Send me the code or a GitHub link for a specific review. Until then, these are the three things I'd check first.

**1. Make errors exact.** "Invalid CIN" isn't enough. Say which characters are wrong and why, such as "Characters 9–12: 2099 is in the future." The brief asks for this, and reviewers will paste tricky numbers.

**2. Don't reject real companies.** Accept the registrar codes (`DC`, `UW`, `WR`, `MR`, `ME`, `PN`, `TZ`) and older state codes. Warn about unknown codes instead of calling them invalid. A false rejection could make a lawyer doubt a genuine company.

**3. Make it clear on a phone, first time.** Show an example button, a short summary and one card per result, with "Listed/Unlisted" and "Public/Private" as separate fields. Design and presentation are judged too.

**Limitations to state openly**
- **It can't confirm a company exists.** It reads the format only.
- **It can't show current status,** name or directors without real records.
- **Code lists may be incomplete or wrong.** I found no official MCA list.
- **A CIN can't tell you where a business operates.** It reflects the registered office or registrar.
- **The industry code may be out of date.**
- **An LLPIN gives no state or year.**

One honest line on the page covers the most important of these: *"Checks how the number is written. It doesn't confirm the company exists."*

**With the deadline at 11:59 pm India time,** share your code now or say "build it". Leave time for the live link, your exported chats and the video, because the brief says the project isn't reviewed without the chats and video.

---

