// "use client";

// import Link from "next/link";

// export default function MobileLayout({ children }: any) {
//   return (
//     <div style={styles.app}>
//       <div style={styles.content}>{children}</div>

//       {/* BOTTOM NAV */}
//       <div style={styles.nav}>
//         <Link href="/mobile">Home</Link>
//         <Link href="/mobile/rooms">Rooms</Link>
//         <Link href="/mobile/bookings">Bookings</Link>
//         <Link href="/mobile/profile">Profile</Link>
//         <Link href="/mobile/settings">About</Link>
//         <Link href="/mobile/support">Contact</Link>
//       </div>
//     </div>
//   );
// }

// const styles: any = {
//   app: {
//     height: "100vh",
//     display: "flex",
//     flexDirection: "column",
//     background: "#0b1220",
//     color: "white",
//   },

//   content: {
//     flex: 1,
//     overflowY: "auto",
//     paddingBottom: 70,
//   },

//   nav: {
//     position: "fixed",
//     bottom: 0,
//     left: 0,
//     right: 0,
//     height: 60,
//     background: "rgba(17,24,39,0.95)",
//     display: "flex",
//     justifyContent: "space-around",
//     alignItems: "center",
//     borderTop: "1px solid rgba(255,255,255,0.1)",
//     backdropFilter: "blur(10px)",
//   },
// };

"use client";

// import Link from "next/link";
import { ReactNode } from "react";

export default function MobileLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div style={styles.app}>
      {/* MAIN CONTENT */}
      <div style={styles.content}>{children}</div>

    {/* BOTTOM NAV BAR */}
      {/* <div style={styles.nav}>
        <Link href="/mobile" style={styles.link}>
          Home
        </Link>

        <Link href="/mobile/rooms" style={styles.link}>
          Rooms
        </Link>

        <Link href="/mobile/bookings" style={styles.link}>
          Bookings
        </Link>

        <Link href="/mobile/profile" style={styles.link}>
          Profile
        </Link>
      </div> */}
    </div>
  );
}

const styles: any = {
  app: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "#0b1220",
    color: "white",
  },

  content: {
    flex: 1,
    overflowY: "auto",
    paddingBottom: 70,
  },

  nav: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    background: "rgba(17,24,39,0.95)",
    borderTop: "1px solid rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontSize: 14,
  },
};