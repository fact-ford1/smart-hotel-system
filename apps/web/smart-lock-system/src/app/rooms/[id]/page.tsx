// // // "use client";

// // // import { useEffect, useState } from "react";
// // // import { useParams, useRouter } from "next/navigation";
// // // import { adminFetch } from "@/lib/adminFetch";

// // // export default function RoomDetailsPage() {
// // //   const { id } = useParams();
// // //   const router = useRouter();

// // //   const [room, setRoom] = useState<any>(null);
// // //   const [index, setIndex] = useState(0);
// // //   const [currentImage, setCurrentImage] =
// // //   useState(0);

// // //   async function loadRoom() {
// // //     const res = await adminFetch("/admin/rooms");
// // //     if (res?.ok) {
// // //       const found = res.rooms.find((r: any) => r._id === id);
// // //       setRoom(found);
// // //     }
// // //   }

// // //   useEffect(() => {
// // //     loadRoom();
// // //   }, []);

// // //   if (!room) {
// // //     return (
// // //       <div style={{ padding: 40 }}>
// // //         <h2>Loading room...</h2>
// // //       </div>
// // //     );
// // //   }

// // //   const images =
// // //     room.images?.length > 0
// // //       ? room.images
// // //       : [
// // //           "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
// // //           "https://images.unsplash.com/photo-1501117716987-c8e1ecb210c8",
// // //           "https://images.unsplash.com/photo-1445019980597-93fa8acb246c",
// // //         ];

// // //   const nextImage = () => {
// // //     setIndex((prev) => (prev + 1) % images.length);
// // //   };

// // //   const prevImage = () => {
// // //     setIndex((prev) => (prev - 1 + images.length) % images.length);
// // //   };

// // //   return (
// // //     <div style={{ background: "#0f172a", minHeight: "100vh", color: "#fff" }}>
      
// // //       {/* IMAGE SLIDER */}
// // //       <div
// // //         style={{
// // //           position: "relative",
// // //           height: "60vh",
// // //           overflow: "hidden",
// // //         }}
// // //       >
// // //         <img
// // //           src={images[index]}
// // //           style={{
// // //             width: "100%",
// // //             height: "100%",
// // //             objectFit: "cover",
// // //             filter: "brightness(70%)",
// // //           }}
// // //         />




// // // <img
// // //   src={`http://localhost:5000${room.images[currentImage]}`}
// // //   style={{
// // //     width: "100%",
// // //     height: 450,
// // //     objectFit: "cover",
// // //     borderRadius: 20,
// // //   }}
// // // />
// // //         {/* ARROWS */}
// // //         <button onClick={prevImage} style={arrowLeft}>
// // //           ‹
// // //         </button>

// // //         <button onClick={nextImage} style={arrowRight}>
// // //           ›
// // //         </button>



// // //         <button
// // //   onClick={() =>
// // //     setCurrentImage(
// // //       prev =>
// // //         (prev - 1 + room.images.length) %
// // //         room.images.length
// // //     )
// // //   }
// // // >
// // //   ◀
// // // </button>

// // // <button
// // //   onClick={() =>
// // //     setCurrentImage(
// // //       prev =>
// // //         (prev + 1) %
// // //         room.images.length
// // //     )
// // //   }
// // // >
// // //   ▶
// // // </button>

// // //         {/* TITLE OVERLAY */}
// // //         <div
// // //           style={{
// // //             position: "absolute",
// // //             bottom: 20,
// // //             left: 20,
// // //           }}
// // //         >
// // //           <h1 style={{ fontSize: 32 }}>
// // //             Room {room.roomNumber}
// // //           </h1>
// // //           <p style={{ color: "#ddd" }}>
// // //             {room.type.toUpperCase()} • ${room.price}/night
// // //           </p>
// // //         </div>
// // //       </div>

// // //       {/* DETAILS SECTION */}
// // //       <div style={{ padding: 30, background: "#fff", color: "#000" }}>
// // //         <h2>Room Details</h2>

// // //         <p style={{ marginTop: 10 }}>
// // //           This is a premium {room.type} room designed for comfort and luxury.
// // //           Enjoy high-speed internet, air conditioning, and 24/7 service.
// // //         </p>

// // //         {/* STATUS */}
// // //         <p style={{ marginTop: 10 }}>
// // //           <b>Status:</b>{" "}
// // //           <span
// // //             style={{
// // //               padding: "4px 10px",
// // //               borderRadius: 6,
// // //               background:
// // //                 room.status === "AVAILABLE"
// // //                   ? "green"
// // //                   : room.status === "MAINTENANCE"
// // //                   ? "orange"
// // //                   : "red",
// // //               color: "#fff",
// // //             }}
// // //           >
// // //             {room.status}
// // //           </span>
// // //         </p>

