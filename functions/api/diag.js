// TEMPORARY diagnostic endpoint. Delete once the contact function is verified.
// GET /api/diag — reports which env vars the Pages Functions runtime can see
// and whether an outbound fetch to api.resend.com works from inside the worker.

export async function onRequestGet() {
  let resendFetch = 'not_run';
  try {
    const r = await fetch('https://api.resend.com/domains', {
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}` },
    });
    resendFetch = `http_${r.status}`;
  } catch (error) {
    resendFetch = `throw: ${error?.message || String(error)}`;
  }

  return new Response(
    JSON.stringify({
      envKeys: Object.keys(env || {}),
      hasResendKey: !!env.RESEND_API_KEY,
      contactTo: env.CONTACT_TO || null,
      nodeVersion: env.NODE_VERSION || null,
      resendFetch,
    }),
    { headers: { 'content-type': 'application/json' } },
  );
}