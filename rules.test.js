"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const CinChecker = require("./rules.js");

const TEST_YEAR = 2026;

function check(input) {
  return CinChecker.checkOne(input, { currentYear: TEST_YEAR });
}

describe("CIN valid numbers", () => {
  it("accepts a valid listed public company CIN", () => {
    const r = check("L17110MH1973PLC019786");
    assert.equal(r.status, "looks right");
    assert.equal(r.kind, "CIN");
    assert.equal(r.listed, "Listed");
    assert.equal(r.stateCode, "MH");
    assert.equal(r.state, "Maharashtra");
    assert.equal(r.registrar, null);
    assert.equal(r.year, 1973);
    assert.equal(r.companyTypeCode, "PLC");
    assert.equal(r.companyType, "Public company");
    assert.equal(r.industryCode, "17110");
    assert.equal(r.industry.division, "17");
    assert.equal(r.industry.nic2004, "Manufacture of textiles");
    assert.equal(r.industry.nic2008, "Manufacture of paper and paper products");
    assert.equal(
      r.industry.note,
      "The CIN does not show whether NIC 2004 or NIC 2008 was used."
    );
    assert.equal(r.registrationNumber, "019786");
    assert.equal(r.changes.length, 0);
    assert.equal(r.highlights.length, 0);
  });

  it("accepts a valid unlisted private company CIN", () => {
    const r = check("U72900KA2020PTC123456");
    assert.equal(r.status, "looks right");
    assert.equal(r.listed, "Unlisted");
    assert.equal(r.state, "Karnataka");
    assert.equal(r.year, 2020);
    assert.equal(r.companyType, "Private company");
    assert.equal(r.industry.nic2004, "Computer and related activities");
    assert.equal(r.industry.nic2008, "Scientific research and development");
  });

  it("accepts boundary years 1850 and current year", () => {
    assert.equal(check("U72900DL1850PTC000001").status, "looks right");
    assert.equal(check(`U72900DL${TEST_YEAR}PTC000001`).status, "looks right");
  });

  it("recognises NIC 2008-only division 03 without flagging it wrong", () => {
    const r = check("U03110KL2022PTC000123");
    assert.equal(r.status, "looks right");
    assert.equal(r.industry.nic2004, null);
    assert.equal(r.industry.nic2004Text, "No division 03 in NIC 2004");
    assert.equal(r.industry.nic2008, "Fishing and aquaculture");
    assert.equal(r.industry.nic2008Text, "Fishing and aquaculture");
    assert.equal(
      r.industry.activityNote,
      "This may not match what the company does today."
    );
  });

  it("shows explicit missing-division text for NIC 2004-only division 40", () => {
    const r = check("U40100MH2005PLC012345");
    assert.equal(r.status, "looks right");
    assert.equal(r.industry.nic2004, "Electricity, gas, steam and hot water supply");
    assert.equal(r.industry.nic2004Text, "Electricity, gas, steam and hot water supply");
    assert.equal(r.industry.nic2008, null);
    assert.equal(r.industry.nic2008Text, "No division 40 in NIC 2008");
  });
});

