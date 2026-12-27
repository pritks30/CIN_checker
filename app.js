/*
 * Screen logic for the CIN & LLPIN Format Checker.
 * Depends on window.CinChecker from rules.js.
 *
 * Security & privacy:
 *   - Uses DOM creation + textContent everywhere (no innerHTML with user input).
 *   - No fetch / XMLHttpRequest, no cookies, no localStorage, no analytics.
 */
(function () {
  "use strict";

  var Checker = window.CinChecker;

  var EXAMPLE_INPUT = [
    "L17110MH1973PLC019786",
    "  u72900pn2022ptc123456  ",
    "U72900TZ2021PTC000123",
    "U72900OR2005PLC008765",
    "U72900TG2024PTC123456",
    "U72900MH2008OPC123456",
    "L72900MH2021PTC123456",
    "L72900MH2021NPL123456",
    "U72900MH2021PTC000000",
    "U729O0 MH 2021PTC123456",
    "U72900XX2021PTC123456",
    "U72900DL2099PTC123456",
    "AAA-1234",
    "aaa1234",
    "AAA-0000",
    "F04662",
    "U72900PN2022PTC123456"
  ].join("\n");

  var textarea = document.getElementById("numbers-input");
  var lineCounter = document.getElementById("line-counter");
  var checkBtn = document.getElementById("check-btn");
  var exampleBtn = document.getElementById("example-btn");
  var emptyExampleBtn = document.getElementById("empty-example-btn");
  var clearBtn = document.getElementById("clear-btn");
  var alertBox = document.getElementById("alert-box");
  var emptyState = document.getElementById("empty-state");
  var resultsSection = document.getElementById("results-section");
  var resultsTable = document.querySelector(".results-table");
  var sortProblemsBtn = document.getElementById("sort-problems-btn");
  var sortPastedBtn = document.getElementById("sort-pasted-btn");
  var csvBtn = document.getElementById("csv-btn");

  var countTotal = document.getElementById("count-total");
  var countWrong = document.getElementById("count-wrong");
  var countCheck = document.getElementById("count-check");
  var countOk = document.getElementById("count-ok");
  var countDuplicates = document.getElementById("count-duplicates");

  var COLUMN_COUNT = 9;

  var state = {
    batch: null,
    sortMode: "problems-first",
    openLines: Object.create(null)
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function countNonBlankLines(text) {
    if (!text) return 0;
    var lines = text.split(/\r?\n/);
    var count = 0;
    for (var i = 0; i < lines.length; i++) {
      if (lines[i].trim().length > 0) count++;
    }
    return count;
  }

  function updateLineCounter() {
    var count = countNonBlankLines(textarea.value);
    lineCounter.textContent = count.toLocaleString() + " / " + Checker.MAX_LINES.toLocaleString() + " lines";
    lineCounter.classList.toggle("is-over", count > Checker.MAX_LINES);
    clearBtn.hidden = textarea.value.length === 0 && !state.batch;
  }

  function showAlert(message) {
    alertBox.textContent = message;
    alertBox.hidden = false;
  }

  function hideAlert() {
    alertBox.textContent = "";
    alertBox.hidden = true;
  }

  // Safely merge overlapping highlights by picking the highest severity per character.
  function renderHighlightedNumber(text, highlights) {
    var wrap = el("div", "num-display");
    var len = text.length;
    var severity = new Array(len);
    var tips = new Array(len);

    for (var i = 0; i < len; i++) {
      severity[i] = 0; // 0 = normal, 1 = check, 2 = wrong
      tips[i] = "";
    }

    for (var h = 0; h < highlights.length; h++) {
      var item = highlights[h];
      var level = item.type === "wrong" ? 2 : 1;
      var start = Math.max(0, item.start);
      var end = Math.min(len, item.end);
      for (var pos = start; pos < end; pos++) {
        if (level > severity[pos]) {
          severity[pos] = level;
          tips[pos] = item.message || "";
        } else if (level === severity[pos] && item.message && tips[pos].indexOf(item.message) === -1) {
          tips[pos] = tips[pos] ? tips[pos] + " | " + item.message : item.message;
        }
      }
    }

    for (var c = 0; c < len; c++) {
      var ch = text[c];
      if (/\s/.test(ch)) {
        var sp = el("span", "char-space", "\u00b7");
        sp.title = tips[c] || "Space inside number";
        sp.setAttribute("aria-label", "space inside number");
        wrap.appendChild(sp);
      } else if (severity[c] === 2) {
        var bad = el("span", "char-wrong", ch);
        if (tips[c]) bad.title = tips[c];
        wrap.appendChild(bad);
      } else if (severity[c] === 1) {
        var chk = el("span", "char-check", ch);
        if (tips[c]) chk.title = tips[c];
        wrap.appendChild(chk);
      } else {
        wrap.appendChild(document.createTextNode(ch));
      }
    }

    return wrap;
  }

  function makeStatusBadge(status) {
    if (status === "looks right") {
      return el("span", "badge badge-ok", "Looks right");
    }
    if (status === "check this") {
      return el("span", "badge badge-check", "Check this");
    }
    return el("span", "badge badge-wrong", "Wrong");
  }

  function makeCell(label, className) {
    var td = document.createElement("td");
    if (className) td.className = className;
    td.setAttribute("data-label", label);
    return td;
  }

  function buildRowGroup(item) {
    var tbody = el("tbody", "result-group");
    if (item.status === "looks right") tbody.classList.add("row-ok");
    else if (item.status === "check this") tbody.classList.add("row-check");
    else tbody.classList.add("row-wrong");

    if (item.kind === "CIN") tbody.classList.add("kind-cin");
    else if (item.kind === "LLPIN") tbody.classList.add("kind-llpin");
    else tbody.classList.add("kind-other");

    var mainTr = el("tr", "row-main");

    // Line number
    var tdLine = makeCell("Line", "col-line");
    tdLine.textContent = String(item.lineNumber);
    mainTr.appendChild(tdLine);

    // Number + highlights + tidied changes + suggested fix (no error list here)
    var tdNum = makeCell("Number", "col-number");
    var numContent = el("div");
    numContent.appendChild(renderHighlightedNumber(item.cleaned, item.highlights));

    if (item.changes.length > 0) {
      numContent.appendChild(
        el("div", "meta-line", "Tidied: " + item.changes.join(", ") + ".")
      );
    }

    if (item.suggestion) {
      var sug = el("div", "suggestion-line");
      sug.appendChild(document.createTextNode("Suggested fix: "));
      sug.appendChild(el("span", "suggestion-code", item.suggestion));
      numContent.appendChild(sug);
    }

    tdNum.appendChild(numContent);
    mainTr.appendChild(tdNum);

    // Result badge + repeat marker
    var tdStatus = makeCell("Result", "col-status");
    var statusWrap = el("div");
    statusWrap.appendChild(makeStatusBadge(item.status));
    if (item.isDuplicate) {
      statusWrap.appendChild(document.createElement("br"));
      statusWrap.appendChild(el("span", "badge-dup", "Repeat of line " + item.duplicateOfLine));
    }
    tdStatus.appendChild(statusWrap);
    mainTr.appendChild(tdStatus);

    // Entity kind (CIN / LLPIN / Not a CIN or LLPIN / Unknown)
    var tdKind = makeCell("Entity", "col-kind");
    var entityLabel = item.kind === "CIN"
      ? "Company (CIN)"
      : item.kind === "LLPIN"
        ? "LLP (LLPIN)"
        : item.kind;
    tdKind.textContent = entityLabel;
    mainTr.appendChild(tdKind);

    // Listed / Unlisted
    var tdListed = makeCell("Listing", "col-listed");
    tdListed.textContent = item.listed || "\u2014";
    if (item.listed === "Not in the number") tdListed.classList.add("muted");
    mainTr.appendChild(tdListed);

    // State (always a state/UT for CIN; registrar office shown as note)
    var tdState = makeCell("State", "col-state");
    tdState.textContent = item.stateDisplay || item.state || "\u2014";
    if (item.state === "Not in the number") tdState.classList.add("muted");
    mainTr.appendChild(tdState);

    // Year of incorporation
    var tdYear = makeCell("Year", "col-year");
    tdYear.textContent = item.year === null || item.year === undefined ? "\u2014" : String(item.year);
    if (item.year === "Not in the number") tdYear.classList.add("muted");
    mainTr.appendChild(tdYear);

    // Company type only (industry details open via the Details button on the right)
    var tdType = makeCell("Type", "col-type");
    tdType.textContent = item.companyType || "\u2014";
    mainTr.appendChild(tdType);

    // Phone-only single-line note for LLPs (hidden on laptop table)
    if (item.kind === "LLPIN") {
      var tdLlpNote = el("td", "col-llp-note", "State, year and listing are not in the number.");
      mainTr.appendChild(tdLlpNote);
    }

    // Small Details button on the right of each row with industry code details
    var tdActions = makeCell("Details", "col-actions");
    var detailsRow = null;

    if (item.industry) {
      var detailsId = "details-line-" + item.lineNumber;
      var isOpen = Boolean(state.openLines[item.lineNumber]);

      var btn = el("button", "details-btn", isOpen ? "Hide details" : "Details");
      btn.type = "button";
      btn.setAttribute("aria-expanded", String(isOpen));
      btn.setAttribute("aria-controls", detailsId);

      detailsRow = el("tr", "row-details");
      detailsRow.id = detailsId;
      detailsRow.hidden = !isOpen;

      var tdDetails = document.createElement("td");
      tdDetails.colSpan = COLUMN_COUNT;

      var indBox = el("div", "industry-box");
      indBox.appendChild(
        el(
          "p",
          "industry-title",
          "Industry code on the CIN: " + item.industry.code + " (division " + item.industry.division + ")"
        )
      );

      var grid = el("div", "industry-grid");
      var nic04 = el("p", "industry-row");
      nic04.appendChild(el("span", "industry-label", "NIC 2004: "));
      nic04.appendChild(document.createTextNode(item.industry.nic2004Text));
      grid.appendChild(nic04);

      var nic08 = el("p", "industry-row");
      nic08.appendChild(el("span", "industry-label", "NIC 2008: "));
      nic08.appendChild(document.createTextNode(item.industry.nic2008Text));
      grid.appendChild(nic08);
      indBox.appendChild(grid);

      var notes = el("div", "industry-notes");
      notes.appendChild(el("p", "", item.industry.note));
      notes.appendChild(el("p", "", item.industry.activityNote));
      indBox.appendChild(notes);

      tdDetails.appendChild(indBox);
      detailsRow.appendChild(tdDetails);

      btn.addEventListener("click", (function (lineNo, buttonEl, rowEl) {
        return function () {
          var nextOpen = !state.openLines[lineNo];
          state.openLines[lineNo] = nextOpen;
          buttonEl.setAttribute("aria-expanded", String(nextOpen));
          buttonEl.textContent = nextOpen ? "Hide details" : "Details";
          rowEl.hidden = !nextOpen;
        };
      })(item.lineNumber, btn, detailsRow));

      tdActions.appendChild(btn);
    }

    mainTr.appendChild(tdActions);
    tbody.appendChild(mainTr);

    // Full-width error / check-this message row below the main row
    if (item.issues.length > 0) {
      var msgTr = el("tr", "row-message");
      var msgTd = document.createElement("td");
      msgTd.colSpan = COLUMN_COUNT;

      var barClass = item.status === "wrong" ? "message-bar message-bar-wrong" : "message-bar message-bar-check";
      var bar = el("div", barClass);

      if (item.issues.length === 1) {
        bar.textContent = item.issues[0].message;
      } else {
        var ul = el("ul", "message-bar-list");
        for (var i = 0; i < item.issues.length; i++) {
          ul.appendChild(el("li", "", item.issues[i].message));
        }
        bar.appendChild(ul);
      }

      msgTd.appendChild(bar);
      msgTr.appendChild(msgTd);
      tbody.appendChild(msgTr);
    }

    if (detailsRow) {
      tbody.appendChild(detailsRow);
    }

    return tbody;
  }

  function renderSummary(summary) {
    countTotal.textContent = summary.total.toLocaleString();
    countWrong.textContent = summary.wrong.toLocaleString();
    countCheck.textContent = summary.checkThis.toLocaleString();
    countOk.textContent = summary.looksRight.toLocaleString();
    countDuplicates.textContent = summary.duplicates.toLocaleString();
  }

  function clearResultGroups() {
    var oldGroups = resultsTable.querySelectorAll("tbody");
    for (var i = 0; i < oldGroups.length; i++) {
      resultsTable.removeChild(oldGroups[i]);
    }
  }

  function renderRows() {
    if (!state.batch) return;
    var rows = Checker.sortResults(state.batch.results, state.sortMode);

    clearResultGroups();
    var frag = document.createDocumentFragment();
    for (var i = 0; i < rows.length; i++) {
      frag.appendChild(buildRowGroup(rows[i]));
    }
    resultsTable.appendChild(frag);
  }

  function setSortMode(mode) {
    state.sortMode = mode;
    var problemsFirst = mode === "problems-first";
    sortProblemsBtn.classList.toggle("is-active", problemsFirst);
    sortProblemsBtn.setAttribute("aria-pressed", String(problemsFirst));
    sortPastedBtn.classList.toggle("is-active", !problemsFirst);
    sortPastedBtn.setAttribute("aria-pressed", String(!problemsFirst));
    renderRows();
  }

  function runCheck() {
    hideAlert();
    updateLineCounter();

    var batch = Checker.checkBatch(textarea.value);
    if (batch.empty) {
      state.batch = null;
      resultsSection.hidden = true;
      emptyState.hidden = false;
      clearBtn.hidden = textarea.value.length === 0;
      return;
    }

    if (batch.tooManyLines) {
      state.batch = null;
      resultsSection.hidden = true;
      emptyState.hidden = false;
      showAlert(batch.message);
      clearBtn.hidden = false;
      return;
    }

    state.batch = batch;
    state.openLines = Object.create(null);
    emptyState.hidden = true;
    resultsSection.hidden = false;
    clearBtn.hidden = false;

    renderSummary(batch.summary);
    renderRows();
  }

  function loadExample() {
    textarea.value = EXAMPLE_INPUT;
    runCheck();
  }

  function clearAll() {
    textarea.value = "";
    state.batch = null;
    state.openLines = Object.create(null);
    hideAlert();
    clearResultGroups();
    resultsSection.hidden = true;
    emptyState.hidden = false;
    updateLineCounter();
    textarea.focus();
  }

  function downloadCsv() {
    if (!state.batch || state.batch.results.length === 0) return;
    var rows = Checker.sortResults(state.batch.results, state.sortMode);
    var csv = Checker.toCsv(rows);
    var blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = "cin-llpin-check-results.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  textarea.addEventListener("input", updateLineCounter);
  textarea.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      runCheck();
    }
  });

  checkBtn.addEventListener("click", runCheck);
  exampleBtn.addEventListener("click", loadExample);
  emptyExampleBtn.addEventListener("click", loadExample);
  clearBtn.addEventListener("click", clearAll);
  sortProblemsBtn.addEventListener("click", function () {
    setSortMode("problems-first");
  });
  sortPastedBtn.addEventListener("click", function () {
    setSortMode("pasted-order");
  });
  csvBtn.addEventListener("click", downloadCsv);

  updateLineCounter();
})();
