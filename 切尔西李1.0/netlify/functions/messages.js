import { getStore } from "@netlify/blobs";

export default async function handler(event) {
  const store = getStore("msg-store");
  const KEY = "message-list";

  if (event.httpMethod === "GET") {
    const list = await store.get(KEY, { type: "json" }) || [];
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: 200, data: list })
    };
  }

  if (event.httpMethod === "POST") {
    const { nickname, content } = JSON.parse(event.body || "{}");
    if (!nickname || !content) {
      return {
        statusCode: 400,
        body: JSON.stringify({ code: 400, msg: "昵称和内容不能为空" })
      };
    }
    let list = await store.get(KEY, { type: "json" }) || [];
    const newMsg = {
      id: Date.now(),
      nickname,
      content,
      time: new Date().toLocaleString()
    };
    list.unshift(newMsg);
    await store.set(KEY, list, { type: "json" });
    return {
      statusCode: 200,
      body: JSON.stringify({ code: 200, msg: "留言成功" })
    };
  }
  return { statusCode: 405, body: "Method Not Allowed" };
}