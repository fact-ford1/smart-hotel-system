"use client";

import { useState } from "react";
import { requestOTP } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const router = useRouter();

  async function handleRequestOTP() {
    const res = await requestOTP(phone);

    if (res.ok) {
      router.push(`/auth/verify?phone=${phone}`);
    } else {
      alert(res.message);
    }
  }

  return (
    <div>
      <h1>Enter Phone Number</h1>

      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Phone number"
      />

      <button onClick={handleRequestOTP}>
        Send OTP
      </button>
    </div>
  );
}