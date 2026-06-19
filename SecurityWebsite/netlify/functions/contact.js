const axios = require("axios");

exports.handler = async (event, context) => {
  // Only allow POST requests
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: "Method Not Allowed" }),
    };
  }

  try {
    // Parse the form data from the request body
    const { name, phone, email, date, message } = JSON.parse(event.body);

    // Validate required fields
    if (!name || !email || !message) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "Missing required fields: name, email, or message",
        }),
      };
    }

    const LOGO_URL = "https://i.imgpeek.com/Oosb_OT3jgpb";
    const API_KEY = process.env.BREVO_API_KEY;
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
    const SENDER_EMAIL =
      process.env.EMAIL_USER || "noreply@wegoproservices.com";

    // ✅ FIX 1: Format date without seconds (e.g., "10:30 AM" instead of "10:30:45 AM")
    const formattedDate = new Date().toLocaleString(undefined, {
      hour12: true,
      hour: "2-digit",
      minute: "2-digit",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    // ✅ FIX 2: If user didn't provide a date, use today's date
    const userDate = date || new Date().toISOString().split("T")[0];

    // --- SEND EMAIL TO ADMIN ---
    const adminEmailData = {
      sender: { email: SENDER_EMAIL, name: "Wego Pro Ltd" },
      to: [{ email: ADMIN_EMAIL }],
      subject: `New Contact Request from ${name}`,
      htmlContent: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 650px; margin: 0 auto; padding: 20px; background-color: #ffffff; border-radius: 8px;">
          <div style="text-align: center; margin-bottom: 25px; padding-bottom: 20px; border-bottom: 3px solid #1a56db;">
            <img src="${LOGO_URL}" alt="Wego Pro Services Logo" style="display: block; margin: 0 auto; max-width: 100%; width: 220px; height: auto; border-radius: 0px;" />
          </div>
          <div style="margin-bottom: 25px;">
            <h2 style="color: #1a56db; margin: 0; font-size: 22px; text-align: center;">New Contact Enquiry</h2>
            <p style="margin: 5px 0 0 0; color: #64748b; font-size: 13px; text-align: center;">
              Received on ${formattedDate}
            </p>
          </div>
          <div style="background-color: #ffffff; padding: 10px; border-radius: 10px; border: 1px solid #e2e8f0; margin-bottom: 20px;">
            <h3 style="color: #1e293b; margin-top: 0; margin-bottom: 15px; font-size: 18px; border-left: 4px solid #1a56db; padding-left: 10px;">📋 Contact Details</h3>
            <table style="width: 100%; border-collapse: collapse; table-layout: fixed;">
              <tr><td style="padding: 12px 0; font-weight: bold; color: #475569; width: 140px; min-width: 120px; border-bottom: 1px solid #f1f5f9; vertical-align: top;">👤 Name:</td><td style="padding: 12px 0; color: #1e293b; border-bottom: 1px solid #f1f5f9; word-break: break-word;">${name}</td></tr>
              <tr><td style="padding: 12px 0; font-weight: bold; color: #475569; width: 140px; min-width: 120px; border-bottom: 1px solid #f1f5f9; vertical-align: top;">📧 Email:</td><td style="padding: 12px 0; color: #1e293b; border-bottom: 1px solid #f1f5f9; word-break: break-word;"><a href="mailto:${email}" style="color: #1a56db; text-decoration: none; font-weight: 500;">${email}</a></td></tr>
              <tr><td style="padding: 12px 0; font-weight: bold; color: #475569; width: 140px; min-width: 120px; border-bottom: 1px solid #f1f5f9; vertical-align: top;">📞 Phone:</td><td style="padding: 12px 0; color: #1e293b; border-bottom: 1px solid #f1f5f9; word-break: break-word;">${phone || '<span style="color: #94a3b8; font-style: italic;">Not provided</span>'}</td></tr>
              <tr><td style="padding: 12px 0; font-weight: bold; color: #475569; width: 140px; min-width: 120px; border-bottom: 1px solid #f1f5f9; vertical-align: top;">📅 Scheduled Date:</td><td style="padding: 12px 0; color: #1e293b; border-bottom: 1px solid #f1f5f9; word-break: break-word;">${userDate}</td></tr>
            </table>
            <div style="margin-top: 20px; text-align: center;">
              <p style="font-weight: bold; color: #475569; margin-bottom: 10px;">📝 Message:</p>
              <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; border-left: 4px solid #1a56db; text-align: left; display: inline-block; width: 100%; box-sizing: border-box;">
                <p style="color: #1e293b; margin: 0; line-height: 1.5; word-break: break-word;">${message.replace(/\n/g, "<br>")}</p>
              </div>
            </div>
          </div>
          <div style="text-align: center; margin: 20px 0;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 0 5px 10px 5px; width: 50%; text-align: center;"><a href="mailto:${email}" style="display: block; background-color: #1a56db; color: white; padding: 14px 10px; border-radius: 6px; text-decoration: none; font-weight: bold; font-size: 14px;">✉️ Reply to Client</a></td>
              <td style="padding: 0 5px 10px 5px; width: 50%; text-align: center;"><a href="tel:${phone}" style="display: block; background-color: #ffffff; color: #1a56db; padding: 14px 10px; border-radius: 6px; text-decoration: none; font-weight: bold; font-size: 14px; border: 2px solid #1a56db;">📞 Call Client</a></td></tr>
            </table>
          </div>
          <div style="margin-top: 10px; padding-top: 20px; border-top: 2px solid #e2e8f0; text-align: center;">
            <p style="color: #94a3b8; font-size: 12px; margin: 0;">Wego Pro Ltd. | Professional Security Solutions</p>
            <p style="color: #94a3b8; font-size: 11px; margin: 5px 0 0 0;">This is an automated notification from your website contact form.</p>
          </div>
        </div>
      `,
    };

    // --- SEND EMAIL TO USER ---
    const userEmailData = {
      sender: { email: SENDER_EMAIL, name: "Wego Pro Ltd" },
      to: [{ email: email }],
      subject: "Thank You for Contacting Wego Pro Ltd",
      htmlContent: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0;">
          <!-- Logo -->
          <div style="text-align: center; margin-bottom: 25px; padding-bottom: 20px; border-bottom: 2px solid #1a56db;">
            <img src="${LOGO_URL}" alt="Wego Pro Ltd Logo" style="display: block; margin: 0 auto; width: 180px; height: auto;" />
          </div>
          <!-- Header -->
          <div style="margin-bottom: 25px;">
            <h2 style="color: #1a56db; margin: 0; font-size: 24px; text-align: center;">
              Thank You, ${name}!
            </h2>
            <p style="margin: 5px 0 0 0; color: #64748b; font-size: 14px; text-align: center;">
              Your enquiry has been received successfully
            </p>
          </div>
          <!-- Main Content -->
          <div style="background-color: #ffffff; padding: 25px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
            <p style="color: #334155; font-size: 16px; line-height: 1.6; margin-bottom: 15px;">
              Dear <strong>${name}</strong>,
            </p>
            <p style="color: #334155; font-size: 16px; line-height: 1.6; margin-bottom: 15px;">
              Thank you for contacting <strong>Wego Pro Ltd</strong>. We have successfully received your enquiry and our team will review the information provided.
            </p>
            <p style="color: #334155; font-size: 16px; line-height: 1.6; margin-bottom: 15px;">
              A member of our team will be in touch as soon as possible to discuss your requirements and provide any assistance you may need.
            </p>
            <p style="color: #334155; font-size: 16px; line-height: 1.6; margin-bottom: 15px;">
              If your enquiry requires immediate attention, please contact us directly using the number below.
            </p>
            <!-- Contact Information -->
            <div style="background-color: #f1f5f9; padding: 15px; border-radius: 6px; margin: 20px 0; text-align: center;">
              <p style="margin: 0 0 8px 0; color: #1e293b; font-weight: 600;">
                Urgent Assistance
              </p>
              <a href="tel:+447424370084" style="color: #1a56db; font-size: 18px; font-weight: bold; text-decoration: none;">
                +44 7424 370084
              </a>
            </div>
            <p style="color: #334155; font-size: 16px; line-height: 1.6; margin-bottom: 0;">
              We appreciate your interest in our services and look forward to assisting you.
            </p>
          </div>
          <!-- Footer -->
          <div style="margin-top: 25px; text-align: center; padding-top: 20px; border-top: 1px solid #e2e8f0;">
            <p style="color: #94a3b8; font-size: 12px; margin: 0;">
              Wego Pro Ltd | Professional Security Solutions
            </p>
            <p style="color: #94a3b8; font-size: 11px; margin: 5px 0 0 0;">
              This is an automated message. Please do not reply to this email.
            </p>
          </div>
        </div>
      `,
    };

    // --- SEND BOTH EMAILS VIA BREVO API (AXIOS) ---
    const sendEmail = async (emailData) => {
      return await axios.post(
        "https://api.brevo.com/v3/smtp/email",
        emailData,
        {
          headers: {
            accept: "application/json",
            "api-key": API_KEY,
            "content-type": "application/json",
          },
        },
      );
    };

    await sendEmail(adminEmailData);
    await sendEmail(userEmailData);

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Emails sent successfully",
        success: true,
      }),
    };
  } catch (error) {
    console.error(
      "Error sending emails:",
      error.response?.data || error.message,
    );
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Error sending emails. Please try again later.",
        error: error.message,
        success: false,
      }),
    };
  }
};