// // //         {/* BUTTONS */}
// // //         <div style={{ marginTop: 20 }}>
// // //           {room.status === "AVAILABLE" ? (
// // //             <button
// // //               onClick={() => router.push(`/booking?roomId=${room._id}`)}
// // //               style={bookBtn}
// // //             >
// // //               Book This Room
// // //             </button>
// // //           ) : (
// // //             <button disabled style={disabledBtn}>
// // //               Not Available
// // //             </button>
// // //           )}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // /* STYLES */
// // // const arrowLeft = {
// // //   position: "absolute",
// // //   top: "50%",
// // //   left: 20,
// // //   fontSize: 40,
// // //   background: "rgba(0,0,0,0.5)",
// // //   color: "#fff",
// // //   border: "none",
// // //   cursor: "pointer",
// // // };

// // // const arrowRight = {
// // //   position: "absolute",
// // //   top: "50%",
// // //   right: 20,
// // //   fontSize: 40,
// // //   background: "rgba(0,0,0,0.5)",
// // //   color: "#fff",
// // //   border: "none",
// // //   cursor: "pointer",
// // // };

// // // const bookBtn = {
// // //   padding: "12px 20px",
// // //   background: "#2563eb",
// // //   color: "#fff",
// // //   border: "none",
// // //   borderRadius: 10,
// // //   cursor: "pointer",
// // //   fontSize: 16,
// // // };

// // // const disabledBtn = {
// // //   padding: "12px 20px",
// // //   background: "#ccc",
// // //   color: "#666",
// // //   border: "none",
// // //   borderRadius: 10,
// // // };

// // //---------------------------------------------------
// // // "use client";

// // // import { useEffect, useState } from "react";
// // // import { useParams, useRouter } from "next/navigation";
// // // import Image from "next/image";
// // // import { adminFetch } from "@/lib/adminFetch";

// // // export default function RoomDetailsPage() {
// // //   const { id } = useParams();
// // //   const router = useRouter();

// // //   const [room, setRoom] = useState<any>(null);
// // //   const [currentImage, setCurrentImage] = useState(0);

// // //   useEffect(() => {
// // //     async function loadRoom() {
// // //       const res = await adminFetch("/admin/rooms");

// // //       if (res?.ok) {

// // //         console.log("ROOM ID FROM URL:", id);
// // // console.log("ROOMS:", res.rooms);
// // //         const found = res.rooms.find(
// // //           (r: any) => r._id === id
// // //         );

// // //         setRoom(found);
// // //       }
// // //     }

// // //     loadRoom();
// // //   }, [id]);

// // //   if (!room) {
// // //     return (
// // //       <div style={{ padding: 40 }}>
// // //         <h2>Loading room...</h2>
// // //       </div>
// // //     );
// // //   }

// // //   const images =
// // //     room.images?.length > 0
// // //       ? room.images
// // //       : [
// // //           "/hotel/default-room.jpg",
// // //           "/hotel/default-room2.jpg",
// // //           "/hotel/default-room3.jpg",
// // //         ];

// // //   const nextImage = () => {
// // //     setCurrentImage(
// // //       (prev) => (prev + 1) % images.length
// // //     );
// // //   };

// // //   const prevImage = () => {
// // //     setCurrentImage(
// // //       (prev) =>
// // //         (prev - 1 + images.length) %
// // //         images.length
// // //     );
// // //   };

// // //   return (
// // //     <div
// // //       style={{
// // //         background: "#0f172a",
// // //         minHeight: "100vh",
// // //         color: "#fff",
// // //       }}
// // //     >
// // //       {/* HERO IMAGE SECTION */}
// // //       <div
// // //         style={{
// // //           position: "relative",
// // //           height: "65vh",
// // //           overflow: "hidden",
// // //         }}
// // //       >
// // //         <Image
// // //           src={
// // //             images[currentImage].startsWith("http")
// // //               ? images[currentImage]
// // //               : `http://localhost:5000${images[currentImage]}`
// // //           }
// // //           alt={room.type}
// // //           fill
// // //           priority
// // //           style={{
// // //             objectFit: "cover",
// // //             filter: "brightness(65%)",
// // //           }}
// // //         />

// // //         {/* LEFT ARROW */}
// // //         <button
// // //           onClick={prevImage}
// // //           style={arrowLeft}
// // //         >
// // //           ❮
// // //         </button>

// // //         {/* RIGHT ARROW */}
// // //         <button
// // //           onClick={nextImage}
// // //           style={arrowRight}
// // //         >
// // //           ❯
// // //         </button>

// // //         {/* ROOM INFO */}
// // //         <div
// // //           style={{
// // //             position: "absolute",
// // //             bottom: 30,
// // //             left: 30,
// // //             zIndex: 2,
// // //           }}
// // //         >
// // //           <h1
// // //             style={{
// // //               fontSize: 40,
// // //               marginBottom: 10,
// // //             }}
// // //           >
// // //             Room {room.roomNumber}
// // //           </h1>

// // //           <p
// // //             style={{
// // //               fontSize: 18,
// // //               color: "#e5e7eb",
// // //             }}
// // //           >
// // //             {room.type}
// // //           </p>

