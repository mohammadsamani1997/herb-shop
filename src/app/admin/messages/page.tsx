import { prisma } from "@/lib/db";
import { replyMessageAction } from "./actions";

type ContactMessageRow = Awaited<
  ReturnType<typeof prisma.contactMessage.findMany>
>[number];

export const metadata = {
  title: "پیام ها",
};

export default async function AdminMessagesPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs text-(--sage)">صندوق پیام</p>
        <h1 className="mt-2 text-2xl font-semibold">پیام های مشتریان</h1>
      </div>
      <div className="grid gap-6">
        {messages.length === 0 ? (
          <div className="rounded-3xl border border-white/60 bg-white/70 p-6 text-sm">
            هنوز پیامی ثبت نشده است.
          </div>
        ) : (
          messages.map((message: ContactMessageRow) => (
            <div
              key={message.id}
              className="rounded-3xl border border-white/60 bg-white/70 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-(--sage)">{message.phone}</p>
                  <h2 className="mt-2 text-lg font-semibold">{message.name}</h2>
                </div>
                <span
                  className={
                    message.respondedAt
                      ? "rounded-full bg-(--sage)/20 px-3 py-1 text-xs text-(--sage)"
                      : "rounded-full bg-(--copper)/20 px-3 py-1 text-xs text-(--copper)"
                  }
                >
                  {message.respondedAt ? "پاسخ داده شده" : "جدید"}
                </span>
              </div>
              <p className="mt-4 text-sm text-(--ink-soft)">
                {message.message}
              </p>
              <form action={replyMessageAction} className="mt-6 space-y-3">
                <input type="hidden" name="id" value={message.id} />
                <label className="text-xs text-(--sage)">پاسخ مدیر</label>
                <textarea
                  name="reply"
                  defaultValue={message.reply || ""}
                  className="min-h-30 w-full rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm"
                />
                <button
                  className="rounded-full bg-(--copper) px-5 py-2 text-sm font-semibold text-white"
                  type="submit"
                >
                  ثبت پاسخ
                </button>
              </form>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
