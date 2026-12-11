// TEMPORARY diagnostic endpoint. Delete once the contact function is verified.
// GET /api/diag — reports which env vars the Pages Functions runtime can see
// and whether an outbound fetch to api.resend.com works from inside the worker.

export async function onRequestGet({ env: runtimeEnv }) {
  const envVars = runtimeEnv ?? {};
  let resendFetch = 'not_run';
  try {
    const r = await fetch('https://api.resend.com/domains', {
      headers: { Authorization: `Bearer ${envVars.RESEND_API_KEY}` },
    });
    const body = await r.json().catch(() => ({}));
    const domains = (body.data || []).map((d) => `${d.name}:${d.status}`);
    resendFetch = `http_${r.status} domains=[${domains.join(',')}]`;
  } catch (error) {
    resendFetch = `throw: ${error?.message || String(error)}`;
  }

  return new Response(
    JSON.stringify({
      envKeys: Object.keys(envVars),
      hasResendKey: !!envVars.RESEND_API_KEY,
      contactTo: envVars.CONTACT_TO || null,
      nodeVersion: envVars.NODE_VERSION || null,
      resendFetch,
    }),
    { headers: { 'content-type': 'application/json' } },
  );
}