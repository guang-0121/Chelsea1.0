import { getStore } from "@netlify/blobs";

export default async function handler(event) {
  const store = getStore("music-store");
  const KEY = "playlist-data";

  if (event.httpMethod === "GET") {
    const list = await store.get(KEY, { type: "json" }) || [];
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: 200, data: list })
    };
  }

  if (event.httpMethod === "POST") {
    const { name, singer, src } = JSON.parse(event.body || "{}");
    if (!name) {
      return { statusCode: 400, body: JSON.stringify({ code: 400, msg: "歌曲名不能为空" }) };
    }
    let list = await store.get(KEY, { type: "json" }) || [];
    list.push({ id: Date.now(), name, singer, src });
    await store.set(KEY, list, { type: "json" });
    return { statusCode: 200, body: JSON.stringify({ code: 200, msg: "添加成功" }) };
  }

  if (event.httpMethod === "DELETE") {
    const id = Number(event.queryStringParameters.id);
    let list = await store.get(KEY, { type: "json" }) || [];
    list = list.filter(item => item.id !== id);
    await store.set(KEY, list, { type: "json" });
    return { statusCode: 200, body: JSON.stringify({ code: 200, msg: "删除成功" }) };
  }
  return { statusCode: 405, body: "Method Not Allowed" };
}