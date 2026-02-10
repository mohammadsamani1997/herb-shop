"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { productSchema } from "@/lib/validation";

type ProductFormValues = z.infer<typeof productSchema>;

type ProductFormProps = {
  initialValues?: Partial<ProductFormValues> & { id?: string };
  categories: { id: string; name: string }[];
  onSubmitAction: (
    formData: FormData,
  ) => Promise<{ ok: boolean; message?: string }>;
  submitLabel: string;
};

export default function ProductForm({
  initialValues,
  categories,
  onSubmitAction,
  submitLabel,
}: ProductFormProps) {
  const [status, setStatus] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: initialValues?.name || "",
      slug: initialValues?.slug || "",
      description: initialValues?.description || "",
      price: initialValues?.price || 0,
      stock: initialValues?.stock || 0,
      categoryId: initialValues?.categoryId || "",
      sizes: initialValues?.sizes || "",
    },
  });

  const onSubmit = handleSubmit((data) => {
    const formData = new FormData();
    if (initialValues?.id) {
      formData.append("id", initialValues.id);
    }
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, String(value));
    });

    startTransition(async () => {
      const result = await onSubmitAction(formData);
      setStatus(result.ok ? "ذخیره شد." : result.message || "خطا رخ داد.");
    });
  });

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div>
        <label className="text-sm text-(--ink-soft)">نام محصول</label>
        <input
          {...register("name")}
          className="mt-2 w-full rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm"
        />
        {errors.name ? (
          <p className="mt-2 text-xs text-rose-700">{errors.name.message}</p>
        ) : null}
      </div>
      <div>
        <label className="text-sm text-(--ink-soft)">اسلاگ (اختیاری)</label>
        <input
          {...register("slug")}
          className="mt-2 w-full rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm"
          placeholder="chay-aramesh"
        />
        {errors.slug ? (
          <p className="mt-2 text-xs text-rose-700">{errors.slug.message}</p>
        ) : null}
      </div>
      <div>
        <label className="text-sm text-(--ink-soft)">توضیحات</label>
        <textarea
          {...register("description")}
          className="mt-2 min-h-35 w-full rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm"
        />
        {errors.description ? (
          <p className="mt-2 text-xs text-rose-700">
            {errors.description.message}
          </p>
        ) : null}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm text-(--ink-soft)">قیمت (تومان)</label>
          <input
            type="number"
            {...register("price")}
            className="mt-2 w-full rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm"
          />
          {errors.price ? (
            <p className="mt-2 text-xs text-rose-700">{errors.price.message}</p>
          ) : null}
        </div>
        <div>
          <label className="text-sm text-(--ink-soft)">موجودی</label>
          <input
            type="number"
            {...register("stock")}
            className="mt-2 w-full rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm"
          />
          {errors.stock ? (
            <p className="mt-2 text-xs text-rose-700">{errors.stock.message}</p>
          ) : null}
        </div>
      </div>
      <div>
        <label className="text-sm text-(--ink-soft)">دسته بندی</label>
        <select
          {...register("categoryId")}
          className="mt-2 w-full rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm"
        >
          <option value="">انتخاب کنید</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {errors.categoryId ? (
          <p className="mt-2 text-xs text-rose-700">
            {errors.categoryId.message}
          </p>
        ) : null}
      </div>
      <div>
        <label className="text-sm text-(--ink-soft)">اندازه ها</label>
        <input
          {...register("sizes")}
          className="mt-2 w-full rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm"
          placeholder="کوچک، متوسط، بزرگ"
        />
        {errors.sizes ? (
          <p className="mt-2 text-xs text-rose-700">{errors.sizes.message}</p>
        ) : null}
      </div>
      <button
        className="rounded-full bg-(--copper) px-6 py-3 text-sm font-semibold text-white"
        type="submit"
        disabled={isPending}
      >
        {isPending ? "در حال ذخیره..." : submitLabel}
      </button>
      {status ? <p className="text-sm text-(--ink-soft)">{status}</p> : null}
    </form>
  );
}
