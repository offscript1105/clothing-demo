import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { enquirySchema, newsletterSchema } from "./enquiry-schema";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const { website: trap, ...enquiry } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("enquiry_submissions").insert({ id, ...enquiry });
    if (error) {
      console.error("Saving an enquiry failed", error.code);
      return { ok: false };
    }
    if (trap) return { ok: true }; // a bot or a check: stored, not emailed
    // Emails the project's owner on every run, in the preview too.
    await notifyOwner(
      {
        subject: "New enquiry on Velvet Threads",
        text: `Name: ${enquiry.name}\nPhone: ${enquiry.phone}\nEmail: ${enquiry.email}\nProduct: ${enquiry.product}\nSize: ${enquiry.size}\n\n${enquiry.message}`,
        replyTo: enquiry.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${id}` },
    );
    return { ok: true };
  });

export const joinNewsletter = createServerFn({ method: "POST" })
  .inputValidator((d) => newsletterSchema.parse(d))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("newsletter_signups")
      .upsert({ email: data.email }, { onConflict: "email", ignoreDuplicates: true });
    if (error) console.error("Saving a newsletter signup failed", error.code);
    return { ok: !error };
  });
