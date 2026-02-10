"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/db";
import { authOptions } from "@/lib/auth";
import { replySchema } from "@/lib/validation";

export async function replyMessageAction(formData: FormData): Promise<void> {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  const parsed = replySchema.safeParse({
    id: formData.get("id"),
    reply: formData.get("reply"),
  });

  if (!parsed.success) {
    return;
  }

  await prisma.contactMessage.update({
    where: { id: parsed.data.id },
    data: {
      reply: parsed.data.reply,
      respondedAt: new Date(),
    },
  });

  revalidatePath("/admin/messages");
}