// // //           <h2
// // //             style={{
// // //               marginTop: 10,
// // //               color: "#fbbf24",
// // //             }}
// // //           >
// // //             ${room.price}/night
// // //           </h2>
// // //         </div>
// // //       </div>

// // //       {/* THUMBNAILS */}
// // //       <div
// // //         style={{
// // //           display: "flex",
// // //           gap: 10,
// // //           overflowX: "auto",
// // //           padding: 20,
// // //           background: "#111827",
// // //         }}
// // //       >
// // //         {images.map(
// // //           (img: string, index: number) => (
// // //             <div
// // //               key={index}
// // //               onClick={() =>
// // //                 setCurrentImage(index)
// // //               }
// // //               style={{
// // //                 position: "relative",
// // //                 width: 100,
// // //                 height: 70,
// // //                 borderRadius: 10,
// // //                 overflow: "hidden",
// // //                 cursor: "pointer",
// // //                 border:
// // //                   currentImage === index
// // //                     ? "3px solid #3b82f6"
// // //                     : "2px solid transparent",
// // //               }}
// // //             >
// // //               <Image
// // //                 src={
// // //                   img.startsWith("http")
// // //                     ? img
// // //                     : `http://localhost:5000${img}`
// // //                 }
// // //                 alt=""
// // //                 fill
// // //                 style={{
// // //                   objectFit: "cover",
// // //                 }}
// // //               />
// // //             </div>
// // //           )
// // //         )}
// // //       </div>

// // //       {/* DETAILS */}
// // //       <div
// // //         style={{
// // //           background: "#fff",
// // //           color: "#111",
// // //           padding: 30,
// // //           borderTopLeftRadius: 30,
// // //           borderTopRightRadius: 30,
// // //           marginTop: -10,
// // //         }}
// // //       >
// // //         <h2>Room Details</h2>

// // //         <p
// // //           style={{
// // //             marginTop: 15,
// // //             lineHeight: 1.7,
// // //           }}
// // //         >
// // //           Enjoy luxury accommodation,
// // //           high-speed WiFi, smart keyless
// // //           access, air conditioning,
// // //           housekeeping, and premium
// // //           hospitality services.
// // //         </p>

// // //         <div
// // //           style={{
// // //             marginTop: 20,
// // //           }}
// // //         >
// // //           <strong>Status:</strong>

// // //           <span
// // //             style={{
// // //               marginLeft: 10,
// // //               padding: "6px 12px",
// // //               borderRadius: 20,
// // //               color: "#fff",
// // //               background:
// // //                 room.status === "AVAILABLE"
// // //                   ? "#16a34a"
// // //                   : room.status ===
// // //                     "MAINTENANCE"
// // //                   ? "#f59e0b"
// // //                   : "#ef4444",
// // //             }}
// // //           >
// // //             {room.status}
// // //           </span>
// // //         </div>

// // //         <div
// // //           style={{
// // //             marginTop: 30,
// // //           }}
// // //         >
// // //           {room.status ===
// // //           "AVAILABLE" ? (
// // //             <button
// // //               onClick={() =>
// // //                 router.push(
// // //                   `/booking?roomId=${room._id}`
// // //                 )
// // //               }
// // //               style={bookBtn}
// // //             >
// // //               Book This Room
// // //             </button>
// // //           ) : (
// // //             <button
// // //               disabled
// // //               style={disabledBtn}
// // //             >
// // //               Not Available
// // //             </button>
// // //           )}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // const arrowLeft: any = {
// // //   position: "absolute",
// // //   left: 20,
// // //   top: "50%",
// // //   transform: "translateY(-50%)",
// // //   zIndex: 10,
// // //   width: 50,
// // //   height: 50,
// // //   borderRadius: "50%",
// // //   border: "none",
// // //   background: "rgba(0,0,0,.5)",
// // //   color: "#fff",
// // //   cursor: "pointer",
// // //   fontSize: 24,
// // // };

// // // const arrowRight: any = {
// // //   position: "absolute",
// // //   right: 20,
// // //   top: "50%",
// // //   transform: "translateY(-50%)",
// // //   zIndex: 10,
// // //   width: 50,
// // //   height: 50,
// // //   borderRadius: "50%",
// // //   border: "none",
// // //   background: "rgba(0,0,0,.5)",
// // //   color: "#fff",
// // //   cursor: "pointer",
// // //   fontSize: 24,
// // // };

// // // const bookBtn: any = {
// // //   width: "100%",
// // //   padding: "15px",
// // //   background: "#2563eb",
// // //   color: "#fff",
// // //   border: "none",
// // //   borderRadius: 12,
// // //   cursor: "pointer",
// // //   fontSize: 16,
// // //   fontWeight: 600,
// // // };

// // // const disabledBtn: any = {
// // //   width: "100%",
// // //   padding: "15px",
// // //   background: "#d1d5db",
// // //   color: "#6b7280",
// // //   border: "none",
// // //   borderRadius: 12,
// // // };

