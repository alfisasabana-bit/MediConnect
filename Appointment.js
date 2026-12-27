const mongoose = require('mongoose');
const appointmentSchema = new mongoose.Schema({
  patient:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true}, doctor:{type:mongoose.Schema.Types.ObjectId,ref:'Doctor',required:true},
  date:{type:Date,required:true}, reason:{type:String,default:''}, document:{type:String,default:''}, status:{type:String,enum:['pending','approved','rejected','completed','cancelled'],default:'pending'},
  visitSummary:{type:String,default:''}, prescription:{type:String,default:''}, cancellationReason:{type:String,default:''}
},{timestamps:true});
module.exports = mongoose.model('Appointment',appointmentSchema);