describe("State and registrar codes", () => {
  it("supports all 40 state codes from the spec", () => {
    const codes = [
      "AN", "AP", "AR", "AS", "BR", "CH", "CT", "DD", "DL", "DN",
      "GA", "GJ", "HP", "HR", "JH", "JK", "KA", "KL", "LD", "LH",
      "MH", "ML", "MN", "MP", "MZ", "NL", "OD", "OR", "PB", "PY",
      "RJ", "SK", "TN", "TG", "TS", "TR", "UP", "UR", "UT", "WB"
    ];
    assert.equal(codes.length, 40);
    for (const code of codes) {
      const r = check(`U72900${code}2021PTC123456`);
      assert.equal(r.status, "looks right", `Expected state code ${code} to pass`);
      assert.ok(r.state && r.state.length > 0, `Expected state name for ${code}`);
    }
  });

  it("keeps OR, UR, DD, and DN as looks right with a short note", () => {
    const notes = ["OR", "UR", "DD", "DN"];
    for (const code of notes) {
      const r = check(`U72900${code}2021PTC123456`);
      assert.equal(r.status, "looks right", `Expected ${code} to be looks right`);
      assert.match(r.stateDisplay, /\(.+\)/, `Expected note in stateDisplay for ${code}`);
    }
  });

  it("accepts both TG and TS as valid codes for Telangana", () => {
    const tg = check("U72900TG2024PTC123456");
    const ts = check("U72900TS2020PTC123456");
    assert.equal(tg.status, "looks right");
    assert.equal(tg.state, "Telangana");
    assert.equal(ts.status, "looks right");
    assert.equal(ts.state, "Telangana");
  });

  it("maps every registrar code to its state and office note", () => {
    const expected = {
      PN: ["Maharashtra", "Pune"],
      TZ: ["Tamil Nadu", "Coimbatore"],
      DC: ["Delhi", "Delhi-II"],
      MR: ["Maharashtra", "Mumbai-II"],
      ME: ["Maharashtra", "Nagpur"],
      UW: ["Uttar Pradesh", "Uttar Pradesh-II"],
      WR: ["West Bengal", "Kolkata-II"]
    };
    for (const [code, [state, office]] of Object.entries(expected)) {
      const r = check(`U72900${code}2024PTC123456`);
      assert.equal(r.status, "looks right", `Expected registrar code ${code} to pass`);
      assert.equal(r.state, state);
      assert.equal(r.registrar, office);
      assert.equal(r.stateDisplay, `${state} (registrar: ${office})`);
    }
  });

  it("rejects an unknown state code and highlights positions 7-8", () => {
    const r = check("U72900XX2021PTC123456");
    assert.equal(r.status, "wrong");
    assert.ok(r.issues.some((i) => i.field === "state"));
    assert.ok(r.highlights.some((h) => h.start === 6 && h.end === 8));
  });
});

describe("Company types", () => {
  it("supports all 12 company type codes with confirmed wording", () => {
    const types = [
      "PTC", "PLC", "OPC", "GOI", "SGC", "NPL",
      "FTC", "FLC", "GAP", "GAT", "ULL", "ULT"
    ];
    for (const type of types) {
      const r = check(`U72900MH2021${type}123456`);
      assert.equal(r.status, "looks right", `Expected company type ${type} to pass`);
      assert.ok(r.companyType && r.companyType.length > 0);
    }
    assert.equal(check("U72900MH2021FLC123456").companyType, "Financial Lease Company");
    assert.equal(
      check("U72900MH2021GAP123456").companyType,
      "Public guarantee and association company"
    );
    assert.equal(
      check("U72900MH2021GAT123456").companyType,
      "Private guarantee and association company"
    );
  });

  it("rejects an unknown company type and highlights positions 13-15", () => {
    const r = check("U72900MH2021XYZ123456");
    assert.equal(r.status, "wrong");
    assert.ok(r.issues.some((i) => i.field === "companyType"));
    assert.ok(r.highlights.some((h) => h.start === 12 && h.end === 15));
  });
});

describe("CIN validation errors and exact character highlights", () => {
  it("rejects invalid listing character", () => {
    const r = check("X72900MH2021PTC123456");
    assert.equal(r.status, "wrong");
    assert.ok(r.highlights.some((h) => h.start === 0 && h.end === 1));
  });

  it("rejects years before 1850 and in the future", () => {
    const oldYr = check("U72900MH1849PTC123456");
    assert.equal(oldYr.status, "wrong");
    assert.ok(oldYr.highlights.some((h) => h.start === 8 && h.end === 12));

    const futureYr = check(`U72900MH${TEST_YEAR + 1}PTC123456`);
    assert.equal(futureYr.status, "wrong");
    assert.ok(futureYr.highlights.some((h) => h.start === 8 && h.end === 12));
  });

  it("flags unknown industry division 00 as check this", () => {
    const r = check("U00123MH2021PTC123456");
    assert.equal(r.status, "check this");
    assert.equal(r.industry.nic2004Text, "No division 00 in NIC 2004");
    assert.equal(r.industry.nic2008Text, "No division 00 in NIC 2008");
    assert.ok(r.issues.some((i) => i.field === "industry"));
    assert.ok(r.highlights.some((h) => h.start === 1 && h.end === 3));
  });

  it("rejects wrong length CINs", () => {
    assert.equal(check("U72900MH2021PTC12345").status, "wrong");
    assert.equal(check("U72900MH2021PTC1234567").status, "wrong");
  });
});

