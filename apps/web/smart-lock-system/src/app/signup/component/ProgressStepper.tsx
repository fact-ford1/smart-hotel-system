"use client";

import { styles, theme } from "../styles";

type ProgressStepperProps = {
  currentStep: number;
};

const steps = ["Account", "Verify", "Booking", "Done"];

export default function ProgressStepper({ currentStep }: ProgressStepperProps) {
  return (
    <div style={styles.stepper}>
      {steps.map((step, index) => {
        const active = index + 1 <= currentStep;
        return (
          <div key={step} style={styles.step}>
            <div
              style={{
                ...styles.stepCircle,
                ...(active ? styles.stepCircleActive : {}),
                ...(active ? { boxShadow: `0 8px 20px ${theme.primary}22` } : {}),
              }}
            >
              {index + 1}
            </div>
            <span style={{ ...styles.stepLabel, ...(active ? styles.stepLabelActive : {}) }}>
              {step}
            </span>
          </div>
        );
      })}
    </div>
  );
}