// // // export default function RoomDetailsPage() {
// // //   return (
// // //     <div>
// // //       <h1>ROOM DETAILS PAGE WORKING</h1>
// // //     </div>
// // //   );
// // // }

// // //-----------------------------------------------------
// // "use client";

// // import { useEffect, useState } from "react";
// // import { useParams, useRouter } from "next/navigation";
// // import { adminFetch } from "@/lib/adminFetch";

// // export default function RoomDetailsPage() {
// //   const { id } = useParams();
// //   const router = useRouter();

// //   const [room, setRoom] = useState<any>(null);
// //   const [currentImage, setCurrentImage] = useState(0);

// //   // ---------------- LOAD ROOM ----------------
// //   useEffect(() => {
// //     async function loadRoom() {
// //       const res = await adminFetch("/admin/rooms");

// //       if (res?.ok) {
// //         console.log("ROOM ID FROM URL:", id);
// //         console.log("ROOMS:", res.rooms);

// //         const found = res.rooms.find((r: any) => r._id === id);
// //         setRoom(found || null);
// //       }
// //     }

// //     loadRoom();
// //   }, [id]);

// //   // ---------------- LOADING ----------------
// //   if (!room) {
// //     return (
// //       <div style={{ padding: 40 }}>
// //         <h2>Loading room...</h2>
// //       </div>
// //     );
// //   }

// //   // ---------------- IMAGE SAFE HANDLING ----------------
// //   const images =
// //     room.images && room.images.length > 0
// //       ? room.images
// //       : [
// //           "/hotel/default-room.jpg",
// //           "/hotel/default-room2.jpg",
// //           "/hotel/default-room3.jpg",
// //         ];

// //   const getImageUrl = (img: string) => {
// //     if (!img) return "/hotel/default-room.jpg";
// //     if (img.startsWith("http")) return img;
// //     return img; // IMPORTANT: use /public folder directly (NO localhost prefix)
// //   };

// //   const nextImage = () => {
// //     setCurrentImage((prev) => (prev + 1) % images.length);
// //   };

// //   const prevImage = () => {
// //     setCurrentImage(
// //       (prev) => (prev - 1 + images.length) % images.length
// //     );
// //   };

// //   // ---------------- UI ----------------
// //   return (
// //     <div style={{ background: "#0f172a", minHeight: "100vh", color: "#fff" }}>
      
// //       {/* HERO IMAGE */}
// //       <div
// //         style={{
// //           position: "relative",
// //           height: "65vh",
// //           overflow: "hidden",
// //         }}
// //       >
// //         <img
// //           src={getImageUrl(images[currentImage])}
// //           alt={room.type}
// //           style={{
// //             width: "100%",
// //             height: "100%",
// //             objectFit: "cover",
// //             filter: "brightness(65%)",
// //           }}
// //         />

// //         {/* ARROWS */}
// //         <button onClick={prevImage} style={arrowLeft}>❮</button>
// //         <button onClick={nextImage} style={arrowRight}>❯</button>

// //         {/* ROOM INFO */}
// //         <div style={{ position: "absolute", bottom: 30, left: 30 }}>
// //           <h1 style={{ fontSize: 40 }}>Room {room.roomNumber}</h1>
// //           <p style={{ fontSize: 18, color: "#e5e7eb" }}>{room.type}</p>
// //           <h2 style={{ marginTop: 10, color: "#fbbf24" }}>
// //             ${room.price}/night
// //           </h2>
// //         </div>
// //       </div>

// //       {/* THUMBNAILS */}
// //       <div
// //         style={{
// //           display: "flex",
// //           gap: 10,
// //           overflowX: "auto",
// //           padding: 20,
// //           background: "#111827",
// //         }}
// //       >
// //         {images.map((img: string, index: number) => (
// //           <div
// //             key={index}
// //             onClick={() => setCurrentImage(index)}
// //             style={{
// //               width: 100,
// //               height: 70,
// //               borderRadius: 10,
// //               overflow: "hidden",
// //               cursor: "pointer",
// //               border:
// //                 currentImage === index
// //                   ? "3px solid #3b82f6"
// //                   : "2px solid transparent",
// //             }}
// //           >
// //             <img
// //               src={getImageUrl(img)}
// //               style={{
// //                 width: "100%",
// //                 height: "100%",
// //                 objectFit: "cover",
// //               }}
// //             />
// //           </div>
// //         ))}
// //       </div>

// //       {/* DETAILS */}
// //       <div
// //         style={{
// //           background: "#fff",
// //           color: "#111",
// //           padding: 30,
// //           borderTopLeftRadius: 30,
// //           borderTopRightRadius: 30,
// //         }}
// //       >
// //         <h2>Room Details</h2>