describe("Check-this edge cases", () => {
  it("flags L with PTC as check this", () => {
    const r = check("L72900MH2021PTC123456");
    assert.equal(r.status, "check this");
    assert.match(r.explanation, /PTC/i);
  });

  it("flags L with OPC as check this", () => {
    const r = check("L72900MH2021OPC123456");
    assert.equal(r.status, "check this");
    assert.match(r.explanation, /OPC/i);
  });

  it("flags OPC with a year before 2014 as check this (never wrong)", () => {
    const r = check("U72900MH2008OPC123456");
    assert.equal(r.status, "check this");
    assert.equal(
      r.explanation,
      "One Person Companies started in 2014. This is possible if an older company converted."
    );
    assert.ok(r.highlights.some((h) => h.start === 8 && h.end === 12 && h.type === "check"));
    assert.ok(r.highlights.some((h) => h.start === 12 && h.end === 15 && h.type === "check"));
    // 2014 itself should look right.
    assert.equal(check("U72900MH2014OPC123456").status, "looks right");
  });

  it("flags L with FTC or NPL as check this (never wrong)", () => {
    const ftc = check("L72900MH2021FTC123456");
    assert.equal(ftc.status, "check this");
    assert.equal(ftc.explanation, "Unusual for this company type to be listed.");
    assert.ok(ftc.highlights.some((h) => h.start === 0 && h.end === 1 && h.type === "check"));
    assert.ok(ftc.highlights.some((h) => h.start === 12 && h.end === 15 && h.type === "check"));

    const npl = check("L72900MH2021NPL123456");
    assert.equal(npl.status, "check this");
    assert.equal(npl.explanation, "Unusual for this company type to be listed.");
  });

  it("flags registration number 000000 as check this", () => {
    const r = check("U72900MH2021PTC000000");
    assert.equal(r.status, "check this");
    assert.match(r.explanation, /000000/);
    assert.ok(r.highlights.some((h) => h.start === 15 && h.end === 21));
  });

  it("marks F plus digits as wrong, Not a CIN or LLPIN, with blank company type and reg number", () => {
    const r = check("F04662");
    assert.equal(r.status, "wrong");
    assert.equal(r.kind, "Not a CIN or LLPIN");
    assert.equal(r.companyType, null);
    assert.equal(r.registrationNumber, null);
    assert.equal(r.listed, null);
    assert.equal(r.state, null);
    assert.equal(r.year, null);
    assert.match(r.explanation, /foreign company/i);
  });
});

describe("Tidying vs suggesting (never silent fixes)", () => {
  it("tidies outer spaces and lowercase letters and reports what changed", () => {
    const r = check("  u72900mh2021ptc123456  ");
    assert.equal(r.status, "looks right");
    assert.equal(r.cleaned, "U72900MH2021PTC123456");
    assert.deepEqual(r.changes, [
      "removed outer spaces",
      "changed small letters to capitals"
    ]);
  });

  it("marks internal spaces wrong and suggests the fix without changing silently", () => {
    const r = check("U72900 MH 2021PTC123456");
    assert.equal(r.status, "wrong");
    assert.equal(r.cleaned, "U72900 MH 2021PTC123456");
    assert.equal(r.suggestion, "U72900MH2021PTC123456");
    assert.ok(r.highlights.some((h) => h.start === 6 && h.end === 7 && h.field === "spaces"));
    assert.ok(r.highlights.some((h) => h.start === 9 && h.end === 10 && h.field === "spaces"));
  });

  it("marks letter O in digit positions wrong and suggests 0 without touching valid O letters", () => {
    const r = check("U729O0OD2021OPC12345O");
    assert.equal(r.status, "wrong");
    assert.equal(r.cleaned, "U729O0OD2021OPC12345O");
    // O in OD (state) and OPC (type) MUST stay O!
    assert.equal(r.suggestion, "U72900OD2021OPC123450");
    assert.ok(r.highlights.some((h) => h.start === 4 && h.end === 5));
    assert.ok(r.highlights.some((h) => h.start === 20 && h.end === 21));
    // Must NOT highlight O in OD (index 6) or OPC (index 12)
    assert.equal(r.highlights.some((h) => h.start === 6), false);
    assert.equal(r.highlights.some((h) => h.start === 12), false);
  });

  it("handles lowercase + outer spaces + internal space + O for 0 together", () => {
    const r = check("  u729o0 mh2021ptc123456 ");
    assert.equal(r.status, "wrong");
    assert.deepEqual(r.changes, [
      "removed outer spaces",
      "changed small letters to capitals"
    ]);
    assert.equal(r.suggestion, "U72900MH2021PTC123456");
  });
});

