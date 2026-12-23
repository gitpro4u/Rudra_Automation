// import { createServerFn } from "@tanstack/react-start";
// import { enquirySchema } from "./enquiry";

// export const submitEnquiry = createServerFn({ method: "POST" })
//   .validator((d) => enquirySchema.parse(d))
//   .handler(async ({ data }) => {
//     const { supabaseAdmin } = await import(
//       "@/integrations/supabase/client.server"
//     );

//     const { error } = await supabaseAdmin.from("enquiries").insert({
//       full_name: data.full_name,
//       company_name: data.company_name || null,
//       phone: data.phone,
//       email: data.email || null,
//       service: data.service,
//       message: data.message,
//     });

//     if (error) {
//       console.error("enquiry insert failed", error);
//       return { ok: false as const };
//     }

//     return { ok: true as const };
//   });

import { createServerFn } from "@tanstack/react-start";
import { Resend } from "resend";
import { enquirySchema } from "./enquiry";

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );

    // Save enquiry to Supabase
    const { error } = await supabaseAdmin.from("enquiries").insert({
      full_name: data.full_name,
      company_name: data.company_name || null,
      phone: data.phone,
      email: data.email || null,
      service: data.service,
      message: data.message,
    });

    if (error) {
      console.error("enquiry insert failed", error);
      return { ok: false as const };
    }

    // Send email notification after successful database insert
    const resendApiKey = process.env['RESEND_API_KEY'];

    if (!resendApiKey) {
      console.error("RESEND_API_KEY is not configured");
      return { ok: true as const };
    }

    const resend = new Resend(resendApiKey);

    const { error: emailError } = await resend.emails.send({
      from: "Rudra Automation <onboarding@resend.dev>",
      to: ["rudraa.kautomation@gmail.com"],
      subject: `New Enquiry — ${data.full_name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 650px; margin: 0 auto; color: #172033;">
          <div style="background: #071426; padding: 24px; border-radius: 10px 10px 0 0;">
            <h2 style="margin: 0; color: #ffffff;">New Website Enquiry</h2>
            <p style="margin: 8px 0 0; color: #8fc7ff;">
              Rudra Automation
            </p>
          </div>

          <div style="padding: 24px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 10px 10px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; font-weight: 600;">Name</td>
                <td style="padding: 10px 0;">${data.full_name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600;">Company</td>
                <td style="padding: 10px 0;">${data.company_name || "Not provided"}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600;">Phone</td>
                <td style="padding: 10px 0;">${data.phone}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600;">Email</td>
                <td style="padding: 10px 0;">${data.email || "Not provided"}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600;">Service</td>
                <td style="padding: 10px 0;">${data.service}</td>
              </tr>
            </table>

            <div style="margin-top: 20px;">
              <p style="font-weight: 600; margin-bottom: 8px;">Message</p>
              <div style="background: #f5f7fa; padding: 16px; border-radius: 8px; white-space: pre-wrap;">
                ${data.message}
              </div>
            </div>
          </div>
        </div>
      `,
    });

    if (emailError) {
      console.error("enquiry email failed", emailError);
    }

    return { ok: true as const };
  });