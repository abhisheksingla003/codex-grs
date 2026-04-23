// footer.js - shared global footer markup for all pages
(function () {
  'use strict';

  const footerMarkup = `
<footer>
  <div class="footer-grid">
    <div>
      <a href="/index.html" class="nav-logo nav-logo-footer"><img class="nav-logo-img" src="/images/site/logo.png" alt="Goyal Rolling Shutters logo"></a>
      <p class="footer-brand-desc">Custom-built rolling shutters for shops, homes and industrial units - installed with precision, built to last 40+ years across India.</p>
      <div class="footer-socials">
        <a href="https://www.facebook.com/goyalrollingshutters" class="social-btn" aria-label="Facebook"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
        <a href="https://www.instagram.com/goyalrollingshutters" class="social-btn" aria-label="Instagram"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
        <a href="https://wa.me/919971249043?text=Hi%2C%20I%20want%20a%20free%20quote%20for%20rolling%20shutters%20at%20my%20premises." class="social-btn" aria-label="WhatsApp"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg></a>
      </div>
    </div>
    <div>
      <div class="footer-col-title">Products</div>
      <ul class="footer-links">
        <li><a href="/products/aluminium-rolling-shutters.html">Aluminium Shutters</a></li>
        <li><a href="/products/galvalume-rolling-shutters.html">Galvalume Shutters</a></li>
        <li><a href="/products/motorized-rolling-shutters.html">Motorized Shutters</a></li>
        <li><a href="/products/high-speed-doors.html">High Speed Doors</a></li>
        <li><a href="/products/perforated-rolling-shutters.html">Perforated Shutters</a></li>
        <li><a href="/pricing.html">Pricing</a></li>
      </ul>
    </div>
    <div>
      <div class="footer-col-title">Company</div>
      <ul class="footer-links">
        <li><a href="/about.html">About Us</a></li>
        <li><a href="/projects.html">Our Projects</a></li>
        <li><a href="/blog/index.html">Blog</a></li>
        <li><a href="/contact.html">Contact</a></li>
      </ul>
    </div>
    <div>
      <div class="footer-col-title">Contact</div>
      <div class="f-cl f-contact-label">Phone</div>
      <div class="f-cv f-contact-val"><a href="tel:+919971249043">+91 9971249043</a></div>
      <div class="f-cv f-contact-val"><a href="tel:+919654055501">+91 9654055501</a></div>
      <div class="f-cl f-contact-label" style="margin-top:8px">Email</div>
      <div class="f-cv f-contact-val"><a href="mailto:info@goyalrollingshutters.com">info@goyalrollingshutters.com</a></div>
      <div class="f-cl f-contact-label" style="margin-top:8px">Address</div>
      <div class="f-cv f-contact-val" style="line-height:1.5">C780, Shiv Vihar, JJ Colony Hastsal,<br>Uttam Nagar, New Delhi 110059</div>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="footer-copy footer-bottom-text">Copyright 2026 Goyal Rolling Shutters. All rights reserved.</div>
    <div class="footer-legal footer-bottom-links">
      <a href="/privacy.html">Privacy Policy</a>
      <a href="/terms.html">Terms of Service</a>
    </div>
  </div>
</footer>`;

  function injectGlobalFooter() {
    const placeholder = document.getElementById('global-footer');

    if (placeholder) {
      placeholder.outerHTML = footerMarkup;
      return;
    }

    if (!document.querySelector('footer')) {
      document.body.insertAdjacentHTML('beforeend', footerMarkup);
    }
  }

  function initFooterAccordion() {
    if (window.innerWidth > 768) return;
    document.querySelectorAll('.footer-col-title').forEach(title => {
      if (title.dataset.footerAccordionBound === 'true') return;
      const list = title.nextElementSibling;
      if (!list || !list.classList.contains('footer-links')) return;
      list.style.maxHeight = '0';
      list.style.overflow = 'hidden';
      list.style.transition = 'max-height .3s ease';
      title.dataset.footerAccordionBound = 'true';
      title.addEventListener('click', () => {
        const open = title.classList.toggle('open');
        list.style.maxHeight = open ? list.scrollHeight + 'px' : '0';
      });
    });
  }

  function renderGlobalFooter() {
    injectGlobalFooter();
    initFooterAccordion();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderGlobalFooter);
  } else {
    renderGlobalFooter();
  }
})();
