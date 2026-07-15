"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import HeroSection from "./component/HeroSection";
import OTPVerification from "./component/OTPVerification";
import ProgressStepper from "./component/ProgressStepper";
import SignupForm from "./component/SignupForm";
import { styles } from "./styles";

type SignupData = {
  firstName: string;
  // lastName: string;
  surname: string;
  email: string;
  phone: string;
};

export default function SignupPage() {
  return (
    <Suspense fallback={<div style={styles.page}>Loading signup...</div>}>
      <SignupPageContent />
    </Suspense>
  );
}

function SignupPageContent() {
  const params = useSearchParams();
  const roomId = params.get("roomId");
  const bookingRedirect = roomId ? `/booking?roomId=${encodeURIComponent(roomId)}` : "";
  const loginHref = roomId
    ? `/login?roomId=${encodeURIComponent(roomId)}&redirect=${encodeURIComponent(bookingRedirect)}`
    : "/login";

  const getInitialSignupData = () => {
    if (typeof window === "undefined") {
      return {
        firstName: "",
        // lastName: "",
        surname: "",
        email: "",
        phone: "",
      } satisfies SignupData;
    }

    try {
      const saved = localStorage.getItem("signup_form");
      if (!saved) {
        return {
          firstName: "",
          // lastName: "",
          surname: "",
          email: "",
          phone: "",
        } satisfies SignupData;
      }
      return JSON.parse(saved) as SignupData;
    } catch {
      return {
        firstName: "",
        // lastName: "",
        surname: "",
        email: "",
        phone: "",
      } satisfies SignupData;
    }
  };

  const [step, setStep] = useState(1);
  const [signupData, setSignupData] = useState<SignupData>(getInitialSignupData);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("signup_form", JSON.stringify(signupData));
    }
  }, [signupData]);

  const handleContinue = (data: SignupData) => {
    setSignupData(data);
    setStep(2);
  };

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <HeroSection />

        <div style={styles.formPanel}>
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <div>
                <p style={styles.eyebrow}>Guest registration</p>
                <h2 style={styles.title}>Create your account</h2>
                <p style={styles.titleMuted}>Secure sign-up for hotel stays and bookings.</p>
              </div>
              <a href={loginHref} style={styles.linkText}>Login</a>
            </div>

            <ProgressStepper currentStep={step} />

            {step === 1 && (
              <SignupForm
                formData={signupData}
                onFormChange={(field, value) =>
                  setSignupData((prev) => ({ ...prev, [field]: value }))
                }
                onContinue={handleContinue}
              />
            )}
            {step === 2 && (
              <OTPVerification
                phone={signupData.phone}
                firstName={signupData.firstName}
                // lastName={signupData.lastName}
                surname={signupData.surname}
                email={signupData.email}
                roomId={roomId || ""}
                onBack={() => setStep(1)}
              />
            )}

            <p style={styles.footerText}>
              By continuing, you agree to our privacy policy and guest terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
