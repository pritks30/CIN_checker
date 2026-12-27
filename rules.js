/*
 * CIN and LLPIN format checker — pure checking rules.
 *
 * Works in both:
 *   - Browser: <script src="rules.js"></script>  -> window.CinChecker
 *   - Node.js: const CinChecker = require("./rules.js")
 *
 * This file contains NO DOM / screen code, NO network calls, and NO storage.
 * It checks format only — it does NOT verify whether an entity exists on MCA.
 *
 * Data sources:
 *   - NIC 2004 (2-digit divisions): MoSPI, Government of India (62 codes confirmed via concordance
 *     table in NIC-2008 PDF; title text pending verification against NIC-2004 PDF).
 *   - NIC 2008 (2-digit divisions): verified verbatim against official MoSPI NIC-2008 PDF
 *     (CSO / MoSPI, September 2008, Broad Structure pp. 13-24).
 *   - State, registrar (ROC), company type, and LLPIN rules: per project specification & MCA format.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.CinChecker = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var MAX_LINES = 5000;
  var MIN_YEAR = 1850;

  var STATE_CODES = {
    AN: { state: "Andaman and Nicobar Islands" },
    AP: { state: "Andhra Pradesh" },
    AR: { state: "Arunachal Pradesh" },
    AS: { state: "Assam" },
    BR: { state: "Bihar" },
    CH: { state: "Chandigarh" },
    CT: { state: "Chhattisgarh" },
    DD: { state: "Daman and Diu", note: "merged into Dadra and Nagar Haveli and Daman and Diu in 2020" },
    DL: { state: "Delhi" },
    DN: { state: "Dadra and Nagar Haveli", note: "merged into Dadra and Nagar Haveli and Daman and Diu in 2020" },
    GA: { state: "Goa" },
    GJ: { state: "Gujarat" },
    HP: { state: "Himachal Pradesh" },
    HR: { state: "Haryana" },
    JH: { state: "Jharkhand" },
    JK: { state: "Jammu and Kashmir" },
    KA: { state: "Karnataka" },
    KL: { state: "Kerala" },
    LD: { state: "Lakshadweep" },
    LH: { state: "Ladakh" },
    MH: { state: "Maharashtra" },
    ML: { state: "Meghalaya" },
    MN: { state: "Manipur" },
    MP: { state: "Madhya Pradesh" },
    MZ: { state: "Mizoram" },
    NL: { state: "Nagaland" },
    OD: { state: "Odisha" },
    OR: { state: "Odisha", note: "older code" },
    PB: { state: "Punjab" },
    PY: { state: "Puducherry" },
    RJ: { state: "Rajasthan" },
    SK: { state: "Sikkim" },
    TN: { state: "Tamil Nadu" },
    TG: { state: "Telangana" },
    TS: { state: "Telangana" },
    TR: { state: "Tripura" },
    UP: { state: "Uttar Pradesh" },
    UR: { state: "Uttarakhand", note: "older code" },
    UT: { state: "Uttarakhand" },
    WB: { state: "West Bengal" }
  };

  var REGISTRAR_CODES = {
    PN: { state: "Maharashtra", registrar: "Pune" },
    TZ: { state: "Tamil Nadu", registrar: "Coimbatore" },
    DC: { state: "Delhi", registrar: "Delhi-II" },
    MR: { state: "Maharashtra", registrar: "Mumbai-II" },
    ME: { state: "Maharashtra", registrar: "Nagpur" },
    UW: { state: "Uttar Pradesh", registrar: "Uttar Pradesh-II" },
    WR: { state: "West Bengal", registrar: "Kolkata-II" }
  };

  var COMPANY_TYPES = {
    PTC: "Private company",
    PLC: "Public company",
    OPC: "One-person company",
    GOI: "Central government company",
    SGC: "State government company",
    NPL: "Not-for-profit company",
    FTC: "Private foreign subsidiary",
    FLC: "Financial Lease Company",
    GAP: "Public guarantee and association company",
    GAT: "Private guarantee and association company",
    ULL: "Public unlimited company",
    ULT: "Private unlimited company"
  };

  // NIC 2004 two-digit divisions (62 divisions, aligned with ISIC Rev. 3.1).
  // Source: Ministry of Statistics and Programme Implementation (MoSPI), Government of India.
  var NIC_2004 = {
    "01": "Agriculture, hunting and related service activities",
    "02": "Forestry, logging and related service activities",
    "05": "Fishing, aquaculture and service activities incidental to fishing",
    "10": "Mining of coal and lignite; extraction of peat",
    "11": "Extraction of crude petroleum and natural gas; service activities incidental to oil and gas extraction, excluding surveying",
    "12": "Mining of uranium and thorium ores",
    "13": "Mining of metal ores",
    "14": "Other mining and quarrying",
    "15": "Manufacture of food products and beverages",
    "16": "Manufacture of tobacco products",
    "17": "Manufacture of textiles",
    "18": "Manufacture of wearing apparel; dressing and dyeing of fur",
    "19": "Tanning and dressing of leather; manufacture of luggage, handbags, saddlery, harness and footwear",
    "20": "Manufacture of wood and of products of wood and cork, except furniture; manufacture of articles of straw and plaiting materials",
    "21": "Manufacture of paper and paper products",
    "22": "Publishing, printing and reproduction of recorded media",
    "23": "Manufacture of coke, refined petroleum products and nuclear fuel",
    "24": "Manufacture of chemicals and chemical products",
    "25": "Manufacture of rubber and plastics products",
    "26": "Manufacture of other non-metallic mineral products",
    "27": "Manufacture of basic metals",
    "28": "Manufacture of fabricated metal products, except machinery and equipment",
    "29": "Manufacture of machinery and equipment n.e.c.",
    "30": "Manufacture of office, accounting and computing machinery",
    "31": "Manufacture of electrical machinery and apparatus n.e.c.",
    "32": "Manufacture of radio, television and communication equipment and apparatus",
    "33": "Manufacture of medical, precision and optical instruments, watches and clocks",
    "34": "Manufacture of motor vehicles, trailers and semi-trailers",
    "35": "Manufacture of other transport equipment",
    "36": "Manufacture of furniture; manufacturing n.e.c.",
    "37": "Recycling",
    "40": "Electricity, gas, steam and hot water supply",
    "41": "Collection, purification and distribution of water",
    "45": "Construction",
    "50": "Sale, maintenance and repair of motor vehicles and motorcycles; retail sale of automotive fuel",
    "51": "Wholesale trade and commission trade, except of motor vehicles and motorcycles",
    "52": "Retail trade, except of motor vehicles and motorcycles; repair of personal and household goods",
    "55": "Hotels and restaurants",
    "60": "Land transport; transport via pipelines",
    "61": "Water transport",
    "62": "Air transport",
    "63": "Supporting and auxiliary transport activities; activities of travel agencies",
    "64": "Post and telecommunications",
    "65": "Financial intermediation, except insurance and pension funding",
    "66": "Insurance and pension funding, except compulsory social security",
    "67": "Activities auxiliary to financial intermediation",
    "70": "Real estate activities",
    "71": "Renting of machinery and equipment without operator and of personal and household goods",
    "72": "Computer and related activities",
    "73": "Research and development",
    "74": "Other business activities",
    "75": "Public administration and defence; compulsory social security",
    "80": "Education",
    "85": "Health and social work",
    "90": "Sewage and refuse disposal, sanitation and similar activities",
    "91": "Activities of membership organizations n.e.c.",
    "92": "Recreational, cultural and sporting activities",
    "93": "Other service activities",
    "95": "Activities of private households as employers of domestic staff",
    "96": "Undifferentiated goods-producing activities of private households for own use",
    "97": "Undifferentiated service-producing activities of private households for own use",
    "99": "Extraterritorial organizations and bodies"
  };

  // NIC 2008 two-digit divisions (88 divisions, aligned with ISIC Rev. 4).
  // Verified verbatim against attached official MoSPI NIC-2008 PDF (Broad Structure, pp. 13-24;
  // Division 16 full title from Detailed Structure p. 47 / Explanatory Notes p. 150).
  var NIC_2008 = {
    "01": "Crop and animal production, hunting and related service activities",
    "02": "Forestry and logging",
    "03": "Fishing and aquaculture",
    "05": "Mining of coal and lignite",
    "06": "Extraction of crude petroleum and natural gas",
    "07": "Mining of metal ores",
    "08": "Other mining and quarrying",
    "09": "Mining support service activities",
    "10": "Manufacture of food products",
    "11": "Manufacture of beverages",
    "12": "Manufacture of tobacco products",
    "13": "Manufacture of textiles",
    "14": "Manufacture of wearing apparel",
    "15": "Manufacture of leather and related products",
    "16": "Manufacture of wood and of products of wood and cork, except furniture; manufacture of articles of straw and plaiting materials",
    "17": "Manufacture of paper and paper products",
    "18": "Printing and reproduction of recorded media",
    "19": "Manufacture of coke and refined petroleum products",
    "20": "Manufacture of chemicals and chemical products",
    "21": "Manufacture of pharmaceuticals, medicinal chemical and botanical products",
    "22": "Manufacture of rubber and plastics products",
    "23": "Manufacture of other non-metallic mineral products",
    "24": "Manufacture of basic metals",
    "25": "Manufacture of fabricated metal products, except machinery and equipment",
    "26": "Manufacture of computer, electronic and optical products",
    "27": "Manufacture of electrical equipment",
    "28": "Manufacture of machinery and equipment n.e.c.",
    "29": "Manufacture of motor vehicles, trailers and semi-trailers",
    "30": "Manufacture of other transport equipment",
    "31": "Manufacture of furniture",
    "32": "Other manufacturing",
    "33": "Repair and installation of machinery and equipment",
    "35": "Electricity, gas, steam and air conditioning supply",
    "36": "Water collection, treatment and supply",
    "37": "Sewerage",
    "38": "Waste collection, treatment and disposal activities; materials recovery",
    "39": "Remediation activities and other waste management services",
    "41": "Construction of buildings",
    "42": "Civil engineering",
    "43": "Specialized construction activities",
    "45": "Wholesale and retail trade and repair of motor vehicles and motorcycles",
    "46": "Wholesale trade, except of motor vehicles and motorcycles",
    "47": "Retail trade, except of motor vehicles and motorcycles",
    "49": "Land transport and transport via pipelines",
    "50": "Water transport",
    "51": "Air transport",
    "52": "Warehousing and support activities for transportation",
    "53": "Postal and courier activities",
    "55": "Accommodation",
    "56": "Food and beverage service activities",
    "58": "Publishing activities",
    "59": "Motion picture, video and television programme production, sound recording and music publishing activities",
    "60": "Broadcasting and programming activities",
    "61": "Telecommunications",
    "62": "Computer programming, consultancy and related activities",
    "63": "Information service activities",
    "64": "Financial service activities, except insurance and pension funding",
    "65": "Insurance, reinsurance and pension funding, except compulsory social security",
    "66": "Other financial activities",
    "68": "Real estate activities",
    "69": "Legal and accounting activities",
    "70": "Activities of head offices; management consultancy activities",
    "71": "Architecture and engineering activities; technical testing and analysis",
    "72": "Scientific research and development",
    "73": "Advertising and market research",
    "74": "Other professional, scientific and technical activities",
    "75": "Veterinary activities",
    "77": "Rental and leasing activities",
    "78": "Employment activities",
    "79": "Travel agency, tour operator and other reservation service activities",
    "80": "Security and investigation activities",
    "81": "Services to buildings and landscape activities",
    "82": "Office administrative, office support and other business support activities",
    "84": "Public administration and defence; compulsory social security",
    "85": "Education",
    "86": "Human health activities",
    "87": "Residential care activities",
    "88": "Social work activities without accommodation",
    "90": "Creative, arts and entertainment activities",
    "91": "Libraries, archives, museums and other cultural activities",
    "92": "Gambling and betting activities",
    "93": "Sports activities and amusement and recreation activities",
    "94": "Activities of membership organizations",
    "95": "Repair of computers and personal and household goods",
    "96": "Other personal service activities",
    "97": "Activities of households as employers of domestic personnel",
    "98": "Undifferentiated goods- and services-producing activities of private households for own use",
    "99": "Activities of extraterritorial organizations and bodies"
  };

  var STATUS_PRIORITY = {
    "wrong": 0,
    "check this": 1,
    "looks right": 2
  };

  function isDigitChar(ch) {
    return ch >= "0" && ch <= "9";
  }

  function isLetterChar(ch) {
    return ch >= "A" && ch <= "Z";
  }

  function isWhitespace(ch) {
    return /\s/.test(ch);
  }

  function isCinDigitIndex(i) {
    return (i >= 1 && i <= 5) || (i >= 8 && i <= 11) || (i >= 15 && i <= 20);
  }

  function tidyInput(raw) {
    var str = typeof raw === "string" ? raw : String(raw || "");
    var trimmed = str.trim();
    var upper = trimmed.toUpperCase();
    var changes = [];

    if (trimmed !== str) {
      changes.push("removed outer spaces");
    }
    if (upper !== trimmed) {
      changes.push("changed small letters to capitals");
    }

    return {
      raw: str,
      cleaned: upper,
      changes: changes
    };
  }

  function lookupStateOrRegistrar(code) {
    if (Object.prototype.hasOwnProperty.call(STATE_CODES, code)) {
      var s = STATE_CODES[code];
      return {
        state: s.state,
        registrar: null,
        note: s.note || null,
        isRegistrarCode: false,
        display: s.note ? s.state + " (" + s.note + ")" : s.state
      };
    }
    if (Object.prototype.hasOwnProperty.call(REGISTRAR_CODES, code)) {
      var r = REGISTRAR_CODES[code];
      return {
        state: r.state,
        registrar: r.registrar,
        note: "registrar: " + r.registrar,
        isRegistrarCode: true,
        display: r.state + " (registrar: " + r.registrar + ")"
      };
    }
    return null;
  }

  function lookupIndustry(code5) {
    var div = code5.slice(0, 2);
    var nic2004 = Object.prototype.hasOwnProperty.call(NIC_2004, div) ? NIC_2004[div] : null;
    var nic2008 = Object.prototype.hasOwnProperty.call(NIC_2008, div) ? NIC_2008[div] : null;
    return {
      code: code5,
      division: div,
      nic2004: nic2004,
      nic2008: nic2008,
      nic2004Text: nic2004 || ("No division " + div + " in NIC 2004"),
      nic2008Text: nic2008 || ("No division " + div + " in NIC 2008"),
      foundInEither: Boolean(nic2004 || nic2008),
      note: "The CIN does not show whether NIC 2004 or NIC 2008 was used.",
      activityNote: "This may not match what the company does today."
    };
  }

  function baseResult(raw, cleaned, changes, lineNumber) {
    return {
      lineNumber: lineNumber,
      raw: raw,
      cleaned: cleaned,
      changes: changes,
      status: "wrong",
      kind: "Unknown",
      listed: null,
      stateCode: null,
      state: null,
      registrar: null,
      stateDisplay: null,
      year: null,
      companyTypeCode: null,
      companyType: null,
      industryCode: null,
      industry: null,
      registrationNumber: null,
      suggestion: null,
      issues: [],
      highlights: [],
      isDuplicate: false,
      duplicateOfLine: null,
      duplicateCount: 1,
      explanation: ""
    };
  }

  function addIssue(result, level, field, message) {
    result.issues.push({ level: level, field: field, message: message });
  }

  function addHighlight(result, start, end, type, field, message) {
    result.highlights.push({
      start: start,
      end: end,
      type: type,
      field: field,
      message: message
    });
  }

  function computeStatus(issues) {
    var hasWrong = false;
    var hasCheck = false;
    for (var i = 0; i < issues.length; i++) {
      if (issues[i].level === "wrong") hasWrong = true;
      if (issues[i].level === "check this") hasCheck = true;
    }
    if (hasWrong) return "wrong";
    if (hasCheck) return "check this";
    return "looks right";
  }

  function buildSummaryText(result) {
    if (result.issues.length > 0) {
      return result.issues.map(function (item) {
        return item.message;
      }).join("; ");
    }
    if (result.kind === "CIN") {
      return "Valid CIN format.";
    }
    if (result.kind === "LLPIN") {
      return "Valid LLPIN format.";
    }
    return "";
  }

  function replaceOInDigitPositions(str, digitCheckFn) {
    var out = "";
    var replaced = [];
    for (var i = 0; i < str.length; i++) {
      if (str[i] === "O" && digitCheckFn(i)) {
        out += "0";
        replaced.push(i);
      } else {
        out += str[i];
      }
    }
    return { text: out, positions: replaced };
  }

  function analyzeCinChars(str, result, currentYear, offsetMap) {
    // offsetMap maps index in `str` (no spaces) to index in `result.cleaned` (which may have spaces).
    function idx(i) {
      return offsetMap ? offsetMap[i] : i;
    }

    function range(start, end) {
      return {
        start: idx(start),
        end: idx(end - 1) + 1
      };
    }

    result.kind = "CIN";

    // Position 1 (index 0): L or U
    var listingChar = str[0];
    if (listingChar === "L") {
      result.listed = "Listed";
    } else if (listingChar === "U") {
      result.listed = "Unlisted";
    } else {
      addIssue(
        result,
        "wrong",
        "listing",
        "First character must be L (listed) or U (unlisted), found '" + listingChar + "'."
      );
      var r0 = range(0, 1);
      addHighlight(result, r0.start, r0.end, "wrong", "listing", "Must be L or U");
    }

    // Positions 2-6 (indices 1-5): 5-digit industry code
    var ind = str.slice(1, 6);
    result.industryCode = ind;
    var indValidDigits = true;
    for (var i = 1; i <= 5; i++) {
      if (str[i] === "O") {
        indValidDigits = false;
        addIssue(result, "wrong", "industry", "Letter O typed instead of digit 0 at position " + (i + 1) + " (industry code).");
        addHighlight(result, idx(i), idx(i) + 1, "wrong", "industry", "Letter O instead of digit 0");
      } else if (!isDigitChar(str[i])) {
        indValidDigits = false;
        addIssue(result, "wrong", "industry", "Industry code must be 5 digits; found '" + str[i] + "' at position " + (i + 1) + ".");
        addHighlight(result, idx(i), idx(i) + 1, "wrong", "industry", "Must be a digit (0-9)");
      }
    }
    if (indValidDigits) {
      var indInfo = lookupIndustry(ind);
      result.industry = indInfo;
      if (!indInfo.foundInEither) {
        addIssue(
          result,
          "check this",
          "industry",
          "Industry division '" + indInfo.division + "' is not listed in NIC 2004 or NIC 2008."
        );
        var ri = range(1, 3);
        addHighlight(result, ri.start, ri.end, "check", "industry", "Division not in NIC 2004 or NIC 2008");
      }
    }

    // Positions 7-8 (indices 6-7): state or registrar code
    var stCode = str.slice(6, 8);
    result.stateCode = stCode;
    var stateInfo = lookupStateOrRegistrar(stCode);
    if (stateInfo) {
      result.state = stateInfo.state;
      result.registrar = stateInfo.registrar;
      result.stateDisplay = stateInfo.display;
    } else {
      addIssue(
        result,
        "wrong",
        "state",
        "Unknown state or registrar code '" + stCode + "' at positions 7-8."
      );
      var rs = range(6, 8);
      addHighlight(result, rs.start, rs.end, "wrong", "state", "Unknown state or registrar code");
    }

    // Positions 9-12 (indices 8-11): year (1850 to currentYear)
    var yrStr = str.slice(8, 12);
    var yrValidDigits = true;
    for (var j = 8; j <= 11; j++) {
      if (str[j] === "O") {
        yrValidDigits = false;
        addIssue(result, "wrong", "year", "Letter O typed instead of digit 0 at position " + (j + 1) + " (year).");
        addHighlight(result, idx(j), idx(j) + 1, "wrong", "year", "Letter O instead of digit 0");
      } else if (!isDigitChar(str[j])) {
        yrValidDigits = false;
        addIssue(result, "wrong", "year", "Year must be 4 digits; found '" + str[j] + "' at position " + (j + 1) + ".");
        addHighlight(result, idx(j), idx(j) + 1, "wrong", "year", "Must be a digit (0-9)");
      }
    }
    if (yrValidDigits) {
      var yr = parseInt(yrStr, 10);
      result.year = yr;
      if (yr < MIN_YEAR || yr > currentYear) {
        addIssue(
          result,
          "wrong",
          "year",
          "Year " + yrStr + " is out of range. Expected " + MIN_YEAR + " to " + currentYear + "."
        );
        var ry = range(8, 12);
        addHighlight(result, ry.start, ry.end, "wrong", "year", "Year must be " + MIN_YEAR + "-" + currentYear);
      }
    }

    // Positions 13-15 (indices 12-14): company type
    var typeCode = str.slice(12, 15);
    result.companyTypeCode = typeCode;
    if (Object.prototype.hasOwnProperty.call(COMPANY_TYPES, typeCode)) {
      result.companyType = COMPANY_TYPES[typeCode];
    } else {
      addIssue(
        result,
        "wrong",
        "companyType",
        "Unknown company type code '" + typeCode + "' at positions 13-15."
      );
      var rt = range(12, 15);
      addHighlight(result, rt.start, rt.end, "wrong", "companyType", "Unknown company type code");
    }

    // Positions 16-21 (indices 15-20): registration number (6 digits)
    var reg = str.slice(15, 21);
    result.registrationNumber = reg;
    var regValidDigits = true;
    for (var k = 15; k <= 20; k++) {
      if (str[k] === "O") {
        regValidDigits = false;
        addIssue(result, "wrong", "registrationNumber", "Letter O typed instead of digit 0 at position " + (k + 1) + " (registration number).");
        addHighlight(result, idx(k), idx(k) + 1, "wrong", "registrationNumber", "Letter O instead of digit 0");
      } else if (!isDigitChar(str[k])) {
        regValidDigits = false;
        addIssue(result, "wrong", "registrationNumber", "Registration number must be 6 digits; found '" + str[k] + "' at position " + (k + 1) + ".");
        addHighlight(result, idx(k), idx(k) + 1, "wrong", "registrationNumber", "Must be a digit (0-9)");
      }
    }

    // Possible-but-odd ("check this") rules
    if (listingChar === "L" && (typeCode === "PTC" || typeCode === "OPC")) {
      addIssue(
        result,
        "check this",
        "listing",
        "Listed (L) with " + typeCode + " (" + COMPANY_TYPES[typeCode] + ") is unusual. Check this number carefully."
      );
      var rl = range(0, 1);
      var rtp = range(12, 15);
      addHighlight(result, rl.start, rl.end, "check", "listing", "Unusual with " + typeCode);
      addHighlight(result, rtp.start, rtp.end, "check", "companyType", "Unusual with L (listed)");
    }

    if (listingChar === "L" && (typeCode === "FTC" || typeCode === "NPL")) {
      addIssue(
        result,
        "check this",
        "listing",
        "Unusual for this company type to be listed."
      );
      var rl2 = range(0, 1);
      var rtp2 = range(12, 15);
      addHighlight(result, rl2.start, rl2.end, "check", "listing", "Unusual with " + typeCode);
      addHighlight(result, rtp2.start, rtp2.end, "check", "companyType", "Unusual with L (listed)");
    }

    if (yrValidDigits && typeCode === "OPC" && yr >= MIN_YEAR && yr < 2014) {
      addIssue(
        result,
        "check this",
        "year",
        "One Person Companies started in 2014. This is possible if an older company converted."
      );
      var ryo = range(8, 12);
      var rto = range(12, 15);
      addHighlight(result, ryo.start, ryo.end, "check", "year", "Before 2014 (OPC start year)");
      addHighlight(result, rto.start, rto.end, "check", "companyType", "OPC with year before 2014");
    }

    if (regValidDigits && reg === "000000") {
      addIssue(
        result,
        "check this",
        "registrationNumber",
        "Registration number is 000000, which is unusual. Check this number carefully."
      );
      var rr = range(15, 21);
      addHighlight(result, rr.start, rr.end, "check", "registrationNumber", "All-zero registration number");
    }

    // Build suggested fix for O -> 0 without applying it silently.
    var oFix = replaceOInDigitPositions(str, isCinDigitIndex);
    if (oFix.positions.length > 0) {
      result.suggestion = oFix.text;
    }
  }

  function analyzeLlpin(str, result, offsetMap, missingHyphen) {
    function idx(i) {
      return offsetMap ? offsetMap[i] : i;
    }

    result.kind = "LLPIN";
    result.companyType = "LLP";
    result.listed = "Not in the number";
    result.state = "Not in the number";
    result.stateDisplay = "Not in the number";
    result.year = "Not in the number";

    var letters = str.slice(0, 3);
    var digitsStart = missingHyphen ? 3 : 4;
    var digits = str.slice(digitsStart, digitsStart + 4);
    result.registrationNumber = digits;

    var hasOInDigits = false;
    var hasBadDigits = false;

    for (var i = 0; i < 3; i++) {
      if (!isLetterChar(str[i])) {
        addIssue(result, "wrong", "prefix", "LLPIN must start with 3 letters; found '" + str[i] + "' at position " + (i + 1) + ".");
        addHighlight(result, idx(i), idx(i) + 1, "wrong", "prefix", "Must be a letter (A-Z)");
      }
    }

    for (var d = 0; d < 4; d++) {
      var pos = digitsStart + d;
      var ch = str[pos];
      if (ch === "O") {
        hasOInDigits = true;
        addIssue(result, "wrong", "registrationNumber", "Letter O typed instead of digit 0 in LLPIN digits at position " + (pos + 1) + ".");
        addHighlight(result, idx(pos), idx(pos) + 1, "wrong", "registrationNumber", "Letter O instead of digit 0");
      } else if (!isDigitChar(ch)) {
        hasBadDigits = true;
        addIssue(result, "wrong", "registrationNumber", "LLPIN must end with 4 digits; found '" + ch + "' at position " + (pos + 1) + ".");
        addHighlight(result, idx(pos), idx(pos) + 1, "wrong", "registrationNumber", "Must be a digit (0-9)");
      }
    }

    if (missingHyphen) {
      addIssue(
        result,
        "check this",
        "format",
        "Missing hyphen in LLPIN. Expected format is AAA-1234."
      );
      addHighlight(result, idx(2), idx(3) + 1, "check", "format", "Missing hyphen between letters and digits");
    }

    if (!hasOInDigits && !hasBadDigits && digits === "0000") {
      addIssue(
        result,
        "check this",
        "registrationNumber",
        "Numbers normally don't end in all zeros."
      );
      addHighlight(
        result,
        idx(digitsStart),
        idx(digitsStart + 3) + 1,
        "check",
        "registrationNumber",
        "All-zero LLPIN ending"
      );
    }

    if (missingHyphen || hasOInDigits) {
      var fixedDigits = digits.replace(/O/g, "0");
      result.suggestion = letters + "-" + fixedDigits;
    } else if (!hasBadDigits && result.issues.length === 0) {
      result.suggestion = null;
    }
  }

  function compactWithMap(str) {
    var compact = "";
    var map = [];
    var spaceIndices = [];
    for (var i = 0; i < str.length; i++) {
      if (isWhitespace(str[i])) {
        spaceIndices.push(i);
      } else {
        compact += str[i];
        map.push(i);
      }
    }
    return { compact: compact, map: map, spaceIndices: spaceIndices };
  }

  function checkOne(raw, options) {
    var opts = options || {};
    var currentYear = typeof opts.currentYear === "number" ? opts.currentYear : new Date().getFullYear();
    var lineNumber = typeof opts.lineNumber === "number" ? opts.lineNumber : 1;

    var tidied = tidyInput(raw);
    var cleaned = tidied.cleaned;
    var result = baseResult(tidied.raw, cleaned, tidied.changes, lineNumber);

    if (cleaned.length === 0) {
      result.issues.push({ level: "wrong", field: "input", message: "Line is empty." });
      result.explanation = "Line is empty.";
      return result;
    }

    var mapped = compactWithMap(cleaned);
    var compact = mapped.compact;
    var hasInnerSpaces = mapped.spaceIndices.length > 0;

    if (hasInnerSpaces) {
      addIssue(result, "wrong", "spaces", "Contains space(s) inside the number. Remove internal spaces.");
      for (var s = 0; s < mapped.spaceIndices.length; s++) {
        var si = mapped.spaceIndices[s];
        addHighlight(result, si, si + 1, "wrong", "spaces", "Space inside number");
      }
    }

    // 1. Foreign company number (FCRN): F followed by digits
    if (/^F[0-9]+$/.test(compact)) {
      result.kind = "Not a CIN or LLPIN";
      result.listed = null;
      result.state = null;
      result.stateDisplay = null;
      result.year = null;
      result.companyType = null;
      result.registrationNumber = null;
      addIssue(
        result,
        "wrong",
        "kind",
        "Starts with F followed by digits. This may be a foreign company number (FCRN), not a CIN or LLPIN."
      );
      addHighlight(result, 0, cleaned.length, "wrong", "kind", "Not a CIN or LLPIN");
      result.status = computeStatus(result.issues);
      result.explanation = buildSummaryText(result);
      return result;
    }

    // 2. LLPIN with hyphen: 3 letters + "-" + 4 chars (digits or O typo)
    if (/^[A-Z]{3}-[A-Z0-9]{4}$/.test(compact)) {
      analyzeLlpin(compact, result, mapped.map, false);
      if (hasInnerSpaces) {
        result.suggestion = (result.suggestion || compact);
      }
      result.status = computeStatus(result.issues);
      result.explanation = buildSummaryText(result);
      return result;
    }

    // 3. LLPIN without hyphen: 3 letters + 4 digits (or O typo)
    if (/^[A-Z]{3}[0-9O]{4}$/.test(compact)) {
      analyzeLlpin(compact, result, mapped.map, true);
      result.status = computeStatus(result.issues);
      result.explanation = buildSummaryText(result);
      return result;
    }

    // 4. CIN: 21 non-space characters
    if (compact.length === 21) {
      analyzeCinChars(compact, result, currentYear, mapped.map);
      if (hasInnerSpaces) {
        // Suggest the space-free version (with any O->0 fix in digit positions already applied).
        var cinOFix = replaceOInDigitPositions(compact, isCinDigitIndex);
        result.suggestion = cinOFix.text;
      }
      result.status = computeStatus(result.issues);
      result.explanation = buildSummaryText(result);
      return result;
    }

    // 5. Wrong length / unrecognised format
    if (compact.length < 21 && (compact[0] === "L" || compact[0] === "U") && compact.length >= 10) {
      result.kind = "CIN";
      addIssue(
        result,
        "wrong",
        "length",
        "Too short for a CIN: has " + compact.length + " character(s), expected 21."
      );
      addHighlight(result, 0, cleaned.length, "wrong", "length", "Expected 21 characters for a CIN");
    } else if (compact.length > 21) {
      result.kind = "CIN";
      addIssue(
        result,
        "wrong",
        "length",
        "Too long for a CIN: has " + compact.length + " character(s), expected 21."
      );
      addHighlight(result, 0, cleaned.length, "wrong", "length", "Expected 21 characters for a CIN");
    } else {
      addIssue(
        result,
        "wrong",
        "format",
        "Does not match CIN (21 characters) or LLPIN (AAA-1234) format. Found " + compact.length + " character(s)."
      );
      addHighlight(result, 0, cleaned.length, "wrong", "format", "Unrecognised format");
    }

    if (hasInnerSpaces) {
      result.suggestion = compact;
    }

    result.status = computeStatus(result.issues);
    result.explanation = buildSummaryText(result);
    return result;
  }

  function sortResults(results, mode) {
    var copy = results.slice();
    if (mode === "pasted-order" || mode === "pasted") {
      copy.sort(function (a, b) {
        return a.lineNumber - b.lineNumber;
      });
      return copy;
    }
    // Default: problems first (wrong -> check this -> looks right), then pasted order.
    copy.sort(function (a, b) {
      var diff = STATUS_PRIORITY[a.status] - STATUS_PRIORITY[b.status];
      if (diff !== 0) return diff;
      return a.lineNumber - b.lineNumber;
    });
    return copy;
  }

  function getDuplicateKey(result) {
    if (result.kind === "LLPIN") {
      return "LLPIN:" + result.cleaned.replace(/[\s-]+/g, "");
    }
    return result.cleaned;
  }

  function checkBatch(text, options) {
    var opts = options || {};
    var input = typeof text === "string" ? text : "";
    var rawLines = input.split(/\r?\n/);

    // Collect non-blank lines (blank lines do not count toward the 5,000 limit).
    var nonBlankLines = [];
    for (var n = 0; n < rawLines.length; n++) {
      if (rawLines[n].trim().length > 0) {
        nonBlankLines.push({ raw: rawLines[n], lineNumber: n + 1 });
      }
    }

    if (nonBlankLines.length === 0) {
      return {
        empty: true,
        tooManyLines: false,
        limit: MAX_LINES,
        totalLines: input === "" ? 0 : rawLines.length,
        checkedCount: 0,
        summary: {
          total: 0,
          looksRight: 0,
          checkThis: 0,
          wrong: 0,
          duplicates: 0,
          cin: 0,
          llpin: 0,
          other: 0
        },
        results: [],
        sortedResults: []
      };
    }

    if (nonBlankLines.length > MAX_LINES) {
      return {
        empty: false,
        tooManyLines: true,
        limit: MAX_LINES,
        totalLines: nonBlankLines.length,
        checkedCount: 0,
        message: "Too many lines (" + nonBlankLines.length + " non-blank lines). Please split the list into batches of " + MAX_LINES + " lines or fewer.",
        summary: {
          total: 0,
          looksRight: 0,
          checkThis: 0,
          wrong: 0,
          duplicates: 0,
          cin: 0,
          llpin: 0,
          other: 0
        },
        results: [],
        sortedResults: []
      };
    }

    var results = [];
    var seen = Object.create(null);

    for (var i = 0; i < nonBlankLines.length; i++) {
      var res = checkOne(nonBlankLines[i].raw, {
        currentYear: opts.currentYear,
        lineNumber: nonBlankLines[i].lineNumber
      });
      var key = getDuplicateKey(res);
      if (!seen[key]) {
        seen[key] = { firstLine: res.lineNumber, items: [res] };
      } else {
        seen[key].items.push(res);
      }
      results.push(res);
    }

    // Mark only later copies of repeated numbers (leave the first copy unmarked).
    var duplicateRows = 0;
    var keys = Object.keys(seen);
    for (var k = 0; k < keys.length; k++) {
      var entry = seen[keys[k]];
      if (entry.items.length > 1) {
        for (var m = 1; m < entry.items.length; m++) {
          entry.items[m].isDuplicate = true;
          entry.items[m].duplicateCount = entry.items.length;
          entry.items[m].duplicateOfLine = entry.firstLine;
          duplicateRows++;
        }
      }
    }

    var summary = {
      total: results.length,
      looksRight: 0,
      checkThis: 0,
      wrong: 0,
      duplicates: duplicateRows,
      cin: 0,
      llpin: 0,
      other: 0
    };

    for (var r = 0; r < results.length; r++) {
      var item = results[r];
      if (item.status === "looks right") summary.looksRight++;
      else if (item.status === "check this") summary.checkThis++;
      else summary.wrong++;

      if (item.kind === "CIN") summary.cin++;
      else if (item.kind === "LLPIN") summary.llpin++;
      else summary.other++;
    }

    return {
      empty: false,
      tooManyLines: false,
      limit: MAX_LINES,
      totalLines: rawLines.length,
      checkedCount: results.length,
      summary: summary,
      results: results,
      sortedResults: sortResults(results, "problems-first")
    };
  }

  function formatExcelTextCode(value) {
    if (value === null || value === undefined || value === "") {
      return "";
    }
    var str = String(value);
    // Wrap pure digit codes in ="..." so Excel keeps leading zeros as text.
    if (/^[0-9]+$/.test(str)) {
      return '="' + str + '"';
    }
    return str;
  }

  function escapeCsvField(value, preserveExcelText) {
    var str = value === null || value === undefined ? "" : String(value);
    if (preserveExcelText && /^="[0-9]+"$/.test(str)) {
      return '"' + str.replace(/"/g, '""') + '"';
    }
    // Neutralise spreadsheet formula injection for untrusted pasted text.
    if (/^[=+\-@\t\r]/.test(str)) {
      str = "'" + str;
    }
    if (/[",\r\n]/.test(str)) {
      return '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
  }

  function toCsv(results) {
    var headers = [
      "Line",
      "Input",
      "Tidied",
      "Status",
      "Type",
      "Listed",
      "State",
      "Year",
      "Company Type",
      "Industry code on the CIN",
      "NIC 2004 (first 2 digits)",
      "NIC 2008 (first 2 digits)",
      "Industry code note",
      "Registration Number",
      "Duplicate",
      "Tidied Changes",
      "Suggestion",
      "Details"
    ];

    var lines = [headers.map(function (h) { return escapeCsvField(h, false); }).join(",")];
    for (var i = 0; i < results.length; i++) {
      var r = results[i];
      var dupText = r.isDuplicate ? "Repeat of line " + r.duplicateOfLine : "";
      var indNote = r.industry ? r.industry.note + " " + r.industry.activityNote : "";
      var row = [
        escapeCsvField(r.lineNumber, false),
        escapeCsvField(r.raw, false),
        escapeCsvField(r.cleaned, false),
        escapeCsvField(r.status, false),
        escapeCsvField(r.kind, false),
        escapeCsvField(r.listed || "", false),
        escapeCsvField(r.stateDisplay || r.state || "", false),
        escapeCsvField(r.year === null ? "" : r.year, false),
        escapeCsvField(r.companyType || "", false),
        escapeCsvField(formatExcelTextCode(r.industryCode), true),
        escapeCsvField(r.industry ? r.industry.nic2004Text : "", false),
        escapeCsvField(r.industry ? r.industry.nic2008Text : "", false),
        escapeCsvField(indNote, false),
        escapeCsvField(formatExcelTextCode(r.registrationNumber), true),
        escapeCsvField(dupText, false),
        escapeCsvField(r.changes.join("; "), false),
        escapeCsvField(r.suggestion || "", false),
        escapeCsvField(r.explanation || "", false)
      ];
      lines.push(row.join(","));
    }
    return lines.join("\r\n");
  }

  return {
    MAX_LINES: MAX_LINES,
    MIN_YEAR: MIN_YEAR,
    STATE_CODES: STATE_CODES,
    REGISTRAR_CODES: REGISTRAR_CODES,
    COMPANY_TYPES: COMPANY_TYPES,
    NIC_2004: NIC_2004,
    NIC_2008: NIC_2008,
    checkOne: checkOne,
    checkBatch: checkBatch,
    sortResults: sortResults,
    toCsv: toCsv,
    lookupIndustry: lookupIndustry,
    lookupStateOrRegistrar: lookupStateOrRegistrar
  };
});
