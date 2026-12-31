const cookieCard = document.querySelector("#cookieCard");
const dialog = document.querySelector("#howDialog");
const signupDialog = document.querySelector("#signupDialog");
const signupForm = document.querySelector("#signupForm");
const paymentStep = document.querySelector("#paymentStep");

document.querySelector("#howButton").addEventListener("click", () => dialog.showModal());
document.querySelector("#closeDialog").addEventListener("click", () => dialog.close());
document.querySelectorAll("[data-open-how]").forEach((button) => {
  button.addEventListener("click", () => dialog.showModal());
});

const introAudio = document.querySelector("#introAudio");
const introPlay = document.querySelector("#introPlay");
const introProgress = document.querySelector("#introProgress");
const introNote = document.querySelector(".how-feature small");
const heroAudioButton = document.querySelector(".hero-video");

function updateIntroAudioControls() {
  const duration = Number.isFinite(introAudio.duration) ? introAudio.duration : 419;
  const elapsed = Math.floor(introAudio.currentTime);
  const timestamp = `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, "0")}`;
  introProgress.max = duration;
  introProgress.value = elapsed;

  if (introAudio.ended) {
    introPlay.querySelector("span").textContent = "↺ Replay · 6:59";
  } else if (introAudio.paused && elapsed > 0) {
    introPlay.querySelector("span").textContent = `▶ Resume · ${timestamp}`;
  } else if (!introAudio.paused) {
    introPlay.querySelector("span").textContent = `Ⅱ Pause · ${timestamp}`;
  } else {
    introPlay.querySelector("span").textContent = "▶ Play · 6:59";
  }

  const heroPlayText = heroAudioButton.querySelector(".hero-video-play span");
  heroPlayText.textContent = introAudio.paused ? (introAudio.ended ? "Replay" : "Play") : "Pause";
  heroAudioButton.setAttribute("aria-label", `${introAudio.paused ? "Play" : "Pause"} how IMPACTRA works`);
}

async function toggleIntroAudio() {
  if (!introAudio.paused) {
    introAudio.pause();
    return;
  }

  try {
    await introAudio.play();
    introNote.textContent = "Hear how to find support, explore opportunities and get started.";
  } catch {
    introNote.textContent = "Audio could not start. Tap Play to try again.";
  }
}

introPlay.addEventListener("click", toggleIntroAudio);
heroAudioButton.addEventListener("click", toggleIntroAudio);
["play", "pause", "ended", "timeupdate", "durationchange"].forEach((eventName) => {
  introAudio.addEventListener(eventName, updateIntroAudioControls);
});
introAudio.addEventListener("error", () => {
  introNote.textContent = "The recording is unavailable right now.";
});

const tickerToggle = document.querySelector("#tickerToggle");
tickerToggle.addEventListener("click", () => {
  const paused = document.body.classList.toggle("benefits-paused");
  tickerToggle.textContent = paused ? "▶" : "Ⅱ";
  tickerToggle.setAttribute("aria-label", paused ? "Resume scrolling benefits" : "Pause scrolling benefits");
});

const shareUrl = window.location.href.split("#")[0];
document.querySelector("#shareWhatsApp").href =
  `https://wa.me/?text=${encodeURIComponent(`${document.title} · ${shareUrl}`)}`;
document.querySelector("#copyPageLink").addEventListener("click", async () => {
  const status = document.querySelector("#shareStatus");
  try {
    await navigator.clipboard.writeText(shareUrl);
    status.textContent = "Link copied.";
  } catch {
    status.textContent = "Copying is unavailable here. Copy the page address from your browser.";
  }
});

function hideCookie() {
  cookieCard.hidden = true;
}

document.querySelector(".cookie-close").addEventListener("click", hideCookie);
document.querySelector("#declineCookie").addEventListener("click", hideCookie);
document.querySelector("#acceptCookie").addEventListener("click", hideCookie);

const menuButton = document.querySelector(".menu-button");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  document.querySelector("#siteMenu").classList.toggle("open", !open);
});

