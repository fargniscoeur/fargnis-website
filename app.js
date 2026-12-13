/* Fargnis Cœur — page logic.
   You should not need to edit this file. All text and settings live in site-data.js. */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) return;

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, S);
  }
  function rs(n) { return "Rs " + Number(n).toLocaleString("en-US"); }

  var D = S.delivery || {};
  var C = S.contact || {};
  var placeholders = {
    deliveryTime: D.deliveryTime || "",
    deliveryCharges: D.deliveryCharges || "",
    advancePayment: D.advancePayment || "",
    whatsapp: C.whatsappDisplay || "",
    instagram: C.instagramHandle || "",
    year: String(new Date().getFullYear())
  };
  // Fill {placeholders}. Returns null if any used placeholder is empty.
  function fill(str) {
    var missing = false;
    var out = String(str).replace(/\{(\w+)\}/g, function (m, key) {
      var v = placeholders[key];
      if (!v) { missing = true; return ""; }
      return v;
    });
    return missing ? null : out;
  }

  function waLink(message) {
    var url = "https://wa.me/" + C.whatsappNumber;
    return message ? url + "?text=" + encodeURIComponent(message) : url;
  }
  var waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" class="icon"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z"/></svg>';
  var igIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" class="icon"><path fill="none" stroke="currentColor" stroke-width="1.7" d="M7.5 2.8h9a4.7 4.7 0 0 1 4.7 4.7v9a4.7 4.7 0 0 1-4.7 4.7h-9a4.7 4.7 0 0 1-4.7-4.7v-9a4.7 4.7 0 0 1 4.7-4.7Z"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor"/></svg>';

  /* ---------- simple text bindings ---------- */
  document.title = S.brand.pageTitle || document.title;
  $all("[data-text]").forEach(function (node) {
    var v = get(node.getAttribute("data-text"));
    if (v != null) node.textContent = v;
  });
  function bind(name) { return $('[data-bind="' + name + '"]'); }

  bind("logo").src = S.brand.logo;
  var heroImg = bind("heroImage");
  if (heroImg.getAttribute("src") !== S.hero.image) heroImg.src = S.hero.image;
  var heroBtn = bind("heroButton");
  heroBtn.textContent = S.hero.button;
  heroBtn.href = S.hero.buttonLink;
  var firstProduct = S.products[0];
  bind("heroGift").textContent = firstProduct && firstProduct.freeGift ? firstProduct.freeGift.badge : "";

  /* ---------- menu ---------- */
  var nav = $("#site-menu");
  S.menu.forEach(function (m) {
    var a = el("a", null, m.label);
    a.href = m.link;
    nav.appendChild(a);
  });
  var toggle = $(".menu-toggle");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", function () { setMenu(!document.body.classList.contains("menu-open")); });
  nav.addEventListener("click", function (e) { if (e.target.tagName === "A") setMenu(false); });

  var header = $(".site-header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- lazy loader for videos ---------- */
  var lazyObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { lazyObserver.unobserve(en.target); en.target._lazyLoad(); }
        });
      }, { rootMargin: "300px 0px" })
    : null;
  function whenNear(node, fn) {
    if (!lazyObserver) { fn(); return; }
    node._lazyLoad = fn;
    lazyObserver.observe(node);
  }

  /* ---------- offer ---------- */
  function offerActive(p) {
    if (!p.offer || !p.offer.enabled) return false;
    var end = new Date(p.offer.endsAt).getTime();
    return !isNaN(end) && Date.now() <= end;
  }

  /* ---------- products ---------- */
  var T = S.productText;
  var productsRoot = $("#shop");
  var waFloatProduct = null; // the product/colour the floating button orders
  var waFloat = bind("waFloat");
  function updateFloat() {
    waFloat.href = waLink(waFloatProduct);
    var g = bind("waGeneral");
    if (g) g.href = waLink(waFloatProduct);
  }

  S.products.forEach(function (p, index) { productsRoot.appendChild(buildProduct(p, index)); });

  function buildProduct(p, index) {
    var wrap = el("article", "product container");
    wrap.id = p.id;
    var colours = p.colours;
    var current = colours.filter(function (c) { return c.id === p.defaultColour; })[0] || colours[0];

    /* gallery column */
    var galleryCol = el("div", "product-gallery");
    var gallery = el("div", "gallery");
    var track = el("div", "gallery-track");
    track.setAttribute("tabindex", "0");
    track.setAttribute("aria-label", p.name + " photos");
    var prev = el("button", "gallery-nav prev"); prev.setAttribute("aria-label", "Previous photo"); prev.innerHTML = "&#8249;";
    var next = el("button", "gallery-nav next"); next.setAttribute("aria-label", "Next photo"); next.innerHTML = "&#8250;";
    var counter = el("span", "gallery-counter");
    var dots = el("div", "gallery-dots");
    gallery.appendChild(track);
    gallery.appendChild(prev);
    gallery.appendChild(next);
    gallery.appendChild(counter);
    galleryCol.appendChild(gallery);
    galleryCol.appendChild(dots);

    /* info column */
    var info = el("div", "product-info");
    if (index === 0 && T.sectionEyebrow) info.appendChild(el("p", "eyebrow", T.sectionEyebrow));
    info.appendChild(el("h2", "product-name", p.name));
    if (p.tagline) info.appendChild(el("p", "product-tagline", p.tagline));

    var price = el("div", "price");
    if (offerActive(p)) {
      var compareAt = p.offer.compareAtPrice || p.regularPrice;
      var now = el("span", "price-now", rs(p.offer.price));
      var was = el("s", "price-was", rs(compareAt));
      was.setAttribute("aria-label", "Was " + rs(compareAt));
      price.appendChild(now);
      price.appendChild(was);
      if (p.offer.showSaving && compareAt > p.offer.price) {
        price.appendChild(el("span", "price-saving", "You save " + rs(compareAt - p.offer.price)));
      }
      info.appendChild(price);
      if (p.offer.note) info.appendChild(el("p", "offer-note", p.offer.note));
    } else {
      price.appendChild(el("span", "price-now", rs(p.regularPrice)));
      info.appendChild(price);
    }
    if (p.stockNote) info.appendChild(el("p", "stock-note", p.stockNote));

    if (p.freeGift) {
      var giftBadge = el("a", "gift-badge");
      giftBadge.href = "#gift";
      giftBadge.innerHTML = '<span class="cloud-icon" aria-hidden="true"></span>';
      giftBadge.appendChild(el("span", null, p.freeGift.badge));
      info.appendChild(giftBadge);
    }

    /* colour picker */
    var picker = el("div", "colour-picker");
    var pickerLabel = el("p", "colour-label");
    pickerLabel.appendChild(document.createTextNode(T.colourLabel + ": "));
    var pickerName = el("strong", null, current.name);
    pickerLabel.appendChild(pickerName);
    var swatches = el("div", "swatches");
    swatches.setAttribute("role", "radiogroup");
    swatches.setAttribute("aria-label", T.colourLabel);
    colours.forEach(function (c) {
      var b = el("button", "swatch");
      b.type = "button";
      b.setAttribute("role", "radio");
      b.setAttribute("data-colour", c.id);
      b.style.setProperty("--swatch", c.swatch);
      b.innerHTML = '<span class="swatch-dot"></span>';
      b.appendChild(el("span", "swatch-name", c.name));
      b.addEventListener("click", function () { select(c); });
      swatches.appendChild(b);
    });
    picker.appendChild(pickerLabel);
    picker.appendChild(swatches);
    info.appendChild(picker);

    /* order buttons */
    var actions = el("div", "order-actions");
    var waBtn = el("a", "btn btn-primary btn-block");
    waBtn.target = "_blank"; waBtn.rel = "noopener";
    waBtn.innerHTML = waIcon + "<span>" + T.orderWhatsApp + "</span>";
    var igBtn = el("a", "btn btn-outline btn-block");
    igBtn.target = "_blank"; igBtn.rel = "noopener";
    igBtn.href = C.instagramUrl;
    igBtn.innerHTML = igIcon + "<span>" + T.orderInstagram + "</span>";
    actions.appendChild(waBtn);
    actions.appendChild(igBtn);
    info.appendChild(actions);

    /* delivery info (only filled values are shown) */
    var deliv = el("ul", "delivery-info");
    if (D.cashOnDelivery) deliv.appendChild(el("li", "cod", D.cashOnDelivery));
    [["deliveryCharges", T.deliveryChargesLabel], ["deliveryTime", T.deliveryTimeLabel], ["advancePayment", T.advancePaymentLabel]]
      .forEach(function (pair) {
        if (D[pair[0]]) {
          var li = el("li");
          li.appendChild(el("span", "muted", pair[1] + ": "));
          li.appendChild(document.createTextNode(D[pair[0]]));
          deliv.appendChild(li);
        }
      });
    info.appendChild(deliv);

    /* details */
    var detailsBox = el("div", "details");
    detailsBox.appendChild(el("h3", null, T.detailsTitle));
    var ul = el("ul", "details-list");
    p.details.forEach(function (d) { ul.appendChild(el("li", null, d)); });
    detailsBox.appendChild(ul);
    info.appendChild(detailsBox);

    /* video */
    var videoBlock = el("div", "product-video");
    var videoCopy = el("div", "video-copy");
    videoCopy.appendChild(el("p", "eyebrow", T.videoTitle));
    videoCopy.appendChild(el("p", "video-text", T.videoText));
    var frame = el("div", "video-frame");
    var video = document.createElement("video");
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.autoplay = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.setAttribute("preload", "none");
    video.setAttribute("aria-label", p.name + " — what's in my bag video");
    var sound = el("button", "sound-toggle");
    sound.type = "button";
    function renderSound() {
      sound.setAttribute("aria-pressed", String(!video.muted));
      sound.innerHTML = (video.muted
        ? '<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4z"/><path stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="m16.5 9.5 5 5m0-5-5 5"/></svg>'
        : '<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>')
        + "<span>" + (video.muted ? T.soundOn : T.soundOff) + "</span>";
    }
    sound.addEventListener("click", function () {
      video.muted = !video.muted;
      if (video.paused) video.play().catch(function () {});
      renderSound();
    });
    renderSound();
    frame.appendChild(video);
    frame.appendChild(sound);
    videoBlock.appendChild(frame);
    videoBlock.appendChild(videoCopy);

    var hasVideo = colours.some(function (c) { return c.video; });
    var videoReady = false;
    function loadVideo(c) {
      if (!c.video) { videoBlock.hidden = true; video.removeAttribute("src"); return; }
      videoBlock.hidden = false;
      video.poster = c.folder + "/1.jpg";
      video.src = c.video;
      video.load();
      var pr = video.play();
      if (pr && pr.catch) pr.catch(function () {});
    }
    if (hasVideo) whenNear(frame, function () { videoReady = true; loadVideo(current); });

    // Pause the video when it is off screen to save battery and data
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!videoReady) return;
          if (en.isIntersecting) { var pr = video.play(); if (pr && pr.catch) pr.catch(function () {}); }
          else video.pause();
        });
      }, { threshold: 0.15 }).observe(frame);
    }

    /* layout */
    var top = el("div", "product-top");
    top.appendChild(galleryCol);
    top.appendChild(info);
    wrap.appendChild(top);
    if (hasVideo) wrap.appendChild(videoBlock); // products without videos get no video box

    /* gallery behaviour */
    var slides = [];
    var buildToken = 0;
    function addSlide(c, n, token, src) {
      var slide = el("figure", "slide");
      var img = new Image();
      img.alt = p.name + " in " + c.name + " — photo " + n;
      img.decoding = "async";
      if (n > 1 || index > 0) img.loading = "lazy";
      img.src = src || (c.folder + "/" + n + ".jpg");
      img.onerror = function () { if (token === buildToken) { slide.remove(); refreshDots(); } };
      slide.appendChild(img);
      track.appendChild(slide);
      return slide;
    }
    // Look for extra photos beyond photoCount (e.g. if 10.jpg is added later)
    function probeExtra(c, n, token) {
      var test = new Image();
      test.onload = function () {
        if (token !== buildToken) return;
        addSlide(c, n, token);
        refreshDots();
        probeExtra(c, n + 1, token);
      };
      test.src = c.folder + "/" + n + ".jpg";
    }
    function buildGallery(c) {
      buildToken++;
      var token = buildToken;
      track.innerHTML = "";
      // Posters with offer prices on them are left out once the offer is over
      var showFolder = !(p.hidePostersAfterOffer && !offerActive(p) && (c.extraPhotos || []).length);
      var count = showFolder ? (c.photoCount || 1) : 0;
      for (var n = 1; n <= count; n++) addSlide(c, n, token);
      (c.extraPhotos || []).forEach(function (src, k) { addSlide(c, count + k + 1, token, src); });
      track.scrollLeft = 0;
      refreshDots();
      // probe for extras only once the gallery is near the screen
      if (showFolder) whenNear(gallery, function () { if (token === buildToken) probeExtra(c, count + 1, token); });
    }
    function refreshDots() {
      slides = $all(".slide", track);
      dots.innerHTML = "";
      slides.forEach(function (s, i) {
        var d = el("button", "dot");
        d.type = "button";
        d.setAttribute("aria-label", "Photo " + (i + 1));
        d.addEventListener("click", function () { goTo(i); });
        dots.appendChild(d);
      });
      updateActive();
    }
    function currentIndex() {
      var w = track.clientWidth || 1;
      return Math.round(track.scrollLeft / w);
    }
    function goTo(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
    }
    function updateActive() {
      var i = currentIndex();
      $all(".dot", dots).forEach(function (d, k) { d.classList.toggle("active", k === i); });
      counter.textContent = slides.length ? (i + 1) + " / " + slides.length : "";
      prev.disabled = i <= 0;
      next.disabled = i >= slides.length - 1;
    }
    var scrollTimer;
    track.addEventListener("scroll", function () {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(updateActive, 60);
    }, { passive: true });
    prev.addEventListener("click", function () { goTo(currentIndex() - 1); });
    next.addEventListener("click", function () { goTo(currentIndex() + 1); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(currentIndex() - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(currentIndex() + 1); }
    });
    window.addEventListener("resize", function () { goTo(currentIndex()); });

    /* select a colour: gallery + video + WhatsApp message */
    function select(c) {
      var changed = c !== current;
      current = c;
      pickerName.textContent = c.name;
      $all(".swatch", swatches).forEach(function (b) {
        var on = b.getAttribute("data-colour") === c.id;
        b.classList.toggle("selected", on);
        b.setAttribute("aria-checked", String(on));
      });
      var msg = p.whatsappMessage.replace("{product}", p.name).replace("{colour}", c.name);
      waBtn.href = waLink(msg);
      if (index === 0) { waFloatProduct = msg; updateFloat(); }
      if (changed || !track.children.length) buildGallery(c);
      if (changed && videoReady) loadVideo(c);
    }
    current = null;
    select(colours.filter(function (c) { return c.id === p.defaultColour; })[0] || colours[0]);

    return wrap;
  }

  /* ---------- floating + general WhatsApp links ---------- */
  waFloat.innerHTML = waIcon;
  updateFloat();
  var shop = $("#shop");
  if ("IntersectionObserver" in window) {
    // show the floating button once the visitor has scrolled past the hero
    new IntersectionObserver(function (entries) {
      waFloat.classList.toggle("show", !entries[0].isIntersecting);
    }).observe($(".hero"));
  } else {
    waFloat.classList.add("show");
  }

  var waGeneral = bind("waGeneral");
  waGeneral.innerHTML = waIcon + "<span>" + T.orderWhatsApp + "</span>";
  waGeneral.addEventListener("click", function () { waGeneral.href = waLink(waFloatProduct); });
  waGeneral.href = waLink(waFloatProduct);
  var igGeneral = bind("igGeneral");
  igGeneral.innerHTML = igIcon + "<span>" + T.orderInstagram + "</span>";
  igGeneral.href = C.instagramUrl;

  /* ---------- what fits inside ---------- */
  var insideGrid = bind("insideImages");
  S.inside.images.forEach(function (im) {
    var fig = el("figure", "inside-item");
    var img = new Image();
    img.src = im.src; img.alt = im.alt; img.loading = "lazy"; img.decoding = "async";
    fig.appendChild(img);
    insideGrid.appendChild(fig);
  });

  /* ---------- what you get ---------- */
  var giftImg = bind("giftImage");
  giftImg.src = S.whatYouGet.image;
  var giftList = bind("giftItems");
  S.whatYouGet.items.forEach(function (t) { giftList.appendChild(el("li", null, t)); });

  /* ---------- steps ---------- */
  var stepsList = bind("steps");
  S.howToOrder.steps.forEach(function (s, i) {
    var li = el("li", "step");
    li.appendChild(el("span", "step-num", String(i + 1)));
    li.appendChild(el("h3", null, s.title));
    li.appendChild(el("p", null, s.text));
    stepsList.appendChild(li);
  });

  /* ---------- FAQ ---------- */
  var faqRoot = bind("faq");
  S.faq.items.forEach(function (f) {
    var answer = fill(f.answer);
    if (answer === null) answer = f.fallback ? fill(f.fallback) : null;
    if (answer === null) return; // nothing to show yet
    var extra = f.extra ? fill(f.extra) : null;
    var d = el("details", "faq-item");
    var s = el("summary", null, f.question);
    var body = el("div", "faq-answer");
    body.appendChild(el("p", null, answer));
    if (extra) body.appendChild(el("p", null, extra));
    d.appendChild(s);
    d.appendChild(body);
    faqRoot.appendChild(d);
  });

  /* ---------- footer ---------- */
  var fIg = bind("footerIg");
  fIg.href = C.instagramUrl;
  fIg.innerHTML = igIcon + "<span>" + C.instagramHandle + "</span>";
  var fWa = bind("footerWa");
  fWa.href = waLink();
  fWa.innerHTML = waIcon + "<span>" + C.whatsappDisplay + "</span>";
  bind("copyright").textContent = fill(S.footer.copyright) || "";

  /* ---------- soft fade-up when sections scroll into view ---------- */
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    var revealItems = $all(".product, .section-head, .inside-grid, .gift-inner, .steps-list, .steps-actions, .faq-list");
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in-view");
          revealObserver.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealItems.forEach(function (node) {
      node.classList.add("reveal");
      revealObserver.observe(node);
    });
  }
})();
