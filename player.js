
const API_BASE = "https://siambhau69.eu.cc";
const REGION = "SAC";

const headers = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS"
};

function response(statusCode, data) {
  return {
    statusCode,
    headers,
    body: JSON.stringify(data)
  };
}

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers,
      body: ""
    };
  }

  if (event.httpMethod !== "GET") {
    return response(405, {
      error: "Método no permitido."
    });
  }

  const uid = String(
    event.queryStringParameters?.uid || ""
  ).trim();

  if (!/^[0-9]{5,20}$/.test(uid)) {
    return response(400, {
      error: "Ingresa un UID válido."
    });
  }

  const apiKey = process.env.SIAMBHAU_API_KEY;

  if (!apiKey) {
    return response(500, {
      error: "No se encontró la clave API en Netlify."
    });
  }

  const url = new URL(
    "/freefireinfo/bhau",
    API_BASE
  );

  url.searchParams.set("uid", uid);
  url.searchParams.set("region", REGION);
  url.searchParams.set("key", apiKey);

  const controller = new AbortController();

  const timeout = setTimeout(
    () => controller.abort(),
    15000
  );

  try {
    const upstream = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "Accept": "application/json"
      },
      signal: controller.signal
    });

    const data = await upstream.json().catch(() => null);

    if (!upstream.ok) {
      console.error("SiamBhau HTTP status:", upstream.status);

      return response(502, {
        error: "El proveedor rechazó la consulta.",
        providerStatus: upstream.status
      });
    }

    const nickname = data?.basicInfo?.nickname;

    if (
      typeof nickname !== "string" ||
      !nickname.trim()
    ) {
      console.error(
        "Respuesta sin nickname:",
        data?.code || "UNKNOWN"
      );

      return response(404, {
        error: data?.error ||
          "No se encontró el jugador en la región SAC."
      });
    }

    return response(200, {
      uid: String(data.basicInfo.accountId || uid),
      nickname: nickname.trim(),
      region: data.basicInfo.region || REGION
    });

  } catch (error) {
    console.error("SiamBhau error:", error.message);

    return response(502, {
      error: error.name === "AbortError"
        ? "La consulta tardó demasiado."
        : "No se pudo conectar con el proveedor."
    });

  } finally {
    clearTimeout(timeout);
  }
};
