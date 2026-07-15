"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties, type SVGProps } from "react";
import useAuthGuard from "@/hooks/useAuthGuard";
import { adminFetch } from "@/lib/adminFetch";
import { adminThemeStyles, useAdminTheme } from "@/hooks/useAdminTheme";

type RoomStatus = "AVAILABLE" | "OCCUPIED" | "MAINTENANCE" | "OUT_OF_SERVICE";

type RoomRecord = {
  _id: string;
  roomNumber: string;
  type: string;
  price?: number;
  status?: RoomStatus;
  facilities?: string[];
  maintenance?: { reason?: string; startedAt?: string; resolvedAt?: string } | null;
  images?: string[];
};

const facilityOptions = [
  "Smart TV",
  "Air Conditioner",
  "Mini Fridge",
  "Balcony",
  "WiFi",
  "Room Service",
  "King Bed",
  "Workspace",
];

const API_BASE = "http://localhost:5000";

export default function RoomsAdminClient() {
  useAuthGuard("admin");
  const theme = useAdminTheme();
  const tokens = adminThemeStyles(theme);
  const themedInput = { ...styles.input, ...tokens.input };
  const themedChip = { ...styles.facilityChip, ...tokens.subtleSurface };

  const [rooms, setRooms] = useState<RoomRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [imageInputKey, setImageInputKey] = useState(0);
  const [selectedImages, setSelectedImages] = useState<FileList | null>(null);
  const [maintenanceNotes, setMaintenanceNotes] = useState<Record<string, string>>({});
  const [uploadingRoomId, setUploadingRoomId] = useState<string | null>(null);
  const [editingRoomId, setEditingRoomId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    roomNumber: "",
    type: "STANDARD",
    price: "",
  });
  const [editFacilities, setEditFacilities] = useState<string[]>([]);
  const [form, setForm] = useState({
    roomNumber: "",
    type: "STANDARD",
    price: "",
    status: "AVAILABLE" as RoomStatus,
    maintenanceReason: "",
  });
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);

  async function loadRooms() {
    const res = await adminFetch("/admin/rooms");
    if (res?.ok) {
      setRooms(res.rooms || []);
    } else {
      setMessage(res?.message || "Unable to load rooms.");
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadRooms();
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  function toggleFacility(facility: string) {
    setSelectedFacilities((prev) =>
      prev.includes(facility) ? prev.filter((item) => item !== facility) : [...prev, facility]
    );
  }

  function startEditRoom(room: RoomRecord) {
    setEditingRoomId(room._id);
    setEditForm({
      roomNumber: room.roomNumber || "",
      type: room.type || "STANDARD",
      price: room.price !== undefined ? String(room.price) : "",
    });
    setEditFacilities(room.facilities || []);
  }

  function cancelEditRoom() {
    setEditingRoomId(null);
    setEditForm({ roomNumber: "", type: "STANDARD", price: "" });
    setEditFacilities([]);
  }

  function toggleEditFacility(facility: string) {
    setEditFacilities((prev) =>
      prev.includes(facility) ? prev.filter((item) => item !== facility) : [...prev, facility]
    );
  }

  async function uploadImages(roomId: string, files: FileList | null) {
    if (!files || files.length < 5) {
      return { ok: false, message: "Select at least 5 images for the room slideshow." };
    }

    const formData = new FormData();
    Array.from(files).forEach((file) => formData.append("images", file));

    const token = localStorage.getItem("token");
    const res = await fetch(`${API_BASE}/admin/rooms/${roomId}/images`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      body: formData,
    });

    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) {
      return { ok: false, message: data?.message || "Image upload failed." };
    }

    return { ok: true, message: "Images uploaded." };
  }

  async function createRoom() {
    setMessage(null);

    if (!form.roomNumber.trim()) {
      setMessage("Please enter a room number.");
      return;
    }

    if (!selectedImages || selectedImages.length < 5) {
      setMessage("Please choose at least 5 images before creating the room.");
      return;
    }

    if (form.status === "MAINTENANCE" && !form.maintenanceReason.trim()) {
      setMessage("Please give a maintenance reason for this room.");
      return;
    }

    setLoading(true);

    const res = await adminFetch("/admin/rooms", {
      method: "POST",
      body: JSON.stringify({
        roomNumber: form.roomNumber.trim(),
        type: form.type,
        price: form.price ? Number(form.price) : 0,
        status: form.status,
        facilities: selectedFacilities,
        maintenance:
          form.status === "MAINTENANCE"
            ? { reason: form.maintenanceReason.trim() }
            : { reason: "" },
      }),
    });

    if (!res?.ok || !res.room?._id) {
      setLoading(false);
      setMessage(res?.message || "Unable to create room.");
      return;
    }

    const upload = await uploadImages(res.room._id, selectedImages);
    setLoading(false);

    if (!upload.ok) {
      setMessage(`Room created, but ${upload.message}`);
      await loadRooms();
      return;
    }

    setForm({
      roomNumber: "",
      type: "STANDARD",
      price: "",
      status: "AVAILABLE",
      maintenanceReason: "",
    });
    setSelectedFacilities([]);
    setSelectedImages(null);
    setImageInputKey((key) => key + 1);
    setMessage("Room created with facilities, status, and slideshow images.");
    await loadRooms();
  }

  async function replaceRoomImages(roomId: string, files: FileList | null) {
    setUploadingRoomId(roomId);
    const upload = await uploadImages(roomId, files);
    setUploadingRoomId(null);

    if (!upload.ok) {
      setMessage(upload.message);
      return;
    }

    setMessage("Room slideshow images updated.");
    await loadRooms();
  }

  async function markMaintenance(room: RoomRecord) {
    const reason = (maintenanceNotes[room._id] || room.maintenance?.reason || "").trim();

    if (!reason) {
      setMessage(`Please enter a maintenance reason for room ${room.roomNumber}.`);
      return;
    }

    const res = await adminFetch(`/admin/rooms/${room._id}/maintenance`, {
      method: "PATCH",
      body: JSON.stringify({ reason }),
    });

    if (res?.ok) {
      setMessage(`Room ${room.roomNumber} marked for maintenance.`);
      await loadRooms();
    } else {
      setMessage(res?.message || "Unable to mark room for maintenance.");
    }
  }

  async function restoreRoom(room: RoomRecord) {
    const res = await adminFetch(`/admin/rooms/${room._id}/restore`, {
      method: "PATCH",
    });

    if (res?.ok) {
      setMessage(`Room ${room.roomNumber} is available for booking.`);
      await loadRooms();
    } else {
      setMessage(res?.message || "Unable to set room as available.");
    }
  }

  async function updateRoom(room: RoomRecord) {
    if (!editForm.roomNumber.trim()) {
      setMessage("Please enter a room number before saving.");
      return;
    }

    const res = await adminFetch(`/admin/rooms/${room._id}`, {
      method: "PUT",
      body: JSON.stringify({
        roomNumber: editForm.roomNumber.trim(),
        type: editForm.type,
        price: editForm.price ? Number(editForm.price) : 0,
        facilities: editFacilities,
      }),
    });

    if (res?.ok) {
      setMessage(`Room ${editForm.roomNumber} updated.`);
      cancelEditRoom();
      await loadRooms();
    } else {
      setMessage(res?.message || "Unable to update room.");
    }
  }

  async function deleteRoom(room: RoomRecord) {
    const ok = window.confirm(`Delete room ${room.roomNumber}?`);
    if (!ok) return;

    const res = await adminFetch(`/admin/rooms/${room._id}`, {
      method: "DELETE",
    });

    if (res?.ok) {
      setMessage(`Room ${room.roomNumber} removed.`);
      await loadRooms();
    } else {
      setMessage(res?.message || "Unable to delete room.");
    }
  }

  return (
    <div style={{ ...styles.container, ...tokens.page }}>
      <div style={styles.header}>
        <div>
          <p style={styles.eyebrow}>Room inventory</p>
          <h1 style={styles.title}>Rooms Admin Panel</h1>
        </div>
        <button onClick={() => void loadRooms()} style={styles.iconButton} title="Refresh rooms">
          <RefreshIcon />
        </button>
      </div>

      {message ? <div style={styles.message}>{message}</div> : null}

      <section style={{ ...styles.panel, ...tokens.surface }}>
        <div style={styles.sectionHeader}>
          <PlusIcon />
          <h2 style={styles.sectionTitle}>Add room</h2>
        </div>

        <div style={styles.formGrid}>
          <input
            value={form.roomNumber}
            placeholder="Room number"
            onChange={(event) => setForm({ ...form, roomNumber: event.target.value })}
            style={themedInput}
          />
          <select
            value={form.type}
            onChange={(event) => setForm({ ...form, type: event.target.value })}
            style={themedInput}
          >
            <option value="STANDARD">Standard</option>
            <option value="DELUXE">Deluxe</option>
            <option value="SUITE">Suite</option>
            <option value="FAMILY">Family</option>
          </select>
          <input
            type="number"
            min="0"
            value={form.price}
            placeholder="Price"
            onChange={(event) => setForm({ ...form, price: event.target.value })}
            style={themedInput}
          />
        </div>

        <div style={styles.fieldGroup}>
          <div style={styles.label}>Facilities</div>
          <div style={styles.facilitiesGrid}>
            {facilityOptions.map((facility) => {
              const checked = selectedFacilities.includes(facility);
              return (
                <label
                  key={facility}
                  style={{ ...themedChip, ...(checked ? styles.facilityChipActive : {}) }}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleFacility(facility)}
                  style={styles.checkbox}
                  />
                  <span>{facility}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div style={styles.fieldGroup}>
          <div style={styles.label}>Booking status</div>
          <div style={styles.statusControls}>
            <button
              onClick={() => setForm({ ...form, status: "AVAILABLE", maintenanceReason: "" })}
              style={{
                ...styles.statusButton,
                ...tokens.subtleSurface,
                ...(form.status === "AVAILABLE" ? styles.statusButtonActive : {}),
              }}
            >
              <CheckCircleIcon />
              <span>Available for booking</span>
            </button>
            <button
              onClick={() => setForm({ ...form, status: "MAINTENANCE" })}
              style={{
                ...styles.statusButton,
                ...tokens.subtleSurface,
                ...(form.status === "MAINTENANCE" ? styles.statusButtonWarning : {}),
              }}
            >
              <WrenchIcon />
              <span>Maintenance</span>
            </button>
          </div>

          {form.status === "MAINTENANCE" ? (
            <input
              value={form.maintenanceReason}
              onChange={(event) => setForm({ ...form, maintenanceReason: event.target.value })}
              placeholder="Reason for maintenance"
              style={{ ...themedInput, marginTop: 10 }}
            />
          ) : null}
        </div>

        <div style={styles.fieldGroup}>
          <div style={styles.label}>Slideshow images</div>
          <input
            key={imageInputKey}
            type="file"
            multiple
            accept="image/*"
            onChange={(event) => setSelectedImages(event.target.files)}
            style={{ ...styles.fileInput, ...tokens.input }}
          />
          <p style={styles.helpText}>Choose at least 5 images for the room slideshow.</p>
        </div>

        <button onClick={() => void createRoom()} disabled={loading} style={styles.primaryButton}>
          <PlusIcon />
          <span>{loading ? "Creating..." : "Create room"}</span>
        </button>
      </section>

      <section style={styles.roomGrid}>
        {rooms.map((room) => (
          <article key={room._id} style={{ ...styles.roomCard, ...tokens.surface }}>
            <div style={styles.roomTopRow}>
              <div>
                <h3 style={styles.roomTitle}>Room {room.roomNumber}</h3>
                <p style={styles.roomMeta}>
                  {room.type || "Room"} {room.price ? `- $${room.price}` : ""}
                </p>
              </div>
              <span style={{ ...styles.statusBadge, ...statusStyle(room.status) }}>
                {formatStatus(room.status)}
              </span>
            </div>

            <div style={styles.facilityList}>
              {room.facilities?.length
                ? room.facilities.map((facility) => (
                    <span key={`${room._id}-${facility}`} style={styles.facilityPill}>
                      {facility}
                    </span>
                  ))
                : <span style={styles.muted}>No facilities selected</span>}
            </div>

            {editingRoomId === room._id ? (
              <div style={{ ...styles.editBox, ...tokens.subtleSurface }}>
                <div style={styles.formGrid}>
                  <input
                    value={editForm.roomNumber}
                    onChange={(event) => setEditForm({ ...editForm, roomNumber: event.target.value })}
                    placeholder="Room number"
                    style={themedInput}
                  />
                  <select
                    value={editForm.type}
                    onChange={(event) => setEditForm({ ...editForm, type: event.target.value })}
                    style={themedInput}
                  >
                    <option value="STANDARD">Standard</option>
                    <option value="DELUXE">Deluxe</option>
                    <option value="SUITE">Suite</option>
                    <option value="FAMILY">Family</option>
                  </select>
                  <input
                    type="number"
                    min="0"
                    value={editForm.price}
                    onChange={(event) => setEditForm({ ...editForm, price: event.target.value })}
                    placeholder="Price"
                    style={themedInput}
                  />
                </div>

                <div style={styles.editFacilities}>
                  {facilityOptions.map((facility) => {
                    const checked = editFacilities.includes(facility);
                    return (
                      <label
                        key={`${room._id}-edit-${facility}`}
                        style={{ ...themedChip, ...(checked ? styles.facilityChipActive : {}) }}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleEditFacility(facility)}
                          style={styles.checkbox}
                        />
                        <span>{facility}</span>
                      </label>
                    );
                  })}
                </div>

                <div style={styles.actionRow}>
                  <button onClick={() => void updateRoom(room)} style={styles.primaryButton}>
                    <CheckCircleIcon />
                    <span>Save changes</span>
                  </button>
                  <button onClick={cancelEditRoom} style={{ ...styles.secondaryPlainButton, ...tokens.subtleSurface }}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : null}

            <div style={styles.maintenanceBox}>
              <label style={styles.label}>Maintenance reason</label>
              <input
                value={maintenanceNotes[room._id] ?? room.maintenance?.reason ?? ""}
                onChange={(event) =>
                  setMaintenanceNotes((prev) => ({ ...prev, [room._id]: event.target.value }))
                }
                placeholder="Reason required before maintenance"
                style={themedInput}
              />
              {room.status === "MAINTENANCE" && room.maintenance?.reason ? (
                <p style={styles.helpText}>Current reason: {room.maintenance.reason}</p>
              ) : null}
            </div>

            <div style={styles.actionRow}>
              <button onClick={() => startEditRoom(room)} style={styles.editButton}>
                <EditIcon />
                <span>Edit</span>
              </button>
              <button
                onClick={() => void restoreRoom(room)}
                disabled={room.status === "AVAILABLE"}
                style={{
                  ...styles.secondaryButton,
                  ...(room.status === "AVAILABLE" ? styles.disabledButton : {}),
                }}
              >
                <CheckCircleIcon />
                <span>Available</span>
              </button>
              <button onClick={() => void markMaintenance(room)} style={styles.warningButton}>
                <WrenchIcon />
                <span>Maintenance</span>
              </button>
              <button onClick={() => void deleteRoom(room)} style={styles.deleteButton}>
                <TrashIcon />
                <span>Delete</span>
              </button>
            </div>

            <div style={styles.gallery}>
              {room.images?.length ? (
                room.images.slice(0, 8).map((image, index) => (
                  <Image
                    key={`${room._id}-${image}-${index}`}
                    src={image.startsWith("http") ? image : `${API_BASE}${image}`}
                    alt={`Room ${room.roomNumber} image ${index + 1}`}
                    width={180}
                    height={110}
                    unoptimized
                    style={styles.galleryImage}
                  />
                ))
              ) : (
                <div style={{ ...styles.emptyGallery, ...tokens.subtleSurface }}>No slideshow images</div>
              )}
            </div>

            <div style={styles.replaceGalleryRow}>
              <label style={{ ...styles.fileButton, ...tokens.subtleSurface }}>
                <ImageIcon />
                <span>{uploadingRoomId === room._id ? "Uploading..." : "Replace slideshow"}</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  disabled={uploadingRoomId === room._id}
                  onChange={(event) => void replaceRoomImages(room._id, event.target.files)}
                  style={styles.hiddenInput}
                />
              </label>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

function formatStatus(status?: string) {
  return (status || "AVAILABLE").replace(/_/g, " ");
}

function statusStyle(status?: string): CSSProperties {
  if (status === "MAINTENANCE") return { background: "#fef3c7", color: "#92400e" };
  if (status === "OCCUPIED") return { background: "#fee2e2", color: "#991b1b" };
  if (status === "OUT_OF_SERVICE") return { background: "#e5e7eb", color: "#374151" };
  return { background: "#dcfce7", color: "#166534" };
}

function PlusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

function RefreshIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 12a9 9 0 1 1-3-6.7" />
      <path d="M21 3v6h-6" />
    </svg>
  );
}

function CheckCircleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <path d="m9 11 3 3L22 4" />
    </svg>
  );
}

function WrenchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14.7 6.3a4 4 0 0 0-5 5L3 18v3h3l6.7-6.7a4 4 0 0 0 5-5l-2.8 2.8-2.1-2.1 2.8-2.8Z" />
    </svg>
  );
}

function TrashIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 6h18" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="m19 6-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </svg>
  );
}

function ImageIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
    </svg>
  );
}

function EditIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

const styles: Record<string, CSSProperties> = {
  container: {
    minHeight: "100vh",
    padding: 24,
    background: "#f8fafc",
    color: "#0f172a",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  eyebrow: {
    margin: "0 0 4px",
    color: "#2563eb",
    fontSize: 12,
    fontWeight: 800,
    textTransform: "uppercase",
  },
  title: {
    margin: 0,
    fontSize: 28,
    fontWeight: 800,
  },
  panel: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: 8,
    padding: 18,
    boxShadow: "0 8px 22px rgba(15, 23, 42, 0.06)",
  },
  sectionHeader: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },
  sectionTitle: {
    margin: 0,
    fontSize: 18,
    fontWeight: 800,
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 10,
  },
  input: {
    width: "100%",
    border: "1px solid #cbd5e1",
    borderRadius: 8,
    padding: "10px 12px",
    color: "#0f172a",
    background: "#fff",
    fontSize: 14,
  },
  fieldGroup: {
    marginTop: 14,
  },
  label: {
    display: "block",
    marginBottom: 8,
    fontSize: 13,
    fontWeight: 800,
    color: "inherit",
    opacity: 0.78,
  },
  facilitiesGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
  },
  facilityChip: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#cbd5e1",
    borderRadius: 8,
    padding: "8px 10px",
    background: "#fff",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 700,
  },
  facilityChipActive: {
    background: "#dbeafe",
    borderColor: "#60a5fa",
    color: "#1d4ed8",
  },
  checkbox: {
    accentColor: "#2563eb",
  },
  statusControls: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
  },
  statusButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#cbd5e1",
    borderRadius: 8,
    padding: "10px 12px",
    background: "#fff",
    color: "#334155",
    cursor: "pointer",
    fontWeight: 800,
  },
  statusButtonActive: {
    borderColor: "#22c55e",
    background: "#dcfce7",
    color: "#166534",
  },
  statusButtonWarning: {
    borderColor: "#f59e0b",
    background: "#fef3c7",
    color: "#92400e",
  },
  fileInput: {
    width: "100%",
    border: "1px dashed #94a3b8",
    borderRadius: 8,
    padding: 12,
    background: "#f8fafc",
  },
  helpText: {
    margin: "6px 0 0",
    color: "inherit",
    opacity: 0.72,
    fontSize: 12,
  },
  primaryButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    marginTop: 16,
    border: "none",
    borderRadius: 8,
    padding: "11px 14px",
    background: "#2563eb",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 800,
  },
  iconButton: {
    width: 40,
    height: 40,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid #cbd5e1",
    borderRadius: 8,
    background: "#fff",
    color: "#2563eb",
    cursor: "pointer",
  },
  message: {
    marginBottom: 12,
    border: "1px solid #bae6fd",
    borderRadius: 8,
    padding: "10px 12px",
    background: "#e0f2fe",
    color: "#075985",
    fontWeight: 700,
  },
  roomGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: 14,
    marginTop: 18,
  },
  roomCard: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: 8,
    padding: 16,
    boxShadow: "0 8px 22px rgba(15, 23, 42, 0.05)",
  },
  roomTopRow: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 10,
  },
  roomTitle: {
    margin: 0,
    fontSize: 18,
    fontWeight: 900,
  },
  roomMeta: {
    margin: "4px 0 0",
    color: "inherit",
    opacity: 0.72,
    fontSize: 13,
  },
  statusBadge: {
    borderRadius: 8,
    padding: "5px 8px",
    fontSize: 11,
    fontWeight: 900,
    textTransform: "uppercase",
  },
  facilityList: {
    display: "flex",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 12,
    minHeight: 30,
  },
  facilityPill: {
    borderRadius: 8,
    background: "#eef2ff",
    color: "#3730a3",
    padding: "5px 8px",
    fontSize: 12,
    fontWeight: 800,
  },
  muted: {
    color: "inherit",
    opacity: 0.6,
    fontSize: 13,
  },
  maintenanceBox: {
    marginTop: 12,
  },
  editBox: {
    marginTop: 12,
    padding: 12,
    border: "1px solid #dbeafe",
    borderRadius: 8,
    background: "#f8fbff",
  },
  editFacilities: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 10,
  },
  actionRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
  },
  secondaryButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    border: "1px solid #86efac",
    borderRadius: 8,
    padding: "8px 10px",
    background: "#dcfce7",
    color: "#166534",
    cursor: "pointer",
    fontWeight: 800,
  },
  secondaryPlainButton: {
    border: "1px solid #cbd5e1",
    borderRadius: 8,
    padding: "8px 10px",
    background: "#fff",
    color: "#334155",
    cursor: "pointer",
    fontWeight: 800,
  },
  editButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    border: "1px solid #bfdbfe",
    borderRadius: 8,
    padding: "8px 10px",
    background: "#eff6ff",
    color: "#1d4ed8",
    cursor: "pointer",
    fontWeight: 800,
  },
  warningButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    border: "1px solid #fbbf24",
    borderRadius: 8,
    padding: "8px 10px",
    background: "#fef3c7",
    color: "#92400e",
    cursor: "pointer",
    fontWeight: 800,
  },
  deleteButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    border: "1px solid #fecaca",
    borderRadius: 8,
    padding: "8px 10px",
    background: "#fef2f2",
    color: "#991b1b",
    cursor: "pointer",
    fontWeight: 800,
  },
  disabledButton: {
    opacity: 0.6,
    cursor: "not-allowed",
  },
  gallery: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(86px, 1fr))",
    gap: 8,
    marginTop: 14,
  },
  galleryImage: {
    width: "100%",
    height: 86,
    objectFit: "cover",
    borderRadius: 8,
  },
  emptyGallery: {
    border: "1px dashed #cbd5e1",
    borderRadius: 8,
    padding: 12,
    color: "#64748b",
    fontSize: 13,
    textAlign: "center",
  },
  replaceGalleryRow: {
    marginTop: 10,
  },
  fileButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    border: "1px solid #cbd5e1",
    borderRadius: 8,
    padding: "8px 10px",
    background: "#f8fafc",
    color: "#334155",
    cursor: "pointer",
    fontWeight: 800,
    fontSize: 13,
  },
  hiddenInput: {
    display: "none",
  },
};