describe("LLPIN rules", () => {
  it("accepts a valid LLPIN with hyphen", () => {
    const r = check("AAA-1234");
    assert.equal(r.status, "looks right");
    assert.equal(r.kind, "LLPIN");
    assert.equal(r.companyType, "LLP");
    assert.equal(r.listed, "Not in the number");
    assert.equal(r.state, "Not in the number");
    assert.equal(r.year, "Not in the number");
    assert.equal(r.registrationNumber, "1234");
  });

  it("flags LLPIN without hyphen as check this and suggests hyphen", () => {
    const r = check("AAA1234");
    assert.equal(r.status, "check this");
    assert.equal(r.kind, "LLPIN");
    assert.equal(r.suggestion, "AAA-1234");
  });

  it("flags LLPIN ending in 0000 as check this (never wrong)", () => {
    const r = check("AAA-0000");
    assert.equal(r.status, "check this");
    assert.equal(r.kind, "LLPIN");
    assert.equal(r.explanation, "Numbers normally don't end in all zeros.");
    assert.ok(r.highlights.some((h) => h.start === 4 && h.end === 8 && h.type === "check"));

    // Missing hyphen + 0000 still stays check this with both reasons.
    const noHyphen = check("AAA0000");
    assert.equal(noHyphen.status, "check this");
    assert.match(noHyphen.explanation, /Missing hyphen/i);
    assert.match(noHyphen.explanation, /all zeros/i);
    assert.equal(noHyphen.suggestion, "AAA-0000");
  });

  it("marks O for 0 in LLPIN digit positions as wrong and suggests fix", () => {
    const r = check("AOO-1O34");
    assert.equal(r.status, "wrong");
    assert.equal(r.suggestion, "AOO-1034");
    assert.ok(r.highlights.some((h) => h.start === 5 && h.end === 6));
    assert.equal(r.highlights.some((h) => h.start === 1), false);
  });

  it("marks internal space in LLPIN wrong and suggests fix", () => {
    const r = check("AAA - 1234");
    assert.equal(r.status, "wrong");
    assert.equal(r.suggestion, "AAA-1234");
  });
});

