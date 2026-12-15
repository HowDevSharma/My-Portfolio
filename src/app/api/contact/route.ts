const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact form API route - validates input and sends email via Resend.
 * Uses dynamic import for Resend to avoid Next.js compilation issues.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { message?: unknown; email?: unknown } | null;
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";

  // Validate message length (3-5000 chars)
  if (message.length < 3 || message.length > 5000) {
    return Response.json({ ok: false, error: "Add a few words first (max 5,000 chars)." }, { status: 400 });
  }

  // Validate email if provided (optional)
  if (email && (!EMAIL.test(email) || email.length > 254)) {
    return Response.json({ ok: false, error: "That email doesn't look quite right." }, { status: 400 });
  }

  try {
    // Import Resend dynamically at runtime
    const { Resend } = await import('resend');
    const resend = new Resend(process.env.RESEND_API_KEY);

    // Send notification to portfolio owner
    await resend.emails.send({
      from: 'contact@devsharma.studio',
      to: 'inform.devsharma@gmail.com',
      subject: `New message from ${email || 'anonymous'}`,
      text: `Message: ${message}\n\nEmail: ${email || 'not provided'}`,
    });

    // Send confirmation email to sender if email provided
    if (email) {
      await resend.emails.send({
        from: 'contact@devsharma.studio',
        to: email,
        subject: 'Thanks for reaching out',
        text: `Thanks for your message! I'll get back to you soon.\n\nMessage: ${message}`,
      });
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return Response.json({ ok: false, error: "Something went wrong. Please try again." }, { status: 500 });
  }
}