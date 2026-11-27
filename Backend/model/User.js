import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
const UserSchema=new Schema({
   referralID: {
    type:String,
    required:true,
    unique:true,
    },
    referredBy: { type: String, default: null, uppercase: true, trim: true },
    teamOwnerID: { 
        type: String, 
        default: null, 
        uppercase: true,
        trim: true, 
        index: true 
    },

    name:{
        type:String,
        required:true
    },
    relationType:{
type:String,
required:true,
default:"Son of",
enum:["Son of", "Daughter of", "Wife of"]
    },
    relationName:{
        type:String,
        required:true
    },
    
    gender:{
        type:String,
        required:true,
        enum:["male","female","others"]
    },
    contact_no:{
        type:String,
        required:true,
        unique:true,
        minLength:10,
        maxLength:10
    },
aadhaar_no:{
    type:String,
    unique:true,
    minLength:12,
    maxLength:12,
    required:true
},
    aadhaarPhoto: { type: String, default: "" },
    pan:{
        type:String,
        required:true,
        unique:true,
        sparse:true,
        uppercase:true,
        match:/^[A-Z]{5}[0-9]{4}[A-Z]$/
    },
    panPhoto: { type: String, default: "" },
    email:{
        type:String,
        required:true,
        unique:true
    },
    photo: { type: String, default: "" },
    dob: { type: Date },
    fullAddress: { type: String, trim: true },
    state: { type: String, trim: true },
    district: { type: String, trim: true },
    city: { type: String, trim: true },
    pincode: { type: String, trim: true, maxlength: 10 },
    bankAccountNumber: { type: String, trim: true },
    bankName: { type: String, trim: true },
    branchName: { type: String, trim: true },
    accountType: { type: String, trim: true },
    ifscCode: { type: String, trim: true, uppercase: true },
    nomineeName: { type: String, trim: true },
    nomineeMobile: { type: String, trim: true, maxlength: 15 },
    nomineeRelation: { type: String, trim: true },
    nomineeDob: { type: Date },
    memberType: { type: String, trim: true },
    dateOfOperation: { type: Date },
    status: { type: String, enum: ["active", "disabled"], default: "active", lowercase: true, trim: true },
    rank_id: { type: Number, default: null, min: 1 },
    password:{
        type:String,
        required:true
    }
},
{
    timestamps:true
})

UserSchema.pre("validate", async function () {
  if (!this.isNew) return;

  let candidate;
  do {
    candidate = `VI${Math.floor(100000 + Math.random() * 900000)}`;
  } while (await this.constructor.exists({ referralID: candidate }));

  this.referralID = candidate;
});

UserSchema.pre("save",async function(){
    const User=this;
    if(!User.isModified("password")){
        return ;
    }
    const salt= await bcrypt.genSalt(10);
    this.password=await bcrypt.hash(this.password,salt);
})

UserSchema.methods.matchPassword=async function(password){
    return await bcrypt.compare(password,this.password);
}

export default mongoose.model("User",UserSchema);
