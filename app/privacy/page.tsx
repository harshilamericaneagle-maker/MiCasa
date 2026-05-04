import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl flex-1 px-4 py-16 sm:px-6">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-[#0c1222]">
          Privacy Policy
        </h1>
        <p className="mt-6 leading-relaxed text-[#3d4656]">
          This is placeholder legal copy. Replace with your attorney-approved privacy policy
          before launch.
        </p>
        <p className="mt-6">
          <Link href="/" className="font-semibold text-[#b4532a] hover:underline">
            ← Back home
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
