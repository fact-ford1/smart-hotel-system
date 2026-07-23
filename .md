"use client";

import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
<style>
{`
  input::placeholder {
    color: rgba(255,255,255,0.6);
  }

  input:focus {
    box-shadow: 0 0 0 3px rgba(65,105,225,0.3);
  }
`}
</style>
  return (

    
    <div style={styles.page}>
      {/* HERO SECTION */}
      <div style={styles.hero}>
        <div style={styles.overlay} />

        <div style={styles.heroContent}>
          <h1 style={styles.title}>
            Experience Smart Luxury Stays
          </h1>

          <p style={styles.subtitle}>
            Book rooms instantly. Smart access. Seamless hospitality.
          </p>

          {/* SEARCH BOX */}
          <div style={styles.searchBox}>
  <span style={{ marginLeft: 10 }}>🔍</span>

  <input
    placeholder="Search rooms, suites..."
    style={styles.input}
  />

  <button
    style={styles.searchBtn}
    onClick={() => router.push("/rooms")}
  >
    Search
  </button>
</div>

          {/* CTA */}
          <div style={styles.btnRow}>
            <button
              style={styles.primaryBtn}
              onClick={() => router.push("/rooms")}
            >
              Explore Rooms
            </button>

            <button
              style={styles.secondaryBtn}
              onClick={() => router.push("/about")}
            >
              About Hotel
            </button>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Why Choose Us</h2>

        <div style={styles.grid}>
          <div style={styles.card}><span style={styles.iconWrap}><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#0033ff" viewBox="0 0 256 256"><path d="M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Zm-68-56a12,12,0,1,1-12-12A12,12,0,0,1,140,152Z"></path></svg></span>
          <span style={styles.cardText}> Smart PIN Access</span></div>

          <div style={styles.card}><span style={styles.iconWrap}><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#0033ff" viewBox="0 0 256 256"><path d="M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,16V88H32V64Zm0,128H32V104H224v88Zm-16-24a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h32A8,8,0,0,1,208,168Zm-64,0a8,8,0,0,1-8,8H120a8,8,0,0,1,0-16h16A8,8,0,0,1,144,168Z"></path></svg></span>
          
          <span style={styles.cardText}> Mobile Money Payments </span></div>


          <div style={styles.card}><span style={styles.iconWrap}><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#0033ff" viewBox="0 0 256 256"><path d="M192,24H64A24,24,0,0,0,40,48V208a24,24,0,0,0,24,24H192a24,24,0,0,0,24-24V48A24,24,0,0,0,192,24Zm8,184a8,8,0,0,1-8,8H64a8,8,0,0,1-8-8V48a8,8,0,0,1,8-8H192a8,8,0,0,1,8,8ZM140,68a12,12,0,1,1-12-12A12,12,0,0,1,140,68Z"></path></svg></span> 
          
          <span style={styles.cardText}> Instant Booking System</span></div>


          <div style={styles.card}><span style={styles.iconWrap}><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#0033ff" viewBox="0 0 256 256"><path d="M216,72H32V48a8,8,0,0,0-16,0V208a8,8,0,0,0,16,0V176H240v32a8,8,0,0,0,16,0V112A40,40,0,0,0,216,72ZM32,88h72v72H32Zm88,72V88h96a24,24,0,0,1,24,24v48Z"></path></svg></span>
          
          <span style={styles.cardText}> Luxury Smart Rooms</span></div>
        </div>
      </div>

      {/* ROOMS PREVIEW */}
      <div style={styles.sectionDark}>
        <h2 style={styles.sectionTitle}>Featured Experience</h2>

        <div style={styles.roomGrid}>
          <div style={styles.roomCard}>Deluxe Suite</div>
          <div style={styles.roomCard}>Executive Room</div>
          <div style={styles.roomCard}>Presidential Suite</div>
        </div>

        <button
          style={styles.primaryBtn}
          onClick={() => router.push("/rooms")}
        >
          View All Rooms
        </button>
      </div>

      {/* CTA */}
      <div style={styles.cta}>
        <h2>Ready to experience smart hospitality?</h2>

        <button
          style={styles.primaryBtn}
          onClick={() => router.push("/rooms")}
        >
          Start Booking
        </button>
      </div>

      {/* ================= FOOTER ================= */}
      <footer style={styles.footer}>
        <div style={styles.footerGrid}>
          {/* BRAND */}
          <div>
            <h3 style={styles.footerTitle}>Grand Royal Hotel</h3>
            <p style={styles.footerText}>
              Smart hospitality powered by automation, security, and luxury experience.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h4 style={styles.footerHeading}>Quick Links</h4>
            <p style={styles.link} onClick={() => router.push("/rooms")}>Rooms</p>
            <p style={styles.link} onClick={() => router.push("/booking")}>Booking</p>
            <p style={styles.link} onClick={() => router.push("/about")}>About Us</p>
          </div>

          {/* CONTACT */}
          <div>
            <h4 style={styles.footerHeading}>Contact</h4>
            <p style={styles.footerText}><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#ffffff" viewBox="0 0 256 256"><path d="M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z"></path></svg> Ghana</p>
            <p style={styles.footerText}><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#ffffff" viewBox="0 0 256 256"><path d="M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z"></path></svg> +233 00 000 0000</p>
            <p style={styles.footerText}><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#ffffff" viewBox="0 0 256 256"><path d="M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z"></path></svg> support@hotel.com</p>
          </div>

          {/* SOCIAL */}
          <div>
            <h4 style={styles.footerHeading}>Follow Us</h4>
            <div style={styles.socialRow}>
              <a href="www.kivizexecutivelodge.com">
                <span style={styles.social} ><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#ffffff" viewBox="0 0 256 256"><path d="M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm88,104a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48ZM40,128a87.61,87.61,0,0,1,3.33-24H81.84a157.44,157.44,0,0,0,0,48H43.33A87.61,87.61,0,0,1,40,128ZM154,88H102a115.11,115.11,0,0,1,26-45A115.27,115.27,0,0,1,154,88Zm52.33,0H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM107.59,42.4A135.28,135.28,0,0,0,85.29,88H49.63A88.29,88.29,0,0,1,107.59,42.4ZM49.63,168H85.29a135.28,135.28,0,0,0,22.3,45.6A88.29,88.29,0,0,1,49.63,168Zm98.78,45.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z"></path></svg></span>
              </a> 

              <span style={styles.social}><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#ffffff" viewBox="0 0 256 256"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,191.63V152h24a8,8,0,0,0,0-16H136V112a16,16,0,0,1,16-16h16a8,8,0,0,0,0-16H152a32,32,0,0,0-32,32v24H96a8,8,0,0,0,0,16h24v63.63a88,88,0,1,1,16,0Z"></path></svg></span>


              <span style={styles.social}><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#ffffff" viewBox="0 0 256 256"><path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"></path></svg></span>


              <span style={styles.social}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#ffffff" viewBox="0 0 256 256">
                    <path d="M247.39,68.94A8,8,0,0,0,240,64H209.57A48.66,48.66,0,0,0,168.1,40a46.91,46.91,0,0,0-33.75,13.7A47.9,47.9,0,0,0,120,88v6.09C79.74,83.47,46.81,50.72,46.46,50.37a8,8,0,0,0-13.65,4.92c-4.31,47.79,9.57,79.77,22,98.18a110.93,110.93,0,0,0,21.88,24.2c-15.23,17.53-39.21,26.74-39.47,26.84a8,8,0,0,0-3.85,11.93c.75,1.12,3.75,5.05,11.08,8.72C53.51,229.7,65.48,232,80,232c70.67,0,129.72-54.42,135.75-124.44l29.91-29.9A8,8,0,0,0,247.39,68.94Zm-45,29.41a8,8,0,0,0-2.32,5.14C196,166.58,143.28,216,80,216c-10.56,0-18-1.4-23.22-3.08,11.51-6.25,27.56-17,37.88-32.48A8,8,0,0,0,92,169.08c-.47-.27-43.91-26.34-44-96,16,13,45.25,33.17,78.67,38.79A8,8,0,0,0,136,104V88a32,32,0,0,1,9.6-22.92A30.94,30.94,0,0,1,167.9,56c12.66.16,24.49,7.88,29.44,19.21A8,8,0,0,0,204.67,80h16Z">

                    </path>
                  </svg>
              </span>
            </div>
          </div>
        </div>

        <div style={styles.copy}>
          © {new Date().getFullYear()} Grand Royal Hotel. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

/* ================= STYLES ================= */

const styles: any = {
  page: {
    background: "#0B1F4B",
    color: "white",
    minHeight: "100vh",
    fontFamily: "Arial",
  },

  hero: {
    height: "85vh",
    position: "relative",
    backgroundImage: "url('/hotel/hero.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
  },

  heroContent: {
    position: "relative",
    zIndex: 2,
    textAlign: "center",
    maxWidth: 700,
    padding: 20,
  },

  title: {
    fontSize: 48,
    fontWeight: "bold",
  },

  subtitle: {
    marginTop: 10,
    opacity: 0.85,
    fontSize: 18,
  },

  searchBox: {
  marginTop: 28,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 10,

  /* LIQUID GLASS BASE */
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",

  border: "1px solid rgba(255,255,255,0.15)",
  borderRadius: 999,

  padding: "10px 12px",
  width: "100%",
//   maxWidth: 520,

  boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
},

input: {
  flex: 1,
  padding: "12px 14px",
  border: "none",
  outline: "none",
  background: "transparent",
  color: "white",
  fontSize: 15,
  alignSelf:"center"
},

searchBtn: {
  padding: "10px 18px",
  borderRadius: 999,

  background: "rgba(65,105,225,0.8)",
  border: "1px solid rgba(255,255,255,0.15)",
  color: "white",

  cursor: "pointer",
  fontWeight: 600,
  transition: "0.3s",
},

//   input: {
//     padding: 12,
//     width: "60%",
//     borderRadius: 10,
//     border: "none",
//   },

//   searchBtn: {
//     padding: "12px 18px",
//     background: "#4169E1",
//     border: "none",
//     borderRadius: 10,
//     color: "white",
//     cursor: "pointer",
//   },

  btnRow: {
    marginTop: 20,
    display: "flex",
    justifyContent: "center",
    gap: 15,
  },

  primaryBtn: {
    padding: "12px 20px",
    background: "#4169E1",
    border: "none",
    borderRadius: 10,
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },

  secondaryBtn: {
    padding: "12px 20px",
    background: "transparent",
    border: "1px solid white",
    borderRadius: 10,
    color: "white",
    cursor: "pointer",
  },

  section: {
    padding: 50,
    background: "white",
    color: "#0B1F4B",
  },

  sectionDark: {
    padding: 50,
    background: "#08152F",
    textAlign: "center",
  },

  sectionTitle: {
    fontSize: 28,
    marginBottom: 25,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 20,
  },

  card: {
    padding: 20,
    background: "#f3f6ff",
    borderRadius: 12,
    textAlign: "center",
    fontWeight: "bold",
  },

  roomGrid: {
    display: "flex",
    justifyContent: "center",
    gap: 20,
    flexWrap: "wrap",
    marginBottom: 20,
  },

  roomCard: {
    padding: 20,
    background: "#12264a",
    borderRadius: 12,
    minWidth: 200,
  },

  cta: {
    padding: 60,
    textAlign: "center",
    background: "#0B1F4B",
  },

  /* ================= FOOTER ================= */

  footer: {
    background: "#050F24",
    padding: "50px 30px 20px",
    marginTop: 40,
  },

  footerGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 30,
  },

  footerTitle: {
    fontSize: 20,
    marginBottom: 10,
  },

  footerHeading: {
    fontSize: 16,
    marginBottom: 10,
    color: "#a5b4fc",
  },

  footerText: {
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 6,
  },

  link: {
    cursor: "pointer",
    marginBottom: 8,
    opacity: 0.8,
  },

  socialRow: {
    display: "flex",
    gap: 10,
    fontSize: 20,
  },

  social: {
    cursor: "pointer",
  },

  copy: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 12,
    opacity: 0.6,
  },

  iconWrap: {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 42,
  height: 42,
  borderRadius: 12,
  background: "rgba(65,105,225,0.12)",
  marginBottom: 10,
},

cardText: {
  fontSize: 15,
  fontWeight: 600,
  textAlign: "center",
},
};