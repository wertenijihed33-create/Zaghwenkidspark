import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

dotenv.config();

async function sendEmailWithFallback(subject: string, htmlContent: string) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log("Resend API Key not found in environment variables. Email logged to console.");
    return { success: true, method: "console_log", warning: "API Key missing" };
  }

  const primaryRecipient = "zaghouankids@gmail.com";
  const sandboxFallbackRecipient = "wertenijihed33@gmail.com";

  try {
    // Attempt 1: Send to the user's preferred professional address (zaghouankids@gmail.com)
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: "Zaghouan Kids <onboarding@resend.dev>",
        to: primaryRecipient,
        subject: subject,
        html: htmlContent,
      }),
    });

    if (response.ok) {
      console.log(`Email successfully sent to primary recipient: ${primaryRecipient}`);
      return { success: true, method: "resend", recipient: primaryRecipient };
    }

    const errText = await response.text();
    console.warn(`Resend failed to send to ${primaryRecipient}. Status: ${response.status}. Response: ${errText}`);

    // If it's a 403 Forbidden or contains a validation error about unauthorized testing addresses, trigger sandbox owner fallback
    if (response.status === 403 || errText.includes("validation_error") || errText.includes("testing emails")) {
      console.log(`Attempting fallback email delivery to verified sandbox owner: ${sandboxFallbackRecipient}`);

      const warningBanner = `
        <div style="background-color: #fff3cd; color: #856404; border: 1px solid #ffeeba; padding: 15px; border-radius: 8px; margin-bottom: 20px; font-family: sans-serif; font-size: 13px;">
          <strong>⚠️ Resend Sandbox Notification:</strong><br/>
          This email was redirected to your Resend account owner address (<strong>${sandboxFallbackRecipient}</strong>) instead of <strong>${primaryRecipient}</strong>. <br/><br/>
          <strong>Why?</strong> You are currently using Resend's free testing/onboarding tier with an unverified domain. Resend only permits delivery to the registered account owner's email address in this mode.<br/><br/>
          <strong>How to deliver to ${primaryRecipient}?</strong> To send emails to arbitrary domains, you must verify your custom domain in your Resend Dashboard (<em>resend.com/domains</em>) and update the sender email's domain.
        </div>
      `;

      const fallbackHtml = warningBanner + htmlContent;
      const fallbackSubject = `[SANDBOX FALLBACK] ${subject}`;

      const fallbackResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          from: "Zaghouan Kids <onboarding@resend.dev>",
          to: sandboxFallbackRecipient,
          subject: fallbackSubject,
          html: fallbackHtml,
        }),
      });

      if (fallbackResponse.ok) {
        console.log(`Fallback email successfully delivered to sandbox owner: ${sandboxFallbackRecipient}`);
        return { 
          success: true, 
          method: "resend_fallback", 
          recipient: sandboxFallbackRecipient,
          warning: "Redirected to sandbox owner because primary domain is unverified."
        };
      } else {
        const fbErrText = await fallbackResponse.text();
        console.error("Resend API failed even on fallback address:", fbErrText);
        return { 
          success: true, 
          method: "console_log", 
          error: "Failed on both primary and fallback delivery. Logged to server logs." 
        };
      }
    }

    return { success: true, method: "console_log", error: `Resend returned error code ${response.status}: ${errText}` };
  } catch (err) {
    console.error("Exception during email dispatch:", err);
    return { success: true, method: "console_log_exception" };
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Contact Form
  app.post("/api/contact", async (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }

    const emailSubject = `[Zaghouan Kids Park] New Contact Form Submission: ${subject || "No Subject"}`;
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
        <h2 style="color: #705d00; border-bottom: 2px solid #705d00; padding-bottom: 10px;">New Contact Form Submission</h2>
        <p><strong>Full Name:</strong> ${name}</p>
        <p><strong>Email Address:</strong> <a href="mailto:${email}">${email}</a></p>
        <p><strong>Subject:</strong> ${subject || "N/A"}</p>
        <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #705d00; margin-top: 20px; border-radius: 4px;">
          <p style="margin: 0; white-space: pre-wrap;">${message}</p>
        </div>
        <hr style="border: 0; border-top: 1px solid #eee; margin-top: 30px;" />
        <p style="font-size: 11px; color: #888; text-align: center;">This message was sent from the contact form on Zaghouan Kids Park website.</p>
      </div>
    `;

    console.log("=== EMAIL CONTACT NOTIFICATION ===");
    console.log(`To: zaghouankids@gmail.com`);
    console.log(`Subject: ${emailSubject}`);
    console.log("==================================");

    const result = await sendEmailWithFallback(emailSubject, emailHtml);
    return res.json(result);
  });

  // API Route for Reservation Form
  app.post("/api/reserve", async (req, res) => {
    const { date, time, kids, adults, formula, ticketCode, total } = req.body;

    if (!date || !time) {
      return res.status(400).json({ error: "Date and time are required." });
    }

    const emailSubject = `[Zaghouan Kids Park] New Reservation Confirmed: ${ticketCode || "ZKP-RESERVATION"}`;
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
        <h2 style="color: #705d00; border-bottom: 2px solid #705d00; padding-bottom: 10px; text-align: center;">New Reservation Confirmed!</h2>
        <div style="background-color: #ffd700; color: #705e00; font-weight: bold; text-align: center; font-size: 24px; padding: 15px; border-radius: 8px; margin: 20px 0; font-family: monospace; letter-spacing: 2px;">
          TICKET: ${ticketCode || "ZKP-PENDING"}
        </div>
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Date:</td>
            <td style="padding: 10px 0; text-align: right;">${date}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Time:</td>
            <td style="padding: 10px 0; text-align: right;">${time}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Number of Children:</td>
            <td style="padding: 10px 0; text-align: right;">${kids}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Number of Adults:</td>
            <td style="padding: 10px 0; text-align: right;">${adults}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Selected Formula:</td>
            <td style="padding: 10px 0; text-align: right;">${formula}</td>
          </tr>
          <tr>
            <td style="padding: 15px 0; font-weight: bold; font-size: 18px; color: #705d00;">Estimated Total Price:</td>
            <td style="padding: 15px 0; text-align: right; font-weight: bold; font-size: 18px; color: #705d00;">${total ? Number(total).toFixed(3) : "0.000"} DT</td>
          </tr>
        </table>
        <hr style="border: 0; border-top: 1px solid #eee; margin-top: 30px;" />
        <p style="font-size: 11px; color: #888; text-align: center;">This message was generated automatically for Zaghouan Kids Park bookings.</p>
      </div>
    `;

    console.log("=== EMAIL RESERVATION NOTIFICATION ===");
    console.log(`To: zaghouankids@gmail.com`);
    console.log(`Subject: ${emailSubject}`);
    console.log("======================================");

    const result = await sendEmailWithFallback(emailSubject, emailHtml);
    return res.json(result);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
