const TRACKDRIVE_ENDPOINT = "https://chair-21-media.trackdrive.com/api/v1/inbound_webhooks/ping/check_for_for_buyer_availability_on_medicare";
const TRACKDRIVE_NUMBER = "8445113647";
const TRAFFIC_SOURCE_ID = "1055";

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }

  try {
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const firstName = String(body.first_name || "").trim();
    const lastName = String(body.last_name || "").trim();
    const digits = String(body.caller_id || "").replace(/\\D/g, "");
    const callerNumber = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;

    if (!firstName || !lastName) {
      return res.status(400).json({ ok: false, error: "First name and last name are required." });
    }
    if (!/^\\d{10}$/.test(callerNumber)) {
      return res.status(400).json({ ok: false, error: "Enter a valid 10-digit US caller ID." });
    }

    const payload = {
      trackdrive_number: TRACKDRIVE_NUMBER,
      traffic_source_id: TRAFFIC_SOURCE_ID,
      caller_id: "1" + callerNumber,
      first_name: firstName,
      last_name: lastName
    };

    const upstream = await fetch(TRACKDRIVE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000)
    });
    const raw = await upstream.text();
    let trackdriveResponse;
    try { trackdriveResponse = raw ? JSON.parse(raw) : {}; }
    catch { trackdriveResponse = { rawResponse: raw }; }

    return res.status(upstream.ok ? 200 : upstream.status).json({
      ok: upstream.ok,
      httpStatus: upstream.status,
      trackdriveResponse
    });
  } catch (error) {
    return res.status(502).json({
      ok: false,
      error: "Could not complete the TrackDrive request.",
      detail: error.name === "TimeoutError" ? "TrackDrive request timed out." : error.message
    });
  }
};
