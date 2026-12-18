/** Optionally forwards form submissions to a JSON webhook (Zapier, Make, Apps Script…). Never throws. */
export async function forwardToWebhook(form, fields) {
  const url = process.env.FORM_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ form, submittedAt: new Date().toISOString(), ...fields }),
      signal: AbortSignal.timeout(5000),
    });
  } catch (err) {
    console.warn("Form webhook failed:", err.message);
  }
}