describe("Batch checking, duplicates, sorting, limits, and CSV", () => {
  it("reports empty input cleanly", () => {
    const batch = CinChecker.checkBatch("   \n\n  ");
    assert.equal(batch.empty, true);
    assert.equal(batch.checkedCount, 0);
  });

  it("counts only non-blank lines toward the 5,000-line limit", () => {
    const exactlyLimitWithBlanks = Array(5000).fill("AAA-1234").concat(Array(50).fill("   ")).join("\n");
    const okBatch = CinChecker.checkBatch(exactlyLimitWithBlanks, { currentYear: TEST_YEAR });
    assert.equal(okBatch.tooManyLines, false);
    assert.equal(okBatch.checkedCount, 5000);

    const overLimit = Array(5001).fill("AAA-1234").join("\n");
    const batch = CinChecker.checkBatch(overLimit, { currentYear: TEST_YEAR });
    assert.equal(batch.tooManyLines, true);
    assert.equal(batch.limit, 5000);
    assert.equal(batch.totalLines, 5001);
  });

  it("treats AAA-1234 and AAA1234 as the same LLP and marks only later copies", () => {
    const batch = CinChecker.checkBatch("AAA-1234\naaa1234\nBBB-5678", {
      currentYear: TEST_YEAR
    });
    assert.equal(batch.summary.duplicates, 1);
    assert.equal(batch.results[0].isDuplicate, false);
    assert.equal(batch.results[0].duplicateOfLine, null);
    assert.equal(batch.results[1].isDuplicate, true);
    assert.equal(batch.results[1].duplicateOfLine, 1);
    assert.equal(batch.results[2].isDuplicate, false);

    const csv = CinChecker.toCsv(batch.results);
    assert.match(csv, /Repeat of line 1/);
  });

  it("marks repeated numbers and puts problems first by default", () => {
    const text = [
      "U72900MH2021PTC123456",
      "U72900XX2021PTC123456",
      "AAA1234",
      "  u72900mh2021ptc123456  "
    ].join("\n");
    const batch = CinChecker.checkBatch(text, { currentYear: TEST_YEAR });
    assert.equal(batch.summary.total, 4);
    assert.equal(batch.summary.looksRight, 2);
    assert.equal(batch.summary.checkThis, 1);
    assert.equal(batch.summary.wrong, 1);
    assert.equal(batch.summary.duplicates, 1);

    // First copy is NOT marked; only the later copy is marked.
    assert.equal(batch.results[0].isDuplicate, false);
    assert.equal(batch.results[0].duplicateOfLine, null);
    assert.equal(batch.results[3].isDuplicate, true);
    assert.equal(batch.results[3].duplicateOfLine, 1);

    // Problems first: wrong -> check this -> looks right -> looks right
    assert.deepEqual(
      batch.sortedResults.map((r) => r.status),
      ["wrong", "check this", "looks right", "looks right"]
    );

    // Switching back to pasted order restores original line order.
    const pasted = CinChecker.sortResults(batch.sortedResults, "pasted-order");
    assert.deepEqual(pasted.map((r) => r.lineNumber), [1, 2, 3, 4]);
  });

  it("preserves leading zeros in Industry Code and Registration Number for Excel CSV", () => {
    const batch = CinChecker.checkBatch("U01110MH2021PTC000123\nAAA-0042", {
      currentYear: TEST_YEAR
    });
    const csv = CinChecker.toCsv(batch.results);
    const lines = csv.split("\r\n");
    assert.equal(lines.length, 3);
    assert.match(lines[0], /^Line,Input,Tidied,Status,/);
    // Industry code 01110 and registration number 000123 wrapped as ="..." (CSV escaped).
    assert.ok(lines[1].includes('"=""01110"""'), `Expected Excel text wrap for 01110 in ${lines[1]}`);
    assert.ok(lines[1].includes('"=""000123"""'), `Expected Excel text wrap for 000123 in ${lines[1]}`);
    // LLPIN registration number 0042 wrapped as ="0042".
    assert.ok(lines[2].includes('"=""0042"""'), `Expected Excel text wrap for 0042 in ${lines[2]}`);
  });

  it("uses updated industry code labels, note, and missing-division wording in CSV", () => {
    const batch = CinChecker.checkBatch(
      "U40100MH2005PLC012345\nU03110KL2022PTC000123\nAAA-1234",
      { currentYear: TEST_YEAR }
    );
    const csv = CinChecker.toCsv(batch.results);
    const lines = csv.split("\r\n");
    assert.ok(lines[0].includes(",Industry code on the CIN,"));
    assert.ok(lines[0].includes(",Industry code note,"));
    assert.ok(lines[1].includes("No division 40 in NIC 2008"));
    assert.ok(lines[1].includes("This may not match what the company does today."));
    assert.ok(lines[2].includes("No division 03 in NIC 2004"));
    // LLPIN row must NOT show "No division".
    assert.equal(lines[3].includes("No division"), false);
  });

  it("neutralises formulas starting with =, +, -, or @ in CSV export", () => {
    const batch = CinChecker.checkBatch(
      ["=CMD()", "+SUM(1,2)", "-1+2", "@HYPERLINK(\"http://x\")"].join("\n"),
      { currentYear: TEST_YEAR }
    );
    const csv = CinChecker.toCsv(batch.results);
    const lines = csv.split("\r\n");
    assert.equal(lines.length, 5);
    assert.ok(lines[1].includes(",'=CMD(),"), `Expected = formula neutralised in ${lines[1]}`);
    assert.ok(lines[2].includes(",\"'+SUM(1,2)\","), `Expected + formula neutralised in ${lines[2]}`);
    assert.ok(lines[3].includes(",'-1+2,"), `Expected - formula neutralised in ${lines[3]}`);
    assert.ok(lines[4].includes(",\"'@HYPERLINK(\"\"http://x\"\")\","), `Expected @ formula neutralised in ${lines[4]}`);
  });
});

describe("NIC lookup tables completeness", () => {
  it("contains 62 NIC 2004 divisions and 88 NIC 2008 divisions", () => {
    assert.equal(Object.keys(CinChecker.NIC_2004).length, 62);
    assert.equal(Object.keys(CinChecker.NIC_2008).length, 88);
  });
});
