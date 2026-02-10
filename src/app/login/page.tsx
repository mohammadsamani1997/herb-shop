import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import LoginForm from "./LoginForm";

export const metadata = {
  title: "ورود مدیر",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-md px-6 py-16">
        <div className="rounded-[28px] border border-white/60 bg-white/80 p-8 shadow-[0_24px_60px_rgba(58,38,20,0.15)]">
          <p className="text-sm text-(--sage)">پنل مدیریت</p>
          <h1 className="mt-2 text-2xl font-semibold">ورود مدیر</h1>
          <LoginForm />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
