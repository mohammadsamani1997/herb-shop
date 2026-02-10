"use server";

import { prisma } from "@/lib/db";
import { contactSchema } from "@/lib/validation";

export async function contactAction(formData: FormData): Promise<void> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return;
  }

  await prisma.contactMessage.create({
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone,
      message: parsed.data.message,
    },
  });
}