// //         <p style={{ marginTop: 15, lineHeight: 1.7 }}>
// //           Enjoy luxury accommodation, high-speed WiFi, smart keyless access,
// //           air conditioning, housekeeping, and premium hospitality services.
// //         </p>

// //         <div style={{ marginTop: 20 }}>
// //           <strong>Status:</strong>

// //           <span
// //             style={{
// //               marginLeft: 10,
// //               padding: "6px 12px",
// //               borderRadius: 20,
// //               color: "#fff",
// //               background:
// //                 room.status === "AVAILABLE"
// //                   ? "#16a34a"
// //                   : room.status === "MAINTENANCE"
// //                   ? "#f59e0b"
// //                   : "#ef4444",
// //             }}
// //           >
// //             {room.status}
// //           </span>
// //         </div>

// //         <div style={{ marginTop: 30 }}>
// //           {room.status === "AVAILABLE" ? (
// //             <button
// //               onClick={() =>
// //                 router.push(`/booking?roomId=${room._id}`)
// //               }
// //               style={bookBtn}
// //             >
// //               Book This Room
// //             </button>
// //           ) : (
// //             <button disabled style={disabledBtn}>
// //               Not Available
// //             </button>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // /* ---------------- STYLES ---------------- */

// // const arrowLeft: any = {
// //   position: "absolute",
// //   left: 20,
// //   top: "50%",
// //   transform: "translateY(-50%)",
// //   width: 45,
// //   height: 45,
// //   borderRadius: "50%",
// //   border: "none",
// //   background: "rgba(0,0,0,0.5)",
// //   color: "#fff",
// //   fontSize: 20,
// //   cursor: "pointer",
// // };

// // const arrowRight: any = {
// //   position: "absolute",
// //   right: 20,
// //   top: "50%",
// //   transform: "translateY(-50%)",
// //   width: 45,
// //   height: 45,
// //   borderRadius: "50%",
// //   border: "none",
// //   background: "rgba(0,0,0,0.5)",
// //   color: "#fff",
// //   fontSize: 20,
// //   cursor: "pointer",
// // };

// // const bookBtn: any = {
// //   width: "100%",
// //   padding: "15px",
// //   background: "#2563eb",
// //   color: "#fff",
// //   border: "none",
// //   borderRadius: 12,
// //   cursor: "pointer",
// //   fontSize: 16,
// //   fontWeight: 600,
// // };

// // const disabledBtn: any = {
// //   width: "100%",
// //   padding: "15px",
// //   background: "#d1d5db",
// //   color: "#6b7280",
// //   border: "none",
// //   borderRadius: 12,
// // };

// "use client";

// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import { adminFetch } from "@/lib/adminFetch";

// export default function RoomDetailsPage() {
//   const { id } = useParams();
//   const router = useRouter();

//   const [room, setRoom] = useState<any>(null);
//   const [currentImage, setCurrentImage] = useState(0);

//   // LOAD ROOM
//   useEffect(() => {
//     async function loadRoom() {
//       const res = await adminFetch("/admin/rooms");
//       if (res?.ok) {
//         const found = res.rooms.find((r: any) => r._id === id);
//         setRoom(found || null);
//       }
//     }
//     loadRoom();
//   }, [id]);

//   if (!room) {
//     return (
//       <div style={{ padding: 40, color: "#fff", background: "#0b1220", minHeight: "100vh" }}>
//         Loading room...
//       </div>
//     );
//   }

//   const images =
//     room.images?.length > 0
//       ? room.images
//       : ["/hotel/default-room.jpg"];

//   const next = () =>
//     setCurrentImage((p) => (p + 1) % images.length);

//   const prev = () =>
//     setCurrentImage((p) => (p - 1 + images.length) % images.length);

//   const getImage = (img: string) =>
//     img.startsWith("http") ? img : img;

//   return (
//     <div style={styles.page}>

//       {/* ================= HERO SLIDER ================= */}
//       <div style={styles.hero}>

//         <img
//           src={getImage(images[currentImage])}
//           style={styles.heroImage}
//         />

//         {/* overlay */}
//         <div style={styles.overlay} />

//         {/* navigation */}
//         <button onClick={prev} style={styles.leftBtn}>❮</button>
//         <button onClick={next} style={styles.rightBtn}>❯</button>

//         {/* room info */}
//         <div style={styles.heroInfo}>
//           <h1 style={styles.title}>Room {room.roomNumber}</h1>
//           <p style={styles.subtitle}>{room.type}</p>
//           <div style={styles.priceTag}>${room.price} / night</div>
//         </div>

//         {/* status badge */}
//         <div style={styles.badge(room.status)}>
//           {room.status}
//         </div>
//       </div>

//       {/* ================= MAIN SECTION ================= */}
//       <div style={styles.content}>

//         {/* LEFT SIDE */}
//         <div style={styles.left}>

//           <h2 style={styles.sectionTitle}>Overview</h2>

//           <p style={styles.text}>
//             Experience premium comfort with modern luxury interiors,
//             high-speed WiFi, smart access, 24/7 service, and
//             world-class hospitality designed for relaxation and convenience.
//           </p>

