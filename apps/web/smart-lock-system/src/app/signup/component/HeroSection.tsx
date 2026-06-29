"use client";

import { styles } from "../styles";

const features = [
  "Smart PIN access",
  "Mobile booking",
  "24/7 reception support",
];

export default function HeroSection() {
  return (
    <div style={styles.heroPanel}>
      <div style={styles.heroGlow} />
      <div style={styles.heroTop}>
        <div style={styles.heroBrand}>
          <div style={styles.heroIcon}>🏨</div>
          <span>Kiviz Executive Lodge</span>
        </div>
        <span style={{ fontSize: "13px", opacity: 0.8 }}>Guest portal</span>
      </div>

      <div>
        <h1 style={styles.heroTitle}>Create your guest account in minutes.</h1>
        <p style={styles.heroSubtitle}>
          Sign up once and unlock streamlined hotel access, reservation updates,
          and a smoother check-in experience.
        </p>

        <div style={styles.featureList}>
          {features.map((feature) => (
            <div key={feature} style={styles.featureItem}>
              <span>✓</span>
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ zIndex: 1, marginTop: "18px" }}>
        <div style={styles.badge}>Secure OTP verification</div>
        <p style={{ margin: 0, fontSize: "14px", color: "rgba(255,255,255,0.74)" }}>
          Your phone number stays private and is only used for authentication.
        </p>
      </div>
    </div>
  );
}
