import { createServerFn } from "@tanstack/react-start";
import { enquirySchema } from "./enquiry";

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );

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

    return { ok: true as const };
  });