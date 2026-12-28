
export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", {
      status: 405,
    });
  }

  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ success: false, error: "All fields are required" }),
        { status: 400 }
      );
    }

    const webhook = process.env.DISCORD_WEBHOOK_URL;

    if (!webhook) {
      throw new Error("Discord webhook is not configured");
    }

    const response = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        embeds: [
          {
            title: "New Portfolio Contact Message",
            color: 3447003,
            fields: [
              { name: "Name", value: name },
              { name: "Email", value: email },
              { name: "Message", value: message },
            ],
            timestamp: new Date().toISOString(),
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error("Discord webhook failed");
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200 }
    );

  } catch (error) {
    console.error(error);

    return new Response(
      JSON.stringify({ success: false, error: "Message sending failed" }),
      { status: 500 }
    );
  }
};
