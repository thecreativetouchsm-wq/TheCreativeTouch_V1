(function () {
  var path = (window.location.pathname || "").toLowerCase();
  var file = path.split("/").pop() || "index.html";
  var isHome = file === "" || file === "index.html";
  var prefix = isHome ? "" : "index.html";

  var isLearnPage = file === "mock-test.html";
  var isBlogPage = file === "blog.html";
  var isToolsPage = !isHome && !isLearnPage && !isBlogPage && file !== "disclaimer.html" && file !== "privacy-policy.html" && file !== "admin.html";

  // Apply Admin SEO overrides for any page
  try {
    var admRaw = localStorage.getItem("tct_admin_data_v1");
    if (admRaw) {
      var admData = JSON.parse(admRaw);
      var pageSeo = admData && admData.seo && admData.seo[file];
      if (pageSeo && pageSeo.title) document.title = pageSeo.title;
      if (pageSeo && pageSeo.desc) {
        var metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute("content", pageSeo.desc);
      }
    }
  } catch (_) {}

  if (!document.getElementById("ct-global-styles")) {
    var style = document.createElement("style");
    style.id = "ct-global-styles";
    style.textContent = [
      "h1, h2, h3, .hero-title, .section-title, .contact-stack-title, .card-title {",
      "  font-family: 'Century Gothic', 'AppleGothic', 'URW Gothic', sans-serif !important;",
      "  font-weight: 800 !important;",
      "  letter-spacing: -0.015em;",
      "  background-image: none !important;",
      "  -webkit-background-clip: border-box !important;",
      "  background-clip: border-box !important;",
      "  -webkit-text-fill-color: currentColor !important;",
      "  -webkit-text-stroke: 0 !important;",
      "}",
      ".gradient-text {",
      "  background: none !important;",
      "  -webkit-background-clip: border-box !important;",
      "  background-clip: border-box !important;",
      "  -webkit-text-fill-color: #555d42 !important;",
      "  color: #555d42 !important;",
      "  animation: none !important;",
      "}",
      ".ct-g-navbar {",
      "  position: sticky; top: 0; z-index: 900;",
      "  background: rgba(251, 250, 246, 0.42);",
      "  backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);",
      "  border-bottom: 1px solid rgba(85, 93, 66, 0.1);",
      "  transition: all 0.32s cubic-bezier(0.22, 1, 0.36, 1);",
      "}",
      ".ct-g-navbar.scrolled {",
      "  background: rgba(251, 250, 246, 0.78);",
      "  box-shadow: 0 12px 32px rgba(45, 42, 38, 0.08);",
      "}",
      ".ct-g-nav-inner {",
      "  max-width: 1200px; margin: 0 auto; padding: 0 24px;",
      "  display: flex; align-items: center; justify-content: space-between;",
      "  height: 86px; gap: 14px;",
      "}",
      ".ct-g-brand { display: flex; align-items: center; flex-shrink: 0; text-decoration: none; }",
      ".ct-g-logo-img {",
      "  height: 70px; width: auto; display: block; object-fit: contain;",
      "  image-rendering: -webkit-optimize-contrast;",
      "  filter: brightness(0) saturate(100%) invert(35%) sepia(14%) saturate(750%) hue-rotate(42deg) brightness(92%) contrast(92%);",
      "}",
      ".ct-g-nav-links {",
      "  display: flex; align-items: center; gap: 4px; padding: 4px; list-style: none; margin: 0;",
      "  border-radius: 99px;",
      "  background: rgba(255, 255, 255, 0.56);",
      "  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);",
      "  border: 1px solid rgba(85, 93, 66, 0.1);",
      "}",
      ".ct-g-nav-links > li { position: relative; }",
      ".ct-g-nav-links > li > a {",
      "  font-family: 'Century Gothic', 'AppleGothic', 'URW Gothic', sans-serif; font-weight: 600; font-size: 0.84rem;",
      "  color: #5c574f; text-decoration: none;",
      "  display: inline-flex; align-items: center; gap: 4px;",
      "  padding: 8px 13px; border-radius: 99px; white-space: nowrap;",
      "  transition: all 0.24s ease;",
      "}",
      ".ct-g-nav-links > li > a:hover {",
      "  color: #3e4630; background: rgba(85, 93, 66, 0.09);",
      "}",
      ".ct-g-nav-links > li > a.active {",
      "  color: #fbfaf6; background: linear-gradient(135deg, #555d42, #6b7454);",
      "  box-shadow: 0 6px 16px rgba(85, 93, 66, 0.28);",
      "}",
      ".ct-g-nav-links > li > a.ct-g-tools-btn {",
      "  background: #555d42; color: #fbfaf6; font-weight: 700;",
      "  border: 1px solid rgba(85, 93, 66, 0.45);",
      "  box-shadow: 0 4px 12px rgba(45, 42, 38, 0.14);",
      "}",
      ".ct-g-nav-links > li > a.ct-g-tools-btn:hover {",
      "  background: #3e4630; color: #ffffff;",
      "}",
      ".ct-g-dropdown {",
      "  position: absolute; top: calc(100% + 8px); left: 0; min-width: 230px;",
      "  background: #ffffff; border: 1px solid rgba(85, 93, 66, 0.16);",
      "  border-radius: 18px; padding: 8px;",
      "  box-shadow: 0 20px 44px rgba(45, 42, 38, 0.14);",
      "  opacity: 0; visibility: hidden; transform: translateY(8px);",
      "  transition: all 0.22s ease; z-index: 950;",
      "}",
      ".ct-g-nav-links > li:hover .ct-g-dropdown, .ct-g-nav-links > li:focus-within .ct-g-dropdown {",
      "  opacity: 1; visibility: visible; transform: translateY(0);",
      "}",
      ".ct-g-dropdown a {",
      "  display: block; padding: 8px 12px; border-radius: 10px;",
      "  font-family: 'Century Gothic', 'AppleGothic', 'URW Gothic', sans-serif; font-size: 0.82rem; font-weight: 600;",
      "  color: #2d2a26; text-decoration: none; transition: all 0.18s ease;",
      "}",
      ".ct-g-dropdown a:hover { background: #eef2e6; color: #3e4630; }",
      ".ct-g-dropdown a.ct-g-drop-all { color: #555d42; font-weight: 700; border-bottom: 1px solid rgba(85, 93, 66, 0.12); margin-bottom: 4px; border-radius: 10px 10px 4px 4px; }",
      ".ct-g-actions { display: flex; align-items: center; gap: 10px; }",
      ".ct-g-cta {",
      "  font-family: 'Century Gothic', 'AppleGothic', 'URW Gothic', sans-serif; font-weight: 700; font-size: 0.86rem;",
      "  background: linear-gradient(135deg, #555d42, #6b7454); color: #fbfaf6;",
      "  padding: 10px 20px; border-radius: 99px; text-decoration: none; white-space: nowrap;",
      "  box-shadow: 0 8px 20px rgba(85, 93, 66, 0.28); transition: transform 0.2s ease, box-shadow 0.2s ease;",
      "}",
      ".ct-g-cta:hover { transform: translateY(-2px); box-shadow: 0 12px 26px rgba(85, 93, 66, 0.36); }",
      ".ct-g-toggle {",
      "  display: none; width: 42px; height: 42px; border-radius: 12px;",
      "  border: 1px solid rgba(85, 93, 66, 0.22); background: rgba(255,255,255,0.85);",
      "  color: #2d2a26; cursor: pointer; align-items: center; justify-content: center;",
      "}",
      "@media (max-width: 960px) {",
      "  .ct-g-toggle { display: inline-flex; }",
      "  .ct-g-nav-links {",
      "    display: none; position: fixed; top: 86px; left: 16px; right: 16px;",
      "    flex-direction: column; align-items: stretch; padding: 14px; border-radius: 20px;",
      "    background: rgba(251, 250, 246, 0.98); box-shadow: 0 24px 60px rgba(45,42,38,0.18);",
      "    max-height: calc(100vh - 102px); overflow-y: auto;",
      "  }",
      "  .ct-g-nav-links.open { display: flex; }",
      "  .ct-g-dropdown { position: static; opacity: 1; visibility: visible; transform: none; box-shadow: none; border: none; background: rgba(238,242,230,0.65); margin-top: 4px; }",
      "}",
      /* Global Light Olive Green Footer with Unique Organic Wave + Arch Shape */
      ".ct-g-footer {",
      "  position: relative; overflow: hidden;",
      "  background: linear-gradient(180deg, #eef2e6 0%, #dce4cc 100%);",
      "  color: #5c574f; padding: 30px 0 12px;",
      "  border-top: none; text-align: left;",
      "}",
      ".ct-gf-wave-top {",
      "  position: absolute; top: -1px; left: 0; width: 100%; line-height: 0; pointer-events: none; z-index: 1;",
      "}",
      ".ct-gf-wave-top svg { width: 100%; height: 24px; display: block; }",
      ".ct-gf-art-bg {",
      "  position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0;",
      "}",
      ".ct-gf-container { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; padding: 0 24px; }",
      ".ct-gf-grid {",
      "  display: grid; grid-template-columns: 1fr 0.75fr 1.45fr 0.85fr; gap: 18px;",
      "  padding-bottom: 10px; border-bottom: 1px solid rgba(85, 93, 66, 0.18); align-items: start;",
      "}",
      ".ct-gf-logo { height: 64px; width: auto; max-width: 100%; display: block; margin-bottom: 10px; object-fit: contain; filter: brightness(0) saturate(100%) invert(35%) sepia(14%) saturate(750%) hue-rotate(42deg) brightness(92%) contrast(92%); }",
      ".ct-gf-col h4 { font-family: 'Century Gothic', 'AppleGothic', 'URW Gothic', sans-serif; color: #2d2a26; font-size: 0.86rem; font-weight: 700; margin: 0 0 5px; }",
      ".ct-gf-links { list-style: none; padding: 0; margin: 0; }",
      ".ct-gf-links.ct-gf-tools-2col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 14px; row-gap: 0; }",
      ".ct-gf-links li { margin-bottom: 0; line-height: 1.28; }",
      ".ct-gf-links a { font-size: 0.76rem; color: #5c574f; text-decoration: none; display: inline-block; padding: 1px 0; transition: color 0.22s, padding-left 0.22s; }",
      ".ct-gf-links a:hover { color: #3e4630; padding-left: 4px; }",
      ".ct-gf-socials { display: flex; flex-wrap: wrap; gap: 8px; }",
      ".ct-gf-social-btn {",
      "  width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center;",
      "  background: rgba(251, 250, 246, 0.88); border: 1px solid rgba(85, 93, 66, 0.18);",
      "  transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;",
      "}",
      ".ct-gf-social-btn:hover { transform: translateY(-2px); background: #ffffff; border-color: #555d42; }",
      ".ct-gf-bottom {",
      "  padding-top: 10px; display: flex; justify-content: space-between; align-items: center;",
      "  flex-wrap: wrap; gap: 10px; font-size: 0.76rem; color: #5c574f;",
      "}",
      ".ct-gf-legal { display: flex; align-items: center; flex-wrap: wrap; gap: 14px; }",
      ".ct-gf-legal a { color: #5c574f; font-weight: 600; text-decoration: none; }",
      ".ct-gf-legal a:hover { color: #3e4630; }",
      "@media (max-width: 900px) { .ct-gf-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }",
      "@media (max-width: 560px) { .ct-gf-grid { grid-template-columns: 1fr; } }",
      "/* Global Light Olive Green Cycle Preloader (Icon Only) */",
      "#preloader { background: linear-gradient(180deg, #eef2e6 0%, #dce4cc 100%) !important; }",
      ".ct-cycle-wrap { position: relative; width: 92px; height: 92px; display: grid; place-items: center; }",
      ".ct-cycle-ring {",
      "  position: absolute; inset: 0; border-radius: 50%;",
      "  border: 3.5px solid rgba(85, 93, 66, 0.16);",
      "  border-top-color: #555d42; border-right-color: #7c8763;",
      "  animation: ctCycleSpin 0.95s linear infinite;",
      "}",
      ".ct-cycle-icon {",
      "  width: 66px; height: 66px; border-radius: 50%;",
      "  background: #fbfaf6; border: 1px solid rgba(85, 93, 66, 0.18);",
      "  display: grid; place-items: center;",
      "  box-shadow: 0 8px 20px rgba(45, 42, 38, 0.08);",
      "}",
      ".ct-cycle-icon svg { width: 38px; height: 38px; display: block; }",
      "@keyframes ctCycleSpin { to { transform: rotate(360deg); } }"
    ].join("\n");
    document.head.appendChild(style);
  }

  var navHTML = [
    '<header class="navbar ct-g-navbar" id="navbar">',
    '  <div class="ct-g-nav-inner">',
    '    <a href="' + prefix + '#top" class="ct-g-brand" aria-label="The Creative Touch Home">',
    '      <img src="logo.png" alt="The Creative Touch" class="ct-g-logo-img" />',
    '    </a>',
    '    <ul class="ct-g-nav-links" id="navLinks">',
    '      <li><a href="' + prefix + '#top" class="nav-spy' + (isHome ? ' active' : '') + '">Home</a></li>',
    '      <li><a href="' + prefix + '#products" class="nav-spy">Products</a></li>',
    '      <li><a href="' + prefix + '#mock-test" class="nav-spy' + (isLearnPage ? ' active' : '') + '">Learn Free</a></li>',
    '      <li><a href="' + prefix + '#blogs-news" class="nav-spy' + (isBlogPage ? ' active' : '') + '">Blogs &amp; News</a></li>',
    '      <li>',
    '        <a href="tools.html" class="ct-g-tools-btn' + (isToolsPage ? ' active' : '') + '">Our Free Tools &#9662;</a>',
    '        <div class="ct-g-dropdown">',
    '          <a href="tools.html" class="ct-g-drop-all">All Free Tools</a>',
    '          <a href="mock-test.html">Free Mock Test</a>',
    '          <a href="pdf-tools.html">PDF Converter</a>',
    '          <a href="image-tools.html">Image Converter</a>',
    '          <a href="sitemap-generator.html">Sitemap XML Generator</a>',
    '          <a href="seo-checker.html">Free SEO Checker</a>',
    '          <a href="qr-generator.html">Free QR Code Generator</a>',
    '          <a href="cv-maker.html">Free CV Maker</a>',
    '          <a href="invoice-generator.html">Free Invoice Generator</a>',
    '          <a href="photo-to-sketch.html">Photo JPG to Sketch</a>',
    '          <a href="prescription-reader.html">Handwriting &amp; Rx Reader</a>',
    '        </div>',
    '      </li>',
    '    </ul>',
    '    <div class="ct-g-actions">',
    '      <a href="' + prefix + '#contact" class="ct-g-cta">Let\'s Create</a>',
    '      <button class="ct-g-toggle" id="mobileToggle" type="button" aria-label="Toggle menu">',
    '        <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 6h16M3 11h16M3 16h16"/></svg>',
    '      </button>',
    '    </div>',
    '  </div>',
    '</header>'
  ].join("\n");

  var year = new Date().getFullYear();
  var footerHTML = [
    '<footer class="ct-g-footer">',
    '  <div class="ct-gf-wave-top" aria-hidden="true">',
    '    <svg viewBox="0 0 1440 60" preserveAspectRatio="none">',
    '      <path d="M0,0 L1440,0 L1440,26 C1180,58 920,4 660,34 C400,62 180,10 0,38 Z" fill="#fbfaf6"/>',
    '    </svg>',
    '  </div>',
    '  <svg class="ct-gf-art-bg" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">',
    '    <path d="M-40,290 C180,140 420,260 720,170 C1020,80 1240,220 1480,110 L1480,340 L-40,340 Z" fill="rgba(255,255,255,0.34)"/>',
    '    <ellipse cx="1290" cy="230" rx="220" ry="150" fill="rgba(85,93,66,0.08)"/>',
    '    <ellipse cx="140" cy="240" rx="180" ry="120" fill="rgba(168,106,76,0.07)"/>',
    '  </svg>',
    '  <div class="ct-gf-container">',
    '    <div class="ct-gf-grid">',
    '      <div class="ct-gf-col">',
    '        <img src="logo.png" alt="The Creative Touch &amp; Co." class="ct-gf-logo" />',
    '        <div class="ct-gf-socials">',
    '          <a href="https://wa.me/917908922050?text=Hello%20The%20Creative%20Touch%20%26%20Co.!" target="_blank" rel="noopener" class="ct-gf-social-btn" aria-label="WhatsApp" title="WhatsApp" style="color:#25d366;">',
    '            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12.03 2a10 10 0 0 0-8.6 15.1L2 22l5.05-1.32A10 10 0 1 0 12.03 2Zm5.82 14.13c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.48.77-2.22 1.05-2.52.27-.3.6-.38.8-.38h.58c.18 0 .43-.07.68.52.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.13 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.08.13.08.73-.16 1.41Z"/></svg>',
    '          </a>',
    '          <a href="https://www.youtube.com/@TheCreativeTouch-sm" target="_blank" rel="noopener" class="ct-gf-social-btn" aria-label="YouTube" title="YouTube" style="color:#ff0000;">',
    '            <svg width="19" height="19" fill="currentColor" viewBox="0 0 24 24"><path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/></svg>',
    '          </a>',
    '          <a href="https://facebook.com" target="_blank" rel="noopener" class="ct-gf-social-btn" aria-label="Facebook" title="Facebook" style="color:#555d42;">',
    '            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z"/></svg>',
    '          </a>',
    '          <a href="https://instagram.com" target="_blank" rel="noopener" class="ct-gf-social-btn" aria-label="Instagram" title="Instagram" style="color:#7c8763;">',
    '            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    '          </a>',
    '          <a href="https://linkedin.com" target="_blank" rel="noopener" class="ct-gf-social-btn" aria-label="LinkedIn" title="LinkedIn" style="color:#555d42;">',
    '            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z"/></svg>',
    '          </a>',
    '        </div>',
    '      </div>',
    '      <div class="ct-gf-col">',
    '        <h4>Studio &amp; Print</h4>',
    '        <ul class="ct-gf-links">',
    '          <li><a href="' + prefix + '#about">About Us</a></li>',
    '          <li><a href="' + prefix + '#products">Products &amp; Branding</a></li>',
    '          <li><a href="' + prefix + '#creative-studio">Creative Studio &amp; Tools</a></li>',
    '          <li><a href="' + prefix + '#blogs-news">Blogs &amp; Daily News</a></li>',
    '        </ul>',
    '      </div>',
    '      <div class="ct-gf-col">',
    '        <h4>Free Web Tools</h4>',
    '        <ul class="ct-gf-links ct-gf-tools-2col">',
    '          <li><a href="tools.html">All Free Tools</a></li>',
    '          <li><a href="mock-test.html">Free Mock Test</a></li>',
    '          <li><a href="pdf-tools.html">PDF Converter Suite</a></li>',
    '          <li><a href="image-tools.html">Image Converter Suite</a></li>',
    '          <li><a href="cv-maker.html">Free CV Maker</a></li>',
    '          <li><a href="invoice-generator.html">Free Invoice Generator</a></li>',
    '          <li><a href="photo-to-sketch.html">Photo JPG to Sketch</a></li>',
    '          <li><a href="prescription-reader.html">Handwriting &amp; Rx Reader</a></li>',
    '          <li><a href="sitemap-generator.html">Sitemap XML Generator</a></li>',
    '          <li><a href="seo-checker.html">Free SEO Checker</a></li>',
    '          <li><a href="qr-generator.html">Free QR Code Generator</a></li>',
    '        </ul>',
    '      </div>',
    '      <div class="ct-gf-col">',
    '        <h4>Direct Contact</h4>',
    '        <ul class="ct-gf-links">',
    '          <li><a href="tel:+917908922050">+91 7908922050</a></li>',
    '          <li><a href="mailto:thecreativetouch.sm@gmail.com">thecreativetouch.sm@gmail.com</a></li>',
    '          <li><a href="' + prefix + '#contact">Send Requirements / Feedback</a></li>',
    '        </ul>',
    '      </div>',
    '    </div>',
    '    <div class="ct-gf-bottom">',
    '      <p>&copy; <span id="yearNow">' + year + '</span> The Creative Touch &amp; Co. All Rights Reserved.</p>',
    '      <div class="ct-gf-legal">',
    '        <a href="' + prefix + '#about">About Us</a>',
    '        <a href="disclaimer.html">Disclaimer</a>',
    '        <a href="privacy-policy.html">Privacy Policy</a>',
    '        <a href="' + prefix + '#contact">Contact</a>',
    '        <a href="admin.html">Admin</a>',
    '      </div>',
    '    </div>',
    '  </div>',
    '</footer>'
  ].join("\n");

  var oldHeader = document.querySelector("header");
  if (oldHeader) oldHeader.outerHTML = navHTML;
  var oldFooter = document.querySelector("footer");
  if (oldFooter) oldFooter.outerHTML = footerHTML;

  var preloaderEl = document.getElementById("preloader");
  if (preloaderEl) {
    preloaderEl.innerHTML = [
      '<div class="ct-cycle-wrap">',
      '  <div class="ct-cycle-ring"></div>',
      '  <div class="ct-cycle-icon">',
      '    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">',
      '      <g stroke="#555d42" stroke-linecap="round">',
      '        <path d="M16 14 A15 15 0 0 1 36 12" stroke-width="2.4"/>',
      '        <path d="M40 20 A15 15 0 0 1 39 30" stroke-width="2.4"/>',
      '        <path d="M12 29 A15 15 0 0 1 13 18" stroke-width="2.4"/>',
      '        <path d="M18 20 A10 10 0 0 1 35 19" stroke-width="2.4"/>',
      '        <path d="M16 32 A10 10 0 0 1 15 23" stroke-width="2.4"/>',
      '        <path d="M21 23 A6 6 0 0 1 31 23" stroke-width="2.2"/>',
      '      </g>',
      '      <g transform="rotate(-14 33 36)">',
      '        <path d="M28 22c0-2.2 3.6-2.2 3.6 0v11.5h2.3c1.6 0 2.7 1.1 2.7 2.6v0.8c1.5 0 2.5 1 2.5 2.4v0.8c1.4 0.1 2.4 1.1 2.4 2.5v5.4c0 5.2-3.9 8.8-9.5 8.8h-3.6c-4.1 0-7.4-2.3-9.6-6.2l-3.4-5.9c-1-1.7 0.5-3.8 2.4-3.1 1.3 0.5 2.5 1.5 3.8 3.2V22Z" fill="#555d42"/>',
      '      </g>',
      '    </svg>',
      '  </div>',
      '</div>',
      '<h4 id="loaderLabel" style="display:none;"></h4>'
    ].join("\n");
    setTimeout(function () { preloaderEl.classList.add("hidden"); }, 450);
  }

  var navbar = document.getElementById("navbar");
  var navLinks = document.getElementById("navLinks");
  var mobileToggle = document.getElementById("mobileToggle");

  if (!isHome && navbar && navLinks && mobileToggle) {
    window.addEventListener("scroll", function () {
      navbar.classList.toggle("scrolled", window.scrollY > 30);
    }, { passive: true });
    mobileToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { navLinks.classList.remove("open"); });
    });
    document.addEventListener("click", function (e) {
      if (navLinks.classList.contains("open") && !navbar.contains(e.target)) {
        navLinks.classList.remove("open");
      }
    });
  }
})();
