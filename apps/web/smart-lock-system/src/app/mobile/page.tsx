"use client";

import { useState } from "react";
import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import {Inter} from "next/font/google";
import { Poppins } from "next/font/google";



const playfair = Playfair_Display({
  subsets: ["latin"],
});

const poppins = Poppins({ subsets: ["latin"], weight: "400" });

const inter = Inter({subsets:["vietnamese"]});

export default function MobileHotelApp() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div style={styles.app}>
      {/* ================= TOP NAV ================= */}
      <header style={styles.nav} className={playfair.className}>
        <div style={styles.left}>
          <div style={styles.logo}>🏨</div>
          <span  style={styles.hotelName}>Kiviz Execellent Lodge</span>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={styles.hamburger}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="#ffffff" viewBox="0 0 256 256"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"></path></svg>
        </button>
      </header>

      {/* MENU */}

       {menuOpen && (
        <div style={styles.menu}>
          {["Home", "Rooms", "Service", "Contact", "About"].map((item) => (
            <p key={item} style={styles.menuItem}>
              {item}
            </p>
          ))}
        </div>
      )}

     
      {/* ================= HERO ================= */}
      <section id="home" style={styles.hero}>
  <Image
    src="/mobile/background-image.jpg"
    alt="Hotel"
    fill
    priority
    style={styles.heroImage}
  />

  <div style={styles.heroOverlay}>
    {/* TOP NAV */}

    <div style={styles.topBar}>
      {/* <div style={styles.logoCard}>
        🏨 Royal Horizon
      </div> */}

      {/* <div style={styles.navLinks}>
        <button style={styles.activeNav}>Home</button>
        <button style={styles.navBtn}>Rooms</button>
        <button style={styles.navBtn}>Service</button>
        <button style={styles.navBtn}>Contact</button>
        <button style={styles.navBtn}>About</button>
      </div> */}

   <div style={styles.navbar} className={poppins.className}>
        <button
            style={styles.navBtn}
            onClick={() =>
            document
                .getElementById("home")
                ?.scrollIntoView({ behavior: "smooth" })
            }
        >
            Home
        </button>

        <button
            style={styles.navBtn}
            onClick={() =>
            document
                .getElementById("rooms")
                ?.scrollIntoView({ behavior: "smooth" })
            }
        >
            Rooms
        </button>

        <button
            style={styles.navBtn}
            onClick={() =>
            document
                .getElementById("service")
                ?.scrollIntoView({ behavior: "smooth" })
            }
        >
            Service
        </button>

        <button
            style={styles.navBtn}
            onClick={() =>
            document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
        >
            Contact
        </button>

        <button
            style={styles.navBtn}
            onClick={() =>
            document
                .getElementById("about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
        >
            About
        </button>
    </div>


    </div>
    {/* HERO CONTENT */}

    <div style={styles} >
      

        <h3 style={styles.smartCard}>
           <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#fff" viewBox="0 0 256 256"><path d="M216.57,39.43A80,80,0,0,0,83.91,120.78L28.69,176A15.86,15.86,0,0,0,24,187.31V216a16,16,0,0,0,16,16H72a8,8,0,0,0,8-8V208H96a8,8,0,0,0,8-8V184h16a8,8,0,0,0,5.66-2.34l9.56-9.57A79.73,79.73,0,0,0,160,176h.1A80,80,0,0,0,216.57,39.43ZM224,98.1c-1.09,34.09-29.75,61.86-63.89,61.9H160a63.7,63.7,0,0,1-23.65-4.51,8,8,0,0,0-8.84,1.68L116.69,168H96a8,8,0,0,0-8,8v16H72a8,8,0,0,0-8,8v16H40V187.31l58.83-58.82a8,8,0,0,0,1.68-8.84A63.72,63.72,0,0,1,96,95.92c0-34.14,27.81-62.8,61.9-63.89A64,64,0,0,1,224,98.1ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"></path></svg>
          Smart, keyless executive stays
        </h3>
      


        <div style={styles.heroContent}>

            <h1 style={styles.heroTitle} className={playfair.className}>
                Welcome to Kiviz Executive Lodge.    
            </h1>

            <p className={inter.className} style={styles.heroDescription}>
               Smart, secure executive stays in the heart of the city.
            </p>

        <div style={styles.contactDetails}>
<p style={styles.contactContent}><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#ffffff" viewBox="0 0 256 256"><path d="M200,224H150.54A266.56,266.56,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25a88,88,0,0,0-176,0c0,31.4,14.51,64.68,42,96.25A266.56,266.56,0,0,0,105.46,224H56a8,8,0,0,0,0,16H200a8,8,0,0,0,0-16ZM56,104a72,72,0,0,1,144,0c0,57.23-55.47,105-72,118C111.47,209,56,161.23,56,104Zm112,0a40,40,0,1,0-40,40A40,40,0,0,0,168,104Zm-64,0a24,24,0,1,1,24,24A24,24,0,0,1,104,104Z"></path></svg>Satellite,Accra</p>

<p style={styles.contactContent}> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#ffffff" viewBox="0 0 256 256"><path d="M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z"></path></svg>+233 301 234 567</p>

        </div>
            <div className={poppins.className} style={styles.heroButtons}>



                    <button style={styles.serviceBtn}>
                    Our Services
                    </button>

                    <button style={styles.bookBtn}>
                    Book a Room
                    </button>
            </div>
        </div>

    </div>
  </div>
</section>

      {/* ================ SERVICES ================= */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Why Choose Us</h2>

        <div style={styles.grid}>
          {["Luxury Rooms", "Fast Service", "24/7 Support", "Secure Stay"].map(
            (s) => (
              <div key={s} style={styles.card}>
                <p style={{ fontWeight: "bolder" }}>{s}</p>
                <p style={{ fontSize: 15, opacity: 0.7 }}>
                  Premium hospitality experience
                </p>
              </div>
            )
          )}
        </div>
      </section>

      {/* ================= ROOMS ================= */}
      <section id="rooms" style={styles.section}>
        <h2 style={styles.sectionTitle}>Featured Rooms</h2>

        <div style={styles.roomCard}>
          <Image
            src="/mobile/room1.jpg"
            alt="room"
            width={300}
            height={180}
            style={styles.roomImg}
          />

          <div style={styles.roomBody}>
            <h3>Deluxe Suite</h3>

            <p style={styles.roomMeta}>
              ⭐⭐⭐⭐ | 👤 2 Guests | 🛏️ Double Bed
            </p>

            <p style={styles.price}>$450 / night</p>

            <div style={styles.roomActions}>
              <button style={styles.smallBtn}>More Images</button>
              <button style={styles.bookBtn}>Book Now</button>
            </div>
          </div>
        </div>

        <div style={styles.roomCard}>
          <Image
            src="/mobile/room2.jpg"
            alt="room"
            width={300}
            height={180}
            style={styles.roomImg}
          />

          <div style={styles.roomBody}>
            <h3>Deluxe Suite</h3>

            <p style={styles.roomMeta}>
              ⭐⭐⭐⭐ | 👤 2 Guests | 🛏️ Double Bed
            </p>

            <p style={styles.price}>$450 / night</p>

            <div style={styles.roomActions}>
              <button style={styles.smallBtn}>More Images</button>
              <button style={styles.bookBtn}>Book Now</button>
            </div>
          </div>
        </div>

        <div style={styles.roomCard}>
          <Image
            src="/mobile/room3.jpg"
            alt="room"
            width={300}
            height={180}
            style={styles.roomImg}
          />

          <div style={styles.roomBody}>
            <h3>Deluxe Suite</h3>

            <p style={styles.roomMeta}>
              ⭐⭐⭐⭐ | 👤 2 Guests | 🛏️ Double Bed
            </p>

            <p style={styles.price}>$450 / night</p>

            <div style={styles.roomActions}>
              <button style={styles.smallBtn}>More Images</button>
              <button style={styles.bookBtn}>Book Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer id="about" style={styles.footer}>
        <div id="footer"> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#fff" viewBox="0 0 256 256"><path d="M216.57,39.43A80,80,0,0,0,83.91,120.78L28.69,176A15.86,15.86,0,0,0,24,187.31V216a16,16,0,0,0,16,16H72a8,8,0,0,0,8-8V208H96a8,8,0,0,0,8-8V184h16a8,8,0,0,0,5.66-2.34l9.56-9.57A79.73,79.73,0,0,0,160,176h.1A80,80,0,0,0,216.57,39.43ZM224,98.1c-1.09,34.09-29.75,61.86-63.89,61.9H160a63.7,63.7,0,0,1-23.65-4.51,8,8,0,0,0-8.84,1.68L116.69,168H96a8,8,0,0,0-8,8v16H72a8,8,0,0,0-8,8v16H40V187.31l58.83-58.82a8,8,0,0,0,1.68-8.84A63.72,63.72,0,0,1,96,95.92c0-34.14,27.81-62.8,61.9-63.89A64,64,0,0,1,224,98.1ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"></path></svg> <p> Kiviz <span> Executive Lodge</span></p></div>
        <p id="foot_p">Smart, secure executive stays. IoT door locks, instant online and USSD bookings, and round-the-clock comfort in the heart of the city</p>
       <div id="foot-design">
          <div id="explore">
            <p>Explore</p>
            <p>Home</p>
            <p>Rooms</p>
            <p>Services & About</p>
            <p>Contact</p>
          </div>
          <div id="smart_stays">
            <p>Smart Stays</p>
            <p>IoT Smart Locks</p>
            <p>USSD Booking</p>
            <p>Unique Access</p>
            <p>PINs</p>
          </div>

       </div>


        <p>© 2026 Kiviz Executive Logde. All rights reserved</p>
      </footer>
    </div>
  );
}
const styles: any = {
  app: {
    minHeight: "100vh",
    background: "#0b1220",
    color: "white",
    fontFamily: "Arial",
    overflowX: "hidden",
  },

  /* NAV */
  nav: {
    position: "fixed",
    top: 0,
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    padding: 15,
    background: "transparent",
    backdropFilter: "blur(10px)",
    zIndex: 10,
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },

  logo: {
    width: 35,
    height: 35,
    borderRadius: 8,
    background: "transparent",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    
  },

  hotelName: {
    fontWeight: "bold",
  },

  hamburger: {
    background: "transparent",
    border: "none",
    color: "white",
    fontSize: 22,
  },

  menu: {
    position: "fixed",
    top: 60,
    right: 10,
    background: "#111827",
    padding: 10,
    borderRadius: 10,
    zIndex: 20,
  },

  menuItem: {
    padding: 8,
    cursor: "pointer",
  },

  /* HERO */
//   hero: {
//     height: "100vh",
//     position: "relative",
//   },

  heroImg: {
    objectFit: "cover",
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(1, 1, 1, 0.5)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: 20,
  },

//   heroTitle: {
//     fontSize: 28,
//     fontWeight: "bold",
//   },

  heroSub: {
    opacity: 0.8,
    marginTop: 10,
  },

  heroInfo: {
    marginTop: 20,
    display: "flex",
    justifyContent: "space-between",
  },

  /* SECTION */
  section: {
    padding: 20,
    background:"#fff",
  },

  sectionTitle: {
    fontSize: 20,
    marginBottom: 15,
    color:"#000",
    fontWeight:"bolder",

  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(1, 1fr)",
    gap: 30,
  },

  card: {
    background: "#eceff5",
    padding: 30,
    borderRadius: 12,
    height:"250px",
    boxShadow:
      "0 0 10px 2px rgba(0,0,0,0.9)",
      color:"#000",
      marginBottom:30
  
  },

  /* ROOMS */
  roomCard: {
    background: "#111827",
    borderRadius: 15,
    overflow: "hidden",
  },

  roomImg: {
    width: "100%",
    height: "auto",
  },

  roomBody: {
    padding: 15,
  },

  roomMeta: {
    fontSize: 12,
    opacity: 0.8,
  },

  price: {
    marginTop: 10,
    fontWeight: "bold",
  },

  roomActions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 10,
  },

  smallBtn: {
    padding: 8,
    borderRadius: 8,
    border: "1px solid white",
    background: "transparent",
    color: "white",
  },

//   bookBtn: {
//     padding: 8,
//     borderRadius: 8,
//     background: "#2563eb",
//     border: "none",
//     color: "white",
//   },

  /* FOOTER */
  footer: {
    padding: 40,
    textAlign: "center",
    background: "#10378b",
    marginTop:"",
    height:"auto",
    rowGap:30,
    display:"flex",
    flexDirection:"column"
  },


  hero: {
  height: "100vh",
  position: "relative",
  background:"",
},

heroImage: {
  objectFit: "cover",
},

heroOverlay: {
  position: "absolute",
  inset: 0,
  background:
    "linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.4))",
  padding: "20px",
},

topBar: {
    marginTop:50,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
},

logoCard: {
  background: "white",
  color: "#111",
  padding: "10px 18px",
  borderRadius: "30px",
  fontWeight: "bold",
  fontSize: "14px",
},

navLinks: {
  display: "flex",
  gap: "8px",
},

activeNav: {
  background: "white",
  color: "#111",
  border: "none",
  borderRadius: "30px",
  padding: "10px 18px",
  fontWeight: "600",
},

navBtn: {
  background: "rgba(230, 17, 17, 0.12)",
  color: "white",
  border: "1px solid #fff",
  borderRadius: "30px",
  padding: "10px 18px",
  backdropFilter: "blur(8px)",
},

heroContent: {
  marginTop: "140px",
  maxWidth: "500px",
},

smallText: {
  color: "#f3e8d0",
  letterSpacing: "1px",
  fontSize: "13px",
},

heroTitle: {
  fontSize: "50px",
  fontWeight: 700,
  lineHeight: 1.05,
  color: "white",
  fontFamily:""
},

heroDescription: {
  marginTop: "40px",
  color: "#f1f5f9",
  maxWidth: "450px",
  lineHeight: 1,
  fontSize:"20px"
},

heroButtons: {
  display: "flex",
  gap: "15px",
  marginTop: "30px",
},

serviceBtn: {
  background: "#f4ead8",
  color: "#111",
  border: "none",
  borderRadius: "35px",
  padding: "14px 24px",
  fontWeight: "bold",
},

bookBtn: {
  background: "transparent",
  color: "white",
  border: "1px solid white",
  borderRadius: "35px",
  padding: "14px 24px",
  fontWeight: "bold",
},

smartCard: {
//   position: "absolute",
  bottom: "40px",
  right: "40px",
  background: "transparent",
  border: "3px solid rgba(255,255,255,0.3)",
  borderRadius: "28px",
  padding: "18px",
  width: "295px",
  height: "10px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  color: "#d8d8da",
  fontWeight: "bold",
  marginTop:"40px"
},

cardLabel: {
  color: "#64748b",
  fontSize: "13px",
},

cardTitle: {
  marginTop: "8px",
  fontSize: "24px",
  lineHeight: 1.2,
},

cardArrow: {
  width: "55px",
  height: "55px",
  borderRadius: "50%",
  background: "#f4ead8",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontSize: "24px",
},

navbar: {
//   position: "fixed",
  top: 0,
  left: 0,
  right: 0,

  display: "flex",
  flexWrap: "nowrap",     // Prevent wrapping

  overflowX: "auto",      // Allow horizontal scroll
  overflowY: "hidden",

  gap: "10px",

  padding: "12px 16px",

  background: "transparent",
  backdropFilter: "blur(10px)",

  zIndex: 9,

  scrollbarWidth: "none", // Firefox
  msOverflowStyle: "none", // IE
},
contactDetails:{
    marginTop:"20px",
    display:"flex",
    justifyContent:"space-between"
},
contactContent:{
    display:"flex",
}
};

