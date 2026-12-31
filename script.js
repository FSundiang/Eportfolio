/* Francis Sundiang — cinematic portfolio · script.js */
(async () => {
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)],
    reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const P = [
      {
        t: "Mother and Child Pharmacy (Capstone)",
        d: "Full-stack pharmacy management system (capstone project) built with Angular, Node.js &amp; MySQL.",
        s: ["Angular", "Node.js", "Figma", "MySQL"],
        r: "UI/UX Designer & Front-End Developer", 
        m: "certificates/mother-and-child.png",
        v: false,
        k: "My Project",
        a: [
          ["https://www.motherandchildpharmacy.com/", "↗ Live Demo"],
          ["https://github.com/Mayk29/capstone2_medfind_group4", "⌥ GitHub"],
        ],
      },
      {
        t: "MediCare",
        d: "Healthcare pharmacy landing page with clean UI design, built with Figma and deployed via Vercel.",
        s: ["Figma", "TypeScript"],
        r: "UI/UX Designer & Front-End Developer",
        m: "certificates/PharmaLanding.png",
        v: false,
        k: "My Project",
        a: [
          ["https://pharmacylandingpagedesign.vercel.app/", "↗ Live Demo"],
          ["https://github.com/FSundiang/Pharmacylandingpagedesign", "⌥ GitHub"],
        ],
      },
      {
        t: "Writing Assistant",
        d: "AI writing assistant SaaS landing page with modern design system and component hierarchy.",
        s: ["Figma", "TypeScript"],
        r: "UI/UX Designer & Front-End Developer",      
        m: "certificates/writing-assistant.png",
        v: false,
        k: "My Project",
        a: [
          ["https://writing-assitant.vercel.app/", "↗ Live Demo"],
          ["https://github.com/FSundiang/writing-assitant", "⌥ GitHub"],
        ],
      },
      {
        t: "Writing Assistance",
        d: "Web-based writing assistance landing page showcasing UI/UX design skills and responsive layout.",
        s: ["Figma", "TypeScript"],
        r: "UI/UX Designer & Front-End Developer",   
        m: "certificates/web-assistance.png",
        v: false,
        k: "My Project",
        a: [
          ["https://websiteassitance.vercel.app/", "↗ Live Demo"],
          ["https://github.com/FSundiang/Websiteassitance", "⌥ GitHub"],
        ],
      },
      {
        t: "Band 94",
        d: "WordPress-powered band website for promoting music, events, and fan engagement.",
        s: ["WordPress"],
        r: "WordPress Developer",
        m: "certificates/band94.png",
        v: false,
        k: "My Project",
        a: [["https://band94.wordpress.com/", "↗ Live Demo"]],
      },
      {
        t: "Exercise app",
        d: "Website app for tracking workouts and managing fitness goals.",
        s: ["UI/UX", "Figma"],
        r: "UI/UX Designer",
        m: "certificates/exercise.webm",
        v: true,
        k: "My Project",
        a: [
          ["https://www.behance.net/gallery/248661453/Exercise-app?platform=direct", "↗ Live Demo"],
        ],
      },
      {
        t: "E-Commerce app",
        d: "Website app for managing online store operations and customer interactions.",
        s: ["UI/UX", "Figma"],
        r: "UI/UX Designer", 
        m: "certificates/e-commerce.png",
        v: false,
        k: "My Project",
        a: [
          ["https://www.behance.net/gallery/248661735/E-Commerce?platform=direct", "↗ Live Demo"],
        ],
      },
      {
        t: "Movie app",
        d: "Website app for browsing and managing a movie platform.",
        s: ["UI/UX", "Figma"],
        r: "UI/UX Designer", 
        m: "certificates/movie.webm",
        v: true,
        k: "My Project",
        a: [["https://www.behance.net/gallery/248662075/Movie-App?platform=direct", "↗ Live Demo"]],
      },
      {
        t: "Gaming app",
        d: "Website app for browsing and managing a gaming platform.",
        s: ["UI/UX", "Figma"],
        r: "UI/UX Designer", 
        m: "certificates/gaming.webm",
        v: true,
        k: "My Project",
        a: [
          [
            "https://www.behance.net/gallery/248709885/Gaming-Sample",
            "↗ Live Demo",
          ],
          ["https://gaming-sample.netlify.app/", "↗ Website"],
        ],
      },
      {
        t: "To-Do List App",
        d: "Android to-do list application built with Kotlin, featuring persistent local task storage.",
        s: ["Kotlin", "Mobile Design"],
        r: "Developer",
        m: "vid/To-Do-List.mp4",
        v: true,
        k: "Client Project",
        a: [],
      },
    ],
    C = [
      {
        t: "Responsive Web Design",
        i: "freeCodeCamp",
        d: "Jan 2024",
        m: "certificates/Responsive Web Design V8.jpg",
        l: "https://www.freecodecamp.org/certification/Sundiang-Francis-Carl-A/responsive-web-design",
      },
      {
        t: "Legacy JavaScript Algorithms and Data Structures",
        i: "freeCodeCamp",
        d: "March 2024",
        m: "certificates/JavaScript Algorithms and Data Structures.jpg",
        l: "https://www.freecodecamp.org/certification/Sundiang-Francis-Carl-A/javascript-algorithms-and-data-structures",
      },
        {
        t: "Legacy JavaScript Algorithms and Data Structures V7",
        i: "freeCodeCamp",
        d: "March 2024",
        m: "certificates/Legacy JavaScript Algorithms and Data Structure V7.png",
        l: "https://www.freecodecamp.org/certification/sundiang-francis-carl-a/javascript-algorithms-and-data-structures",
      },
      {
        t: "Get Started with Figma",
        i: "Coursera",
        d: "Oct 2023",
        m: "certificates/Figma-Coursera.jpg",
        l: "https://www.coursera.org/account/accomplishments/verify/X3NX5TGGW6PQ",
      },
      {
        t: "Google Analytics",
        i: "Google Skillshop",
        d: "Feb 2025",
        m: "certificates/Google Analytics.jpg",
        l: "https://skillshop.credential.net/b7ac701e-70bd-4e03-ba11-4d1fbd1fe6a6#acc.KGzIrkji",
      },
      {
        t: "HubSpot SEO II",
        i: "HubSpot Academy",
        d: "Jan 2025",
        m: "certificates/HubSpot SEO II.jpg",
        l: "",
      },
      {
        t: "HubSpot SEO",
        i: "HubSpot Academy",
        d: "Jan 2025",
        m: "certificates/HubSpot SEO.jpg",
        l: "https://app.hubspot.com/academy/48975824/tracks/1069125/exam/award/1069125?language=en",
      },
      {
        t: "Project Management",
        i: "Great Learning",
        d: "Sept 2025",
        m: "certificates/Project Management.jpg",
        l: "https://www.mygreatlearning.com/certificate/GLJRHTTN?referrer_code=GLEDHH35W8JWO",
      },
      {
        t: "Leadership and Management",
        i: "Great Learning",
        d: "Sept 2025",
        m: "certificates/Leadership Management.jpg",
        l: "https://www.mygreatlearning.com/certificate/SKDUIRCC?referrer_code=GLEDHH35W8JWO",
      },
      {
        t: "Fundamentals of UI/UX Design",
        i: "Microsoft — Coursera",
        d: "Apr 2026",
        m: "certificates/Fundamentals of UI-UX.jpg",
        l: "https://coursera.org/share/98faa5c0fdbf19934e9314606382c16b",
      },
      {
        t: "Designing for User Experience",
        i: "Microsoft — Coursera",
        d: "Apr 2026",
        m: "certificates/Designing for User Experience.jpg",
        l: "https://www.coursera.org/account/accomplishments/verify/9HPS6TFXRQUG",
      },
    ],
    K = [
      ["Angular / TypeScript", "75%"],
      ["UI/UX Design", "85%"],
      ["Figma | Adobe Photoshop", "80%"],
      ["HTML", "90%"],
      ["CSS", "80%"],
      ["JavaScript", "80%"],
      ["SQL Exposure", "50%"],
    ];
  /* adaptive grid */
  const grid = () => {
    const s = 16 - (16 * (((1920 - innerWidth) / 1920) * 100 * 0.6666)) / 100;
    s > 16
      ? (document.documentElement.style.fontSize = s + "px")
      : document.documentElement.style.removeProperty("font-size");
  };
  grid();
  addEventListener("resize", grid);
  /* lenis */
  const Lenis = await import("https://cdn.jsdelivr.net/npm/lenis@1.3.19/dist/lenis.mjs")
      .then((m) => m.default)
      .catch(() => null),
    lenis = Lenis && new Lenis({ smoothWheel: true });
  if (lenis) {
    const raf = (t) => {
      lenis.raf(t);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }
  /* render content */
  $("#sk").innerHTML = K.map(
    (k, i) =>
      `<li class="fu" style="--d:${i * 90}ms"><em>0${i + 1}</em><h3>${k[0]}</h3><span>${k[1]}</span><i style="--p:${parseInt(k[1]) / 100}"></i></li>`,
  ).join("");
  $("#pl").innerHTML = P.map(
    (p, i) =>
      `<li class="fu" style="--d:${(i % 2) * 120}ms"><article><div class="lq" data-s="28">${p.v ? `<video src="${p.m}" autoplay muted playsinline></video>` : `<img src="${p.m}" alt="${p.t} screenshot" loading="lazy">`}</div><div class="pr"><div><h3>${p.t}</h3><p style="color:var(--fg);margin:.25rem 0 .5rem"><span style="color:var(--ac)">Role:</span> ${p.r}</p><p>${p.d}</p></div><div class="ac">${p.a.map((a) => `<a href="${a[0]}" target="_blank" rel="noopener noreferrer">${a[1].replace(/^[^\w]+/, "")}</a>`).join("")}</div></div><p class="eb sm">${p.k} · ${p.s.join(" / ")}</p></article></li>`,
  ).join("");
  $("#vl").innerHTML = C.map(
    (c, i) =>
      `<li><button data-i="${i}"><em>${String(i + 1).padStart(2, "0")}</em><span><b>${c.t}</b><small>${c.i}</small></span></button></li>`,
  ).join("");
  /* keep project videos playing continuously */
  const onScreen = new Set(),
    play = (v) => {
      v.muted = true; // browsers only allow autoplay when muted
      if (v.paused && !document.hidden) v.play().catch(() => {});
    },
    resume = () => onScreen.forEach(play),
    vio = new IntersectionObserver((es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return onScreen.delete(e.target);
        onScreen.add(e.target);
        play(e.target);
      }),
    );
  $$("#pl video").forEach((v) => {
    vio.observe(v);
    v.addEventListener("canplay", () => onScreen.has(v) && play(v));
    v.addEventListener("pause", () => setTimeout(() => onScreen.has(v) && play(v), 250));
    // loop manually: reload from the start when the video ends
    v.addEventListener("ended", () => {
      v.load();
      play(v);
    });
  });
  // retry after a tab switch, or after a tap if autoplay was blocked
  document.addEventListener("visibilitychange", resume);
  ["pointerdown", "touchend", "keydown"].forEach((e) => addEventListener(e, resume));
  /* split text */
  function split(el) {
    const m = el.dataset.m,
      t = el.textContent.trim();
    el.setAttribute("aria-label", t);
    el.innerHTML = (m == "c" ? [...t] : t.split(" "))
      .map((x, i) => `<span class="w" aria-hidden="true"><i style="--i:${i}">${x}</i></span>`)
      .join(m == "c" ? "" : " ");
  }
  $$(".sp").forEach(split);
  /* certificates panel */
  const cb = $$("#vl button"),
    ci = $("#cimg img");
  function show(i) {
    cur = i;
    const c = C[i];
    cb.forEach((b, j) => b.classList.toggle("on", j == i));
    ci.src = c.m;
    ci.alt = c.t + " certificate";
    $("#cm").innerHTML =
      `${c.i} — ${c.d}${c.l ? ` · <a href="${c.l}" target="_blank" rel="noopener noreferrer">View Credential ↗</a>` : ""}`;
    const h = $("#ct");
    h.textContent = c.t;
    h.classList.remove("in");
    h.dataset.m = "w";
    h.style.setProperty("--st", "22ms");
    split(h);
    h.classList.add("sp");
    void h.offsetWidth;
    h.classList.add("in");
  }
  let cur = 0,
    lastF = null;
  const lb = $("#lb"),
    lbi = $("img", lb),
    lbv = document.createElement("video"); // popup player for project videos
  let isCert = true;
  lbv.controls = lbv.loop = lbv.muted = lbv.playsInline = true;
  lbv.hidden = true;
  lb.append(lbv);
  function openMedia(src, label, video) {
    if (!lb.classList.contains("o")) lastF = document.activeElement;
    lbi.hidden = video;
    lbv.hidden = !video;
    if (video) {
      lbv.src = src;
      lbv.setAttribute("aria-label", label);
      lbv.play().catch(() => {}); // plays automatically when opened
    } else {
      lbv.pause();
      lbi.src = src;
      lbi.alt = label;
    }
    lb.classList.add("o");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lenis && lenis.stop();
    $(".x", lb).focus({ preventScroll: true });
  }
  function openLb(i) {
    cur = i;
    isCert = true;
    openMedia(C[i].m, C[i].t + " certificate", false);
  }
  function closeLb() {
    if (!lb.classList.contains("o")) return;
    lbv.pause(); // pauses when closed
    lb.classList.remove("o");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lenis && lenis.start();
    lastF && lastF.focus({ preventScroll: true });
  }
  cb.forEach((b, i) => {
    if (matchMedia("(hover:hover)").matches) b.addEventListener("mouseenter", () => show(i));
    b.addEventListener("focus", () => show(i));
    b.addEventListener("click", () => {
      show(i);
      openLb(i);
    });
  });
  $("#cimg").addEventListener("click", () => openLb(cur));
  lb.addEventListener("click", (e) => {
    if (e.target !== lbi && e.target !== lbv) closeLb();
  });
  addEventListener("keydown", (e) => {
    if (!lb.classList.contains("o")) return;
    if (e.key == "Escape") closeLb();
    if (isCert && (e.key == "ArrowRight" || e.key == "ArrowLeft")) {
      const n = (cur + (e.key == "ArrowRight" ? 1 : C.length - 1)) % C.length;
      show(n);
      openLb(n);
    }
    if (e.key == "Tab") {
      e.preventDefault();
      const x = $(".x", lb);
      (!lbv.hidden && document.activeElement == x ? lbv : x).focus();
    }
  });
  show(0);
  /* project images and videos open in the same popup */
  $$("#pl .lq").forEach((el, i) => {
    const p = P[i],
      open = () => {
        isCert = false;
        openMedia(p.m, p.t + (p.v ? " video" : " screenshot"), p.v);
      };
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", "View " + p.t);
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => {
      if (e.key != "Enter" && e.key != " ") return;
      e.preventDefault();
      open();
    });
  });
  /* in-view */
  const io = new IntersectionObserver((es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  );
  $$(".sp:not(.hr),.fu:not(.hr)").forEach((e) => io.observe(e));
  const cio = new IntersectionObserver((es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      const n = +e.target.dataset.n,
        s = e.target.dataset.s,
        t0 = performance.now();
      (function f(t) {
        const p = Math.min(1, (t - t0) / 1400);
        e.target.textContent = Math.round(n * (1 - (1 - p) ** 3)) + s;
        if (p < 1) requestAnimationFrame(f);
      })(t0);
    }),
  );
  $$("dd").forEach((d) => {
    if (!reduce) d.textContent = "0" + d.dataset.s;
    cio.observe(d);
  });
  /* liquid distortion (desktop hover) */
  if (!matchMedia("(hover:none),(max-width:768px)").matches && !reduce)
    $$(".lq").forEach((el) => {
      if ($("video", el)) return; // no distortion filter on videos
      const id = "f" + Math.random().toString(36).slice(2),
        mx = +(el.dataset.s || 22);
      el.insertAdjacentHTML(
        "afterbegin",
        `<svg width="0" height="0" style="position:absolute"><filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency=".009" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1"/></filter></svg>`,
      );
      const tu = $("feTurbulence", el),
        dm = $("feDisplacementMap", el);
      let x = 0,
        v = 0,
        g = 0,
        run = 0;
      const m = () => $("img,video", el),
        // videos are only filtered while rippling, so they play smoothly at rest
        paint = (on) =>
          (m().style.filter = on || m().tagName != "VIDEO" ? `url(#${id})` : "none");
      paint(false);
      const step = () => {
        v += (-140 * (x - g) - 13 * v) / 60;
        x += v / 60;
        dm.setAttribute("scale", 1 + x * (mx - 1));
        tu.setAttribute("baseFrequency", 0.009 + x * 0.013);
        if (Math.abs(x - g) > 0.001 || Math.abs(v) > 0.01) return requestAnimationFrame(step);
        run = 0;
        if (!g) paint(false);
      };
      const to = (t) => {
        g = t;
        paint(true);
        if (!run) {
          run = 1;
          requestAnimationFrame(step);
        }
      };
      el.addEventListener("mouseenter", () => to(1));
      el.addEventListener("mouseleave", () => to(0));
    });
  /* nav */
  const hd = $("#hd");
  $(".bg").onclick = (e) => {
    const o = hd.classList.toggle("op");
    e.currentTarget.setAttribute("aria-expanded", o);
  };
  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const t = $(a.getAttribute("href"));
      if (!t) return;
      e.preventDefault();
      hd.classList.remove("op");
      lenis ? lenis.scrollTo(t) : t.scrollIntoView({ behavior: "smooth" });
    }),
  );
  /* preloader + hero reveal */
  const pre = $("#pre"),
    go = () =>
      $$(".hr").forEach((e) => {
        e.classList.add("in");
      }),
    free = () => {
      document.body.style.overflow = "";
      lenis && lenis.start();
    };
  { // loading screen shows on every device
    document.body.style.overflow = "hidden";
    lenis && lenis.stop();
    scrollTo(0, 0);
    const t0 = performance.now();
    (function f(t) {
      const p = Math.min(1, (t - t0) / 2000);
      $("#pn").textContent = Math.round(p * 100);
      if (p < 1) return requestAnimationFrame(f);
      pre.classList.add("fade");
      setTimeout(() => {
        pre.classList.add("wipe");
        go();
        setTimeout(() => {
          pre.remove();
          free();
        }, 650);
      }, 500);
    })(t0);
  }
  /* contact form (Formspree) */
  const toast = (m) => {
    const t = $("#t");
    t.textContent = m;
    t.classList.add("s");
    clearTimeout(toast.i);
    toast.i = setTimeout(() => t.classList.remove("s"), 3500);
  };
  $("#f").addEventListener("submit", async (e) => {
    e.preventDefault();
    const ids = ["fname", "lname", "femail", "fsubject", "fmessage"];
    for (const id of ids) {
      const el = $("#" + id);
      if (!el.value.trim() || (id == "femail" && !el.checkValidity())) {
        el.focus();
        return toast(
          "⚠️ Please complete " + (id == "femail" ? "a valid email address" : "every field") + ".",
        );
      }
    }
    const b = $("#f button");
    b.disabled = true;
    b.textContent = "Sending…";
    const v = (id) => $("#" + id).value.trim();
    try {
      const r = await fetch("https://formspree.io/f/mvzvppog", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: `${v("fname")} ${v("lname")}`,
          email: v("femail"),
          subject: v("fsubject"),
          message: v("fmessage"),
        }),
      });
      if (r.ok) {
        ids.forEach((id) => ($("#" + id).value = ""));
        toast("✅ Message sent! I'll get back to you soon.");
      } else toast("❌ Something went wrong. Please try again.");
    } catch {
      toast("❌ Network error. Please try again.");
    } finally {
      b.disabled = false;
      b.textContent = "Send Message ✦";
    }
  });
})();