"use strict";

const inquiryDrawers = `
  <div id="custom-drawer" class="inquiry-drawer-overlay" aria-hidden="true">
    <section class="inquiry-drawer" role="dialog" aria-modal="true" aria-labelledby="custom-drawer-title" tabindex="-1">
      <button class="inquiry-drawer-close" type="button" aria-label="Close custom woodwork request" onclick="closeInquiryDrawer()">&times;</button>
      <p class="inquiry-drawer-eyebrow">MADE FOR YOUR PROJECT</p>
      <h2 id="custom-drawer-title">Request Custom Woodwork</h2>
      <p class="inquiry-drawer-intro">Share your requirements and our workshop can help you plan the details.</p>
      <form class="inquiry-form" action="https://formspree.io/f/xdeevjle" method="POST">
        <input type="hidden" name="_subject" value="Custom woodwork request">
        <div class="config-form-grid">
          <div class="form-group"><label for="custom-name">Your name</label><input id="custom-name" name="name" autocomplete="name" required></div>
          <div class="form-group"><label for="custom-phone">Phone number</label><input id="custom-phone" name="phone" type="tel" autocomplete="tel" required></div>
          <div class="form-group"><label for="custom-email">Email address</label><input id="custom-email" name="email" type="email" autocomplete="email"></div>
          <div class="form-group">
            <label for="custom-product-type">Product / project type</label>
            <select id="custom-product-type" name="product_type" required>
              <option value="Custom wooden doors and frames">Custom wooden doors and frames</option>
              <option value="Custom wooden stairs and railings">Custom wooden stairs and railings</option>
              <option value="Timber and plywood cutting">Timber &amp; material sourcing</option>
              <option value="Furniture and custom joinery">Furniture and custom joinery</option>
              <option value="Other woodwork product">Other woodwork product</option>
            </select>
          </div>
          <div class="form-group"><label for="custom-material">Preferred wood / material</label><input id="custom-material" name="material" placeholder="e.g. African mahogany"></div>
          <div class="form-group"><label for="custom-quantity">Quantity required</label><input id="custom-quantity" name="quantity" type="number" value="1" min="1" required></div>
          <div class="form-group"><label for="custom-dimensions">Measurements / dimensions</label><input id="custom-dimensions" name="dimensions" placeholder="e.g. 3ft x 7ft" required></div>
          <div class="form-group"><label for="custom-finish">Finish preference</label><select id="custom-finish" name="finish"><option>Gloss stain polish</option><option>Matt stain polish</option><option>Paint finish</option><option>Unfinished / raw wood</option></select></div>
          <div class="form-group"><label for="custom-location">Delivery location</label><input id="custom-location" name="delivery_location" placeholder="Town or neighbourhood"></div>
          <div class="form-group inquiry-form-full"><label for="custom-notes">Notes for the workshop</label><textarea id="custom-notes" name="notes" rows="4" placeholder="Describe your design, fittings, or special instructions"></textarea></div>
        </div>
        <button class="btn btn-primary inquiry-submit" type="submit">Send request</button>
        <p class="inquiry-form-status" role="status" aria-live="polite"></p>
      </form>
    </section>
  </div>
  <div id="visit-drawer" class="inquiry-drawer-overlay" aria-hidden="true">
    <section class="inquiry-drawer" role="dialog" aria-modal="true" aria-labelledby="visit-drawer-title" tabindex="-1">
      <button class="inquiry-drawer-close" type="button" aria-label="Close site visit booking" onclick="closeInquiryDrawer()">&times;</button>
      <p class="inquiry-drawer-eyebrow">LET'S MEASURE IT RIGHT</p>
      <h2 id="visit-drawer-title">Book a Site Visit</h2>
      <p class="inquiry-drawer-intro">Tell us where and when you would like our team to visit.</p>
      <form class="inquiry-form" action="https://formspree.io/f/xdeevjle" method="POST">
        <input type="hidden" name="_subject" value="Site visit booking request">
        <div class="config-form-grid">
          <div class="form-group"><label for="visit-name">Your name</label><input id="visit-name" name="name" autocomplete="name" required></div>
          <div class="form-group"><label for="visit-phone">Phone number</label><input id="visit-phone" name="phone" type="tel" autocomplete="tel" required></div>
          <div class="form-group"><label for="visit-email">Email address</label><input id="visit-email" name="email" type="email" autocomplete="email"></div>
          <div class="form-group"><label for="visit-location">Site location</label><input id="visit-location" name="location" autocomplete="street-address" required></div>
          <div class="form-group"><label for="visit-date">Preferred date</label><input id="visit-date" name="date" type="date" required></div>
          <div class="form-group"><label for="visit-time">Preferred time</label><input id="visit-time" name="time" type="time" required></div>
          <div class="form-group inquiry-form-full"><label for="visit-notes">Project notes</label><textarea id="visit-notes" name="notes" rows="3" placeholder="What would you like us to measure?"></textarea></div>
        </div>
        <button class="btn btn-primary inquiry-submit" type="submit">Send booking request</button>
        <p class="inquiry-form-status" role="status" aria-live="polite"></p>
      </form>
    </section>
  </div>`;

