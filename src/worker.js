const API_BASE = "http://siambhau69.eu.cc";
const API_PATH = "/freefireinfo/bhau";
const REGION = "SAC";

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

function getNickname(data) {
  const basicInfo = data?.basicInfo || data?.basic_info || {};
  const accountInfo = data?.accountInfo || data?.account_info || {};
  const nested = data?.data && typeof data.data === "object" ? data.data : {};
  const nestedBasic = nested.basicInfo || nested.basic_info || {};

  const values = [
    basicInfo.nickname,
    accountInfo.nickname,
    nestedBasic.nickname,
    nested.nickname,
    data?.nickname,
    data?.AccountInfo?.AccountName
  ];

  return values.find(value => typeof value === "string" && value.trim())?.trim() || "";
}

async function lookupPlayer(uid, apiKey) {
  const url = new URL(API_PATH, API_BASE);
  url.searchParams.set("uid", uid);
  url.searchParams.set("region", REGION);
  url.searchParams.set("key", apiKey);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const upstream = await fetch(url.toString(), {
      method: "GET",
      headers: { "Accept": "application/json" },
      signal: controller.signal
    });

    const data = await upstream.json().catch(() => null);

    if (!upstream.ok) {
      if (upstream.status === 403) {
        return {
          ok: false,
          status: 502,
          error: "La API rechazó la clave. Revisa el secreto SIAMBHAU_API_KEY en Cloudflare y que tu clave tenga acceso a Free Fire Info."
        };
      }

      if (upstream.status === 404 || upstream.status === 400) {
        return {
          ok: false,
          status: 404,
          error: data?.error || "No se encontró el jugador en la región SAC. Revisa el UID."
        };
      }

      return {
        ok: false,
        status: 502,
        error: data?.error || "El servicio de consulta no pudo completar la solicitud."
      };
    }

    const nickname = getNickname(data);
    if (!nickname) {
      return {
        ok: false,
        status: 404,
        error: data?.error || "La API respondió, pero no devolvió un nickname para ese UID."
      };
    }

    const basicInfo = data?.basicInfo || data?.basic_info || {};
    return {
      ok: true,
      result: {
        uid: String(basicInfo.accountId || basicInfo.accountID || uid),
        nickname,
        region: basicInfo.region || data?.region || REGION
      }
    };
  } catch (error) {
    return {
      ok: false,
      status: 502,
      error: error?.name === "AbortError"
        ? "La consulta tardó demasiado. Inténtalo nuevamente."
        : "No se pudo conectar con SiamBhau. Inténtalo más tarde o escribe tu nickname manualmente."
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function handlePlayerLookup(request, env) {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: JSON_HEADERS });
  }

  if (request.method !== "GET") {
    return jsonResponse({ error: "Método no permitido." }, 405);
  }

  const url = new URL(request.url);
  const uid = (url.searchParams.get("uid") || "").trim();

  if (!/^[0-9]{5,20}$/.test(uid)) {
    return jsonResponse({
      error: "UID inválido. Ingresa entre 5 y 20 dígitos."
    }, 400);
  }

  const apiKey = env.SIAMBHAU_API_KEY;
  if (!apiKey || !String(apiKey).trim()) {
    return jsonResponse({
      error: "Falta configurar el secreto SIAMBHAU_API_KEY en Cloudflare."
    }, 500);
  }

  const lookup = await lookupPlayer(uid, String(apiKey).trim());
  if (!lookup.ok) {
    return jsonResponse({ error: lookup.error }, lookup.status);
  }

  return jsonResponse(lookup.result, 200);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (
      url.pathname === "/api/player" ||
      url.pathname === "/.netlify/functions/player"
    ) {
      return handlePlayerLookup(request, env);
    }

    return env.ASSETS.fetch(request);
  }
};