//           {/* FEATURES */}
//           <div style={styles.features}>
//             <div>🛏 King Size Bed</div>
//             <div>📶 Free High-Speed WiFi</div>
//             <div>❄ Air Conditioning</div>
//             <div>🧼 Daily Housekeeping</div>
//             <div>🚿 Private Bathroom</div>
//           </div>

//           {/* THUMBNAILS */}
//           <div style={styles.thumbs}>
//             {images.map((img: string, i: number) => (
//               <img
//                 key={i}
//                 src={getImage(img)}
//                 onClick={() => setCurrentImage(i)}
//                 style={{
//                   ...styles.thumb,
//                   border: currentImage === i ? "2px solid #3b82f6" : "none",
//                 }}
//               />
//             ))}
//           </div>
//         </div>

//         {/* RIGHT SIDE (BOOKING CARD) */}
//         <div style={styles.rightCard}>

//           <div style={styles.priceBox}>
//             <h2>${room.price}</h2>
//             <span>/ night</span>
//           </div>

//           <div style={styles.statusBox(room.status)}>
//             {room.status}
//           </div>

//           <button
//             disabled={room.status !== "AVAILABLE"}
//             onClick={() =>
//               router.push(`/booking?roomId=${room._id}`)
//             }
//             style={{
//               ...styles.bookBtn,
//               background:
//                 room.status === "AVAILABLE"
//                   ? "#2563eb"
//                   : "#6b7280",
//             }}
//           >
//             Book Now
//           </button>

//           <div style={styles.smallNote}>
//             Free cancellation • Pay at hotel • Instant confirmation
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ================= STYLES ================= */

// const styles: any = {

//   page: {
//     background: "#0b1220",
//     minHeight: "100vh",
//     color: "white",
//   },

//   hero: {
//     position: "relative",
//     height: "65vh",
//     overflow: "hidden",
//   },

//   heroImage: {
//     width: "100%",
//     height: "100%",
//     objectFit: "cover",
//   },

//   overlay: {
//     position: "absolute",
//     inset: 0,
//     background: "rgba(0,0,0,0.55)",
//   },

//   leftBtn: {
//     position: "absolute",
//     left: 20,
//     top: "50%",
//     transform: "translateY(-50%)",
//     fontSize: 30,
//     background: "rgba(0,0,0,0.5)",
//     border: "none",
//     color: "white",
//     padding: 10,
//     borderRadius: 50,
//     cursor: "pointer",
//   },

//   rightBtn: {
//     position: "absolute",
//     right: 20,
//     top: "50%",
//     transform: "translateY(-50%)",
//     fontSize: 30,
//     background: "rgba(0,0,0,0.5)",
//     border: "none",
//     color: "white",
//     padding: 10,
//     borderRadius: 50,
//     cursor: "pointer",
//   },

//   heroInfo: {
//     position: "absolute",
//     bottom: 30,
//     left: 30,
//   },

//   title: {
//     fontSize: 40,
//     fontWeight: "bold",
//   },

//   subtitle: {
//     opacity: 0.8,
//     marginTop: 5,
//   },

//   priceTag: {
//     marginTop: 10,
//     color: "#fbbf24",
//     fontSize: 20,
//   },

//   badge: (status: string) => ({
//     position: "absolute",
//     top: 20,
//     right: 20,
//     padding: "6px 12px",
//     borderRadius: 20,
//     fontSize: 12,
//     background:
//       status === "AVAILABLE"
//         ? "#16a34a"
//         : status === "MAINTENANCE"
//         ? "#f59e0b"
//         : "#ef4444",
//   }),

//   content: {
//     display: "grid",
//     gridTemplateColumns: "2fr 1fr",
//     gap: 30,
//     padding: 30,
//   },

//   left: {},

//   sectionTitle: {
//     fontSize: 22,
//     marginBottom: 10,
//   },

//   text: {
//     opacity: 0.8,
//     lineHeight: 1.7,
//   },

//   features: {
//     marginTop: 20,
//     display: "grid",
//     gap: 8,
//     opacity: 0.9,
//   },

//   thumbs: {
//     display: "flex",
//     gap: 10,
//     marginTop: 20,
//     overflowX: "auto",
//   },

//   thumb: {
//     width: 90,
//     height: 60,
//     objectFit: "cover",
//     borderRadius: 10,
//     cursor: "pointer",
//   },

//   rightCard: {
//     position: "sticky",
//     top: 20,
//     background: "#111827",
//     padding: 20,
//     borderRadius: 16,
//     height: "fit-content",
//   },

//   priceBox: {
//     display: "flex",
//     alignItems: "baseline",
//     gap: 5,
//     fontSize: 24,
//     fontWeight: "bold",
//   },

