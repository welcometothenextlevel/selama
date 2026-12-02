/*
  SELAMA Advisory, scripts du site (JavaScript natif, sans dépendance)
*/

// Si un service d'envoi de formulaire est configuré (Formspree ou similaire),
// renseigner son URL ici : le formulaire sera alors envoyé avec fetch vers ce point d'accès
// au lieu d'ouvrir la messagerie (mailto). Laisser vide pour conserver l'envoi par e-mail.
const FORM_ENDPOINT = "";

const CONTACT_EMAIL = "contact@fiducompliance.ch";
const WHATSAPP_NUMBER = "41793641534";

(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Année du pied de page ---------- */
  $$("[data-year]").forEach((el) => { el.textContent = String(new Date().getFullYear()); });

  /* ---------- En-tête : plus opaque au défilement ---------- */
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  const toggle = $(".menu-toggle");
  const menu = $("#menu-mobile");
  const toggleLabel = toggle ? $(".visually-hidden", toggle) : null;

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    if (toggleLabel) toggleLabel.textContent = open ? "Fermer le menu" : "Ouvrir le menu";
    menu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
    updateActionBar();
    if (open) {
      const first = $("a", menu);
      if (first) first.focus();
    }
  }
  if (toggle && menu) {
    toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });
  }

  /* ---------- Lien actif dans la navigation ---------- */
  const navLinks = $$(".main-nav a");
  if ("IntersectionObserver" in window && navLinks.length) {
    const map = new Map(navLinks.map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const link = map.get(entry.target.id);
        if (link && entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.remove("is-active"));
          link.classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- Barre d'action mobile : masquée sur la section contact ---------- */
  const actionBar = $(".action-bar");
  const contactSection = $("#contact");
  let contactVisible = false;
  function updateActionBar() {
    if (!actionBar) return;
    const hide = contactVisible || document.body.classList.contains("menu-open");
    actionBar.classList.toggle("is-hidden", hide);
    actionBar.setAttribute("aria-hidden", String(hide));
    $$("a", actionBar).forEach((a) => { a.tabIndex = hide ? -1 : 0; });
  }
  if (actionBar && contactSection && "IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      contactVisible = entries[0].isIntersecting;
      updateActionBar();
    }, { threshold: 0.05 }).observe(contactSection);
  }

  /* =========================================================
     AVIS GOOGLE
     ========================================================= */
  const data = window.SELAMA_REVIEWS || { reviews: [] };
  const allReviews = Array.isArray(data.reviews) ? data.reviews : [];
  const shown = allReviews.filter((r) => r && r.showOnSite !== false && r.text);

  if (!allReviews.length) {
    document.documentElement.classList.add("no-reviews");
  } else {
    // Note et nombre d'avis : valeurs Google si disponibles, sinon calculées à partir des avis transcrits
    const count = data.totalReviews || allReviews.length;
    const avg = data.overallRating || allReviews.reduce((s, r) => s + (r.rating || 0), 0) / allReviews.length;
    const avgText = avg.toFixed(1).replace(".", ",");
    $$("[data-rating]").forEach((el) => { el.textContent = avgText; });
    $$("[data-review-count]").forEach((el) => { el.textContent = String(count); });
  }

  const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  function monthLabel(ym) {
    if (!ym) return "";
    const [y, m] = ym.split("-").map(Number);
    return (MONTHS[m - 1] || "") + " " + y;
  }

  const track = $(".carousel-track");
  const dotsWrap = $(".carousel-dots");
  if (track && shown.length) buildCarousel();
  else if (!shown.length) document.documentElement.classList.add("no-reviews");

  function buildCarousel() {
    const total = shown.length;
    const frag = document.createDocumentFragment();

    shown.forEach((r, i) => {
      const card = document.createElement("div");
      card.className = "review-card";
      card.setAttribute("role", "group");
      card.setAttribute("aria-roledescription", "avis");
      card.setAttribute("aria-label", "Avis " + (i + 1) + " sur " + total);

      const stars = document.createElement("span");
      stars.className = "stars stars-card";
      stars.setAttribute("role", "img");
      stars.setAttribute("aria-label", (r.rating || 5) + " étoiles sur 5");
      stars.innerHTML = '<svg viewBox="0 0 100 20" aria-hidden="true"><use href="#stars5"/></svg>';

      const text = document.createElement("p");
      text.className = "review-text";
      text.id = "avis-texte-" + (i + 1);
      text.textContent = r.text;

      const more = document.createElement("button");
      more.type = "button";
      more.className = "text-link review-more";
      more.textContent = "Lire la suite";
      more.setAttribute("aria-expanded", "false");
      more.setAttribute("aria-controls", text.id);
      more.hidden = true;
      more.addEventListener("click", () => {
        const open = card.classList.toggle("is-expanded");
        more.setAttribute("aria-expanded", String(open));
        more.textContent = open ? "Réduire" : "Lire la suite";
      });

      const foot = document.createElement("div");
      foot.className = "review-foot";
      const name = r.displayName || r.author || "";
      const initial = document.createElement("span");
      initial.className = "review-initial";
      initial.setAttribute("aria-hidden", "true");
      initial.textContent = name.trim().charAt(0);
      const who = document.createElement("span");
      const n = document.createElement("span");
      n.className = "review-name";
      n.textContent = name;
      const meta = document.createElement("span");
      meta.className = "review-meta";
      meta.textContent = ["Avis Google", monthLabel(r.dateApprox)].filter(Boolean).join(" · ");
      who.append(n, meta);
      foot.append(initial, who);

      card.append(stars, text, more, foot);
      frag.appendChild(card);
    });
    track.appendChild(frag);

    const cards = $$(".review-card", track);

    // Bouton « Lire la suite » seulement si le texte dépasse 7 lignes
    function checkClamp() {
      cards.forEach((card) => {
        if (card.classList.contains("is-expanded")) return;
        const t = $(".review-text", card);
        $(".review-more", card).hidden = t.scrollHeight <= t.clientHeight + 2;
      });
    }
    checkClamp();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(checkClamp);
    let rt;
    window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(checkClamp, 150); });

    // Points de navigation
    const dots = cards.map((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "carousel-dot";
      b.setAttribute("aria-label", "Afficher l'avis " + (i + 1) + " sur " + total);
      b.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(b);
      return b;
    });

    const prevBtn = $('.carousel-btn[data-dir="-1"]');
    const nextBtn = $('.carousel-btn[data-dir="1"]');

    function cardStep() {
      if (cards.length < 2) return track.clientWidth;
      return cards[1].offsetLeft - cards[0].offsetLeft;
    }
    function maxIndex() {
      // Dernier index qui peut encore s'aligner à gauche
      const maxScroll = track.scrollWidth - track.clientWidth;
      return Math.min(cards.length - 1, Math.ceil(maxScroll / cardStep() - 0.01));
    }
    function currentIndex() {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= maxScroll - 4) return maxIndex();
      return Math.round(track.scrollLeft / cardStep());
    }
    function goTo(i, opts = {}) {
      const idx = Math.max(0, Math.min(i, cards.length - 1));
      const left = cards[idx].offsetLeft - cards[0].offsetLeft;
      track.scrollTo({ left, behavior: reduceMotion.matches || opts.instant ? "auto" : "smooth" });
    }
    function update() {
      const idx = currentIndex();
      const last = maxIndex();
      dots.forEach((d, i) => {
        d.setAttribute("aria-current", i === idx ? "true" : "false");
        d.hidden = i > last; // pas de point inutile quand plusieurs avis sont visibles
      });
      if (prevBtn) prevBtn.disabled = track.scrollLeft <= 4;
      if (nextBtn) nextBtn.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
    }
    let st;
    track.addEventListener("scroll", () => { cancelAnimationFrame(st); st = requestAnimationFrame(update); }, { passive: true });
    window.addEventListener("resize", update);
    update();

    if (prevBtn) prevBtn.addEventListener("click", () => goTo(currentIndex() - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goTo(currentIndex() + 1));

    // Clavier : flèches gauche / droite lorsque le carrousel a le focus
    track.addEventListener("keydown", (e) => {
      if (e.target.closest && e.target.closest("button")) return;
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(currentIndex() + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); goTo(currentIndex() - 1); }
      else if (e.key === "Home") { e.preventDefault(); goTo(0); }
      else if (e.key === "End") { e.preventDefault(); goTo(cards.length - 1); }
    });

    // Défilement automatique : ordinateur uniquement, toutes les 6 secondes,
    // en pause au survol, au focus et onglet masqué ; désactivé si « réduire les animations ».
    const desktop = window.matchMedia("(min-width: 1024px) and (hover: hover)");
    const carousel = $(".carousel");
    let hovering = false, focused = false, inView = false, timer = null;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => { inView = entries[0].isIntersecting; }, { threshold: 0.4 }).observe(carousel);
    } else { inView = true; }
    function canAuto() {
      return desktop.matches && !reduceMotion.matches && inView && !hovering && !focused && !document.hidden && maxIndex() > 0;
    }
    function tick() {
      if (!canAuto()) return;
      const idx = currentIndex();
      goTo(idx >= maxIndex() ? 0 : idx + 1);
    }
    function startAuto() {
      stopAuto();
      if (desktop.matches && !reduceMotion.matches) timer = setInterval(tick, 6000);
    }
    function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }
    carousel.addEventListener("mouseenter", () => { hovering = true; });
    carousel.addEventListener("mouseleave", () => { hovering = false; });
    carousel.addEventListener("focusin", () => { focused = true; });
    carousel.addEventListener("focusout", (e) => { if (!carousel.contains(e.relatedTarget)) focused = false; });
    document.addEventListener("visibilitychange", () => { if (document.hidden) stopAuto(); else startAuto(); });
    desktop.addEventListener("change", startAuto);
    reduceMotion.addEventListener("change", startAuto);
    // Les clics de l'utilisateur relancent le délai pour ne pas « sauter » juste après
    carousel.addEventListener("pointerdown", startAuto);
    startAuto();
  }

  /* =========================================================
     FAQ : accordéon accessible
     ========================================================= */
  $$(".acc-btn").forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    let token = 0;
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      const my = ++token;
      if (reduceMotion.matches) { panel.hidden = open; panel.style.height = ""; return; }
      // Hauteur animée ; un délai de secours garantit l'état final même sans transitionend
      const finish = () => {
        if (my !== token) return;
        if (open) panel.hidden = true;
        panel.style.height = "";
      };
      if (!open) {
        panel.hidden = false;
        const h = panel.scrollHeight;
        panel.style.height = "0px";
        void panel.offsetHeight; // force le recalcul avant la transition
        panel.style.height = h + "px";
      } else {
        panel.style.height = panel.scrollHeight + "px";
        void panel.offsetHeight;
        panel.style.height = "0px";
      }
      panel.addEventListener("transitionend", finish, { once: true });
      setTimeout(finish, 400);
    });
  });

  /* =========================================================
     FORMULAIRE DE CONTACT
     ========================================================= */
  const form = $("#contact-form");
  const done = $("#form-done");
  if (form && done) {
    const fields = {
      nom: $("#f-nom"),
      telephone: $("#f-tel"),
      email: $("#f-email"),
      profil: $("#f-profil"),
      besoin: $("#f-besoin"),
      message: $("#f-message")
    };

    const validators = {
      nom: (v) => v.trim().length >= 2,
      telephone: (v) => v.replace(/[^\d]/g, "").length >= 8 && /^[+\d\s().\/-]+$/.test(v.trim()),
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
    };

    function setError(input, bad) {
      const wrap = input.closest(".field");
      const err = document.getElementById(input.id + "-err");
      wrap.classList.toggle("has-error", bad);
      input.setAttribute("aria-invalid", String(bad));
      if (err) {
        err.hidden = !bad;
        if (bad) input.setAttribute("aria-describedby", err.id); else input.removeAttribute("aria-describedby");
      }
    }
    function validate() {
      let firstBad = null;
      Object.keys(validators).forEach((k) => {
        const bad = !validators[k](fields[k].value);
        setError(fields[k], bad);
        if (bad && !firstBad) firstBad = fields[k];
      });
      return firstBad;
    }
    Object.keys(validators).forEach((k) => {
      fields[k].addEventListener("blur", () => { if (fields[k].value) setError(fields[k], !validators[k](fields[k].value)); });
      fields[k].addEventListener("input", () => { if (fields[k].closest(".field").classList.contains("has-error")) setError(fields[k], !validators[k](fields[k].value)); });
    });

    function bodyText() {
      return [
        "Bonjour Monsieur Selama,",
        "",
        "Je souhaite bénéficier de la première consultation offerte.",
        "",
        "Nom et prénom : " + fields.nom.value.trim(),
        "Téléphone : " + fields.telephone.value.trim(),
        "E-mail : " + fields.email.value.trim(),
        "Vous êtes : " + fields.profil.value,
        "Votre besoin : " + fields.besoin.value,
        "",
        "Message :",
        fields.message.value.trim() || "(aucun message)",
        "",
        "Merci et meilleures salutations."
      ].join("\n");
    }
    function subject() {
      return "Consultation offerte : " + fields.besoin.value + " (" + fields.nom.value.trim() + ")";
    }
    const mailtoUrl = () => "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject()) + "&body=" + encodeURIComponent(bodyText());
    const whatsappUrl = () => "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(bodyText());

    function showDone() {
      $("#done-mail").href = mailtoUrl();
      $("#done-wa").href = whatsappUrl();
      form.hidden = true;
      done.hidden = false;
      done.focus();
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const bad = validate();
      if (bad) { bad.focus(); return; }

      if (FORM_ENDPOINT) {
        const btn = $('button[type="submit"]', form);
        btn.disabled = true;
        try {
          const res = await fetch(FORM_ENDPOINT, {
            method: "POST",
            headers: { "Accept": "application/json" },
            body: new FormData(form)
          });
          if (!res.ok) throw new Error("HTTP " + res.status);
          $(".form-done-title", done).textContent = "Votre demande a bien été envoyée";
          $("p:not(.form-done-title)", done).textContent = "Merci. Nous revenons vers vous rapidement.";
          showDone();
        } catch (err) {
          window.location.href = mailtoUrl();
          showDone();
        } finally {
          btn.disabled = false;
        }
        return;
      }

      window.location.href = mailtoUrl();
      showDone();
    });

    $('[data-send="whatsapp"]', form).addEventListener("click", () => {
      const bad = validate();
      if (bad) { bad.focus(); return; }
      window.open(whatsappUrl(), "_blank", "noopener");
      showDone();
    });

    $("#done-edit").addEventListener("click", () => {
      done.hidden = true;
      form.hidden = false;
      fields.nom.focus();
    });
  }
})();