const publicPages = {
  about: {
    title: "About IMPACTRA Africa",
    intro: "IMPACTRA is a humanitarian and social impact organisation helping individuals and communities access support, develop skills and build livelihoods.",
    cards: [
      ["Our mission", "Help people find practical support, opportunities and a clear path toward greater independence."],
      ["Our approach", "Connect individuals, community initiatives and sponsors through transparent programmes."],
      ["Our commitment", "Present programme terms clearly and never represent support or earnings as guaranteed."]
    ]
  },
  programmes: {
    title: "Support programmes",
    intro: "Find help with education, housing, business development, work and everyday needs.",
    cards: [
      ["Life support", "Find help with medical bills, school fees or an urgent personal need."],
      ["Business empowerment", "Explore funding to start or expand a small business."],
      ["Work Life", "Explore part-time and full-time remote job opportunities."],
      ["Rent relief", "Request help with accommodation or outstanding rent."],
      ["Scholarships", "Explore help with tuition and education costs."],
      ["Anonymous Aid", "Ask for private sponsor support without sharing your story publicly."],
      ["Visibility Boost", "Explore a public fundraising campaign with your consent."],
      ["Emergency visibility", "Request priority publicity for an urgent appeal."],
      ["Save a Life", "Refer someone who needs support, with their permission."],
      ["Counselling hub", "Explore one-to-one guidance for personal challenges."],
      ["Skills & talent", "Find training and development opportunities."],
      ["Daily support", "Explore everyday financial assistance, subject to eligibility."]
    ]
  },
  plans: {
    title: "Membership plans",
    intro: "Compare Magnate and Tycoon. Check current fees and programme access before creating your IMPACTRA profile.",
    cards: [
      ["Magnate", "Membership fee: ₦9,500. Access to selected IMPACTRA programmes and member support."],
      ["Tycoon", "Membership fee: ₦16,500. Wider access to selected IMPACTRA programmes and opportunities."]
    ]
  },
  "remote-jobs": {
    title: "Remote jobs and Work Life",
    intro: "Browse remote job opportunities and get guidance before you apply.",
    cards: [
      ["Find opportunities", "Review each vacancy, application fee and role description carefully."],
      ["Prepare your application", "You may prepare a CV, relevant documents and a short introduction."],
      ["Protect yourself", "Never pay charges that are not clearly listed in the vacancy terms."]
    ]
  },
  donate: {
    title: "Donate to IMPACTRA",
    intro: "Choose a cause and support community programmes where donations are open.",
    cards: [
      ["Community support", "Contribute toward urgent personal or family needs."],
      ["Education", "Support scholarships and learning opportunities."],
      ["Entrepreneurship", "Support practical funding and business development."]
    ]
  },
  support: {
    title: "Contact support",
    intro: "Open the support channel for help choosing a programme or checking the status of a request.",
    cards: [
      ["Programme guidance", "Ask for help choosing the right support programme."],
      ["Account support", "Get help with registration and payment verification."],
      ["Telegram support", "Continue through https://t.me/BigTee004."]
    ]
  },
  "getting-started": {
    title: "Getting started",
    intro: "Follow these steps to explore programmes and choose a membership plan.",
    cards: [
      ["1. Choose a plan", "Compare Magnate and Tycoon before continuing."],
      ["2. Complete your details", "Use accurate name, email and phone information."],
      ["3. Make and verify payment", "Pay to the listed account, then upload evidence through Telegram."]
    ]
  },
  activities: {
    title: "Activities and rewards",
    intro: "Explore eligible member activities and keep track of your participation.",
    cards: [
      ["Snap & Earn", "Preview the meal photo diary and participation rules."],
      ["Food streak", "Record qualifying meal activity where available."],
      ["WorkLine", "Take part in short tasks according to the programme terms."]
    ]
  },
  faq: {
    title: "Frequently asked questions",
    intro: "Find clear answers about IMPACTRA programmes, membership and payments.",
    cards: []
  },
  "scam-alert": {
    title: "Scam alert",
    intro: "Always confirm the official address before making payment or sharing personal information.",
    cards: [
      ["Official domain", "Use the official IMPACTRA website address shown in your browser and verify payment details before sending money."],
      ["Payment caution", "Confirm account and payment instructions directly with IMPACTRA."],
      ["Personal information", "Do not send passwords or sensitive documents to unknown accounts."]
    ]
  },
  "payment-safety": {
    title: "Payment safety",
    intro: "Use the official payment process and keep your receipt until verification is complete.",
    cards: [
      ["Verify the account", "Bank: Moniepoint MFB. Account: 9021814773. Name: Blessing Israel Okon."],
      ["Keep evidence", "Retain the bank receipt or transfer confirmation."],
      ["Report concerns", "Contact support immediately if payment instructions appear suspicious."]
    ]
  },
  privacy: {
    title: "Privacy notice",
    intro: "This notice explains how registration details may be used for membership and support requests.",
    cards: [
      ["Information collected", "We collect details you submit, including name, email, phone and selected plan."],
      ["Use of information", "Details are used to process registration, provide support and verify payments."],
      ["Your choices", "Do not submit information you do not want used for the requested service."]
    ]
  },
  terms: {
    title: "Terms of use",
    intro: "Membership and programme access are subject to eligibility, approval and available funding.",
    cards: [
      ["No guaranteed outcome", "Joining does not guarantee grants, jobs, rewards or financial support."],
      ["Accurate information", "Submit accurate registration details and legitimate payment evidence."],
      ["Programme changes", "Benefits, amounts and availability may change as the programmes develop."]
    ]
  },
  "get-app": {
    title: "Install the IMPACTRA app",
    intro: "Use this website as an app-style experience on your phone while an installable release is prepared.",
    cards: [
      ["Android", "Open the IMPACTRA site in Chrome and use Add to Home screen."],
      ["iPhone", "Open the site in Safari, select Share, then Add to Home Screen."],
      ["Browser", "The latest public programmes and membership information remain available online."]
    ]
  },
  "rent-relief-guide": {
    title: "How to request rent relief",
    intro: "Prepare a clear request before applying for rent assistance.",
    cards: [
      ["1. Check eligibility", "Review the plan access and rent support requirements."],
      ["2. Prepare details", "Have your location, rent range and supporting information ready."],
      ["3. Submit clearly", "Describe the request accurately and keep copies of any evidence."]
    ]
  },
  "scholarship-guide": {
    title: "How to request help with school fees",
    intro: "Prepare your scholarship request with accurate education and financial details.",
    cards: [
      ["Identify the need", "State the school, course and amount requested."],
      ["Add supporting details", "Prepare an admission letter or verified fee information."],
      ["Submit the request", "Use the programme application and include only relevant details."]
    ]
  },
  "business-grant-guide": {
    title: "How to prepare a business grant request",
    intro: "Explain what you sell or plan to sell and how grant support would be used.",
    cards: [
      ["Describe the business", "Explain the product or service, customers and location."],
      ["Set a clear need", "State the amount and how funds will support growth."],
      ["Provide evidence", "Use a simple plan and any documents that help verify the request."]
    ]
  }
};

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function renderPublicPage(route) {
  const page = publicPages[route];
  const main = document.querySelector("main");
  const routePage = document.querySelector("#routePage");
  if (!page) {
    return;
  }
  main.hidden = true;
  routePage.hidden = false;

  let cards = page.cards.map(([title, copy]) =>
    `<article class="public-card"><span class="card-icon">◆</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(copy)}</p></article>`
  ).join("");

  if (route === "plans") {
    cards = `
      <article class="plan-card"><p class="plan-name">Magnate</p><h3><span>₦</span>9,500</h3><p>Selected programme access and member support.</p><button type="button" class="plan-button" data-plan="Magnate">Subscribe to Magnate</button></article>
      <article class="plan-card featured"><p class="popular-label">Most popular</p><p class="plan-name">Tycoon</p><h3><span>₦</span>16,500</h3><p>Wider access to selected programmes and opportunities.</p><button type="button" class="plan-button" data-plan="Tycoon">Subscribe to Tycoon</button></article>`;
  }

  if (route === "faq") {
    cards = `<div class="guide-list" style="grid-column:1/-1">
      <details open><summary>What is IMPACTRA?</summary><p>IMPACTRA is a humanitarian and social impact organisation helping people access support, develop skills and build livelihoods.</p></details>
      <details><summary>How do I join?</summary><p>Choose Magnate or Tycoon, complete the signup form and follow the payment verification process.</p></details>
      <details><summary>Which is the official website?</summary><p>Use the IMPACTRA website address shown in your browser. Check it carefully before sharing information or making a payment.</p></details>
      <details><summary>Does membership guarantee support or earnings?</summary><p>No. Grants, aid, jobs and rewards remain subject to eligibility, approval and available funding.</p></details>
    </div>`;
  }

  routePage.innerHTML = `<div class="page-inner">
    <div class="page-hero"><p class="section-label" style="color:#ffd900">IMPACTRA Africa</p><h1>${escapeHtml(page.title)}</h1><p>${escapeHtml(page.intro)}</p></div>
    <div class="${route === "plans" ? "plan-grid" : "public-grid"}">${cards}</div>
  </div>`;

  routePage.querySelectorAll(".plan-button").forEach((button) => {
    button.addEventListener("click", () => openSignup(button.dataset.plan));
  });
  document.title = `${page.title} | IMPACTRA Africa`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openSignup(plan) {
  document.querySelector("#selectedPlan").value = plan;
  document.querySelector("#signupTitle").textContent = `Subscribe to ${plan}`;
  signupForm.hidden = false;
  paymentStep.hidden = true;
  signupDialog.showModal();
}

function handleRoute() {
  const route = location.hash.replace("#", "");
  const main = document.querySelector("main");
  const routePage = document.querySelector("#routePage");
  document.querySelector("#siteMenu").classList.remove("open");
  document.querySelector(".menu-button").setAttribute("aria-expanded", "false");

  if (!route || route === "home") {
    routePage.hidden = true;
    main.hidden = false;
    document.title = "IMPACTRA Africa | Official Website";
    return;
  }
  if (publicPages[route]) {
    renderPublicPage(route);
  }
}

document.querySelectorAll("[data-route]").forEach((link) => {
  link.addEventListener("click", handleRoute);
});
window.addEventListener("hashchange", handleRoute);
handleRoute();

document.querySelectorAll(".plan-button").forEach((button) => {
  button.addEventListener("click", () => {
    const plan = button.dataset.plan;
    document.querySelector("#selectedPlan").value = plan;
    document.querySelector("#signupTitle").textContent = `Subscribe to ${plan}`;
    signupForm.hidden = false;
    paymentStep.hidden = true;
    signupDialog.showModal();
  });
});

document.querySelector("#closeSignup").addEventListener("click", () => signupDialog.close());

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(signupForm);
  const password = data.get("password");
  const confirmPassword = data.get("confirmPassword");
  const error = document.querySelector("#formError");

  if (password !== confirmPassword) {
    error.textContent = "Passwords do not match.";
    return;
  }

  error.textContent = "";
  const plan = data.get("plan");
  const fullName = data.get("fullName");
  const email = data.get("email");
  const phone = data.get("phone");
  const invitationCode = data.get("invitationCode") || "None";

  document.querySelector("#welcomeName").textContent = fullName;
  document.querySelector("#paymentPlan").textContent = plan;
  document.querySelector("#submissionSummary").innerHTML =
    `<strong>Your registration details</strong><br>` +
    `Name: ${escapeHtml(fullName)}<br>Email: ${escapeHtml(email)}<br>Phone: ${escapeHtml(phone)}<br>` +
    `Plan: ${escapeHtml(plan)}<br>Invitation code: ${escapeHtml(invitationCode)}`;

  signupForm.hidden = true;
  paymentStep.hidden = false;
});

document.querySelector("#paymentMade").addEventListener("click", () => {
  const plan = document.querySelector("#selectedPlan").value;
  const fullName = document.querySelector('[name="fullName"]').value;
  const email = document.querySelector('[name="email"]').value;
  const phone = document.querySelector('[name="phone"]').value;
  const invitationCode = document.querySelector('[name="invitationCode"]').value.trim() || "None";
  const message =
    `Hello! I have completed payment for the ${plan} plan.\n` +
    `Name: ${fullName}\nEmail: ${email}\nPhone: ${phone}\n` +
    `Invitation code: ${invitationCode}\n` +
    `I am attaching my payment evidence for verification.`;

  const telegramUrl = new URL("https://t.me/BigTee004");
  telegramUrl.searchParams.set("text", message);
  window.location.assign(telegramUrl.toString());
});
