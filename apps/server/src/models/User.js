import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },

    email: {
      type: String,
      sparse: true,
    },

    phone: {
      type: String,
      sparse: true,
    },

    password: {
      type: String,
      required: function () {
        return this.role !== "guest";
      },
    },

   role: {
  type: String,
  enum: ["admin", "receptionist", "guest"],
  default: "guest",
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

export default mongoose.model("User", userSchema);