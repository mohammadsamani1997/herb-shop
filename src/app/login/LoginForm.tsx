"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

export default function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "");
    const password = String(formData.get("password") || "");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: true,
      callbackUrl: "/admin",
    });

    if (result?.error) {
      setError("ایمیل یا رمز عبور نادرست است.");
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="text-sm text-(--ink-soft)">ایمیل</label>
        <input
          name="email"
          type="email"
          className="mt-2 w-full rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm"
          required
        />
      </div>
      <div>
        <label className="text-sm text-(--ink-soft)">رمز عبور</label>
        <input
          name="password"
          type="password"
          className="mt-2 w-full rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm"
          required
        />
      </div>
      {error ? <p className="text-xs text-rose-700">{error}</p> : null}
      <button
        type="submit"
        className="w-full rounded-full bg-black px-4 py-3 text-sm font-semibold text-white"
        disabled={isLoading}
      >
        {isLoading ? "در حال ورود..." : "ورود به پنل"}
      </button>
    </form>
  );
}
