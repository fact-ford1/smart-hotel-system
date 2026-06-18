// "use client";

// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import { adminFetch } from "@/lib/adminFetch";

// export default function RoomDetailsPage() {
//   const { id } = useParams();
//   const router = useRouter();

//   const [room, setRoom] = useState<any>(null);
//   const [index, setIndex] = useState(0);
//   const [currentImage, setCurrentImage] =
//   useState(0);

//   async function loadRoom() {
//     const res = await adminFetch("/admin/rooms");
//     if (res?.ok) {
//       const found = res.rooms.find((r: any) => r._id === id);
//       setRoom(found);
//     }
//   }

//   useEffect(() => {
//     loadRoom();
//   }, []);

//   if (!room) {
//     return (
//       <div style={{ padding: 40 }}>
//         <h2>Loading room...</h2>
//       </div>
//     );
//   }

//   const images =
//     room.images?.length > 0
//       ? room.images
//       : [
//           "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
//           "https://images.unsplash.com/photo-1501117716987-c8e1ecb210c8",
//           "https://images.unsplash.com/photo-1445019980597-93fa8acb246c",
//         ];

//   const nextImage = () => {
//     setIndex((prev) => (prev + 1) % images.length);
//   };

//   const prevImage = () => {
//     setIndex((prev) => (prev - 1 + images.length) % images.length);
//   };

//   return (
//     <div style={{ background: "#0f172a", minHeight: "100vh", color: "#fff" }}>
      
//       {/* IMAGE SLIDER */}
//       <div
//         style={{
//           position: "relative",
//           height: "60vh",
//           overflow: "hidden",
//         }}
//       >
//         <img
//           src={images[index]}
//           style={{
//             width: "100%",
//             height: "100%",
//             objectFit: "cover",
//             filter: "brightness(70%)",
//           }}
//         />




// <img
//   src={`http://localhost:5000${room.images[currentImage]}`}
//   style={{
//     width: "100%",
//     height: 450,
//     objectFit: "cover",
//     borderRadius: 20,
//   }}
// />
//         {/* ARROWS */}
//         <button onClick={prevImage} style={arrowLeft}>
//           ‹
//         </button>

//         <button onClick={nextImage} style={arrowRight}>
//           ›
//         </button>



//         <button
//   onClick={() =>
//     setCurrentImage(
//       prev =>
//         (prev - 1 + room.images.length) %
//         room.images.length
//     )
//   }
// >
//   ◀
// </button>

// <button
//   onClick={() =>
//     setCurrentImage(
//       prev =>
//         (prev + 1) %
//         room.images.length
//     )
//   }
// >
//   ▶
// </button>

//         {/* TITLE OVERLAY */}
//         <div
//           style={{
//             position: "absolute",
//             bottom: 20,
//             left: 20,
//           }}
//         >
//           <h1 style={{ fontSize: 32 }}>
//             Room {room.roomNumber}
//           </h1>
//           <p style={{ color: "#ddd" }}>
//             {room.type.toUpperCase()} • ${room.price}/night
//           </p>
//         </div>
//       </div>

//       {/* DETAILS SECTION */}
//       <div style={{ padding: 30, background: "#fff", color: "#000" }}>
//         <h2>Room Details</h2>

//         <p style={{ marginTop: 10 }}>
//           This is a premium {room.type} room designed for comfort and luxury.
//           Enjoy high-speed internet, air conditioning, and 24/7 service.
//         </p>

//         {/* STATUS */}
//         <p style={{ marginTop: 10 }}>
//           <b>Status:</b>{" "}
//           <span
//             style={{
//               padding: "4px 10px",
//               borderRadius: 6,
//               background:
//                 room.status === "AVAILABLE"
//                   ? "green"
//                   : room.status === "MAINTENANCE"
//                   ? "orange"
//                   : "red",
//               color: "#fff",
//             }}
//           >
//             {room.status}
//           </span>
//         </p>

//         {/* BUTTONS */}
//         <div style={{ marginTop: 20 }}>
//           {room.status === "AVAILABLE" ? (
//             <button
//               onClick={() => router.push(`/booking?roomId=${room._id}`)}
//               style={bookBtn}
//             >
//               Book This Room
//             </button>
//           ) : (
//             <button disabled style={disabledBtn}>
//               Not Available
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// /* STYLES */
// const arrowLeft = {
//   position: "absolute",
//   top: "50%",
//   left: 20,
//   fontSize: 40,
//   background: "rgba(0,0,0,0.5)",
//   color: "#fff",
//   border: "none",
//   cursor: "pointer",
// };

// const arrowRight = {
//   position: "absolute",
//   top: "50%",
//   right: 20,
//   fontSize: 40,
//   background: "rgba(0,0,0,0.5)",
//   color: "#fff",
//   border: "none",
//   cursor: "pointer",
// };

// const bookBtn = {
//   padding: "12px 20px",
//   background: "#2563eb",
//   color: "#fff",
//   border: "none",
//   borderRadius: 10,
//   cursor: "pointer",
//   fontSize: 16,
// };

// const disabledBtn = {
//   padding: "12px 20px",
//   background: "#ccc",
//   color: "#666",
//   border: "none",
//   borderRadius: 10,
// };

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { adminFetch } from "@/lib/adminFetch";

