"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import GlassButton from "./GlassButton";
import GlassInput from "./GlassInput";
import { styles } from "../styles";
import { FiMail, FiPhone, FiUser } from "react-icons/fi";

type SignupData = {
  firstName: string;
  // lastName: string;
  surname: string;
  email: string;
  phone: string;
};

type SignupFormProps = {
  formData: SignupData;
  onFormChange: (field: keyof SignupData, value: string) => void;
  onContinue: (payload: SignupData) => void;
};

export default function SignupForm({ formData, onFormChange, onContinue }: SignupFormProps) {
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const normalizePhone = (value: string) => value.trim().replace(/\s+/g, "");

  const handleChange = (field: keyof SignupData, value: string) => {
    onFormChange(field, value);
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    const normalizedPhone = normalizePhone(formData.phone);

    if (!formData.firstName.trim()) nextErrors.firstName = "First name is required";
    if (!formData.surname.trim()) nextErrors.lastName = "Last name is required";
    if (!normalizedPhone) nextErrors.phone = "Phone number is required";
    else if (!/^\+?[0-9]{8,15}$/.test(normalizedPhone)) nextErrors.phone = "Enter a valid phone number";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    try {
      const normalizedPhone = normalizePhone(formData.phone);
      const res = await fetch("http://localhost:5000/auth/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalizedPhone }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrors({ phone: data.message || "Unable to send OTP" });
        setLoading(false);
        return;
      }

      onContinue({
        firstName: formData.firstName.trim(),
        // lastName: formData.lastName.trim(),
        surname: formData.surname.trim(),
        email: formData.email.trim(),
        phone: normalizedPhone,
      });
    } catch {
      setErrors({ phone: "Unable to reach the server right now" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.gridTwo}>
        <GlassInput
          label="First name"
          placeholder="John"
          value={formData.firstName}
          onChange={(e) => handleChange("firstName", e.target.value)}
          error={errors.firstName}
          icon={<FiUser />}
        />
        <GlassInput
          label="Surname"
          placeholder="Doe"
          value={formData.surname}
          onChange={(e) => handleChange("surname", e.target.value)}
          error={errors.lastName}
          icon={<FiUser />}
        />
      </div>

      {/* <GlassInput
        label="Surname"
        placeholder="Optional"
        value={formData.surname}
        onChange={(e) => handleChange("surname", e.target.value)}
        icon={<FiUser />}
      /> */}

      <GlassInput
        label="Email"
        placeholder="you@example.com"
        type="email"
        value={formData.email}
        onChange={(e) => handleChange("email", e.target.value)}
        icon={<FiMail />}
      />

      <GlassInput
        label="Phone number"
        placeholder="+233240000000"
        value={formData.phone}
        onChange={(e) => handleChange("phone", e.target.value)}
        error={errors.phone}
        icon={<FiPhone />}
      />

      <div style={styles.buttonRow}>
        <GlassButton variant="secondary" type="button" onClick={() => router.push("/login")}>
          Back to login
        </GlassButton>
        <GlassButton type="submit" disabled={loading}>
          {loading ? "Sending OTP..." : "Continue with OTP"}
        </GlassButton>
      </div>
    </form>
  );
}
