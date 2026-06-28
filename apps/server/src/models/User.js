import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // NEW STRUCTURED NAME FIELDS
    firstName: { type: String },
    lastName: { type: String },
    surname: { type: String },

    // BACKWARD COMPATIBILITY (DO NOT REMOVE YET)
    fullName: { type: String },

    email: {
      type: String,
      sparse: true,
      lowercase: true,
    },

    // PHONE IS NOW PRIMARY IDENTITY FOR GUESTS
    phone: {
      type: String,
      required: function () {
        return this.role === "guest";
      },
      unique: true,
      sparse: true,
    },

    // PASSWORD LOGIC
    password: {
      type: String,
      required: function () {
        // Guests MUST have password (phone default)
        return this.role !== "guest";
      },
    },

    role: {
      type: String,
      enum: ["admin", "receptionist", "guest"],
      default: "guest",
    },

    // FORCE PASSWORD CHANGE AFTER AUTO-CREATION
    mustChangePassword: {
      type: Boolean,
      default: function () {
        return this.role === "guest";
      },
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

// AUTO-GENERATE fullName FOR COMPATIBILITY
userSchema.pre("save", function (next) {
  if (!this.fullName && (this.firstName || this.lastName || this.surname)) {
    this.fullName = `${this.firstName || ""} ${this.lastName || ""} ${this.surname || ""}`.trim();
  }
  next();
});

export default mongoose.model("User", userSchema);