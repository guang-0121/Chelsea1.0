import { getStore } from "@netlify/blobs";

export default async function handler(event) {
  const store = getStore("visit-store");
  const KEY = "visit-data";
  const clientIp = event.headers["x-nf-client-connection-ip"] || "未知IP";

  let data = await store.get(KEY, { type: "json" }) || {
    total: 0,
    ipList: [],
    online: 1
  };

  data.total += 1;
  if (!data.ipList.includes(clientIp)) {
    data.ipList.push(clientIp);
  }
  data.online = 1;
  await store.set(KEY, data, { type: "json" });

  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      code: 200,
      totalVisit: data.total,
      ipCount: data.ipList.length,
      online: data.online,
      currentIp: clientIp
    })
  };
}