const express = require('express')
var cors = require('cors')
const app = express()
const port = 3000
const mongoose = require('mongoose');
app.use(cors())
app.use(express.json()); 
async function main() {
  await mongoose.connect("mongodb://localhost:27017/passwordmanager");


}
const passSchema = new mongoose.Schema({
  id:String,
  site: String,
  username:String,
  password:String
});
const password = mongoose.model('password', passSchema);

main();

app.get('/', async(req, res) => {
  const arr = await password.find({});
  res.send("DONE");
})
app.post('/', async(req, res) => {
  const data=req.body;
  const newpass=new password(data)
  await newpass.save();
  res.send('POST request')
})
app.delete('/', async(req, res) => {
  const {id}=req.body;
  await password.deleteOne({ id:id}); // returns {deletedCount: 1}
  res.send({ message: "Password deleted" });


})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

