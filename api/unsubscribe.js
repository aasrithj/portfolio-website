const ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function buildPage({ heading, message, action = "" }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex">
  <meta name="referrer" content="no-referrer">
  <title>${heading} | Aasrith Jangala</title>
  <link rel="icon" href="/images/logo.png" type="image/png">
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;700&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { display: flex; justify-content: center; align-items: center; min-height: 100vh; padding: 1.5rem; font-family: 'Outfit', sans-serif; background-color: #73B4EA; }
    main { width: 100%; max-width: 30rem; padding: 2.5rem 2rem; text-align: center; background-color: #ffffff; border-radius: 1.25rem; }
    img { width: 7.5rem; height: auto; margin-bottom: 1.25rem; }
    h1 { margin-bottom: 0.75rem; font-size: 1.8rem; color: #1d4f7c; }
    p { margin-bottom: 1.5rem; font-size: 1.1rem; line-height: 1.5; color: #404040; }
    button { padding: 0.8rem 1.4rem; font: inherit; font-weight: 700; color: #262626; background-color: #ffdc35; border: none; border-radius: 0.6rem; cursor: pointer; transition: all 0.3s ease; }
    button:hover { transform: scale(1.02); background-color: #f0cc03; }
    button:active { transform: scale(0.99); }
    a { color: #1d4f7c; font-weight: 700; }
  </style>
</head>
<body>
  <main>
    <img src="/images/email/sitting.png" alt="" width="240" height="332">
    <h1>${heading}</h1>
    <p>${message}</p>
    ${action || '<a href="/">Back to my website</a>'}
  </main>
</body>
</html>`;
}

export default async function handler(req, res) {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).send(buildPage({ heading: "Something went wrong", message: "That request isn&rsquo;t supported." }));
  }

  const id = String(req.query.id || "");

  if (!ID_PATTERN.test(id)) {
    return res.status(400).send(buildPage({
      heading: "This link doesn&rsquo;t work",
      message: "Please use the unsubscribe link from your email, or reply to the email and I&rsquo;ll remove you myself.",
    }));
  }

  if (req.method === "GET") {
    return res.status(200).send(buildPage({
      heading: "Unsubscribe?",
      message: "You&rsquo;ll stop getting my newsletter. You can sign up again anytime.",
      action: `<form method="post" action="/api/unsubscribe?id=${id}"><button type="submit">Yes, unsubscribe me</button></form>`,
    }));
  }

  const response = await fetch(`https://api.resend.com/contacts/${id}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ unsubscribed: true }),
  });

  if (!response.ok) {
    console.error("Resend could not unsubscribe the contact:", response.status, await response.text());
    return res.status(502).send(buildPage({
      heading: "Something went wrong",
      message: "I couldn&rsquo;t unsubscribe you just now. Please try again, or reply to the email and I&rsquo;ll remove you myself.",
    }));
  }

  return res.status(200).send(buildPage({
    heading: "You&rsquo;re unsubscribed",
    message: "You won&rsquo;t get any more newsletters from me. Thanks for reading!",
  }));
}
