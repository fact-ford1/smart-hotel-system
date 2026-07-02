"use client";

import { Suspense, useState } from "react";
import { verifyOTP } from "@/lib/auth";
import { useSearchParams, useRouter } from "next/navigation";

export default function VerifyPage() {
  return (
    <Suspense fallback={<div style={{ padding: 40 }}>Loading verification…</div>}>
      <VerifyContent />
    </Suspense>
  );
}

function VerifyContent() {
  const params = useSearchParams();
  const router = useRouter();

  const phone = params.get("phone");

  const [otp, setOtp] = useState("");

  async function handleVerify() {
    const res = await verifyOTP({
      phone,
      otp,
    });

    if (res.ok) {
      localStorage.setItem("token", res.token);
      router.push("/");
    } else {
      alert(res.message);
    }
  }

  return (
    <div>
      <h1>Verify OTP</h1>

      <input
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        placeholder="Enter OTP"
      />

      <button onClick={handleVerify}>Verify</button>
    </div>
  );
}