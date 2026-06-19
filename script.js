(() => {
  "use strict";

  const PHONE_DISPLAY = "0762041031";
  const PHONE_WA = "94762041031";
  const ADMIN_EMAIL = "admin@earnhub.lk";
  const ADMIN_CODE = "1234";

  const keys = {
    users: "earnHubUsersSinhalaV4",
    videos: "earnHubVideosSinhalaV4",
    requests: "earnHubRequestsSinhalaV4",
    session: "earnHubCurrentUserSinhalaV4",
    admin: "earnHubAdminSessionSinhalaV4"
  };

  const seedVideos = [
    {
      id: "vid-data-entry-basic",
      title: "දත්ත ඇතුළත් කිරීම මූලික පාඩම",
      category: "දත්ත ඇතුළත් කිරීම",
      price: "රු. 1500",
      duration: "මිනිත්තු 42",
      level: "ආරම්භක",
      icon: "⌨️",
      desc: "දත්ත ඇතුළත් කිරීමේ වැඩ, වගු සකස් කිරීම, ගොනු නම් කිරීම සහ නිරවද්‍යතාව පවත්වා ගැනීම පිළිබඳ මූලික අවබෝධය.",
      url: ""
    },
    {
      id: "vid-ai-content",
      title: "කෘතිම බුද්ධි අන්තර්ගත සකස් කිරීම",
      category: "අන්තර්ගත සකස් කිරීම",
      price: "රු. 1800",
      duration: "මිනිත්තු 55",
      level: "මූලික",
      icon: "✍️",
      desc: "ලිපි, විස්තර, දැන්වීම් අදහස් සහ සමාජ මාධ්‍ය පණිවිඩ වගකීමෙන් සකස් කරන ආකාරය.",
      url: ""
    },
    {
      id: "vid-social-media",
      title: "සමාජ මාධ්‍ය ව්‍යාපාර කළමනාකරණය",
      category: "සමාජ මාධ්‍ය",
      price: "රු. 2000",
      duration: "මිනිත්තු 60",
      level: "මූලික",
      icon: "📣",
      desc: "කුඩා ව්‍යාපාර පිටු, පෝස්ට් සැලසුම්, පාරිභෝගික පණිවිඩ සහ සරල වැඩ කාලසටහන් පවත්වා ගැනීම.",
      url: ""
    },
    {
      id: "vid-freelance-start",
      title: "නිදහස් සේවා ආරම්භක මාර්ගෝපදේශය",
      category: "නිදහස් සේවා",
      price: "රු. 2200",
      duration: "මිනිත්තු 70",
      level: "ආරම්භක",
      icon: "🤝",
      desc: "සේවාවක් තෝරා ගැනීම, වැඩ සාම්පල සකස් කිරීම, පාරිභෝගිකයට යෝජනාව ලිවීම සහ විශ්වාසදායක සන්නිවේදනය.",
      url: ""
    },
    {
      id: "vid-graphic-basic",
      title: "නිර්මාණ මූලික දැනුම",
      category: "නිර්මාණ",
      price: "රු. 1600",
      duration: "මිනිත්තු 48",
      level: "ආරම්භක",
      icon: "🎨",
      desc: "වර්ණ, අකුරු, ඉඩ සැකැස්ම, පෝස්ටර් සැලැස්ම සහ පාරිභෝගික අවශ්‍යතාවක් තේරුම් ගන්නා මූලික ක්‍රම.",
      url: ""
    },
    {
      id: "vid-digital-marketing",
      title: "ඩිජිටල් ප්‍රචාරණ මූලික පාඩම",
      category: "ඩිජිටල් ප්‍රචාරණය",
      price: "රු. 2100",
      duration: "මිනිත්තු 58",
      level: "මූලික",
      icon: "📈",
      desc: "ඉලක්ක පිරිස තේරුම් ගැනීම, අන්තර්ගත සැලසුම, පාරිභෝගික අවධානය ලබා ගැනීම සහ සරල ප්‍රචාරණ වැඩසටහන් අදහස්.",
      url: ""
    },
    {
      id: "vid-web-business",
      title: "වෙබ් අඩවි ව්‍යාපාර ආරම්භය",
      category: "වෙබ් ව්‍යාපාර",
      price: "රු. 2500",
      duration: "මිනිත්තු 75",
      level: "මැද",
      icon: "🌐",
      desc: "දේශීය ව්‍යාපාර සඳහා වෙබ් අඩවි අදහස්, සේවා විස්තර, මිල සැලසුම් සහ පාරිභෝගික ඉදිරිපත් කිරීම.",
      url: ""
    },
    {
      id: "vid-online-support",
      title: "ඔන්ලයින් පාරිභෝගික සහාය",
      category: "පාරිභෝගික සහාය",
      price: "රු. 1400",
      duration: "මිනිත්තු 40",
      level: "ආරම්භක",
      icon: "🎧",
      desc: "ශිෂ්ට පිළිතුරු, ගැටලු සටහන් කිරීම, පසු විමසීම් කිරීම සහ පාරිභෝගික තෘප්තිය පවත්වා ගැනීම.",
      url: ""
    }
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function load(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  }

  function save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function ensureData() {
    if (!localStorage.getItem(keys.videos)) save(keys.videos, seedVideos);
    if (!localStorage.getItem(keys.users)) save(keys.users, []);
    if (!localStorage.getItem(keys.requests)) save(keys.requests, []);
  }

  function getVideos() { return load(keys.videos, seedVideos); }
  function setVideos(videos) { save(keys.videos, videos); }
  function getUsers() { return load(keys.users, []); }
  function setUsers(users) { save(keys.users, users); }
  function getRequests() { return load(keys.requests, []); }
  function setRequests(requests) { save(keys.requests, requests); }
  function getCurrentUser() { return load(keys.session, null); }
  function setCurrentUser(user) { save(keys.session, user); }
  function clearCurrentUser() { localStorage.removeItem(keys.session); }
  function isAdminLogged() { return load(keys.admin, false) === true; }
  function setAdminLogged(value) { save(keys.admin, value); }

  function makeId(prefix) {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function escapeHtml(value) {
    return String(value || "").replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char]));
  }

  function statusLabel(status) {
    const labels = {
      pending: "බලාපොරොත්තු වෙමින් ඇත",
      approved: "අනුමතයි",
      rejected: "ප්‍රතික්ෂේපයි"
    };
    return labels[status] || "නොදන්නා";
  }

  function statusClass(status) {
    const map = { pending: "status-pending", approved: "status-approved", rejected: "status-rejected" };
    return map[status] || "status-locked";
  }

  function formatDate(value) {
    if (!value) return "-";
    try {
      return new Date(value).toLocaleDateString("si-LK", { year: "numeric", month: "short", day: "numeric" });
    } catch {
      return "-";
    }
  }

  function buildWhatsappUrl(message) {
    return `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(message)}`;
  }

  function initCommon() {
    ensureData();
    const year = $("#year");
    if (year) year.textContent = new Date().getFullYear();

    const menuToggle = $("#menuToggle");
    const navLinks = $("#navLinks");
    if (menuToggle && navLinks) {
      menuToggle.addEventListener("click", () => {
        const open = navLinks.classList.toggle("open");
        menuToggle.classList.toggle("active", open);
        menuToggle.setAttribute("aria-expanded", String(open));
      });
      navLinks.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          navLinks.classList.remove("open");
          menuToggle.classList.remove("active");
          menuToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    const reveals = $$(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      reveals.forEach((item) => observer.observe(item));
    } else {
      reveals.forEach((item) => item.classList.add("visible"));
    }
  }

  function getUserRequestForVideo(videoId, userEmail) {
    if (!userEmail) return null;
    return getRequests().find((request) => request.videoId === videoId && request.userEmail === userEmail && request.status !== "rejected") || null;
  }

  function renderVideos() {
    const grid = $("#videoGrid");
    if (!grid) return;
    const currentUser = getCurrentUser();
    const videos = getVideos();
    if (!videos.length) {
      grid.innerHTML = `<p class="empty-text">තවම වීඩියෝ පාඩම් එකතු කර නැත.</p>`;
      return;
    }

    grid.innerHTML = videos.map((video) => {
      const request = getUserRequestForVideo(video.id, currentUser?.email);
      const status = request ? request.status : "locked";
      const label = status === "approved" ? "අනුමත වී ඇත" : status === "pending" ? "අනුමැතිය බලාපොරොත්තුවෙන්" : "අගුළු දමා ඇත";
      const buttonText = status === "approved" ? "පාඩම විවෘත කරන්න" : status === "pending" ? "ඉල්ලීම යවා ඇත" : "ප්‍රවේශය ඉල්ලන්න";
      const buttonClass = status === "approved" ? "btn-primary" : status === "pending" ? "btn-soft" : "btn-whatsapp";
      const disabled = status === "pending" ? "disabled" : "";
      return `
        <article class="video-card reveal visible" data-video-id="${escapeHtml(video.id)}">
          <div class="video-thumb">
            <div>
              <small>${escapeHtml(video.category)}</small>
              <div class="video-icon">${escapeHtml(video.icon || "🎬")}</div>
            </div>
            <small>${escapeHtml(video.duration)}</small>
          </div>
          <div class="video-body">
            <span class="status-pill ${statusClass(status)}">${status === "approved" ? "🔓" : status === "pending" ? "⏳" : "🔒"} ${label}</span>
            <h3>${escapeHtml(video.title)}</h3>
            <p>${escapeHtml(video.desc)}</p>
            <div class="video-meta"><span>${escapeHtml(video.level)}</span><span>${escapeHtml(video.category)}</span></div>
            <div class="video-price"><small>තනි වීඩියෝ මිල</small><b>${escapeHtml(video.price)}</b></div>
            <button class="btn ${buttonClass}" type="button" data-video-action="${escapeHtml(video.id)}" ${disabled}>${buttonText}</button>
          </div>
        </article>`;
    }).join("");
  }

  function openVideoModal(video) {
    const modal = $("#videoModal");
    const content = $("#modalContent");
    if (!modal || !content) return;
    content.innerHTML = `
      <div class="lesson-player">
        <div class="lesson-screen">
          <div><span>▶</span><strong>${escapeHtml(video.title)}</strong><small>පරීක්ෂණ වීඩියෝ දර්ශක පෙරදසුන</small></div>
        </div>
        <h2 id="modalTitle">${escapeHtml(video.title)}</h2>
        <p>${escapeHtml(video.desc)}</p>
        <div class="video-meta"><span>${escapeHtml(video.duration)}</span><span>${escapeHtml(video.level)}</span><span>${escapeHtml(video.price)}</span></div>
        <p><b>සටහන:</b> සැබෑ වෙබ් අඩවියකදී මෙතැන ආරක්ෂිත වීඩියෝ දර්ශකයක්, ආරක්ෂිත පිවිසුමක් සහ පසුපස සේවාදායක ප්‍රවේශ පාලනයක් භාවිතා කළ යුතුය.</p>
      </div>`;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function openLockedModal(video) {
    const modal = $("#videoModal");
    const content = $("#modalContent");
    if (!modal || !content) return;
    content.innerHTML = `
      <div class="locked-modal">
        <div class="big-lock">🔒</div>
        <h2 id="modalTitle">මෙම වීඩියෝව බලීමට පාලක අනුමැතිය අවශ්‍ය වේ.</h2>
        <p>${escapeHtml(video.title)} පාඩම සඳහා WhatsApp හරහා ප්‍රවේශය ඉල්ලන්න. පාලකයා අනුමත කළ පසු ඔබට එය විවෘත වේ.</p>
        <button class="btn btn-whatsapp" type="button" data-video-action="${escapeHtml(video.id)}">ප්‍රවේශය ඉල්ලන්න</button>
      </div>`;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    const modal = $("#videoModal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  function requestVideoAccess(videoId) {
    const videos = getVideos();
    const video = videos.find((item) => item.id === videoId);
    if (!video) return;

    const currentUser = getCurrentUser();
    if (!currentUser) {
      closeModal();
      const account = $("#account");
      if (account) account.scrollIntoView({ behavior: "smooth", block: "start" });
      const registerMessage = $("#registerMessage");
      if (registerMessage) {
        registerMessage.textContent = "වීඩියෝ ප්‍රවේශය ඉල්ලීමට පෙර ගිණුමක් සාදන්න හෝ පිවිසෙන්න.";
        registerMessage.className = "form-message error";
      }
      return;
    }

    const requests = getRequests();
    const existing = requests.find((request) => request.videoId === videoId && request.userEmail === currentUser.email && request.status !== "rejected");
    if (existing) {
      if (existing.status === "approved") openVideoModal(video);
      return;
    }

    const request = {
      id: makeId("req"),
      videoId: video.id,
      videoTitle: video.title,
      videoPrice: video.price,
      userName: currentUser.name,
      userPhone: currentUser.phone,
      userEmail: currentUser.email,
      status: "pending",
      createdAt: new Date().toISOString()
    };
    requests.unshift(request);
    setRequests(requests);
    renderVideos();
    renderCustomerDashboard();

    const message = `ආයුබෝවන් Earn Hub, මට මෙම වීඩියෝ පාඩමට ප්‍රවේශය අවශ්‍යයි.\n\nනම: ${currentUser.name}\nදුරකථන: ${currentUser.phone}\nඊමේල්: ${currentUser.email}\nවීඩියෝ පාඩම: ${video.title}\nමිල: ${video.price}\n\nකරුණාකර ගෙවීම් / තහවුරු කිරීමේ විස්තර ලබා දෙන්න.`;
    window.open(buildWhatsappUrl(message), "_blank", "noopener");
  }

  function bindVideoActions() {
    document.addEventListener("click", (event) => {
      const actionButton = event.target.closest("[data-video-action]");
      if (!actionButton) return;
      const videoId = actionButton.getAttribute("data-video-action");
      const video = getVideos().find((item) => item.id === videoId);
      if (!video) return;
      const currentUser = getCurrentUser();
      const request = getUserRequestForVideo(videoId, currentUser?.email);
      if (request?.status === "approved") {
        openVideoModal(video);
      } else if (request?.status === "pending") {
        return;
      } else {
        requestVideoAccess(videoId);
      }
    });

    document.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-modal]")) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeModal();
    });
  }

  function initTabs() {
    const buttons = $$(".tab-btn");
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        buttons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        $$(".form-panel").forEach((panel) => panel.classList.remove("active"));
        const panel = $(`#${button.dataset.tab}`);
        if (panel) panel.classList.add("active");
      });
    });
  }

  function initAuthForms() {
    const registerForm = $("#registerPanel");
    const loginForm = $("#loginPanel");
    const logoutBtn = $("#logoutBtn");

    if (registerForm) {
      registerForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = $("#regName").value.trim();
        const phone = $("#regPhone").value.trim();
        const email = $("#regEmail").value.trim().toLowerCase();
        const password = $("#regPassword").value;
        const message = $("#registerMessage");
        if (!name || !phone || !email || password.length < 4) {
          message.textContent = "කරුණාකර සියලු විස්තර නිවැරදිව පුරවන්න. මුරපදය අවම අකුරු 4ක් විය යුතුය.";
          message.className = "form-message error";
          return;
        }
        const users = getUsers();
        if (users.some((user) => user.email === email)) {
          message.textContent = "මෙම ඊමේල් ලිපිනයෙන් දැනටමත් ගිණුමක් ඇත. පිවිසෙන්න.";
          message.className = "form-message error";
          return;
        }
        const user = { id: makeId("usr"), name, phone, email, password, createdAt: new Date().toISOString() };
        users.push(user);
        setUsers(users);
        setCurrentUser({ id: user.id, name, phone, email });
        registerForm.reset();
        message.textContent = "ලියාපදිංචිය සාර්ථකයි. දැන් වීඩියෝ පාඩමක් තෝරා ප්‍රවේශය ඉල්ලන්න.";
        message.className = "form-message success";
        renderVideos();
        renderCustomerDashboard();
      });
    }

    if (loginForm) {
      loginForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const email = $("#loginEmail").value.trim().toLowerCase();
        const password = $("#loginPassword").value;
        const message = $("#loginMessage");
        const user = getUsers().find((item) => item.email === email && item.password === password);
        if (!user) {
          message.textContent = "ඊමේල් ලිපිනය හෝ මුරපදය වැරදියි.";
          message.className = "form-message error";
          return;
        }
        setCurrentUser({ id: user.id, name: user.name, phone: user.phone, email: user.email });
        loginForm.reset();
        message.textContent = "පිවිසීම සාර්ථකයි. ඔබගේ ගිණුම් පුවරුව යාවත්කාලීන විය.";
        message.className = "form-message success";
        renderVideos();
        renderCustomerDashboard();
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        clearCurrentUser();
        renderVideos();
        renderCustomerDashboard();
      });
    }
  }

  function renderCustomerDashboard() {
    const list = $("#customerRequests");
    const summary = $("#ගිණුම් පුවරුවSummary");
    const title = $("#ගිණුම් පුවරුවTitle");
    const logoutBtn = $("#logoutBtn");
    if (!list || !summary) return;

    const currentUser = getCurrentUser();
    if (!currentUser) {
      if (title) title.textContent = "ඔබගේ වීඩියෝ ප්‍රවේශ තත්ත්වය";
      if (logoutBtn) logoutBtn.hidden = true;
      summary.innerHTML = `<article><b>0</b><span>ඉල්ලීම්</span></article><article><b>0</b><span>අනුමත</span></article><article><b>0</b><span>බලාපොරොත්තු</span></article>`;
      list.innerHTML = `<p class="empty-text">ඔබ තවම පිවිසි නැත. ගිණුමක් සාදා වීඩියෝ ප්‍රවේශය ඉල්ලන්න.</p>`;
      return;
    }

    if (title) title.textContent = `${currentUser.name} - ඔබගේ වීඩියෝ ප්‍රවේශය`;
    if (logoutBtn) logoutBtn.hidden = false;
    const requests = getRequests().filter((request) => request.userEmail === currentUser.email);
    const approved = requests.filter((request) => request.status === "approved").length;
    const pending = requests.filter((request) => request.status === "pending").length;
    summary.innerHTML = `<article><b>${requests.length}</b><span>ඉල්ලීම්</span></article><article><b>${approved}</b><span>අනුමත</span></article><article><b>${pending}</b><span>බලාපොරොත්තු</span></article>`;

    if (!requests.length) {
      list.innerHTML = `<p class="empty-text">තවම කිසිදු වීඩියෝ ප්‍රවේශ ඉල්ලීමක් නැත. පහළ ඇති වීඩියෝ පාඩම් අතරින් එකක් තෝරන්න.</p>`;
      return;
    }

    list.innerHTML = requests.map((request) => {
      const action = request.status === "approved"
        ? `<button class="btn btn-primary" type="button" data-video-action="${escapeHtml(request.videoId)}">පාඩම විවෘත කරන්න</button>`
        : request.status === "pending"
          ? `<span class="status-pill status-pending">⏳ පාලක අනුමැතිය බලාපොරොත්තුවෙන්</span>`
          : `<span class="status-pill status-rejected">ප්‍රතික්ෂේප කර ඇත</span>`;
      return `
        <article class="request-item">
          <h4>${escapeHtml(request.videoTitle)}</h4>
          <p>මිල: ${escapeHtml(request.videoPrice)} | දිනය: ${formatDate(request.createdAt)}</p>
          <footer><span class="status-pill ${statusClass(request.status)}">${statusLabel(request.status)}</span>${action}</footer>
        </article>`;
    }).join("");
  }

  function initContact() {
    const button = $("#mainWhatsappBtn");
    if (button) {
      button.href = buildWhatsappUrl("ආයුබෝවන් Earn Hub, මට වීඩියෝ පාඩම් සහ ප්‍රවේශය ගැන වැඩි විස්තර අවශ්‍යයි.");
    }
    const form = $("#contactForm");
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = $("#contactName").value.trim();
      const email = $("#contactEmail").value.trim();
      const subject = $("#contactSubject").value.trim();
      const body = $("#contactMessage").value.trim();
      const msg = $("#contactFormMessage");
      const message = `ආයුබෝවන් Earn Hub,\n\nනම: ${name}\nඊමේල්: ${email}\nවිෂය: ${subject}\nපණිවිඩය: ${body}`;
      window.open(buildWhatsappUrl(message), "_blank", "noopener");
      msg.textContent = "WhatsApp පණිවිඩය සූදානම් විය. එය යවන්න.";
      msg.className = "form-message success";
      form.reset();
    });
  }

  function initChatbot() {
    const toggle = $("#chatToggle");
    const panel = $("#chatPanel");
    const close = $("#chatClose");
    const form = $("#chatForm");
    const input = $("#chatInput");
    const body = $("#chatBody");
    if (!toggle || !panel || !form || !input || !body) return;

    const addMessage = (text, type) => {
      const div = document.createElement("div");
      div.className = type === "user" ? "user-message" : "bot-message";
      div.textContent = text;
      body.appendChild(div);
      body.scrollTop = body.scrollHeight;
    };

    const answer = (question) => {
      const q = question.toLowerCase();
      if (q.includes("ආදාය") || q.includes("income") || q.includes("සල්ලි") || q.includes("earn")) {
        return "Earn Hub ආදායමක් සහතික නොකරයි. මෙහි අරමුණ වන්නේ කුසලතා, අවබෝධය සහ නිවැරදි සූදානම ලබාදීමයි. ප්‍රතිඵල ඔබගේ උත්සාහය, කාලය සහ අවස්ථා මත වෙනස් වේ.";
      }
      if (q.includes("whatsapp") || q.includes("වට්") || q.includes("ගෙව") || q.includes("payment")) {
        return `වීඩියෝ පාඩමක් තෝරා “ප්‍රවේශය ඉල්ලන්න” ක්ලික් කළ විට WhatsApp පණිවිඩයක් සූදානම් වේ. සම්බන්ධ විය යුතු අංකය ${PHONE_DISPLAY}. පාලකයා තහවුරු කිරීම පරීක්ෂා කර අනුමත කරයි.`;
      }
      if (q.includes("අනුමත") || q.includes("approve") || q.includes("access") || q.includes("ප්‍රවේශ")) {
        return "ප්‍රවේශය ලැබෙන්නේ පාලකයා ඉල්ලීම අනුමත කළ පසුව පමණි. එතෙක් වීඩියෝව අගුළු දමා පෙන්වයි. අනුමත වූ පසුව ඔබගේ ගිණුමේ “පාඩම විවෘත කරන්න” බොත්තම පෙන්වයි.";
      }
      if (q.includes("ගිණු") || q.includes("login") || q.includes("register") || q.includes("ලියා")) {
        return "මුලින්ම “මගේ ගිණුම” කොටසට ගොස් නම, දුරකථන අංකය, ඊමේල් ලිපිනය සහ මුරපදය දමා ලියාපදිංචි වන්න. පසුව වීඩියෝවෙන් වීඩියෝවට ප්‍රවේශය ඉල්ලිය හැකිය.";
      }
      if (q.includes("admin") || q.includes("පාලක")) {
        return "පාලක පිටුව වෙනම admin.html ලෙස ඇත. එහිදී පාලකයාට ඉල්ලීම් අනුමත කිරීම හෝ ප්‍රතික්ෂේප කිරීම, වීඩියෝ එකතු කිරීම, සාමාජිකයින් බැලීම සහ පරීක්ෂණ වාර්තා බැලීම කළ හැකිය.";
      }
      if (q.includes("mobile") || q.includes("ජංගම") || q.includes("phone")) {
        return "ඔව්. මෙම වෙබ් අඩවිය ජංගම දුරකථන සඳහා පළමුව සැලසුම් කර ඇති නිසා ජංගම දුරකථනයෙන් භාවිතා කිරීමට පහසුයි.";
      }
      return "ඔබට වීඩියෝ ප්‍රවේශය, ගිණුම, WhatsApp තහවුරු කිරීම, පාලක අනුමැතිය හෝ ආරම්භක උපදෙස් ගැන අසන්න පුළුවන්. ආදායමක් සහතික නොවන බව මතක තබා ගන්න.";
    };

    toggle.addEventListener("click", () => panel.classList.toggle("open"));
    if (close) close.addEventListener("click", () => panel.classList.remove("open"));
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = input.value.trim();
      if (!value) return;
      addMessage(value, "user");
      input.value = "";
      setTimeout(() => addMessage(answer(value), "bot"), 250);
    });
  }

  function initIndexPage() {
    if (!$("#videoGrid")) return;
    initTabs();
    initAuthForms();
    bindVideoActions();
    initContact();
    initChatbot();
    renderVideos();
    renderCustomerDashboard();
  }

  function initAdminPage() {
    if (!$("#adminLoginSection")) return;
    const loginSection = $("#adminLoginSection");
    const panelSection = $("#adminPanelSection");
    const form = $("#adminLoginForm");
    const message = $("#adminLoginMessage");
    const logoutBtn = $("#adminLogoutBtn");

    const යාවත්කාලීනAdminVisibility = () => {
      const logged = isAdminLogged();
      if (loginSection) loginSection.hidden = logged;
      if (panelSection) panelSection.hidden = !logged;
      if (logged) renderAdminPanel();
    };

    if (form) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const email = $("#adminEmail").value.trim().toLowerCase();
        const code = $("#adminCode").value.trim();
        if (email === ADMIN_EMAIL && code === ADMIN_CODE) {
          setAdminLogged(true);
          form.reset();
          යාවත්කාලීනAdminVisibility();
        } else {
          message.textContent = "පාලක ඊමේල් ලිපිනය හෝ රහස් කේතය වැරදියි.";
          message.className = "form-message error";
        }
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        setAdminLogged(false);
        යාවත්කාලීනAdminVisibility();
      });
    }

    initAdminActions();
    යාවත්කාලීනAdminVisibility();
  }

  function renderAdminPanel() {
    renderAdminStats();
    renderAdminRequests();
    renderAdminVideos();
    renderAdminMembers();
    renderReports();
  }

  function renderAdminStats() {
    const wrap = $("#adminStats");
    if (!wrap) return;
    const users = getUsers();
    const videos = getVideos();
    const requests = getRequests();
    const pending = requests.filter((r) => r.status === "pending").length;
    const approved = requests.filter((r) => r.status === "approved").length;
    wrap.innerHTML = `
      <article><b>${users.length}</b><span>මුළු සාමාජිකයින්</span></article>
      <article><b>${videos.length}</b><span>වීඩියෝ පාඩම්</span></article>
      <article><b>${pending}</b><span>බලාපොරොත්තු ඉල්ලීම්</span></article>
      <article><b>${approved}</b><span>අනුමත ඉල්ලීම්</span></article>
      <article><b>රු. තාවකාලික අගය</b><span>ආදායම් තාවකාලික අගය</span></article>`;
  }

  function renderAdminRequests() {
    const tbody = $("#adminRequestsTable");
    if (!tbody) return;
    const requests = getRequests();
    if (!requests.length) {
      tbody.innerHTML = `<tr><td colspan="5">තවම කිසිදු ප්‍රවේශ ඉල්ලීමක් නැත.</td></tr>`;
      return;
    }
    tbody.innerHTML = requests.map((request) => `
      <tr>
        <td><b>${escapeHtml(request.userName)}</b><br><small>${escapeHtml(request.userEmail)}</small></td>
        <td>${escapeHtml(request.userPhone)}</td>
        <td>${escapeHtml(request.videoTitle)}<br><small>${escapeHtml(request.videoPrice)} | ${formatDate(request.createdAt)}</small></td>
        <td><span class="status-pill ${statusClass(request.status)}">${statusLabel(request.status)}</span></td>
        <td>
          <div class="table-actions">
            <button class="btn btn-primary" type="button" data-approve-request="${escapeHtml(request.id)}">අනුමත කරන්න</button>
            <button class="btn btn-danger" type="button" data-reject-request="${escapeHtml(request.id)}">ප්‍රතික්ෂේප කරන්න</button>
          </div>
        </td>
      </tr>`).join("");
  }

  function renderAdminVideos() {
    const list = $("#adminVideoList");
    if (!list) return;
    const videos = getVideos();
    if (!videos.length) {
      list.innerHTML = `<p class="empty-text">වීඩියෝ පාඩම් නැත.</p>`;
      return;
    }
    list.innerHTML = videos.map((video) => `
      <article class="admin-video-card">
        <h4>${escapeHtml(video.title)}</h4>
        <p>${escapeHtml(video.desc)}</p>
        <footer><span class="status-pill status-locked">${escapeHtml(video.price)} | ${escapeHtml(video.level)}</span><button class="btn btn-danger" type="button" data-delete-video="${escapeHtml(video.id)}">ඉවත් කරන්න</button></footer>
      </article>`).join("");
  }

  function renderAdminMembers() {
    const tbody = $("#adminMembersTable");
    if (!tbody) return;
    const users = getUsers();
    const requests = getRequests();
    if (!users.length) {
      tbody.innerHTML = `<tr><td colspan="4">තවම සාමාජිකයින් ලියාපදිංචි වී නැත.</td></tr>`;
      return;
    }
    tbody.innerHTML = users.map((user) => {
      const count = requests.filter((request) => request.userEmail === user.email).length;
      return `<tr><td>${escapeHtml(user.name)}</td><td>${escapeHtml(user.phone)}</td><td>${escapeHtml(user.email)}</td><td>${count}</td></tr>`;
    }).join("");
  }

  function renderReports() {
    const grid = $("#reportGrid");
    if (!grid) return;
    const requests = getRequests();
    const approved = requests.filter((request) => request.status === "approved").length;
    const pending = requests.filter((request) => request.status === "pending").length;
    const rejected = requests.filter((request) => request.status === "rejected").length;
    grid.innerHTML = `
      <article class="report-card"><b>${requests.length}</b><span>මුළු ඉල්ලීම්</span></article>
      <article class="report-card"><b>${approved}</b><span>අනුමත වීඩියෝ</span></article>
      <article class="report-card"><b>${pending}</b><span>බලාපොරොත්තු</span></article>
      <article class="report-card"><b>${rejected}</b><span>ප්‍රතික්ෂේප</span></article>`;
  }

  function initAdminActions() {
    document.addEventListener("click", (event) => {
      const approveBtn = event.target.closest("[data-approve-request]");
      const rejectBtn = event.target.closest("[data-reject-request]");
      const deleteVideoBtn = event.target.closest("[data-delete-video]");

      if (approveBtn) {
        updateRequestStatus(approveBtn.getAttribute("data-approve-request"), "approved");
      }
      if (rejectBtn) {
        updateRequestStatus(rejectBtn.getAttribute("data-reject-request"), "rejected");
      }
      if (deleteVideoBtn) {
        deleteVideo(deleteVideoBtn.getAttribute("data-delete-video"));
      }
    });

    const clearRejectedBtn = $("#clearRejectedBtn");
    if (clearRejectedBtn) {
      clearRejectedBtn.addEventListener("click", () => {
        const kept = getRequests().filter((request) => request.status !== "rejected");
        setRequests(kept);
        renderAdminPanel();
      });
    }

    const resetBtn = $("#resetDemoBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (!confirm("පරීක්ෂණ දත්ත නැවත සකස් කරන්නද?")) return;
        setVideos(seedVideos);
        setUsers([]);
        setRequests([]);
        clearCurrentUser();
        renderAdminPanel();
      });
    }

    const addForm = $("#addVideoForm");
    if (addForm) {
      addForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const video = {
          id: makeId("vid"),
          title: $("#videoTitleInput").value.trim(),
          category: $("#videoCategoryInput").value.trim(),
          price: $("#videoPriceInput").value.trim(),
          duration: $("#videoDurationInput").value.trim(),
          level: $("#videoLevelInput").value.trim(),
          desc: $("#videoDescInput").value.trim(),
          url: $("#videoUrlInput").value.trim(),
          icon: "🎬"
        };
        const videos = getVideos();
        videos.unshift(video);
        setVideos(videos);
        addForm.reset();
        renderAdminPanel();
      });
    }
  }

  function updateRequestStatus(requestId, status) {
    const requests = getRequests().map((request) => request.id === requestId ? { ...request, status, යාවත්කාලීනdAt: new Date().toISOString() } : request);
    setRequests(requests);
    renderAdminPanel();
  }

  function deleteVideo(videoId) {
    if (!confirm("මෙම වීඩියෝ පාඩම ඉවත් කරන්නද?")) return;
    setVideos(getVideos().filter((video) => video.id !== videoId));
    setRequests(getRequests().filter((request) => request.videoId !== videoId));
    renderAdminPanel();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCommon();
    initIndexPage();
    initAdminPage();
  });
})();
