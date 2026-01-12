"use client";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center">
    <button
      onClick={() => router.push("/payment")}
      className="px-6 py-3 bg-black text-white text-3xl"
    >
      Go to Payment Page
    </button>
    </div>
  );
}
