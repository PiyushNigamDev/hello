
import mongoose from "mongoose";
import bcrypt from "bcrypt";


const addressSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    contact: {
      type: String,
      required: true,
      match: /^[0-9]{10}$/,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    landmark: {
      type: String,
      default: "",
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    pincode: {
      type: String,
      required: true,
      trim: true,
    },

    addressType: {
      type: String,
      enum: ["Home", "Office", "Other"],
      default: "Home",
    },

    isDefault: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);



const TravellerSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: true,
    },
    dateOfBirth: {
      type: Date,
      required: true,
    },
    travellerType: {
      type: String,
      enum: ["Adult", "Child", "Infant"],
      required: true,
    },
    nationality: {
      type: String,
      default: "Indian",
    },
    passportNumber: {
      type: String,
      default: "",
      trim: true,
    },
    passportExpiryDate: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);


const userSchema = new mongoose.Schema(
  {
    userID: {
  type: String,
  unique: true,
  index: true,
},
fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    contact: {
      type: String,
      required: true,
      match: /^[0-9]{10}$/,
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
    },

    role: {
      type: String,
      enum: ["Customer", "Admin"],
      default: "Customer",
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
    addresses: {
  type: [addressSchema],
  default: [],
},

travellers: {
  type: [TravellerSchema],
  default: [],
},
  },
  {
    timestamps: true,
  }
);

// HASH PASSWORD BEFORE SAVING
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// COMPARE PASSWORD DURING LOGIN
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};


// AUTO GENERATE USER ID
userSchema.pre("validate", async function () {
  if (this.isNew && !this.userID) {
    let userID;
    let exists = true;

    while (exists) {
      const randomNumber = Math.floor(100000 + Math.random() * 900000);

      userID = `VH${randomNumber}`;

      exists = await mongoose.models.User.exists({ userID });
    }

    this.userID = userID;
  }
});

const UserModel = mongoose.model("User", userSchema);

export default UserModel;
