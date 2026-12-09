exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": "*"
  };

  if (event.httpMethod !== "GET") {
    return { statusCode: 405, headers, body: JSON.stringify({ error: "Método no permitido." }) };
  }

  const uid = (event.queryStringParameters && event.queryStringParameters.uid || "").trim();
  if (!/^[0-9]{5,20}$/.test(uid)) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: "UID inválido. Ingresa entre 5 y 20 dígitos." }) };
  }

  const endpoints = [
    `https://api2.nftoken.info/checkbanned?id=${encodeURIComponent(uid)}`,
    `https://api2.nftoken.info/player-info?uid=${encodeURIComponent(uid)}`
  ];

  for (const url of endpoints) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 9000);
      const upstream = await fetch(url, {
        method: "GET",
        headers: { "Accept": "application/json", "User-Agent": "BeiluzaStore/1.0" },
        signal: controller.signal
      });
      clearTimeout(timeout);
      if (!upstream.ok) continue;
      const data = await upstream.json();
      const nickname = data.nickname || data.AccountInfo?.AccountName || data.basicInfo?.nickname || data.accountInfo?.nickname;
      if (typeof nickname === "string" && nickname.trim()) {
        const region = data.region || data.AccountInfo?.AccountRegion || data.basicInfo?.region || "";
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ uid, nickname: nickname.trim(), region })
        };
      }
    } catch (_) {
      // Try the next endpoint; never return upstream internals to the browser.
    }
  }

  return {
    statusCode: 404,
    headers,
    body: JSON.stringify({
      error: "No se pudo encontrar el nickname. El servicio gratuito puede estar temporalmente fuera de línea o no reconocer esta región. Puedes escribir tu nickname manualmente."
    })
  };
};
