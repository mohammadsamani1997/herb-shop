"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { contactSchema } from "@/lib/validation";
import { contactAction } from "./actions";

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = handleSubmit((data) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("phone", data.phone);
    formData.append("message", data.message);

    startTransition(async () => {
      await contactAction(formData);
      setStatus("درخواست شما ثبت شد. به زودی تماس می گیریم.");
    });
  });

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div>
        <label className="text-sm text-(--ink-soft)">نام و نام خانوادگی</label>
        <input
          {...register("name")}
          className="mt-2 w-full rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm"
        />
        {errors.name ? (
          <p className="mt-2 text-xs text-rose-700">{errors.name.message}</p>
        ) : null}
      </div>
      <div>
        <label className="text-sm text-(--ink-soft)">شماره تماس</label>
        <input
          {...register("phone")}
          className="mt-2 w-full rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm"
        />
        {errors.phone ? (
          <p className="mt-2 text-xs text-rose-700">{errors.phone.message}</p>
        ) : null}
      </div>
      <div>
        <label className="text-sm text-(--ink-soft)">پیام شما</label>
        <textarea
          {...register("message")}
          className="mt-2 min-h-35 w-full rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm"
        />
        {errors.message ? (
          <p className="mt-2 text-xs text-rose-700">{errors.message.message}</p>
        ) : null}
      </div>
      <button
        className="rounded-full bg-(--copper) px-6 py-3 text-sm font-semibold text-white"
        type="submit"
        disabled={isPending}
      >
        {isPending ? "در حال ارسال..." : "ارسال درخواست"}
      </button>
      {status ? <p className="text-sm text-(--ink-soft)">{status}</p> : null}
    </form>
  );
}
