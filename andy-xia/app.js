/* ============================================================
   app.js — DOM rendering, i18n, scroll chrome
   No imports on purpose: this must also work when opened as
   a plain file, with or without WebGL.
   ============================================================ */

(function () {
  "use strict";

  var DATA = window.PORTFOLIO_DATA;
  var ABBR = window.PORTFOLIO_ABBR;

  var root = document.documentElement;
  var current = "zh";

  var esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  /* ---------------------------------------------------------- chrome */

  function renderChrome(t) {
    document.title = t.meta.title;

    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t.meta.desc);

    var nav = document.getElementById("nav");
    nav.innerHTML = [
      ["#about", t.nav.about],
      ["#timeline", t.nav.timeline],
      ["#skills", t.nav.skills],
      ["#work", t.nav.work],
      ["#contact", t.nav.contact],
    ]
      .map(function (p) {
        return '<a href="' + p[0] + '">' + esc(p[1]) + "</a>";
      })
      .join("");

    var langWrap = document.getElementById("lang");
    langWrap.setAttribute("aria-label", t.ui.langLabel);
    langWrap.innerHTML = ["zh", "en", "ja"]
      .map(function (code) {
        var label = { zh: "中文", en: "EN", ja: "日本語" }[code];
        return (
          '<button type="button" data-lang="' +
          code +
          '" aria-pressed="' +
          (code === current ? "true" : "false") +
          '">' +
          esc(label) +
          "</button>"
        );
      })
      .join("");
  }

  /* ---------------------------------------------------------- hero */

  function renderHero(t) {
    var host = document.getElementById("hero");
    var meta = t.hero.meta
      .map(function (m) {
        return "<span>" + esc(m) + "</span>";
      })
      .join('<span class="sep">/</span>');

    host.innerHTML =
      '<div class="hero-inner">' +
      '<p class="eyebrow">' +
      esc(t.hero.eyebrow) +
      "</p>" +
      '<h1 class="hero-name"><span class="cn">' +
      esc(t.hero.cn) +
      '</span><span class="en">' +
      esc(t.hero.en) +
      "</span></h1>" +
      '<p class="hero-role">' +
      t.hero.role +
      "</p>" +
      '<p class="hero-meta">' +
      meta +
      "</p>" +
      "</div>" +
      '<p class="hero-tag">' +
      t.hero.tag +
      "</p>" +
      '<div class="scroll-cue"><i></i><span>' +
      esc(t.hero.scroll) +
      "</span></div>";
  }

  /* ---------------------------------------------------------- about */

  function renderAbout(t) {
    var a = t.about;
    var stats = a.stats
      .map(function (s) {
        return (
          "<li><b>" +
          esc(s.n) +
          "</b><span>" +
          esc(s.u) +
          " · " +
          esc(s.l) +
          "</span></li>"
        );
      })
      .join("");

    document.getElementById("about").innerHTML =
      '<div class="sec-head reveal">' +
      '<p class="kicker">' +
      esc(a.kicker) +
      "</p>" +
      "<h2>" +
      esc(a.title) +
      "</h2>" +
      '<p class="lede">' +
      esc(a.lede) +
      "</p>" +
      "</div>" +
      '<div class="about-grid">' +
      '<div class="about-text reveal">' +
      "<p>" +
      esc(a.p1) +
      "</p><p>" +
      esc(a.p2) +
      "</p><p>" +
      esc(a.p3) +
      "</p></div>" +
      '<ul class="stats reveal">' +
      stats +
      "</ul></div>";
  }

  /* ---------------------------------------------------------- timeline */

  function renderTimeline(t) {
    var head =
      '<div class="sec-head timeline-head reveal" id="timeline-head">' +
      '<p class="kicker">' +
      esc(t.timeline.kicker) +
      "</p>" +
      "<h2>" +
      esc(t.timeline.title) +
      "</h2>" +
      '<p class="lede">' +
      esc(t.timeline.lede) +
      "</p></div>";

    var chapters = t.chapters
      .map(function (c, i) {
        var bullets = c.bullets.length
          ? "<ul>" +
            c.bullets
              .map(function (b) {
                return "<li>" + esc(b) + "</li>";
              })
              .join("") +
            "</ul>"
          : "";

        var callout = c.callout
          ? '<div class="callout"><b>' +
            esc(c.callout.k) +
            "</b><span>" +
            esc(c.callout.v) +
            "</span></div>"
          : "";

        var note = c.note ? '<p class="note">' + esc(c.note) + "</p>" : "";

        var tags = '<div class="tags">' +
          c.tags
            .map(function (x) {
              return "<span>" + esc(x) + "</span>";
            })
            .join("") +
          "</div>";

        return (
          '<section class="chapter" id="ch-' +
          (i + 1) +
          '" style="--acc:' +
          c.acc +
          '">' +
          '<div class="chapter-inner reveal">' +
          '<div class="chapter-top">' +
          '<span class="chapter-idx"><b>' +
          esc(c.idx) +
          "</b> / 07</span>" +
          '<span class="chapter-line"></span>' +
          '<span class="chapter-years">' +
          esc(c.years) +
          "</span>" +
          "</div>" +
          '<span class="place">' +
          esc(c.place) +
          "</span>" +
          "<h3>" +
          esc(c.title) +
          "</h3>" +
          '<p class="meta"><span>' +
          esc(c.role) +
          "</span></p>" +
          '<p class="body">' +
          esc(c.body) +
          "</p>" +
          note +
          bullets +
          callout +
          tags +
          "</div></section>"
        );
      })
      .join("");

    var rail = t.chapters
      .map(function (c, i) {
        var abbr = (ABBR[current] || ABBR.zh)[i];
        return (
          '<a href="#ch-' +
          (i + 1) +
          '"><span>' +
          esc(abbr) +
          "</span><i></i></a>"
        );
      })
      .join("");

    document.getElementById("timeline-doc").innerHTML =
      head + '<div class="chapters">' + chapters + "</div>";

    document.getElementById("rail").setAttribute("aria-label", t.ui.chapters);
    document.getElementById("rail").innerHTML = rail;
  }

  /* ---------------------------------------------------------- skills */

  function renderSkills(t) {
    var s = t.skills;
    var cards = s.cards
      .map(function (c) {
        var sub = c.sub && c.sub !== c.h ? ' <i>' + esc(c.sub) + "</i>" : "";
        return (
          '<article class="skill-card reveal"><h4>' +
          esc(c.h) +
          sub +
          '</h4><div class="chips">' +
          c.chips
            .map(function (x) {
              return "<span>" + esc(x) + "</span>";
            })
            .join("") +
          "</div></article>"
        );
      })
      .join("");

    document.getElementById("skills").innerHTML =
      '<div class="sec-head reveal">' +
      '<p class="kicker">' +
      esc(s.kicker) +
      "</p><h2>" +
      esc(s.title) +
      "</h2>" +
      '<p class="lede">' +
      esc(s.lede) +
      "</p></div>" +
      '<div class="skill-grid">' +
      cards +
      "</div>";
  }

  /* ---------------------------------------------------------- work */

  function renderWork(t) {
    var w = t.work;
    var items = w.items
      .map(function (it) {
        return (
          '<article class="work-item reveal">' +
          '<div class="work-left">' +
          "<h4>" +
          esc(it.title) +
          "</h4>" +
          '<p class="role">' +
          esc(it.role) +
          "<br>" +
          esc(it.time) +
          "</p>" +
          '<div class="work-metric"><b>' +
          esc(it.metric.v) +
          "</b><span>" +
          esc(it.metric.u) +
          "</span></div>" +
          "</div>" +
          '<div class="work-right"><p>' +
          esc(it.desc) +
          '</p><div class="stack">' +
          it.stack
            .map(function (x) {
              return "<span>" + esc(x) + "</span>";
            })
            .join("") +
          "</div></div></article>"
        );
      })
      .join("");

    document.getElementById("work").innerHTML =
      '<div class="sec-head reveal">' +
      '<p class="kicker">' +
      esc(w.kicker) +
      "</p><h2>" +
      esc(w.title) +
      "</h2>" +
      '<p class="lede">' +
      esc(w.lede) +
      "</p></div>" +
      '<div class="work-list">' +
      items +
      "</div>";
  }

  /* ---------------------------------------------------------- contact */

  function renderContact(t) {
    var c = t.contact;
    var links = c.links
      .map(function (l) {
        return (
          '<a href="' +
          l.href +
          '"' +
          (l.ext ? ' target="_blank" rel="noopener noreferrer"' : "") +
          ">" +
          esc(l.label) +
          "<small>" +
          esc(l.small) +
          "</small></a>"
        );
      })
      .join("");

    document.getElementById("contact-body").innerHTML =
      '<p class="kicker">' +
      esc(c.kicker) +
      "</p>" +
      "<h2>" +
      esc(c.title) +
      "</h2>" +
      '<p class="sub">' +
      esc(c.sub) +
      "</p>" +
      '<div class="contact-links">' +
      links +
      "</div>" +
      '<div class="footer"><span>' +
      esc(c.right) +
      "</span><span>" +
      esc(c.note) +
      "</span></div>";
  }

  /* ---------------------------------------------------------- reveal */

  var io = null;

  function observeReveals() {
    if (!("IntersectionObserver" in window)) {
      [].forEach.call(document.querySelectorAll(".reveal"), function (el) {
        el.classList.add("in");
      });
      return;
    }
    if (io) io.disconnect();
    io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    [].forEach.call(document.querySelectorAll(".reveal:not(.in)"), function (el) {
      io.observe(el);
    });
  }

  /* ---------------------------------------------------------- rail + progress */

  var bar = null;
  var railLinks = [];
  var chapterEls = [];
  var ticking = false;

  function collect() {
    bar = document.querySelector(".progress > span");
    railLinks = [].slice.call(document.querySelectorAll("#rail a"));
    chapterEls = [].slice.call(document.querySelectorAll(".chapter"));
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY || window.pageYOffset;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

      if (bar) bar.style.width = (p * 100).toFixed(2) + "%";

      var mid = y + window.innerHeight * 0.45;
      var active = -1;
      for (var i = 0; i < chapterEls.length; i++) {
        var el = chapterEls[i];
        if (el.offsetTop <= mid && el.offsetTop + el.offsetHeight > mid) {
          active = i;
          break;
        }
      }
      if (active >= 0) {
        for (var j = 0; j < railLinks.length; j++) {
          railLinks[j].classList.toggle("on", j === active);
        }
      }

      ticking = false;
    });
  }

  /* ---------------------------------------------------------- full render */

  function render(lang, keepScroll) {
    var t = DATA[lang] || DATA.zh;
    current = lang;
    root.setAttribute("lang", lang === "zh" ? "zh-CN" : lang === "ja" ? "ja" : "en");

    var y = window.scrollY;

    renderChrome(t);
    renderHero(t);
    renderAbout(t);
    renderTimeline(t);
    renderSkills(t);
    renderWork(t);
    renderContact(t);

    collect();
    observeReveals();

    if (keepScroll) window.scrollTo(0, y);
    onScroll();

    // let the scene re-measure chapter offsets
    if (window.PORTFOLIO_SCENE) window.PORTFOLIO_SCENE.refresh();
  }

  /* ---------------------------------------------------------- boot */

  function boot() {
    var stored = null;
    try {
      stored = window.localStorage.getItem("portfolio-lang");
    } catch (e) {}

    var initial = null;
    if (stored && DATA[stored]) initial = stored;
    if (!initial) {
      var nav = (navigator.language || "zh").toLowerCase();
      initial = nav.indexOf("ja") === 0 ? "ja" : nav.indexOf("zh") === 0 ? "zh" : "en";
      if (nav.indexOf("zh") === 0 && nav.indexOf("cn") < 0) initial = "zh";
    }

    render(initial, false);

    document.addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest("#lang button");
      if (!btn) return;
      var lang = btn.getAttribute("data-lang");
      if (!lang || lang === current) return;
      try {
        window.localStorage.setItem("portfolio-lang", lang);
      } catch (err) {}
      render(lang, true);
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
