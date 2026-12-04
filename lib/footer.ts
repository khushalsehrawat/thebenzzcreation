import { site } from "../src/lib/site";

const escape = (value: string) => value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!);

/** Shared by the homepage and every content page. */
export function renderFooter() {
  return `<footer class="site-footer"><div class="wrap">
    <div class="footer-main">
      <div class="footer-brand">
        <a class="logo" href="/"><i aria-hidden="true">B</i>${escape(site.name)}</a>
        <p>Thoughtful design.<br>Software built around you.</p>
        <p class="footer-location">${escape(site.location)}. Working worldwide.</p>
      </div>
      <nav class="footer-group" aria-label="Explore"><h2>Explore</h2><a href="/services">Services</a><a href="/work">Our work</a><a href="/about">About us</a><a href="/pricing">Pricing</a></nav>
      <nav class="footer-group" aria-label="Resources"><h2>Resources</h2><a href="/blog">Blog &amp; guides</a><a href="/faq">FAQs</a><a href="/global-services">Working internationally</a><a href="/feed.xml">RSS feed</a></nav>
      <div class="footer-group footer-contact"><h2>Have a project in mind?</h2><a class="footer-start" href="/contact">Let&rsquo;s talk.</a><a href="mailto:${escape(site.email)}">${escape(site.email)}</a><a href="tel:${escape(site.telephone)}">${escape(site.telephone.replace(/^\+91/, "+91 "))}</a>${site.bookingUrl ? `<a href="${escape(site.bookingUrl)}">Book a project discussion</a>` : ""}<nav class="footer-social" aria-label="Social profiles">${site.socialLinks.map((link) => `<a href="${escape(link.url)}" target="_blank" rel="me noopener noreferrer">${escape(link.label)}</a>`).join("")}<a href="https://wa.me/${site.telephone.replace(/\D/g, "")}" target="_blank" rel="noopener noreferrer">WhatsApp</a></nav></div>
    </div>
    <div class="footer-bottom"><p>&copy; ${new Date().getFullYear()} ${escape(site.name)}</p><nav aria-label="Legal and preferences"><a href="/privacy">Privacy</a><a href="/terms">Terms</a><button type="button" class="analytics-settings" data-analytics-settings hidden>Analytics settings</button></nav></div>
  </div></footer>`;
}
