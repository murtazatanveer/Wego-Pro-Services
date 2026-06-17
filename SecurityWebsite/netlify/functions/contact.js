const nodemailer = require("nodemailer");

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

    // Create email transporter using Gmail
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Send email to admin (NO LOGO, NO PENDING BADGE)
    await transporter.sendMail({
      from: `"Wego Pro Services" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `New Contact Request from ${name}`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 650px; margin: 0 auto; padding: 30px; background-color: #f4f7fc; border-radius: 12px; border: 1px solid #d1d9e6;">
          
          <!-- Header -->
          <div style="margin-bottom: 25px; padding-bottom: 20px; border-bottom: 3px solid #1a56db;">
            <h2 style="color: #1a56db; margin: 0; font-size: 22px;">New Contact Enquiry</h2>
            <p style="margin: 2px 0 0 0; color: #64748b; font-size: 13px;">Received on ${new Date().toLocaleString()}</p>
          </div>
          
          <!-- Contact Details Card -->
          <div style="background-color: #ffffff; padding: 25px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); margin-bottom: 20px;">
            <h3 style="color: #1e293b; margin-top: 0; margin-bottom: 15px; font-size: 18px; border-left: 4px solid #1a56db; padding-left: 10px;">
              📋 Contact Details
            </h3>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #475569; width: 140px; border-bottom: 1px solid #f1f5f9;">👤 Name:</td>
                <td style="padding: 10px 0; color: #1e293b; border-bottom: 1px solid #f1f5f9;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #475569; width: 140px; border-bottom: 1px solid #f1f5f9;">📧 Email:</td>
                <td style="padding: 10px 0; color: #1e293b; border-bottom: 1px solid #f1f5f9;">
                  <a href="mailto:${email}" style="color: #1a56db; text-decoration: none; font-weight: 500;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #475569; width: 140px; border-bottom: 1px solid #f1f5f9;">📞 Phone:</td>
                <td style="padding: 10px 0; color: #1e293b; border-bottom: 1px solid #f1f5f9;">
                  ${phone || '<span style="color: #94a3b8; font-style: italic;">Not provided</span>'}
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #475569; width: 140px; border-bottom: 1px solid #f1f5f9;">📅 Scheduled Date:</td>
                <td style="padding: 10px 0; color: #1e293b; border-bottom: 1px solid #f1f5f9;">
                  ${date || '<span style="color: #94a3b8; font-style: italic;">Not provided</span>'}
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #475569; width: 140px; vertical-align: top;">📝 Message:</td>
                <td style="padding: 10px 0; color: #1e293b;">
                  <div style="background-color: #f8fafc; padding: 12px; border-radius: 6px; border-left: 3px solid #1a56db;">
                    ${message.replace(/\n/g, "<br>")}
                  </div>
                </td>
              </tr>
            </table>
          </div>
          
          <!-- Action Buttons -->
          <div style="text-align: center; margin: 20px 0;">
            <a href="mailto:${email}" style="display: inline-block; background-color: #1a56db; color: white; padding: 12px 30px; border-radius: 6px; text-decoration: none; font-weight: bold; margin-right: 10px;">
              ✉️ Reply to Client
            </a>
            <a href="tel:${phone}" style="display: inline-block; background-color: #ffffff; color: #1a56db; padding: 12px 30px; border-radius: 6px; text-decoration: none; font-weight: bold; border: 2px solid #1a56db;">
              📞 Call Client
            </a>
          </div>
          
          <!-- Footer -->
          <div style="margin-top: 25px; padding-top: 20px; border-top: 2px solid #e2e8f0; text-align: center;">
            <p style="color: #94a3b8; font-size: 12px; margin: 0;">
              Wego Pro Services LTD. | Professional Security Solutions
            </p>
            <p style="color: #94a3b8; font-size: 11px; margin: 5px 0 0 0;">
              This is an automated notification from your contact form.
            </p>
          </div>
          
        </div>
      `,
    });

    // Send auto-reply to user (NO LOGO)
    await transporter.sendMail({
      from: `"Wego Pro Services" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Thank you for contacting Wego Pro Services",
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; background-color: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
          
          <!-- Header -->
          <div style="margin-bottom: 25px; padding-bottom: 20px; border-bottom: 2px solid #1a56db;">
            <h2 style="color: #1a56db; margin: 0; font-size: 24px;">Thank You, ${name}!</h2>
            <p style="margin: 5px 0 0 0; color: #64748b; font-size: 14px;">We've received your inquiry</p>
          </div>
          
          <!-- Body Content -->
          <div style="background-color: #ffffff; padding: 25px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
            <p style="color: #334155; font-size: 16px; line-height: 1.6; margin-bottom: 15px;">
              <strong>Dear ${name},</strong>
            </p>
            <p style="color: #334155; font-size: 16px; line-height: 1.6; margin-bottom: 15px;">
              Thank you for reaching out to <strong>Wego Pro Services</strong>. We have received your message and our team will review it promptly.
            </p>
            <p style="color: #334155; font-size: 16px; line-height: 1.6; margin-bottom: 15px;">
             Thank you for contacting us. We have received your <strong>message</strong> and will respond as soon as possible. If your matter is urgent, please don't hesitate to call us directly.
            </p>
            
            <!-- Contact Information -->
            <div style="background-color: #f1f5f9; padding: 15px; border-radius: 6px; margin: 20px 0;">
              <p style="margin: 0 0 5px 0; color: #1e293b; font-weight: bold;">📞 Urgent Assistance:</p>
              <p style="margin: 0; color: #1a56db; font-weight: bold; font-size: 18px;">+44 7424 370084</p>
            </div>
            
            <p style="color: #334155; font-size: 16px; line-height: 1.6;">
              We look forward to serving you.
            </p>
          </div>
          
          <!-- Footer -->
          <div style="margin-top: 25px; text-align: center; padding-top: 20px; border-top: 1px solid #e2e8f0;">
            <p style="color: #94a3b8; font-size: 12px; margin: 0;">
              Wego Pro Services LTD. | Professional Security Solutions
            </p>
            <p style="color: #94a3b8; font-size: 11px; margin: 5px 0 0 0;">
              This is an automated message. Please do not reply directly to this email.
            </p>
          </div>
          
        </div>
      `,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Email sent successfully",
        success: true,
      }),
    };
  } catch (error) {
    console.error("Error sending email:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Error sending email. Please try again later.",
        error: error.message,
        success: false,
      }),
    };
  }
};
