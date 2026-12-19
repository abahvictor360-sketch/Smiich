/* SMIICH Consults: site interactions */
(function () {
  "use strict";

  /* ---------- Team data (from the SMIICH consulting profile) ----------
     To add a photo, save it as assets/images/team/<photo>.jpg
     (e.g. assets/images/team/akogwu-chris.jpg). Initials show until then. */
  const TEAM = [
    {
      name: "Akogwu Chris Akogwu",
      creds: "PhD, MSc, BSc, FIMC, CMC, ACE, MNIM",
      role: "Audit & Assurance, Taxation, Business Development",
      photo: "akogwu-chris",
      bio: [
        "Akogwu Chris Akogwu was formerly the Country Finance and Operations Manager for Equal Access International Nigeria Program, a US-funded international non-governmental organisation with presence in over 17 countries.",
        "He was previously a banker with Africa's global bank, United Bank for Africa (UBA), and before that worked as a team lead and financial consultant for the Community and Social Development Agency, a World Bank-funded social intervention project with over US$100 million in funding for Benue State alone. He has provided consultancy services to private, government and multimillion-dollar development agencies for over 10 years.",
        "He is versed in Finance, Auditing, Business Process Engineering, Forensic Auditing, Business Analysis, Donor Reporting and M&A Integration.",
        "He is a Fellow of the Institute of Management Consultants, an Associate Member of the Nigerian Institute of Management (NIM), an Associate Member of the Institute of Chartered Economists of Nigeria (ICEN) and a Student Member of the Institute of Chartered Accountants of Nigeria (ICAN). He is versed in the use of major ERPs and Finacle banking software.",
        "Akogwu is happily married to Deborah and a proud father of three lovely children."
      ]
    },
    {
      name: "Ameh Michael Apeh",
      creds: "BSc, MBA, CNA",
      role: "Head of Tax & Compliance · Senior Consultant & Trainer",
      photo: "ameh-michael",
      bio: [
        "Mr. Ameh Michael is a chartered accountant with a professional MBA in Finance and a Masters in Development Finance. He is a senior consultant and trainer at SMIICH Consults with extensive experience in International Financial Reporting Standards (IFRS), Taxation, Internal & External Audit, International Public Sector Accounting Standards (IPSAS) and Performance Management.",
        "He has designed and delivered training programmes in IFRS, IPSAS, External and Internal Audit, Performance Management, Risk Management and Information Systems. Prior to SMIICH, he worked across hospitality, construction, telecoms and development, serving as Finance Manager for Movers' Impart Foundation and Team Lead (Finance) for Brinks Infraco Consortium.",
        "He is considered a trainer and presenter with class, having delivered over 2,000 hours of professional training in public and in-house programmes for several companies and institutions. Training and motivating others is his passion.",
        "Ameh is skilled in Business Process Engineering, Tax Management, Advisory and Audit. He is the Head of Tax and Compliance at SMIICH."
      ]
    },
    {
      name: "Ajiga Isaac Adah",
      creds: "BSc, ACA, ACIT",
      role: "Public Sector Accounting, Taxation, Forensic Audit",
      photo: "ajiga-isaac",
      bio: [
        "Mr. Ajiga is a member of the Institute of Chartered Accountants of Nigeria (ICAN) and a member of the Chartered Institute of Taxation of Nigeria (CITN). He has played a central role in the audit of various major corporate and non-corporate clients.",
        "He has extensive exposure to IFRS, IPSAS, payroll accounting, excise, VAT and service tax, with over 9 years' experience in public sector accounting and auditing, and wide hands-on experience of ERPs such as QuickBooks, SAP and Tally."
      ]
    },
    {
      name: "Okoroafor Ikechukwu Patrick",
      creds: "BSc, MBA",
      role: "Audit, Risk Management & Financial Advisory",
      photo: "okoroafor-ikechukwu",
      bio: [
        "Ikechukwu is a diversified management professional specialising in Audit, Risk Management, Accounting, Financial Advisory, Tax Arrears and Human Capital Development, with more than 10 years' cognate experience in Banking, Compliance/Internal Control, Multinational/NGO Audits and Performance Management Consultancy.",
        "He holds an MBA in Finance from Nasarawa State University, Keffi, and is a member of the Institute of Chartered Accountants of Nigeria (ICAN) and the Institute of Internal Auditors Nigeria (IIA).",
        "An astute professional, ex-Bank Inspector, Forensic Auditor, Tax Consultant and passionate trainer, he has contributed to the revenue growth of several clients. He has worked at Union Bank of Nigeria as an Internal Auditor, at Ayeye & Co as Finance and Accounts Manager, and with Rochas Foundation Inc. as Administrative and Liaison Officer."
      ]
    },
    {
      name: "Injo Ngunan Rita",
      creds: "BSc, MSc, CNA, MNIM",
      role: "Accounting, Audit & Compliance",
      photo: "injo-rita",
      bio: [
        "Injo Rita is a seasoned banker and Certified National Accountant with over 12 years' experience. She previously worked with Fidelity Bank of Nigeria, as an Audit and Accounting Officer with Etco Nigeria Limited, as an Accountant with Nanet Group of Companies, and on the audit team of Ade Owale Dina & Co Chartered Accountants.",
        "She was also Head of Risk for a government agency and brings vast knowledge of accounting, audit and compliance across the public and private sectors. She is a trainer with many hours of training to her credit.",
        "Rita is happily married and blessed with children."
      ]
    },
    {
      name: "Abdulmalik Mikdad",
      creds: "BSc, MSc, ACA, ACIT, NIM",
      role: "Accounting System Development, Public Sector Accounting",
      photo: "abdulmalik-mikdad",
      bio: [
        "Mr. Abdulmalik is a member of the Institute of Chartered Accountants of Nigeria (ICAN) and a member of the Chartered Institute of Taxation of Nigeria (CITN). He has played a central role in the audit of various major corporate and non-corporate clients.",
        "He has extensive exposure to IFRS, IPSAS, payroll accounting, excise, VAT and service tax, with years of experience in public sector accounting and auditing, and hands-on experience of ERPs such as QuickBooks, SAP and Tally."
      ]
    },
    {
      name: "Aliyu Aminu Ibrahim",
      creds: "FCCA, ACA",
      role: "Audit & Assurance, Taxation, Forensic Audit",
      photo: "aliyu-aminu",
      bio: [
        "Mr. Aliyu is a Fellow of the Association of Chartered Certified Accountants (FCCA) and an Associate of the Institute of Chartered Accountants of Nigeria (ICAN). He has played a central role in the audit of various major corporate and non-corporate clients.",
        "He has extensive exposure to IFRS, IPSAS, payroll accounting, excise, VAT and service tax, with 15 years in practice across public sector accounting, auditing, forensic audit and investigation, and hands-on experience of ERPs such as QuickBooks, SAP and Tally."
      ]
    },
    {
      name: "Richard O. Fashipe",
      creds: "BA, MBA, CIPM",
      role: "Human Resources, Recruitment & Training",
      photo: "richard-fashipe",
      bio: [
        "Richard is a licensed HR professional in Nigeria and an associate member of the Chartered Institute of Personnel Management (CIPM). He holds a bachelor's degree in History and Diplomatic Studies, a professional diploma in Human Resource Management and a master's in Human Resource Management from Ahmadu Bello University, with certifications in HR Management and People Analytics from the University of Minnesota, The Wharton School and Johns Hopkins Bloomberg School of Public Health. He has a working understanding of French.",
        "With experience in international humanitarian/development organisations and the private sector, Richard is a collaborator, communicator, problem solver and expert advisor on HR matters, providing timely strategic and operational HR support to top management and negotiating win-win outcomes for employees and employers.",
        "His expertise includes staff compensation and benefits, payroll management, salary reviews and benchmarking, recruitment and selection, contract management, labour law compliance, change management, workforce planning, performance management, employee relations, expatriate management, data management and budget administration."
      ]
    }
  ];

  const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const photoSrc = (m) => `/assets/images/team/${m.photo}.jpg`;

  /* ---------- Render team ---------- */
  const grid = document.getElementById("teamGrid");
  if (grid) {
    grid.innerHTML = TEAM.map((m, i) => `
      <button class="member reveal ${i % 4 ? "reveal--delay" + (i % 4 === 1 ? "" : i % 4) : ""}" data-index="${i}" aria-haspopup="dialog">
        <div class="member__photo">
          <span class="member__initials">${initials(m.name)}</span>
          <img src="${photoSrc(m)}" alt="${esc(m.name)}" loading="lazy" onerror="this.remove()" />
        </div>
        <div class="member__info">
          <span class="member__name">${esc(m.name)}</span>
          <span class="member__role">${esc(m.creds)}</span>
          <span class="member__more">Read profile →</span>
        </div>
      </button>`).join("");
  }

  /* ---------- Modal ---------- */
  const modal = document.getElementById("modal");
  let lastFocus = null;
  if (modal) {
  function openModal(i) {
    const m = TEAM[i];
    document.getElementById("modalName").textContent = m.name;
    document.getElementById("modalCreds").textContent = m.creds;
    document.getElementById("modalRole").textContent = m.role;
    const av = document.getElementById("modalAvatar");
    av.textContent = initials(m.name);
    const img = new Image();
    img.alt = "";
    img.onload = () => { av.textContent = ""; av.appendChild(img); };
    img.src = photoSrc(m);
    document.getElementById("modalBody").innerHTML = m.bio.map((p) => `<p>${esc(p)}</p>`).join("");
    lastFocus = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal__close").focus();
  }
  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  grid && grid.addEventListener("click", (e) => {
    const card = e.target.closest(".member");
    if (card) openModal(+card.dataset.index);
  });
  modal.addEventListener("click", (e) => { if (e.target.hasAttribute("data-close")) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal(); });
  }

  /* ---------- Header / nav ---------- */
  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.documentElement.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); burger.focus(); } });
  document.addEventListener("click", (e) => { if (nav.classList.contains("is-open") && !e.target.closest("#header")) setMenu(false); });
  window.matchMedia("(min-width: 961px)").addEventListener("change", (m) => { if (m.matches) setMenu(false); });

  /* ---------- Reveal + counters ---------- */
  const animateCount = (el) => {
    const target = +el.dataset.count, suffix = el.dataset.suffix || "";
    const dur = 1600;
    let start = null;
    const tick = (t) => {
      if (start === null) start = t;
      const p = Math.min(Math.max((t - start) / dur, 0), 1);
      const v = Math.round(target * (1 - Math.pow(1 - p, 3)));
      el.textContent = v.toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-visible");
        const num = en.target.querySelector("[data-count]");
        if (num) animateCount(num);
        io.unobserve(en.target);
      });
    }, { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Marquee: duplicate content for seamless loop ---------- */
  document.querySelectorAll(".marquee__track").forEach((t) => {
    t.innerHTML += t.innerHTML.replace(/<span>/g, '<span aria-hidden="true">');
  });

  /* ---------- Contact form → opens the visitor's email app ---------- */
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll("[required]").forEach((f) => {
      const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
      f.classList.toggle("is-invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) { note.textContent = "Please fill in your name, a valid email and a message."; return; }
    const d = Object.fromEntries(new FormData(form));
    const subject = `Consultation request: ${d.service} from ${d.name}`;
    const body = `Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone || "-"}\nService: ${d.service}\n\n${d.message}`;
    window.location.href = `mailto:info@smiich.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = "Thank you! Your email app should open with your message ready to send.";
    form.reset();
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
