const mongoose = require('mongoose');
const doctorSchema = new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,unique:true}, fullName:{type:String,required:true}, email:String, phone:String, address:String,
  specialization:{type:String,required:true}, experience:{type:Number,default:0}, fees:{type:Number,default:0}, timings:{type:String,default:'09:00 - 17:00'},
  bio:{type:String,default:''}, qualifications:{type:String,default:''}, status:{type:String,enum:['pending','approved','rejected'],default:'pending'},
  availableDays:{type:[String],default:['Monday','Tuesday','Wednesday','Thursday','Friday']}, rating:{type:Number,default:4.8}
},{timestamps:true});
module.exports = mongoose.model('Doctor',doctorSchema);
