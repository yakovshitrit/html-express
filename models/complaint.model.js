import monggose from 'mongoose'

const complaintSchema = new monggose.Schema({
    category:{type:String,required:true},
    message:{type:String,required:true},
    createdAt:{type:Date,default:Date.now}

})

const Complaint = monggose.model("complaint",complaintSchema)

export default Complaint;