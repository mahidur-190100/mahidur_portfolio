export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return Response.json(
        { success: false, error: "All fields are required" },
        { status: 400 }
      );
    }

    const webhook = process.env.DISCORD_WEBHOOK_URL;

    if (!webhook) {
      throw new Error("Discord webhook is not configured");
    }

    const response = await fetch(webhook.trim(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        embeds: [
          {
            title: "New Portfolio Contact Message",
            color: 3447003,
            fields: [
              { name: "Name", value: String(name).slice(0, 1024) },
              { name: "Email", value: String(email).slice(0, 1024) },
            ],
            description: String(message).slice(0, 4000),
            timestamp: new Date().toISOString(),
          },
        ],
      }),
    });

    if (!response.ok) {
      const details = await response.text();
      throw new Error(`Discord webhook failed: ${response.status} ${details}`);
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error(error);

    return Response.json(
      { success: false, error: "Message sending failed" },
      { status: 500 }
    );
  }
};