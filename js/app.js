/* ==========================================================================
   LÂM NHẬT NGÔN — SCRIPT TƯƠNG TÁC ĐẦY ĐỦ
   Kết nối Video nền, Dual Radio Player, 4 Voice mẫu (Audio Archive),
   Theme Light/Dark, Bộ lọc và Mẫu hồ sơ User (từ Phần I. Thông tin định danh).
   ========================================================================== */

(function () {
  const CFG = window.CHARACTER_CONFIG || {};

  // ========================================================================
  // 1. MẪU HỒ SƠ USER (CHỈ TỪ PHẦN I. THÔNG TIN ĐỊNH DANH)
  // ========================================================================
  const DEFAULT_USER_PROFILE_TEMPLATE = `,˚˙✧˖° I. THÔNG TIN ĐỊNH DANH 𓂃 ࣪ ִֶָ🪽་༘࿐

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Họ và tên: [Nhập họ tên nhân vật của bạn]

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tuổi hiện tại (Bắt buộc từ 23 – 28 tuổi): [Nhập tuổi]

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Giới tính & Nhánh cốt truyện (Chọn 1 trong 2 nhánh):
    ▸ Nhánh 1 - BG: Nữ
    ▸ Nhánh 2 - BL: Nam (Mặc định bạn là BOT / Thụ — Lâm Nhật Ngôn là TOP / Công)

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Nghề nghiệp, Thân phận & Tình huống chạm mặt:

   [Bạn là Bệnh nhân đến khám / Hàng xóm ở chung cư / Đồng nghiệp khoa khác / Người lạ...? Nếu là bệnh nhân, hãy ghi rõ bệnh lý bạn muốn khám...]

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Ngoại hình & Mùi hương đặc trưng:

   ▸ Chiều cao & Vóc dáng: [...]
   ▸ Đường nét gương mặt & Khí chất: [...]
   ▸ Mùi hương cơ thể: [...]

˚────୨ৎ────ִֶָ

,｡‎ꫂ᭪݁｡ II. TÍNH CÁCH, SỰ THẬT GIA ĐÌNH & NPC BỔ SUNG ,,🪽་༘

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tính cách & Cách xưng hô với Lâm Nhật Ngôn:
   [...]

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Thiết lập Gia đình của bạn (Từ thơ ấu đến hiện tại):

   ▸ Lựa chọn A: Gia đình bạn thật sự ấm áp, hạnh phúc.
   ▸ Lựa chọn B: Vẻ ngoài hạnh phúc nhưng bên trong là vỏ bọc giả tạo / rạn nứt...

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Danh sách NPC Bổ sung (Tự Tạo):

   1. [Họ tên | Tuổi | Thân phận / Quan hệ | Tính cách] - Hoặc ghi "Không có"

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Bối cảnh Mở màn (Turn 1 — Tùy chỉnh theo ý bạn):

   [Bạn muốn gặp hắn ở đâu? (VD: Trong phòng trị liệu 402 / Hành lang chung cư lúc mèo chạy ra / Ghế đá sân bệnh viện...) — Hoặc ghi "Tự động"]

      ‿̩͙⊱༒︎༻♱༺༒︎⊰‿̩͙`;

  const QUOTES_DATA = {
    therapy: {
      text: "“Đừng cố ép mình phải tìm ra nguyên nhân ngay lúc này. Cậu chỉ cần thả lỏng hai bả vai xuống khỏi thành ghế, nhìn vào tán cây ngoài cửa sổ kia và hít thở chậm lại cùng tôi một lát thôi.”",
      context: "Phiên tham vấn 50 phút · Phòng 402 Bệnh viện Thụy Kim",
      meta: "Lâm Nhật Ngôn"
    },
    strict: {
      text: "“Quy trình bàn giao buồng bệnh không phải thủ tục hình thức. Sự sơ suất dù nhỏ nhất cũng là đánh cược với an toàn của người khác — việc này không có ngoại lệ.”",
      context: "Chấn chỉnh trực ca · Khoa Tâm lý Lâm sàng",
      meta: "Lâm lão sư"
    },
    daily: {
      text: "“Tôi vừa tháo kính ra rồi, giờ không còn là giờ làm việc ở Phòng 402 nữa. Để tôi kiểm tra lại mẩu giấy ghi chú trên bàn một chút, lát nữa chúng ta đi ăn món gì đó ấm bụng nhé.”",
      context: "Tan ca chiều Thượng Hải",
      meta: "Lâm Nhật Ngôn"
    },
    private: {
      text: "“Trí nhớ của tôi vốn không tốt, nên những thói quen nhỏ của em đều được tôi viết cẩn thận vào cuốn sổ trên kệ đầu giường rồi. Lần này tuyệt đối không quên lời hứa với em đâu.”",
      context: "Căn hộ chung cư gần đường Thụy Kim Nhị",
      meta: "Lâm Nhật Ngôn"
    }
  };

  // ========================================================================
  // 2. TOAST THÔNG BÁO
  // ========================================================================
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  }

  // ========================================================================
  // 3. CHẾ ĐỘ SÁNG / TỐI (LIGHT & DARK THEME)
  // ========================================================================
  const htmlEl = document.documentElement;
  const gateThemeBtn = document.getElementById("gate-theme-toggle");
  const navThemeBtn = document.getElementById("nav-theme-toggle");
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    const isDark = theme === "dark";
    htmlEl.setAttribute("data-theme", isDark ? "dark" : "light");
    localStorage.setItem("lnn_theme", isDark ? "dark" : "light");

    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", isDark ? "#081211" : "#6BB5A6");
    }
    if (navThemeBtn) {
      navThemeBtn.textContent = isDark ? "☀" : "☾";
    }
    if (gateThemeBtn) {
      const iconSpan = gateThemeBtn.querySelector(".theme-icon");
      const labelSpan = gateThemeBtn.querySelector(".theme-label");
      if (iconSpan) iconSpan.textContent = isDark ? "☀" : "☾";
      if (labelSpan) labelSpan.textContent = isDark ? "Chế độ Sáng" : "Chế độ Tối";
    }
  }

  function toggleTheme() {
    const current = htmlEl.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    showToast(next === "dark" ? "Đã chuyển sang Chế độ Tối" : "Đã chuyển sang Chế độ Sáng");
  }

  const savedTheme = localStorage.getItem("lnn_theme") || CFG.defaultTheme || "light";
  applyTheme(savedTheme);

  if (gateThemeBtn) gateThemeBtn.addEventListener("click", toggleTheme);
  if (navThemeBtn) navThemeBtn.addEventListener("click", toggleTheme);

  // ========================================================================
  // 4. NẠP LINK WEBSITE, GOOGLE AI STUDIO, ẢNH & VIDEO NỀN
  // ========================================================================
  function bindImageWithFallback(imgEl, src) {
    if (!imgEl || !src) return;
    const fallback = imgEl.parentElement.querySelector(".img-fallback");

    imgEl.onload = () => {
      imgEl.classList.remove("hidden");
      if (fallback) fallback.classList.add("hidden");
    };
    imgEl.onerror = () => {
      imgEl.classList.add("hidden");
      if (fallback) fallback.classList.remove("hidden");
    };
    imgEl.src = src;
  }

  function bindLinksAndMedia() {
    const links = CFG.links || {};
    const mainWebsite = links.mainWebsite || "#";
    const aiStudio = links.aiStudio || "#";

    ["link-main-gate", "link-main-nav", "link-main-drawer", "link-main-footer"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = mainWebsite;
    });

    ["link-ai-hero", "link-ai-guide"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = aiStudio;
    });

    const imgs = CFG.images || {};
    bindImageWithFallback(document.getElementById("img-gate-avatar"), imgs.gateAvatar);
    bindImageWithFallback(document.getElementById("img-hero-portrait"), imgs.portrait);
    bindImageWithFallback(document.getElementById("img-hero-scene"), imgs.scene);

    document.querySelectorAll("img[data-src-key]").forEach((img) => {
      const key = img.getAttribute("data-src-key");
      bindImageWithFallback(img, imgs[key]);
    });
  }

  bindLinksAndMedia();

  // Video nền website
  const bgVideo = document.getElementById("bg-video");
  const gateVideoAudioBtn = document.getElementById("gate-video-audio-btn");
  const navVideoAudioBtn = document.getElementById("nav-video-audio-btn");
  const videoCfg = CFG.backgroundVideo || {};

  function updateVideoAudioUI() {
    if (!bgVideo) return;
    const isMuted = bgVideo.muted;
    if (gateVideoAudioBtn) {
      gateVideoAudioBtn.setAttribute("aria-pressed", String(!isMuted));
      const label = gateVideoAudioBtn.querySelector(".label");
      if (label) label.textContent = isMuted ? "Tiếng video: Tắt" : "Tiếng video: Bật";
    }
    if (navVideoAudioBtn) {
      navVideoAudioBtn.setAttribute("aria-pressed", String(!isMuted));
      navVideoAudioBtn.textContent = isMuted ? "🔇" : "🔊";
    }
  }

  function toggleVideoAudio() {
    if (!bgVideo || !videoCfg.url) return;
    bgVideo.muted = !bgVideo.muted;
    if (!bgVideo.muted) {
      bgVideo.play().catch(() => {});
      showToast("Đã bật tiếng video nền");
    } else {
      showToast("Đã tắt tiếng video nền");
    }
    updateVideoAudioUI();
  }

  if (bgVideo && videoCfg.url) {
    bgVideo.src = videoCfg.url;
    if (videoCfg.poster) bgVideo.poster = videoCfg.poster;
    bgVideo.muted = videoCfg.defaultMuted !== false;
    bgVideo.classList.remove("hidden");

    if (gateVideoAudioBtn) gateVideoAudioBtn.classList.remove("hidden");
    if (navVideoAudioBtn) navVideoAudioBtn.classList.remove("hidden");

    bgVideo.play().catch(() => {});
    updateVideoAudioUI();

    if (gateVideoAudioBtn) gateVideoAudioBtn.addEventListener("click", toggleVideoAudio);
    if (navVideoAudioBtn) navVideoAudioBtn.addEventListener("click", toggleVideoAudio);
  }

  // ========================================================================
  // 5. HỆ THỐNG RADIO ĐỒNG BỘ (NAVBAR DROPDOWN + HERO PLAYER + AMBIENT)
  // ========================================================================
  const playlist = Array.isArray(CFG.radioPlaylist) && CFG.radioPlaylist.length
    ? CFG.radioPlaylist
    : [{ title: "Thượng Hải Đêm Mưa · Ambient", subtitle: "Âm thanh nền mặc định", url: "", durationText: "∞" }];

  const audioEl = new Audio();
  audioEl.preload = "metadata";

  let currentTrackIdx = 0;
  let isPlaying = false;
  let ambientEnabled = true;
  let favoriteTracks = {};
  try {
    favoriteTracks = JSON.parse(localStorage.getItem("lnn_fav_tracks") || "{}");
  } catch (_) {
    favoriteTracks = {};
  }

  // Web Audio API Ambient (mưa nhẹ + chuông thủy tinh khi chưa gắn link MP3)
  let audioCtx = null;
  let ambientGain = null;
  let rainSource = null;
  let chimeTimer = null;

  function startAmbientSynth() {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();
      if (rainSource) return;

      const bufferSize = audioCtx.sampleRate * 2;
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 1.8;
      }

      rainSource = audioCtx.createBufferSource();
      rainSource.buffer = noiseBuffer;
      rainSource.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 650;

      ambientGain = audioCtx.createGain();
      ambientGain.gain.value = 0.08;

      rainSource.connect(filter);
      filter.connect(ambientGain);
      ambientGain.connect(audioCtx.destination);
      rainSource.start();

      const notes = [392.0, 440.0, 523.25, 587.33, 659.25];
      chimeTimer = setInterval(() => {
        if (!audioCtx || !isPlaying || !ambientEnabled) return;
        const osc = audioCtx.createOscillator();
        const noteGain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = notes[Math.floor(Math.random() * notes.length)];
        const now = audioCtx.currentTime;
        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.exponentialRampToValueAtTime(0.026, now + 0.08);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);
        osc.connect(noteGain);
        noteGain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 2.7);
      }, 3600);
    } catch (_) {}
  }

  function stopAmbientSynth() {
    if (chimeTimer) {
      clearInterval(chimeTimer);
      chimeTimer = null;
    }
    if (rainSource) {
      try { rainSource.stop(); } catch (_) {}
      rainSource.disconnect();
      rainSource = null;
    }
  }

  // DOM Navbar Radio
  const radioToggleBtn = document.getElementById("radio-toggle-btn");
  const radioPanel = document.getElementById("radio-panel");
  const radioCloseBtn = document.getElementById("radio-close-btn");
  const radioTitle = document.getElementById("radio-track-title");
  const radioSub = document.getElementById("radio-track-sub");
  const radioProgress = document.getElementById("radio-progress");
  const radioCurTime = document.getElementById("radio-current-time");
  const radioDurTime = document.getElementById("radio-duration");
  const radioPrevBtn = document.getElementById("radio-prev");
  const radioPlayBtn = document.getElementById("radio-play");
  const radioNextBtn = document.getElementById("radio-next");
  const radioAmbientBtn = document.getElementById("radio-ambient-toggle");
  const radioPlaylistEl = document.getElementById("radio-playlist-list");
  const gateMusicToggle = document.getElementById("gate-music-toggle");

  // DOM Hero Mini-Player
  const heroTitle = document.getElementById("hero-player-title");
  const heroSub = document.getElementById("hero-player-sub");
  const heroProgress = document.getElementById("hero-player-progress");
  const heroCurTime = document.getElementById("hero-player-cur");
  const heroDurTime = document.getElementById("hero-player-dur");
  const heroPrevBtn = document.getElementById("hero-player-prev");
  const heroPlayBtn = document.getElementById("hero-player-play");
  const heroNextBtn = document.getElementById("hero-player-next");
  const heroHeartBtn = document.getElementById("hero-player-heart");

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function updateHeartUI() {
    if (!heroHeartBtn) return;
    const trackKey = playlist[currentTrackIdx] ? playlist[currentTrackIdx].title : String(currentTrackIdx);
    const liked = Boolean(favoriteTracks[trackKey]);
    heroHeartBtn.textContent = liked ? "♥" : "♡";
    heroHeartBtn.style.color = liked ? "var(--pal-teal)" : "";
  }

  function renderPlaylist() {
    if (!radioPlaylistEl) return;
    radioPlaylistEl.innerHTML = "";
    playlist.forEach((track, idx) => {
      const li = document.createElement("li");
      li.className = idx === currentTrackIdx ? "active" : "";

      const nameSpan = document.createElement("span");
      nameSpan.textContent = `${idx + 1}. ${track.title}`;
      const durSpan = document.createElement("span");
      durSpan.textContent = track.durationText || "--:--";

      li.appendChild(nameSpan);
      li.appendChild(durSpan);
      li.addEventListener("click", () => loadTrack(idx, true));
      radioPlaylistEl.appendChild(li);
    });
  }

  function updatePlayUI() {
    const symbol = isPlaying ? "⏸" : "▶";
    if (radioPlayBtn) radioPlayBtn.textContent = symbol;
    if (heroPlayBtn) heroPlayBtn.textContent = symbol;
    if (radioToggleBtn) radioToggleBtn.classList.toggle("is-playing", isPlaying);

    if (gateMusicToggle) {
      gateMusicToggle.setAttribute("aria-pressed", String(isPlaying));
      const label = gateMusicToggle.querySelector(".label");
      if (label) label.textContent = isPlaying ? "Đang phát ♪" : "Radio";
    }
  }

  function loadTrack(idx, autoPlay = false) {
    currentTrackIdx = (idx + playlist.length) % playlist.length;
    const track = playlist[currentTrackIdx];

    if (radioTitle) radioTitle.textContent = track.title;
    if (radioSub) radioSub.textContent = track.subtitle || "";
    if (heroTitle) heroTitle.textContent = track.title;
    if (heroSub) heroSub.textContent = track.subtitle || "";

    if (radioProgress) radioProgress.value = 0;
    if (heroProgress) heroProgress.value = 0;
    if (radioCurTime) radioCurTime.textContent = "0:00";
    if (heroCurTime) heroCurTime.textContent = "0:00";
    if (radioDurTime) radioDurTime.textContent = track.durationText || "0:00";
    if (heroDurTime) heroDurTime.textContent = track.durationText || "∞";

    stopAmbientSynth();
    audioEl.pause();

    if (track.url) {
      audioEl.src = track.url;
      if (autoPlay) playCurrent();
    } else {
      audioEl.removeAttribute("src");
      if (autoPlay) playCurrent();
    }
    updateHeartUI();
    renderPlaylist();
  }

  function playCurrent() {
    clearVoicePlayback();
    const track = playlist[currentTrackIdx];
    isPlaying = true;
    if (track && track.url) {
      audioEl.play().catch(() => {
        showToast("Không thể phát link MP3 — chuyển sang âm thanh mưa nền.");
        if (ambientEnabled) startAmbientSynth();
      });
    } else if (ambientEnabled) {
      startAmbientSynth();
    }
    updatePlayUI();
  }

  function pauseCurrent() {
    isPlaying = false;
    audioEl.pause();
    stopAmbientSynth();
    updatePlayUI();
  }

  function togglePlay() {
    if (isPlaying) pauseCurrent();
    else playCurrent();
  }

  function syncScrub(val) {
    if (!audioEl.duration) return;
    audioEl.currentTime = (Number(val) / 100) * audioEl.duration;
  }

  audioEl.addEventListener("timeupdate", () => {
    if (!audioEl.duration) return;
    const pct = (audioEl.currentTime / audioEl.duration) * 100;
    const cur = formatTime(audioEl.currentTime);
    const dur = formatTime(audioEl.duration);

    if (radioProgress) radioProgress.value = pct;
    if (heroProgress) heroProgress.value = pct;
    if (radioCurTime) radioCurTime.textContent = cur;
    if (heroCurTime) heroCurTime.textContent = cur;
    if (radioDurTime) radioDurTime.textContent = dur;
    if (heroDurTime) heroDurTime.textContent = dur;
  });

  audioEl.addEventListener("ended", () => loadTrack(currentTrackIdx + 1, true));

  if (radioProgress) radioProgress.addEventListener("input", () => syncScrub(radioProgress.value));
  if (heroProgress) heroProgress.addEventListener("input", () => syncScrub(heroProgress.value));

  if (radioPlayBtn) radioPlayBtn.addEventListener("click", togglePlay);
  if (heroPlayBtn) heroPlayBtn.addEventListener("click", togglePlay);

  if (radioPrevBtn) radioPrevBtn.addEventListener("click", () => loadTrack(currentTrackIdx - 1, true));
  if (heroPrevBtn) heroPrevBtn.addEventListener("click", () => loadTrack(currentTrackIdx - 1, true));
  if (radioNextBtn) radioNextBtn.addEventListener("click", () => loadTrack(currentTrackIdx + 1, true));
  if (heroNextBtn) heroNextBtn.addEventListener("click", () => loadTrack(currentTrackIdx + 1, true));

  if (heroHeartBtn) {
    heroHeartBtn.addEventListener("click", () => {
      const trackKey = playlist[currentTrackIdx] ? playlist[currentTrackIdx].title : String(currentTrackIdx);
      favoriteTracks[trackKey] = !favoriteTracks[trackKey];
      try {
        localStorage.setItem("lnn_fav_tracks", JSON.stringify(favoriteTracks));
      } catch (_) {}
      updateHeartUI();
      showToast(favoriteTracks[trackKey] ? "Đã thêm vào danh sách yêu thích" : "Đã bỏ yêu thích");
    });
  }

  if (radioAmbientBtn) {
    radioAmbientBtn.addEventListener("click", () => {
      ambientEnabled = !ambientEnabled;
      radioAmbientBtn.classList.toggle("active", ambientEnabled);
      if (!ambientEnabled) stopAmbientSynth();
      else if (isPlaying && !playlist[currentTrackIdx].url) startAmbientSynth();
      showToast(ambientEnabled ? "Đã bật âm thanh mưa nền" : "Đã tắt âm thanh mưa nền");
    });
  }

  if (radioToggleBtn && radioPanel) {
    radioToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = radioPanel.classList.contains("hidden");
      radioPanel.classList.toggle("hidden", !willOpen);
      radioToggleBtn.setAttribute("aria-expanded", String(willOpen));
    });
  }

  if (radioCloseBtn && radioPanel) {
    radioCloseBtn.addEventListener("click", () => {
      radioPanel.classList.add("hidden");
      if (radioToggleBtn) radioToggleBtn.setAttribute("aria-expanded", "false");
    });
  }

  document.addEventListener("click", (e) => {
    if (radioPanel && !radioPanel.classList.contains("hidden")) {
      if (!radioPanel.contains(e.target) && radioToggleBtn && !radioToggleBtn.contains(e.target)) {
        radioPanel.classList.add("hidden");
        radioToggleBtn.setAttribute("aria-expanded", "false");
      }
    }
  });

  loadTrack(0, false);

  // ========================================================================
  // 6. GATE INTRO OVERLAY
  // ========================================================================
  const gateIntro = document.getElementById("gate-intro");
  const btnEnterMusic = document.getElementById("btn-enter-music");
  const btnEnterSilent = document.getElementById("btn-enter-silent");
  const btnOpenGate = document.getElementById("btn-open-gate");

  function closeGate(withMusic) {
    if (gateIntro) gateIntro.classList.add("is-hidden");
    if (withMusic) {
      playCurrent();
      showToast("Đang phát Thượng Hải FM ♪");
    }
  }

  if (btnEnterMusic) btnEnterMusic.addEventListener("click", () => closeGate(true));
  if (btnEnterSilent) btnEnterSilent.addEventListener("click", () => closeGate(false));
  if (gateMusicToggle) gateMusicToggle.addEventListener("click", togglePlay);
  if (btnOpenGate) {
    btnOpenGate.addEventListener("click", () => {
      if (gateIntro) gateIntro.classList.remove("is-hidden");
    });
  }

  // ========================================================================
  // 7. MOBILE DRAWER (ANDROID & iOS) & ACTIVE NAV HIGHLIGHT
  // ========================================================================
  const navMenuBtn = document.getElementById("nav-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerCloseBtn = document.getElementById("drawer-close-btn");

  function setDrawer(open) {
    if (!mobileDrawer || !drawerBackdrop) return;
    mobileDrawer.classList.toggle("open", open);
    drawerBackdrop.classList.toggle("hidden", !open);
    if (navMenuBtn) navMenuBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (navMenuBtn) navMenuBtn.addEventListener("click", () => setDrawer(true));
  if (drawerCloseBtn) drawerCloseBtn.addEventListener("click", () => setDrawer(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawer(false));

  document.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  const navAnchors = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("main .section");

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navAnchors.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-32% 0px -56% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // ========================================================================
  // 8. LỌC DIỆN MẠO & TAB LỜI THOẠI
  // ========================================================================
  const wardrobeFilterBtns = document.querySelectorAll("#wardrobe-filters .filter-chip");
  const wardrobeCards = document.querySelectorAll(".wardrobe-card");

  wardrobeFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      wardrobeFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      wardrobeCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        card.classList.toggle("hidden", filter !== "all" && cat !== filter);
      });
    });
  });

  const quoteTabs = document.querySelectorAll("#quote-tabs .filter-chip");
  const quoteText = document.getElementById("quote-text");
  const quoteContext = document.getElementById("quote-context");
  const quoteMeta = document.getElementById("quote-meta");

  quoteTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-quote-tab");
      const item = QUOTES_DATA[key];
      if (!item) return;

      quoteTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      if (quoteText) quoteText.textContent = item.text;
      if (quoteContext) quoteContext.textContent = item.context;
      if (quoteMeta) quoteMeta.textContent = item.meta;
    });
  });

  // ========================================================================
  // 9. LỆNH !tkb DEMO & 4 VOICE MẪU (EDITORIAL AUDIO ARCHIVE CARDS)
  // ========================================================================
  const btnTkbDemo = document.getElementById("btn-toggle-tkb-demo");
  const tkbDemoBox = document.getElementById("tkb-demo-box");

  if (btnTkbDemo && tkbDemoBox) {
    btnTkbDemo.addEventListener("click", () => {
      const willShow = tkbDemoBox.classList.contains("hidden");
      tkbDemoBox.classList.toggle("hidden", !willShow);
      btnTkbDemo.textContent = willShow ? "✕ Ẩn mẫu lệnh !tkb" : "⌖ Xem mẫu hiển thị lệnh !tkb";
    });
  }

  const voiceListEl = document.getElementById("voice-list");
  const voicePlayAllBtn = document.getElementById("voice-play-all");
  const voiceStopAllBtn = document.getElementById("voice-stop-all");
  const voiceLines = Array.isArray(CFG.voiceLines) ? CFG.voiceLines : [];
  const voiceAudio = new Audio();
  let voiceTimer = null;
  let activeVoiceIdx = -1;

  function clearVoicePlayback() {
    voiceAudio.pause();
    voiceAudio.currentTime = 0;
    clearTimeout(voiceTimer);
    activeVoiceIdx = -1;
    document.querySelectorAll(".voice-card-item").forEach((el) => {
      el.classList.remove("active");
      const ic = el.querySelector(".voice-play-icon");
      if (ic) ic.textContent = "▶";
    });
  }

  function playVoiceAt(idx, chainNext = false) {
    if (idx < 0 || idx >= voiceLines.length) {
      clearVoicePlayback();
      return;
    }
    if (isPlaying) pauseCurrent();
    clearVoicePlayback();

    activeVoiceIdx = idx;
    const item = voiceLines[idx];
    const domItems = document.querySelectorAll(".voice-card-item");
    if (domItems[idx]) {
      domItems[idx].classList.add("active");
      const ic = domItems[idx].querySelector(".voice-play-icon");
      if (ic) ic.textContent = "⏸";
    }

    if (item.audioUrl) {
      voiceAudio.src = item.audioUrl;
      voiceAudio.onended = () => {
        if (chainNext) playVoiceAt(idx + 1, true);
        else clearVoicePlayback();
      };
      voiceAudio.play().catch(() => {
        showToast("Không phát được link voice — đang hiển thị thoại mẫu.");
        voiceTimer = setTimeout(() => {
          if (chainNext) playVoiceAt(idx + 1, true);
          else clearVoicePlayback();
        }, 3800);
      });
    } else {
      showToast(`Đang phát mẫu: ${item.label}`);
      voiceTimer = setTimeout(() => {
        if (chainNext) playVoiceAt(idx + 1, true);
        else clearVoicePlayback();
      }, 3800);
    }
  }

  if (voiceListEl) {
    voiceListEl.innerHTML = "";
    voiceLines.forEach((v, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "voice-card-item";

      const top = document.createElement("div");
      top.className = "voice-item-top";

      const badge = document.createElement("span");
      badge.className = "voice-badge";
      badge.textContent = v.label;

      const ctrl = document.createElement("div");
      ctrl.className = "voice-item-ctrl";

      const wave = document.createElement("span");
      wave.className = "voice-wave";
      wave.setAttribute("aria-hidden", "true");
      wave.innerHTML = "<i></i><i></i><i></i><i></i>";

      const playIc = document.createElement("span");
      playIc.className = "voice-play-icon";
      playIc.textContent = "▶";

      ctrl.appendChild(wave);
      ctrl.appendChild(playIc);
      top.appendChild(badge);
      top.appendChild(ctrl);

      const quote = document.createElement("p");
      quote.className = "voice-quote";
      quote.textContent = v.text;

      const prog = document.createElement("span");
      prog.className = "voice-progress-bar";
      prog.setAttribute("aria-hidden", "true");

      btn.appendChild(top);
      btn.appendChild(quote);
      btn.appendChild(prog);

      btn.addEventListener("click", () => {
        if (activeVoiceIdx === idx) clearVoicePlayback();
        else playVoiceAt(idx, false);
      });

      voiceListEl.appendChild(btn);
    });
  }

  if (voicePlayAllBtn) voicePlayAllBtn.addEventListener("click", () => playVoiceAt(0, true));
  if (voiceStopAllBtn) voiceStopAllBtn.addEventListener("click", clearVoicePlayback);

  // ========================================================================
  // 10. HỒ SƠ USER (BLOCK 2): ĐIỀN TRỰC TIẾP, KHÔI PHỤC & SAO CHÉP
  // ========================================================================
  const templatePre = document.getElementById("profile-template-pre");
  const templateEditor = document.getElementById("profile-template-editor");
  const btnEditTemplate = document.getElementById("btn-edit-template");
  const btnResetTemplate = document.getElementById("btn-reset-template");
  const btnCopyTemplate = document.getElementById("btn-copy-template");

  let isEditingTemplate = false;
  let currentTemplateText = DEFAULT_USER_PROFILE_TEMPLATE;

  function renderTemplateText() {
    if (templatePre) templatePre.textContent = currentTemplateText;
    if (templateEditor) templateEditor.value = currentTemplateText;
  }

  renderTemplateText();

  if (btnEditTemplate && templatePre && templateEditor) {
    btnEditTemplate.addEventListener("click", () => {
      isEditingTemplate = !isEditingTemplate;
      if (isEditingTemplate) {
        templateEditor.value = currentTemplateText;
        templatePre.classList.add("hidden");
        templateEditor.classList.remove("hidden");
        templateEditor.focus();
        btnEditTemplate.textContent = "✓ Lưu bản xem";
      } else {
        currentTemplateText = templateEditor.value;
        templatePre.textContent = currentTemplateText;
        templateEditor.classList.add("hidden");
        templatePre.classList.remove("hidden");
        btnEditTemplate.textContent = "✎ Điền trực tiếp";
      }
    });

    templateEditor.addEventListener("input", () => {
      currentTemplateText = templateEditor.value;
    });
  }

  if (btnResetTemplate) {
    btnResetTemplate.addEventListener("click", () => {
      currentTemplateText = DEFAULT_USER_PROFILE_TEMPLATE;
      renderTemplateText();
      showToast("Đã khôi phục mẫu hồ sơ User gốc");
    });
  }

  async function copyTextCrossPlatform(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }

    const tempArea = document.createElement("textarea");
    tempArea.value = text;
    tempArea.setAttribute("readonly", "");
    tempArea.style.position = "fixed";
    tempArea.style.top = "-9999px";
    tempArea.style.left = "-9999px";
    document.body.appendChild(tempArea);
    tempArea.focus();
    tempArea.select();
    tempArea.setSelectionRange(0, text.length);

    let success = false;
    try {
      success = document.execCommand("copy");
    } catch (_) {
      success = false;
    }
    document.body.removeChild(tempArea);
    return success;
  }

  if (btnCopyTemplate) {
    btnCopyTemplate.addEventListener("click", async () => {
      const textToCopy = isEditingTemplate && templateEditor
        ? templateEditor.value
        : currentTemplateText;

      const ok = await copyTextCrossPlatform(textToCopy);
      if (ok) {
        btnCopyTemplate.textContent = "✓ Đã sao chép!";
        showToast("Đã sao chép Hồ sơ User (từ Phần I. Thông tin định danh)");
        setTimeout(() => {
          btnCopyTemplate.textContent = "✦ Sao chép mẫu";
        }, 2200);
      } else {
        showToast("Hãy nhấn 'Điền trực tiếp' rồi chọn tất cả để sao chép.");
      }
    });
  }

  // ========================================================================
  // 11. LIGHTBOX PHÓNG TO ẢNH & PHÍM ESC
  // ========================================================================
  const lightbox = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll(".zoomable").forEach((box) => {
    box.addEventListener("click", () => {
      const key = box.getAttribute("data-img-key");
      const src = (CFG.images || {})[key];
      if (!src) {
        showToast("Chèn link ảnh vào js/config.js để phóng to.");
        return;
      }
      if (lightboxImg) lightboxImg.src = src;
      if (lightboxCaption) lightboxCaption.textContent = box.getAttribute("data-caption") || "";
      if (lightbox) lightbox.classList.remove("hidden");
    });
  });

  function closeLightbox() {
    if (lightbox) lightbox.classList.add("hidden");
    if (lightboxImg) lightboxImg.src = "";
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      setDrawer(false);
    }
  });
})();