//   statusBox: (status: string) => ({
//     marginTop: 10,
//     padding: "6px 10px",
//     borderRadius: 10,
//     background:
//       status === "AVAILABLE"
//         ? "#16a34a"
//         : status === "MAINTENANCE"
//         ? "#f59e0b"
//         : "#ef4444",
//     width: "fit-content",
//   }),

//   bookBtn: {
//     marginTop: 20,
//     width: "100%",
//     padding: 14,
//     border: "none",
//     borderRadius: 10,
//     color: "white",
//     cursor: "pointer",
//     fontWeight: "bold",
//   },

//   smallNote: {
//     marginTop: 10,
//     fontSize: 12,
//     opacity: 0.6,
//   },
// };

"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useParams, useRouter } from "next/navigation";
import { adminFetch } from "@/lib/adminFetch";

type RoomRecord = {
  _id: string;
  roomNumber?: string | number;
  type?: string;
  price?: number;
  status?: string;
  images?: string[];
};

export default function RoomDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const [room, setRoom] = useState<RoomRecord | null>(null);
  const [currentImage, setCurrentImage] = useState(0);

  // LOAD ROOM
  // useEffect(() => {
  //   async function loadRoom() {
  //     const res = await adminFetch("/admin/rooms");
  //     if (res?.ok) {
  //       const found = res.rooms.find((r: any) => r._id === id);
  //       setRoom(found || null);
  //     }
  //   }
  //   loadRoom();
  // }, [id]);
  useEffect(() => {
  if (!id) return; // ✅ WAIT until id is ready

  async function loadRoom() {
    try {
      setRoom(null); // reset loading state

      const res = await adminFetch("/admin/rooms");

      console.log("ROOM ID:", id);
      console.log("ROOMS:", res?.rooms);

      if (res?.ok && Array.isArray(res.rooms)) {
        const found = res.rooms.find(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (r: any) => String(r._id) === String(id) // ✅ FIX HERE
        );

        console.log("FOUND ROOM:", found);

        if (!found) {
          console.warn("Room not found");
          return;
        }

        setRoom(found);
      }
    } catch (err) {
      console.error("LOAD ROOM ERROR:", err);
    }
  }

  loadRoom();
}, [id]);

  if (!room) {
    return (
      <div style={{ padding: 40, background: "#0b1220", color: "#fff", minHeight: "100vh" }}>
        Loading room...
      </div>
    );
  }

  const images =
    (room.images?.length ?? 0) > 0
      ? room.images ?? ["/hotel/default-room.jpg"]
      : ["/hotel/default-room.jpg"];

  const getImage = (img: string) => {
    if (!img) return "/hotel/default-room.jpg";
    if (img.startsWith("http")) return img;
    if (img.startsWith("/uploads")) return `http://localhost:5000${img}`;
    return img;
  };

  const next = () =>
    setCurrentImage((p) => (p + 1) % images.length);

  const prev = () =>
    setCurrentImage((p) => (p - 1 + images.length) % images.length);

  return (
    <div style={styles.page}>

      {/* ================= HERO (AIRBNB STYLE) ================= */}
      <div style={styles.hero}>

        <div style={styles.gradient} />

        <img
          src={getImage(images[currentImage])}
          alt={room.type || "Hotel room"}
          style={styles.heroImg}
        />

        {/* floating nav */}
        <button onClick={prev} style={styles.navLeft}>❮</button>
        <button onClick={next} style={styles.navRight}>❯</button>

        {/* AIRBNB STYLE INFO OVERLAY */}
        <div style={styles.heroInfo}>
          <div style={styles.tagRow}>
            <span style={styles.tag}>{room.type}</span>
            <span style={styles.tagAlt}>
              {room.status}
            </span>
          </div>

          <h1 style={styles.title}>
            Room {room.roomNumber}
          </h1>

          <p style={styles.subtitle}>
            Luxury stay • Smart access • Premium comfort
          </p>
        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div style={styles.content}>

        {/* LEFT SIDE */}
        <div style={styles.left}>

          <h2 style={styles.sectionTitle}>About this room</h2>

          <p style={styles.text}>
            Experience a premium hospitality environment designed for comfort,
            productivity, and relaxation. This room includes modern amenities,
            smart access, and hotel-grade service quality.
          </p>

          {/* FEATURES */}
          <div style={styles.features}>
            <div>🛏 King-size luxury bed</div>
            <div>📶 High-speed WiFi</div>
            <div>❄ Air conditioning</div>
            <div>🧼 Daily housekeeping</div>
            <div>🔐 Smart room access</div>
          </div>

          {/* THUMBNAILS */}
          <div style={styles.thumbs}>
            {images.map((img: string, i: number) => (
              <img
                key={i}
                src={getImage(img)}
                alt={`Room ${room.roomNumber || ""} image ${i + 1}`}
                onClick={() => setCurrentImage(i)}
                style={{
                  ...styles.thumb,
                  border:
                    currentImage === i
                      ? "2px solid #3b82f6"
                      : "none",
                }}
              />
            ))}
          </div>
        </div>

        {/* RIGHT SIDE (BOOKING CARD - BOOKING.COM STYLE) */}
        <div style={styles.right}>

          <div style={styles.priceBox}>
            <h2>${room.price}</h2>
            <span>/ night</span>
          </div>

          <div style={styles.ratingBox}>
            ⭐ 4.8 · Excellent · 120 reviews
          </div>

          <div style={styles.infoBox}>
            <div>✔ Free cancellation</div>
            <div>✔ Pay at hotel</div>
            <div>✔ Instant confirmation</div>
          </div>

          <div
            style={{
              marginTop: 12,
              padding: "8px 12px",
              borderRadius: 999,
              background: room.status === "AVAILABLE" ? "#10b981" : room.status === "MAINTENANCE" ? "#f59e0b" : "#ef4444",
              width: "fit-content",
              color: "white",
              fontWeight: 600,
            }}
          >
            {room.status}
          </div>

          <button
            disabled={room.status !== "AVAILABLE"}
            onClick={() =>
              router.push(`/booking?roomId=${room._id}`)
            }
            style={{
              marginTop: 16,
              padding: "14px 18px",
              borderRadius: 12,
              border: "none",
              background: room.status === "AVAILABLE" ? "#3b82f6" : "#9ca3af",
              color: "white",
              cursor: room.status === "AVAILABLE" ? "pointer" : "not-allowed",
              fontWeight: 700,
            }}
          >
            {room.status === "AVAILABLE"
              ? "Reserve / Book Now"
              : "Not Available"}
          </button>

          <p style={styles.small}>
            No credit card required to reserve
          </p>
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

type RoomDetailStyles = Record<string, CSSProperties>;

const styles: RoomDetailStyles = {

  page: {
    background: "#0b1220",
    minHeight: "100vh",
    color: "white",
  },

  /* HERO */
  hero: {
    position: "relative",
    height: "70vh",
    overflow: "hidden",
  },

  heroImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transform: "scale(1.02)",
  },

  gradient: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.1))",
    zIndex: 1,
  },

  navLeft: {
    position: "absolute",
    left: 20,
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 3,
    width: 45,
    height: 45,
    borderRadius: "50%",
    border: "none",
    background: "rgba(0,0,0,0.4)",
    color: "#fff",
    fontSize: 20,
    cursor: "pointer",
  },

  navRight: {
    position: "absolute",
    right: 20,
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 3,
    width: 45,
    height: 45,
    borderRadius: "50%",
    border: "none",
    background: "rgba(0,0,0,0.4)",
    color: "#fff",
    fontSize: 20,
    cursor: "pointer",
  },

  heroInfo: {
    position: "absolute",
    bottom: 30,
    left: 30,
    zIndex: 2,
  },

  tagRow: {
    display: "flex",
    gap: 8,
    marginBottom: 10,
  },

  tag: {
    background: "#3b82f6",
    padding: "4px 10px",
    borderRadius: 20,
    fontSize: 12,
  },

  tagAlt: {
    background: "#16a34a",
    padding: "4px 10px",
    borderRadius: 20,
    fontSize: 12,
  },

  title: {
    fontSize: 38,
    fontWeight: "bold",
  },

  subtitle: {
    opacity: 0.8,
    marginTop: 5,
  },

  /* MAIN CONTENT */
  content: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: 30,
    padding: 30,
  },

  left: {},

  sectionTitle: {
    fontSize: 22,
    marginBottom: 10,
  },

  text: {
    opacity: 0.8,
    lineHeight: 1.7,
  },

  features: {
    marginTop: 20,
    display: "grid",
    gap: 8,
    opacity: 0.9,
  },

  thumbs: {
    display: "flex",
    gap: 10,
    marginTop: 20,
  },

  thumb: {
    width: 90,
    height: 60,
    borderRadius: 10,
    objectFit: "cover",
    cursor: "pointer",
  },

  /* BOOKING CARD */
  right: {
    position: "sticky",
    top: 20,
    background: "#111827",
    padding: 20,
    borderRadius: 16,
    height: "fit-content",
  },

  priceBox: {
    display: "flex",
    alignItems: "baseline",
    gap: 5,
    fontSize: 26,
    fontWeight: "bold",
  },

  ratingBox: {
    marginTop: 10,
    fontSize: 14,
    opacity: 0.9,
  },

  infoBox: {
    marginTop: 15,
    fontSize: 13,
    opacity: 0.8,
    display: "grid",
    gap: 5,
  },

  status: {
    marginTop: 15,
    padding: "6px 10px",
    borderRadius: 10,
    width: "fit-content",
  },

  bookBtn: {
    marginTop: 20,
    width: "100%",
    padding: 14,
    borderRadius: 10,
    border: "none",
    fontWeight: "bold",
    color: "#fff",
    background: "#2563eb",
  },

  small: {
    marginTop: 10,
    fontSize: 12,
    opacity: 0.6,
    textAlign: "center",
  },
};
