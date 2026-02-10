"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/db";
import { slugify } from "@/lib/format";
import { authOptions } from "@/lib/auth";
import { productSchema } from "@/lib/validation";

function splitSizes(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export async function createProductAction(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  const parsed = productSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    price: formData.get("price"),
    stock: formData.get("stock"),
    categoryId: formData.get("categoryId"),
    sizes: formData.get("sizes"),
  });

  if (!parsed.success) {
    return { ok: false, message: "اطلاعات فرم کامل نیست." };
  }

  const baseSlug = parsed.data.slug || parsed.data.name;
  const slug = slugify(baseSlug) || `product-${Date.now()}`;

  await prisma.product.create({
    data: {
      name: parsed.data.name,
      slug,
      description: parsed.data.description,
      price: parsed.data.price,
      stock: parsed.data.stock,
      categoryId: parsed.data.categoryId,
      sizes: splitSizes(parsed.data.sizes),
    },
  });

  revalidatePath("/admin/products");
  revalidatePath("/products");
  return { ok: true };
}

export async function updateProductAction(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  const parsed = productSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    price: formData.get("price"),
    stock: formData.get("stock"),
    categoryId: formData.get("categoryId"),
    sizes: formData.get("sizes"),
  });

  const id = String(formData.get("id") || "");
  if (!parsed.success || !id) {
    return { ok: false, message: "اطلاعات فرم کامل نیست." };
  }

  const baseSlug = parsed.data.slug || parsed.data.name;
  const slug = slugify(baseSlug) || `product-${Date.now()}`;

  await prisma.product.update({
    where: { id },
    data: {
      name: parsed.data.name,
      slug,
      description: parsed.data.description,
      price: parsed.data.price,
      stock: parsed.data.stock,
      categoryId: parsed.data.categoryId,
      sizes: splitSizes(parsed.data.sizes),
    },
  });

  revalidatePath("/admin/products");
  revalidatePath("/products");
  return { ok: true };
}

export async function deleteProductAction(formData: FormData): Promise<void> {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  const id = String(formData.get("id") || "");
  if (!id) {
    return;
  }

  await prisma.product.delete({ where: { id } });
  revalidatePath("/admin/products");
  revalidatePath("/products");
}
