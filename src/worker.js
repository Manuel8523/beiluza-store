const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Accept"
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: JSON_HEADERS
  });
}

function firstText(...values) {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return "";
}

async function fetchPlayerData(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: { "Accept": "application/json" },
      signal: controller.signal
    });

    if (!response.ok) return { ok: false, data: null };

    const data = await response.json().catch(() => null);
    return { ok: true, data };
  } catch {
    return { ok: false, data: null };
  } finally {
    clearTimeout(timeout);
  }
}

async function handlePlayerLookup(request) {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: JSON_HEADERS });
  }

  if (request.method !== "GET") {
    return jsonResponse({ error: "Método no permitido." }, 405);
  }

  const requestUrl = new URL(request.url);
  const uid = (requestUrl.searchParams.get("uid") || "").trim();

  if (!/^[0-9]{5,20}$/.test(uid)) {
    return jsonResponse({
      error: "UID inválido. Ingresa entre 5 y 20 dígitos."
    }, 400);
  }

  // Primero se consultan los endpoints de detección automática.
  // /get con region=SAC queda como respaldo para cuentas de Sudamérica.
  const endpoints = [
    `https://api2.nftoken.info/checkbanned?id=${encodeURIComponent(uid)}`,
    `https://api2.nftoken.info/player-info?uid=${encodeURIComponent(uid)}`,
    `https://api2.nftoken.info/get?uid=${encodeURIComponent(uid)}&region=SAC`
  ];

  let upstreamResponded = false;

  for (const endpoint of endpoints) {
    const result = await fetchPlayerData(endpoint);
    if (!result.ok || !result.data || typeof result.data !== "object") continue;

    upstreamResponded = true;
    const data = result.data;
    const nested = data.data && typeof data.data === "object" ? data.data : {};

    const nickname = firstText(
      data.nickname,
      data.AccountInfo?.AccountName,
      data.basicInfo?.nickname,
      data.accountInfo?.nickname,
      nested.nickname,
      nested.AccountInfo?.AccountName,
      nested.basicInfo?.nickname,
      data.player?.nickname,
      data.account?.nickname
    );

    if (!nickname) continue;

    const region = firstText(
      data.region,
      data.AccountInfo?.AccountRegion,
      data.basicInfo?.region,
      data.accountInfo?.region,
      nested.region,
      nested.AccountInfo?.AccountRegion,
      nested.basicInfo?.region
    ) || "SAC";

    return jsonResponse({ uid, nickname, region });
  }

  if (upstreamResponded) {
    return jsonResponse({
      error: "No se encontró un perfil con ese UID. Revisa los dígitos e inténtalo nuevamente. También puedes escribir tu nickname manualmente y confirmarlo por WhatsApp."
    }, 404);
  }

  return jsonResponse({
    error: "El servicio de consulta de Free Fire no respondió. Inténtalo más tarde o escribe tu nickname manualmente y confírmalo por WhatsApp."
  }, 503);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Ruta nueva para Cloudflare y ruta antigua por compatibilidad.
    if (
      url.pathname === "/api/player" ||
      url.pathname === "/.netlify/functions/player"
    ) {
      return handlePlayerLookup(request);
    }

    return env.ASSETS.fetch(request);
  }
};
