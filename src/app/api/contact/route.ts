const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  message?: string;
  email?: string;
  nickname?: string;
}

/**
 * Contact form API route - validates input, blocks spam, and sends email via Resend or Formspree.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as ContactPayload | null;
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const nickname = typeof body?.nickname === "string" ? body.nickname.trim() : "";

  // Spam honeypot protection: if hidden field is filled, silently return ok
  if (nickname) {
    console.warn("Honeypot field filled. Bot submission ignored.");
    return Response.json({ ok: true });
  }

  // Validate message length (3-5000 chars)
  if (message.length < 3 || message.length > 5000) {
    return Response.json({ ok: false, error: "Add a few words first (max 5,000 chars)." }, { status: 400 });
  }

  // Validate email if provided (optional)
  if (email && (!EMAIL.test(email) || email.length > 254)) {
    return Response.json({ ok: false, error: "That email doesn't look quite right." }, { status: 400 });
  }

  const resendKey = process.env.RESEND_API_KEY;
  const contactToEmail = process.env.CONTACT_TO_EMAIL ?? "inform.devsharma@gmail.com";
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || "Dev Portfolio <onboarding@resend.dev>";
  // onboarding@resend.dev only delivers to the account owner, so auto-replies need a verified domain.
  const hasCustomDomain = Boolean(process.env.CONTACT_FROM_EMAIL?.trim());

  // Option 1: Try Resend if key is configured
  if (resendKey) {
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(resendKey);

      // Resend v3+ resolves with { data, error } instead of throwing on API errors.
      const { error } = await resend.emails.send({
        from: fromEmail,
        to: contactToEmail,
        ...(email ? { replyTo: email } : {}),
        subject: `New message from ${email || "anonymous"}`,
        text: `Message: ${message}\n\nEmail: ${email || "not provided"}`,
      });
      if (error) throw new Error(`Resend rejected the notification email: ${error.message}`);

      if (email && hasCustomDomain) {
        const { error: replyError } = await resend.emails.send({
          from: fromEmail,
          to: email,
          subject: "Thanks for reaching out",
          text: `Thanks for your message! I've received it and will get back to you soon.\n\nYour message:\n${message}`,
        });
        if (replyError) console.error("Resend auto-reply error:", replyError);
      }

      return Response.json({ ok: true });
    } catch (error) {
      console.error("Resend error:", error);
      // Fallback to Formspree if configured on Resend failure
      if (formspreeEndpoint) {
        return handleFormspree(formspreeEndpoint, message, email);
      }
      return Response.json({ ok: false, error: "Could not send email via Resend." }, { status: 500 });
    }
  }

  // Option 2: Fallback to Formspree if endpoint is configured
  if (formspreeEndpoint) {
    return handleFormspree(formspreeEndpoint, message, email);
  }

  // Option 3: Return detailed missing configuration error
  console.warn("Contact form submitted but neither RESEND_API_KEY nor FORMSPREE_ENDPOINT are configured.");
  return Response.json({
    ok: false,
    error: "Contact configuration is missing on the server. Please copy the email below instead."
  }, { status: 500 });
}

async function handleFormspree(endpoint: string, message: string, email: string) {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email: email || "anonymous@devsharma.studio",
        message,
      }),
    });

    if (res.ok) {
      return Response.json({ ok: true });
    }

    const errText = await res.text();
    console.error("Formspree error response:", errText);
    return Response.json({ ok: false, error: "Could not send message via Formspree." }, { status: 502 });
  } catch (error) {
    console.error("Formspree fallback error:", error);
    return Response.json({ ok: false, error: "Something went wrong while sending." }, { status: 500 });
  }
}
