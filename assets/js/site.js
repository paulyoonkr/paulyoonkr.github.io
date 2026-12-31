(function () {
  "use strict";

  // 1. Home page feed filter (All / Projects / Activities / Study)
  function initHomeFilter() {
    var filterBar = document.querySelector("[data-home-filters]");
    if (!filterBar) return;

    var list = document.querySelector("[data-home-list]");
    var empty = document.querySelector("[data-home-empty]");
    var tabs = Array.prototype.slice.call(filterBar.querySelectorAll("[data-filter]"));
    var cards = list ? Array.prototype.slice.call(list.querySelectorAll("[data-kind]")) : [];

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var selected = tab.getAttribute("data-filter") || "all";

        tabs.forEach(function (item) {
          var active = item === tab;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-selected", active ? "true" : "false");
        });

        var visibleCount = 0;
        cards.forEach(function (card) {
          var kind = card.getAttribute("data-kind") || "";
          var show = selected === "all" || kind === selected;
          card.hidden = !show;
          if (show) visibleCount++;
        });

        if (empty) {
          empty.hidden = visibleCount > 0;
        }
      });
    });
  }

  // 2. Study page subject filter
  function initStudyFilter() {
    var filterBar = document.querySelector("[data-study-filters]");
    if (!filterBar) return;

    var list = document.querySelector("[data-study-list]");
    var empty = document.querySelector("[data-study-empty]");
    var tabs = Array.prototype.slice.call(filterBar.querySelectorAll("[data-filter]"));
    var cards = list ? Array.prototype.slice.call(list.querySelectorAll("[data-subject]")) : [];

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var selected = tab.getAttribute("data-filter") || "all";

        tabs.forEach(function (item) {
          var active = item === tab;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-selected", active ? "true" : "false");
        });

        var visibleCount = 0;
        cards.forEach(function (card) {
          var subject = card.getAttribute("data-subject") || "";
          var show = selected === "all" || subject === selected;
          card.hidden = !show;
          if (show) visibleCount++;
        });

        if (empty) {
          empty.hidden = visibleCount > 0;
        }
      });
    });
  }

  // 3. Profile collapsible timeline sections ("Show more" / "Show less")
  function initCollapsibleLists() {
    var lists = document.querySelectorAll("[data-collapsible-list]");
    lists.forEach(function (list) {
      var limit = parseInt(list.getAttribute("data-visible-limit"), 10) || 3;
      var items = Array.prototype.slice.call(list.children);
      if (items.length <= limit) return;

      var expanded = false;
      var extraCount = items.length - limit;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "show-more-btn";

      function update() {
        items.forEach(function (item, idx) {
          var hide = !expanded && idx >= limit;
          item.hidden = hide;
          item.style.display = hide ? "none" : "";
        });
        btn.textContent = expanded ? "Show less" : "Show more (+" + extraCount + ")";
        btn.setAttribute("aria-expanded", expanded ? "true" : "false");
      }

      btn.addEventListener("click", function () {
        expanded = !expanded;
        update();
      });

      list.insertAdjacentElement("afterend", btn);
      update();
    });
  }

  // 4. Code block copy button
  function initCodeCopy() {
    var blocks = document.querySelectorAll("div.highlighter-rouge, pre.highlight");
    blocks.forEach(function (block) {
      if (block.querySelector(".code-copy-btn")) return;
      if (block.tagName === "PRE" && block.parentElement && block.parentElement.classList.contains("highlighter-rouge")) {
        return;
      }

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "code-copy-btn";
      btn.textContent = "Copy";

      btn.addEventListener("click", function () {
        var code = block.querySelector("code");
        var text = code ? code.innerText : block.innerText;
        if (!navigator.clipboard) return;
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = "Copied!";
          setTimeout(function () {
            btn.textContent = "Copy";
          }, 1500);
        });
      });

      block.appendChild(btn);
    });
  }

  // 5. KaTeX math auto-rendering ($...$, $$...$$, \(...\), \[...\])
  function initMath() {
    if (typeof renderMathInElement !== "function") return;
    var root = document.querySelector(".article-body") || document.querySelector("main.site-main");
    if (!root) return;
    renderMathInElement(root, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\[", right: "\\]", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false }
      ],
      throwOnError: false
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHomeFilter();
    initStudyFilter();
    initCollapsibleLists();
    initCodeCopy();
    initMath();
  });
})();
