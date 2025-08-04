const express = require("express");
const mongoose = require("mongoose")
const app = express();
const PORT = 3000;

// Middleware to parse JSON 
app.use(express.json()); 

const mongourl="mongodb+srv://thevbgroup7:123456@gsk@cluster0.n6ygjyz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(mongourl)
.then(
    ()=>{
        console.log("connected monogo")
    }
).catch(()=>{
    console.log("not connected")
})


// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
