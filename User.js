const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  name:{type:String,required:true,trim:true}, email:{type:String,required:true,unique:true,lowercase:true,trim:true},
  password:{type:String,required:true}, phone:{type:String,default:''}, role:{type:String,enum:['patient','doctor','admin'],default:'patient'},
  avatar:{type:String,default:''}, notifications:[{title:String,message:String,read:{type:Boolean,default:false},createdAt:{type:Date,default:Date.now}}]
},{timestamps:true});
module.exports = mongoose.model('User',userSchema);
