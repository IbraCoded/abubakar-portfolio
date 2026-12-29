/* Site behaviour: menu, scroll state, reveals, project filters, lightbox, contact form.
   Every feature degrades gracefully: without JavaScript, pages, links and images still work. */
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- brand cursor: the A mark, light over dark areas (mouse and trackpad only) ---------- */
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (finePointer.matches) {
    // Dark areas switch the mark to Harmattan; light buttons inside them switch it back.
    const DARK = ".hero, .site-footer, .lightbox, [data-cursor='light']";
    const LIGHT = ".button-light, [data-cursor='dark']";
    const INTERACTIVE = "a, button, [role='button'], label, summary, select";
    const cursor = document.createElement("div");
    cursor.className = "cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.innerHTML = `<svg viewBox="16 0 168 200" focusable="false" shape-rendering="geometricPrecision"><path fill="currentColor" d="M58 0H142Q184 0 184 42L184 50H16L16 42Q16 0 58 0ZM16 56H90.62L81.32 86H16ZM109.38 56H184L184 86H118.68ZM16 92H79.46L74.51 108H16ZM120.54 92H184L184 108H125.49ZM16 114H184L184 138H16ZM16 144H63.35L54.06 174H16ZM136.65 144H184L184 174H145.94ZM16 180H52.2L46 200H16ZM147.8 180H184L184 200H154Z"/></svg>`;
    document.body.appendChild(cursor);
    document.documentElement.classList.add("has-cursor");

    let x = -100;
    let y = -100;
    let frame = 0;
    const place = () => {
      frame = 0;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    document.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        x = e.clientX;
        y = e.clientY;
        if (!frame) frame = requestAnimationFrame(place);
        const t = e.target instanceof Element ? e.target : null;
        const onDark = !!t && !!t.closest(DARK) && !t.closest(LIGHT);
        cursor.classList.toggle("is-light", onDark);
        // films are click-to-pause surfaces, but too large to count as links
        const link = t && t.closest(INTERACTIVE);
        cursor.classList.toggle("is-link", !!link && !link.matches(".hero-media, [data-video]"));
        cursor.classList.remove("is-hidden");
      },
      { passive: true }
    );
    document.addEventListener("pointerdown", () => cursor.classList.add("is-down"));
    document.addEventListener("pointerup", () => cursor.classList.remove("is-down"));
    document.documentElement.addEventListener("mouseleave", () => cursor.classList.add("is-hidden"));
    window.addEventListener("blur", () => cursor.classList.add("is-hidden"));
  }

  /* ---------- header border on scroll ---------- */
  const header = $("[data-header]");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- mobile menu ---------- */
  const toggle = $("[data-menu-toggle]");
  const nav = $("#site-nav");
  if (toggle && nav) {
    const label = $(".menu-toggle-label", toggle);
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      if (label) label.textContent = open ? "Close" : "Menu";
      if (open) $("a", nav)?.focus();
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) setOpen(false);
    });
    window.matchMedia("(min-width: 761px)").addEventListener("change", (e) => e.matches && setOpen(false));
  }

  /* ---------- reveal on scroll ---------- */
  const reveals = $$("[data-reveal]");
  if (reveals.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
    } else {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          }),
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
      );
      reveals.forEach((el) => io.observe(el));
    }
  }

  /* ---------- motion: text lifts, images unveil, cards stagger ---------- */
  if (!reduceMotion && "IntersectionObserver" in window) {
    const GROUPS = [
      [".block-heading, .block .prose > *, .parts-list > li, .key-list > li, .swatches > li, .cta-title, .cta-actions, .section-title", "rv-text"],
      [".card, .block .figure", "rv-image"],
    ];
    const io = new IntersectionObserver(
      (entries) => {
        let i = 0;
        entries.forEach((entry) => {
          // anything already scrolled past is shown too
          if (!entry.isIntersecting && entry.boundingClientRect.bottom > 0) return;
          if (!entry.target.offsetParent) return; // filtered out: wait until it is shown
          entry.target.style.setProperty("--i", String(Math.min(i++, 5)));
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    GROUPS.forEach(([selector, cls]) =>
      $$(selector).forEach((el) => {
        if (el.closest(".project-hero")) return;
        el.classList.add(cls);
        io.observe(el);
      })
    );
    // keyboard users: never leave focus on something still hidden
    document.addEventListener("focusin", (e) => e.target.closest?.(".rv-text, .rv-image")?.classList.add("in"));

    // the clicked card's image grows into the project page's main image
    document.addEventListener("click", (e) => {
      const link = e.target.closest?.(".card-link");
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
      $$(".card-media img").forEach((im) => (im.style.viewTransitionName = ""));
      const im = $(".card-media img", link);
      if (im) im.style.viewTransitionName = "project-image";
    });
  }

  /* Make a film surface pause/play on click, Enter or Space. getPaused() reports the state. */
  const clickToToggle = (el, getPaused, toggle) => {
    el.setAttribute("role", "button");
    el.tabIndex = 0;
    const label = () => el.setAttribute("aria-label", `${getPaused() ? "Play" : "Pause"} film — ${el.dataset.label || ""}`.replace(/ — $/, ""));
    el.addEventListener("click", () => {
      toggle();
      label();
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
        label();
      }
    });
    label();
    return label;
  };

  /* ---------- home reel: the newest project's films, cross-faded one after another ---------- */
  const hero = $(".hero");
  const reelFilms = hero ? $$(".hero-film", hero) : [];
  if (reelFilms.length) {
    const FADE = 1.2; // seconds, matches the CSS transition
    const saveData = navigator.connection && navigator.connection.saveData;
    let current = 0;
    let paused = reduceMotion || saveData;
    let visible = true;
    let switching = false;
    const show = (i) => {
      const film = reelFilms[i];
      film.preload = "auto";
      film.currentTime = 0;
      const p = film.play();
      if (p) p.catch(() => {});
      film.classList.add("is-on");
      const next = reelFilms[(i + 1) % reelFilms.length];
      if (next !== film) next.preload = "auto";
    };
    const advance = () => {
      if (switching || paused || reelFilms.length < 2) return;
      switching = true;
      const old = reelFilms[current];
      current = (current + 1) % reelFilms.length;
      old.classList.remove("is-on");
      old.classList.add("is-prev");
      show(current);
      setTimeout(() => {
        old.classList.remove("is-prev");
        old.pause();
        switching = false;
      }, FADE * 1000);
    };
    reelFilms.forEach((film, i) => {
      film.addEventListener("timeupdate", () => {
        if (i === current && film.duration && film.currentTime >= film.duration - FADE) advance();
      });
      film.addEventListener("ended", () => i === current && advance());
    });
    const run = () => {
      if (paused || !visible) return;
      const film = reelFilms[current];
      if (film.classList.contains("is-on")) {
        const p = film.play();
        if (p) p.catch(() => {});
      } else show(current);
    };
    const media = $(".hero-media", hero);
    clickToToggle(media, () => paused, () => {
      paused = !paused;
      if (paused) reelFilms.forEach((f) => f.pause());
      else run();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) run();
        else reelFilms.forEach((f) => f.pause());
      }).observe(hero);
    }
    run();
  }

  /* ---------- films: play while on screen, never automatically for reduced motion ---------- */
  $$("[data-video]").forEach((frame) => {
    const video = $("video", frame);
    let userPaused = reduceMotion;
    let onScreen = false;
    const tryPlay = () => {
      if (userPaused || !onScreen) return;
      if (video.preload === "none") video.preload = "auto";
      video.play().catch(() => {});
    };
    frame.dataset.label = video.getAttribute("aria-label") || "";
    const label = clickToToggle(frame, () => video.paused, () => {
      if (video.paused) {
        userPaused = false;
        onScreen = true;
        tryPlay();
      } else {
        userPaused = true;
        video.pause();
      }
    });
    video.addEventListener("play", label);
    video.addEventListener("pause", label);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        ([entry]) => {
          onScreen = entry.isIntersecting;
          if (onScreen) tryPlay();
          else video.pause();
        },
        { threshold: 0.05 }
      ).observe(frame);
    } else {
      onScreen = true;
      tryPlay();
    }
  });

  /* ---------- work filters ---------- */
  const filterBar = $("[data-filters]");
  const grid = $("[data-filter-grid]");
  if (filterBar && grid) {
    filterBar.hidden = false;
    const buttons = $$("[data-filter]", filterBar);
    const cards = $$("[data-categories]", grid);
    const status = $("[data-filter-status]");
    const apply = (cat, updateUrl) => {
      if (!buttons.some((b) => b.dataset.filter === cat)) cat = "all";
      let shown = 0;
      cards.forEach((card) => {
        const match = cat === "all" || card.dataset.categories.split(" ").includes(cat);
        card.hidden = !match;
        card.classList.remove("is-entering");
        if (match) {
          if (updateUrl && !reduceMotion) {
            void card.offsetWidth; // restart the animation
            card.style.setProperty("--i", String(Math.min(shown, 8)));
            card.classList.add("is-entering");
          }
          shown++;
        }
      });
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === cat)));
      if (status) {
        const name = buttons.find((b) => b.dataset.filter === cat)?.firstChild.textContent.trim();
        status.textContent = `Showing ${shown} project${shown === 1 ? "" : "s"}${cat === "all" ? "" : ` in ${name}`}.`;
      }
      if (updateUrl) {
        const url = new URL(location.href);
        if (cat === "all") url.searchParams.delete("category");
        else url.searchParams.set("category", cat);
        history.replaceState(null, "", url);
      }
    };
    buttons.forEach((b) => b.addEventListener("click", () => apply(b.dataset.filter, true)));
    apply(new URLSearchParams(location.search).get("category") || "all", false);
  }

  /* ---------- lightbox ---------- */
  const zoomLinks = $$("[data-lightbox]");
  if (zoomLinks.length) {
    const box = document.createElement("div");
    box.className = "lightbox";
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Image viewer");
    box.innerHTML = `
      <div class="lb-bar">
        <span class="lb-count" aria-live="polite"></span>
        <div class="lb-actions">
          <button type="button" class="lb-btn lb-zoom" aria-pressed="false">Actual size</button>
          <button type="button" class="lb-btn lb-close" aria-label="Close image viewer">Close ✕</button>
        </div>
      </div>
      <div class="lb-stage">
        <img alt="">
        <button type="button" class="lb-btn lb-nav lb-prev" aria-label="Previous image">←</button>
        <button type="button" class="lb-btn lb-nav lb-next" aria-label="Next image">→</button>
      </div>
      <p class="lb-caption"></p>`;
    document.body.appendChild(box);

    const stage = $(".lb-stage", box);
    const image = $("img", box);
    const caption = $(".lb-caption", box);
    const count = $(".lb-count", box);
    const zoomBtn = $(".lb-zoom", box);
    const single = zoomLinks.length === 1;
    let index = 0;
    let opener = null;

    if (single) $$(".lb-nav", box).forEach((b) => (b.hidden = true));

    const setZoom = (on) => {
      stage.classList.toggle("is-zoomed", on);
      zoomBtn.setAttribute("aria-pressed", String(on));
      zoomBtn.textContent = on ? "Fit to screen" : "Actual size";
    };

    const show = (i) => {
      index = (i + zoomLinks.length) % zoomLinks.length;
      const link = zoomLinks[index];
      const thumb = $("img", link);
      setZoom(false);
      image.src = link.getAttribute("href");
      image.width = Number(link.dataset.w) || 0;
      image.height = Number(link.dataset.h) || 0;
      image.alt = thumb?.alt || "";
      const fig = link.closest("figure");
      caption.textContent = fig?.querySelector("figcaption")?.textContent || thumb?.alt || "";
      count.textContent = single ? "" : `${index + 1} / ${zoomLinks.length}`;
      // warm the next image
      const nxt = zoomLinks[(index + 1) % zoomLinks.length];
      if (nxt && !single) new Image().src = nxt.getAttribute("href");
    };

    const open = (i, from) => {
      opener = from;
      show(i);
      box.hidden = false;
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => box.classList.add("is-open"));
      $(".lb-close", box).focus();
    };
    const close = () => {
      box.classList.remove("is-open");
      box.hidden = true;
      document.body.style.overflow = "";
      image.removeAttribute("src");
      opener?.focus();
    };

    zoomLinks.forEach((link, i) =>
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return; // allow open-in-new-tab
        e.preventDefault();
        open(i, link);
      })
    );
    $(".lb-close", box).addEventListener("click", close);
    $(".lb-prev", box).addEventListener("click", () => show(index - 1));
    $(".lb-next", box).addEventListener("click", () => show(index + 1));
    zoomBtn.addEventListener("click", () => setZoom(!stage.classList.contains("is-zoomed")));
    stage.addEventListener("click", (e) => {
      if (e.target === stage) close();
    });

    box.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft" && !single) show(index - 1);
      else if (e.key === "ArrowRight" && !single) show(index + 1);
      else if (e.key === "Tab") {
        const focusables = $$("button:not([hidden])", box);
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    // swipe between images on touch screens
    let startX = null;
    stage.addEventListener("touchstart", (e) => (startX = e.touches.length === 1 ? e.touches[0].clientX : null), { passive: true });
    stage.addEventListener(
      "touchend",
      (e) => {
        if (startX === null || single || stage.classList.contains("is-zoomed")) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 60) show(index + (dx < 0 ? 1 : -1));
        startX = null;
      },
      { passive: true }
    );
  }

  /* ---------- contact form ---------- */
  const form = $("[data-contact-form]");
  if (form) {
    const status = $("[data-form-status]", form);
    const fields = {
      name: $("#cf-name", form),
      email: $("#cf-email", form),
      message: $("#cf-message", form),
    };
    const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    const check = (key) => {
      const el = fields[key];
      const ok = key === "email" ? validEmail(el.value.trim()) : el.value.trim().length > 1;
      const err = $(`#cf-${key}-error`, form);
      el.setAttribute("aria-invalid", String(!ok));
      if (ok) el.removeAttribute("aria-describedby");
      else el.setAttribute("aria-describedby", err.id);
      err.hidden = ok;
      return ok;
    };
    Object.keys(fields).forEach((k) => fields[k].addEventListener("blur", () => fields[k].value && check(k)));

    const setStatus = (text, isError = false) => {
      status.textContent = text;
      status.classList.toggle("is-error", isError);
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const results = Object.keys(fields).map(check);
      if (results.includes(false)) {
        const firstBad = Object.keys(fields)[results.indexOf(false)];
        fields[firstBad].focus();
        setStatus("Please check the highlighted fields.", true);
        return;
      }
      if ($('[name="_gotcha"]', form).value) return; // bot

      const data = new FormData(form);
      const subject = `${data.get("subject")} — from ${data.get("name")}`;

      if (form.hasAttribute("data-endpoint")) {
        const btn = $("button[type=submit]", form);
        btn.disabled = true;
        setStatus("Sending…");
        try {
          const res = await fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } });
          if (!res.ok) throw new Error(String(res.status));
          form.reset();
          setStatus("Thank you — your message has been sent. I’ll reply by email.");
        } catch {
          setStatus(`Sorry, the message couldn’t be sent. Please email ${form.dataset.email} directly.`, true);
        } finally {
          btn.disabled = false;
        }
        return;
      }

      const body = `${data.get("message")}\n\n— ${data.get("name")}\n${data.get("email")}`;
      window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus(`Your email app should now open with the message ready to send. If it doesn’t, email ${form.dataset.email} directly.`);
    });
  }

  /* ---------- print button (CV) ---------- */
  const printBtn = $("[data-print]");
  if (printBtn) {
    printBtn.hidden = false;
    printBtn.addEventListener("click", () => window.print());
  }
})();
