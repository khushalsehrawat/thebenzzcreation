/* Fingerprint device identification (JS Agent v4, loaded from the CDN). */
(() => {
  const { apiKey, region } = document.currentScript.dataset;
  const agent = import(`https://fpjscdn.net/v4/${encodeURIComponent(apiKey)}`).then(
    (Fingerprint) => Fingerprint.start({ region }),
  );
  // Ad blockers and offline visitors must not affect the page.
  agent.catch(() => console.warn("Fingerprint failed to load."));

  // Each get() is a billable event: identify once, when someone starts an enquiry.
  let identification;
  document.addEventListener("focusin", (event) => {
    if (identification || !event.target.closest?.('#f, form[action="/contact"]')) return;
    identification = agent
      .then((fp) => fp.get())
      .then(({ visitor_id, event_id }) => {
        console.log("Fingerprint visitor_id:", visitor_id, "event_id:", event_id);
        return fetch("/api/fingerprint", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ event_id }),
        })
          .then((response) => response.json())
          .then(({ verified }) => console.log("Fingerprint server verified:", verified));
      })
      .catch((error) => {
        identification = undefined;
        console.warn("Fingerprint identification failed:", error.code || error.message);
      });
  });
})();