const chatWidget = `
  <section id="chat-window-box" class="chat-window" role="dialog" aria-label="Stemash live customer care" aria-live="polite">
    <div class="chat-header">
      <span class="chat-online-dot" aria-hidden="true"></span>
      <span class="chat-header-copy"><strong>Stemash Customer Care</strong><small>Online now</small></span>
      <button class="close-chat" type="button" aria-label="Close customer care chat" onclick="toggleChatWindow()">&times;</button>
    </div>
    <div id="chat-messages-container" class="chat-messages" aria-live="polite"></div>
    <button class="chat-callback-trigger" type="button" aria-controls="chat-callback-form" aria-expanded="false" onclick="showChatCallbackForm()">Request a call back <span aria-hidden="true">↗</span></button>
    <form id="chat-callback-form" class="inquiry-form chat-callback-form" action="https://formspree.io/f/xdeevjle" method="POST" hidden>
      <div class="chat-callback-heading">
        <button class="chat-callback-back" type="button" onclick="hideChatCallbackForm()">&larr; Back to chat</button>
        <strong>Request a call back</strong>
        <span>Leave a good time for our workshop team to reach you.</span>
      </div>
      <input type="hidden" name="_subject" value="Customer callback request">
      <div class="form-group"><label for="callback-name">Your name</label><input id="callback-name" name="name" autocomplete="name" required></div>
      <div class="form-group"><label for="callback-phone">Phone / WhatsApp</label><input id="callback-phone" name="phone" type="tel" autocomplete="tel" required></div>
      <div class="chat-callback-time-fields">
        <div class="form-group"><label for="callback-date">Preferred date</label><input id="callback-date" name="preferred_date" type="date" required></div>
        <div class="form-group"><label for="callback-time">Preferred time</label><input id="callback-time" name="preferred_time" type="time" required></div>
      </div>
      <button class="btn btn-primary inquiry-submit" type="submit">Send callback request</button>
      <p class="inquiry-form-status" role="status" aria-live="polite"></p>
    </form>
    <div class="chat-input-area">
      <input id="chat-input" type="text" placeholder="Ask about timber, doors..." aria-label="Your message" onkeydown="handleChatKeypress(event)">
      <button type="button" aria-label="Send message" onclick="handleChatSubmit()">Send</button>
    </div>
  </section>
  <button class="chat-widget-toggle" type="button" aria-label="Chat with Stemash customer care" aria-controls="chat-window-box" aria-expanded="false" onclick="toggleChatWindow()"><span class="chat-widget-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 13v-1a8 8 0 0 1 16 0v1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="3" y="12" width="4" height="7" rx="2" fill="currentColor"/><rect x="17" y="12" width="4" height="7" rx="2" fill="currentColor"/><path d="M18 19a6 6 0 0 1-5 2h-1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span><span>Chat with us</span><i class="chat-widget-status" aria-hidden="true"></i></button>`;

const productLinks = [
  ["All Products", "all"],
  ["Solid Doors & Frames", "doors"],
  ["Timber & Plywood", "timber"],
  ["Furniture & Custom Joinery", "furniture"],
  ["Stairs & Railings", "stairs"],
  ["Hardware & Locks", "hardware"],
  ["Varnishes & Finishes", "varnishes"]
];

const dropdownItems = productLinks.map(([label, category]) =>
  `<a href="products.html?cat=${category}">${label}</a>`
).join("");
const cartControl = document.body.dataset.page === "products"
  ? `<button class="header-cart" type="button" aria-label="Open cart" onclick="toggleCartModal()"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="20" r="1.3" fill="currentColor"/><circle cx="18" cy="20" r="1.3" fill="currentColor"/></svg><span>Cart</span><span id="cart-count">0</span></button>`
  : "";