export default function RoomDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const [room, setRoom] = useState<any>(null);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    async function loadRoom() {
      const res = await adminFetch("/admin/rooms");

      if (res?.ok) {
        const found = res.rooms.find(
          (r: any) => r._id === id
        );

        setRoom(found);
      }
    }

    loadRoom();
  }, [id]);

  if (!room) {
    return (
      <div style={{ padding: 40 }}>
        <h2>Loading room...</h2>
      </div>
    );
  }

  const images =
    room.images?.length > 0
      ? room.images
      : [
          "/hotel/default-room.jpg",
          "/hotel/default-room2.jpg",
          "/hotel/default-room3.jpg",
        ];

  const nextImage = () => {
    setCurrentImage(
      (prev) => (prev + 1) % images.length
    );
  };

  const prevImage = () => {
    setCurrentImage(
      (prev) =>
        (prev - 1 + images.length) %
        images.length
    );
  };

  return (
    <div
      style={{
        background: "#0f172a",
        minHeight: "100vh",
        color: "#fff",
      }}
    >
      {/* HERO IMAGE SECTION */}
      <div
        style={{
          position: "relative",
          height: "65vh",
          overflow: "hidden",
        }}
      >
        <Image
          src={
            images[currentImage].startsWith("http")
              ? images[currentImage]
              : `http://localhost:5000${images[currentImage]}`
          }
          alt={room.type}
          fill
          priority
          style={{
            objectFit: "cover",
            filter: "brightness(65%)",
          }}
        />

        {/* LEFT ARROW */}
        <button
          onClick={prevImage}
          style={arrowLeft}
        >
          ❮
        </button>

        {/* RIGHT ARROW */}
        <button
          onClick={nextImage}
          style={arrowRight}
        >
          ❯
        </button>

        {/* ROOM INFO */}
        <div
          style={{
            position: "absolute",
            bottom: 30,
            left: 30,
            zIndex: 2,
          }}
        >
          <h1
            style={{
              fontSize: 40,
              marginBottom: 10,
            }}
          >
            Room {room.roomNumber}
          </h1>

          <p
            style={{
              fontSize: 18,
              color: "#e5e7eb",
            }}
          >
            {room.type}
          </p>

          <h2
            style={{
              marginTop: 10,
              color: "#fbbf24",
            }}
          >
            ${room.price}/night
          </h2>
        </div>
      </div>

      {/* THUMBNAILS */}
      <div
        style={{
          display: "flex",
          gap: 10,
          overflowX: "auto",
          padding: 20,
          background: "#111827",
        }}
      >
        {images.map(
          (img: string, index: number) => (
            <div
              key={index}
              onClick={() =>
                setCurrentImage(index)
              }
              style={{
                position: "relative",
                width: 100,
                height: 70,
                borderRadius: 10,
                overflow: "hidden",
                cursor: "pointer",
                border:
                  currentImage === index
                    ? "3px solid #3b82f6"
                    : "2px solid transparent",
              }}
            >
              <Image
                src={
                  img.startsWith("http")
                    ? img
                    : `http://localhost:5000${img}`
                }
                alt=""
                fill
                style={{
                  objectFit: "cover",
                }}
              />
            </div>
          )
        )}
      </div>

      {/* DETAILS */}
      <div
        style={{
          background: "#fff",
          color: "#111",
          padding: 30,
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          marginTop: -10,
        }}
      >
        <h2>Room Details</h2>

        <p
          style={{
            marginTop: 15,
            lineHeight: 1.7,
          }}
        >
          Enjoy luxury accommodation,
          high-speed WiFi, smart keyless
          access, air conditioning,
          housekeeping, and premium
          hospitality services.
        </p>

        <div
          style={{
            marginTop: 20,
          }}
        >
          <strong>Status:</strong>

          <span
            style={{
              marginLeft: 10,
              padding: "6px 12px",
              borderRadius: 20,
              color: "#fff",
              background:
                room.status === "AVAILABLE"
                  ? "#16a34a"
                  : room.status ===
                    "MAINTENANCE"
                  ? "#f59e0b"
                  : "#ef4444",
            }}
          >
            {room.status}
          </span>
        </div>

        <div
          style={{
            marginTop: 30,
          }}
        >
          {room.status ===
          "AVAILABLE" ? (
            <button
              onClick={() =>
                router.push(
                  `/booking?roomId=${room._id}`
                )
              }
              style={bookBtn}
            >
              Book This Room
            </button>
          ) : (
            <button
              disabled
              style={disabledBtn}
            >
              Not Available
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const arrowLeft: any = {
  position: "absolute",
  left: 20,
  top: "50%",
  transform: "translateY(-50%)",
  zIndex: 10,
  width: 50,
  height: 50,
  borderRadius: "50%",
  border: "none",
  background: "rgba(0,0,0,.5)",
  color: "#fff",
  cursor: "pointer",
  fontSize: 24,
};

const arrowRight: any = {
  position: "absolute",
  right: 20,
  top: "50%",
  transform: "translateY(-50%)",
  zIndex: 10,
  width: 50,
  height: 50,
  borderRadius: "50%",
  border: "none",
  background: "rgba(0,0,0,.5)",
  color: "#fff",
  cursor: "pointer",
  fontSize: 24,
};

const bookBtn: any = {
  width: "100%",
  padding: "15px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: 12,
  cursor: "pointer",
  fontSize: 16,
  fontWeight: 600,
};

const disabledBtn: any = {
  width: "100%",
  padding: "15px",
  background: "#d1d5db",
  color: "#6b7280",
  border: "none",
  borderRadius: 12,
};