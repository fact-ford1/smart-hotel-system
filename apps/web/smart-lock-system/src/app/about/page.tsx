"use client";

export default function AboutPage() {
  return (
    <div style={styles.page}>
      <h1>About Grand Royal Hotel</h1>

      <p>
        We are a smart hospitality system offering luxury rooms,
        automated booking, RFID access, and secure PIN-based entry.
      </p>

      <h2>Our Vision</h2>
      <p>
        To create a fully automated hotel experience powered by smart systems,
        mobile payments, and secure digital access.
      </p>

      <h2>Features</h2>
      <ul>
        <li>Smart Booking System</li>
        <li>Mobile Money Payments</li>
        <li>RFID + PIN Door Access</li>
        <li>Real-time Room Management</li>
      </ul>
    </div>
  );
}

const styles: any = {
  page: {
    padding: 40,
    background: "#0B1F4B",
    color: "white",
    minHeight: "100vh",
  },
};