const header = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="logo" href="index.html" aria-label="Stemash Woodworks home">
        <img class="logo-mark" src="images/stemash-woodworks-mark.svg" alt="">
        <span class="logo-copy"><strong>STEMASH</strong><small>WOODWORKS &amp; HARDWARE</small></span>
      </a>
      <button class="mobile-menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav-panel" aria-label="Open navigation">
        <span></span><span></span>
      </button>
      <nav class="desktop-nav" aria-label="Main navigation">
        <a href="index.html">Home</a>
        <div class="products-menu">
          <button class="products-menu-trigger" type="button" aria-expanded="false">Products <span aria-hidden="true">⌄</span></button>
          <div class="products-dropdown" aria-label="Product categories">${dropdownItems}</div>
        </div>
        <a href="services.html">Services</a>
        <a href="about.html">About</a>
        <a href="contact.html">Contact</a>
      </nav>
      <a class="header-contact" href="tel:+254725555655">+254 725 555 655 <span aria-hidden="true">↗</span></a>
      ${cartControl}
    </div>
    <nav id="mobile-nav-panel" class="mobile-nav-panel" aria-label="Mobile navigation" hidden>
      <a href="index.html">Home</a>
      <button class="mobile-products-toggle" type="button" aria-expanded="false" aria-controls="mobile-product-links">Products <span aria-hidden="true">＋</span></button>
      <div id="mobile-product-links" class="mobile-product-links" hidden>${dropdownItems}</div>
      <a href="services.html">Services</a>
      <a href="about.html">About</a>
      <a href="contact.html">Contact</a>
      <a class="mobile-nav-contact" href="tel:+254725555655">Call +254 725 555 655</a>
    </nav>
  </header>`;

const siteFooter = `
  <footer class="site-footer">
    <a class="footer-brand" href="index.html">STEMASH <span>WOODWORKS &amp; HARDWARE</span></a>
    <a class="footer-location" href="https://maps.app.goo.gl/8viHSCq2YXsC511i7" target="_blank" rel="noopener">Eastern Bypass, next to M Series Hotel · Nairobi, Kenya</a>
    <nav aria-label="Footer navigation">
      <a href="index.html">Home</a>
      <a href="products.html">Products</a>
      <a href="services.html">Services</a>
      <a href="about.html">About</a>
      <a href="contact.html">Contact</a>
    </nav>
    <a class="footer-phone" href="tel:+254725555655">+254 725 555 655</a>
    <button class="footer-chat-button" type="button" aria-controls="chat-window-box" onclick="toggleChatWindow()">Chat with us <span aria-hidden="true">↗</span></button>
    <nav class="footer-social-links" aria-label="Social media">
      <a href="https://instagram.com/madebystemash" target="_blank" rel="noopener" aria-label="Visit Stemash on Instagram">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5"></rect>
          <circle cx="12" cy="12" r="4"></circle>
          <circle class="social-icon-dot" cx="17.6" cy="6.7" r="1"></circle>
        </svg>
      </a>
      <a href="https://tiktok.com/@stemash.woodworks" target="_blank" rel="noopener" aria-label="Visit Stemash on TikTok">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M15.2 3.2h-3.1v11.2a3.1 3.1 0 1 1-2.7-3.1V8.1a6.2 6.2 0 1 0 5.8 6.2V8.8a8.3 8.3 0 0 0 4.3 1.2V6.8a5.2 5.2 0 0 1-4.3-3.6Z"></path>
        </svg>
      </a>
    </nav>
  </footer>`;

document.body.insertAdjacentHTML("afterbegin", header);
document.body.insertAdjacentHTML("beforeend", `${siteFooter}${inquiryDrawers}${chatWidget}`);

if (!sessionStorage.getItem("customerCarePopped")) {
  sessionStorage.setItem("customerCarePopped", "true");
  window.setTimeout(() => {
    const chatWindow = document.getElementById("chat-window-box");
    if (chatWindow && chatWindow.style.display !== "flex") toggleChatWindow();
  }, 3000);
}

const menuToggle = document.querySelector(".mobile-menu-toggle");
const mobilePanel = document.getElementById("mobile-nav-panel");
const productsTrigger = document.querySelector(".products-menu-trigger");
const productsMenu = document.querySelector(".products-menu");
const mobileProductsToggle = document.querySelector(".mobile-products-toggle");
const mobileProductLinks = document.getElementById("mobile-product-links");

const setMobileNavOpen = open => {
  if (!menuToggle || !mobilePanel) return;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  mobilePanel.hidden = !open;
  document.body.classList.toggle("mobile-nav-open", open);
  mobileProductsToggle?.setAttribute("aria-expanded", String(open));
  const mobileProductsIcon = mobileProductsToggle?.querySelector("span");
  if (mobileProductsIcon) mobileProductsIcon.textContent = open ? "−" : "＋";
  if (mobileProductLinks) mobileProductLinks.hidden = !open;
};

menuToggle?.addEventListener("click", () => {
 setMobileNavOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

productsTrigger?.addEventListener("click", () => {
  const isExpanded = productsTrigger.getAttribute("aria-expanded") === "true";
  productsTrigger.setAttribute("aria-expanded", String(!isExpanded));
  productsMenu.classList.toggle("is-open", !isExpanded);
});

mobileProductsToggle?.addEventListener("click", () => {
  const isExpanded = mobileProductsToggle.getAttribute("aria-expanded") === "true";
  mobileProductsToggle.setAttribute("aria-expanded", String(!isExpanded));
  mobileProductsToggle.querySelector("span").textContent = isExpanded ? "＋" : "−";
  mobileProductLinks.hidden = isExpanded;
});

mobilePanel?.addEventListener("click", event => {
  if (event.target.closest("a")) {
    setMobileNavOpen(false);
  }
});

document.addEventListener("click", event => {
  if (productsMenu && !productsMenu.contains(event.target) && productsTrigger?.getAttribute("aria-expanded") === "true") {
    productsTrigger.setAttribute("aria-expanded", "false");
    productsMenu.classList.remove("is-open");
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (productsTrigger?.getAttribute("aria-expanded") === "true") {
      productsTrigger.setAttribute("aria-expanded", "false");
      productsMenu?.classList.remove("is-open");
      productsTrigger.focus();
    }
    if (mobilePanel && !mobilePanel.hidden) {
      setMobileNavOpen(false);
      menuToggle?.focus();
    }
  }
});
