exports.handler = async (event) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json"
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method not allowed" })
    };
  }

  try {
    const data = JSON.parse(event.body || "{}");
    const topic = (data.topic || "").trim();
    const category = data.category || "General";
    const type = data.type || "YouTube Shorts";

    if (!topic) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ success: false, error: "Topic is required" })
      };
    }

    const titles = [
      `Amazing ${topic} | Must Watch!`,
      `Learn About ${topic} Today`,
      `${topic} - Everything You Need to Know`,
      `Best ${topic} Video for You`,
      `Discover the Beauty of ${topic}`
    ];

    const description =
      `Welcome to AI MAX!\n\nIn this ${type}, we explore ${topic}.\n\nCategory: ${category}\n\nWatch, learn and share this video!\n\nSubscribe for more amazing content!`;

    const hashtags = [
      "#YouTube",
      "#Shorts",
      "#AI",
      `#${topic.replace(/\s+/g, "")}`,
      `#${category.replace(/\s+/g, "")}`,
      "#ContentCreator",
      "#YouTubeVideos"
    ];

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        topic,
        titles,
        description,
        hashtags
      })
    };
  } catch (error) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ success: false, error: "Invalid request" })
    };
  }
};