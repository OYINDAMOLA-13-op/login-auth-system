
//this script connects my frontend to the database. and also my server is here
// we get the req from our frontend and we also send the response to our frontend after we have alredy created the logindetails in json format using the post method, we send it back in text format so the user can login

const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const model = require('./model')
const bcrypt = require('bcrypt')
const app = express()
mongoose.connect("mongodb+srv://celebritydeveloper1:Ehs457wJ8Ye3vksh@cluster0.25p3hhp.mongodb.net/")
app.use(express.json())
app.use(cors())



app.post('/register', async (req, res)=>{
// we are trying to destructure the req we get from our front end here

const {regEmail, regPassword} = req.body
  //user validation. if user details alredy exist, we call code in the if block.  but if not we call code in the else block
    try{
        const email_check = await model.findOne({regEmail})
        if(email_check){
            return res.status(400).send('"This Email Addresss Already Exist')
        }
   else{
         //hasing password for security purposes and also creating new user credentials, save hashed password as our new password 

         const hash_pass = await bcrypt.hash(regPassword, 10)
         await model.create({regEmail, regPassword:hash_pass})
         return res.status(200).send("user created succesfully")


   }


    } catch(error){
        res.status(500).send(error)

    }

})



app.post('/login', async (req, res) =>{
const {logEmail, logPassword} = req.body
// if entered email does not match the registered email, we should send an error message

    try{
 const user = await model.findOne({regEmail:logEmail})
 if(!user){
    return res.status(400).send("User Not Found")
 }
 const isMatch = await bcrypt.compare(logPassword, user.regPassword)
 if(!isMatch){
    return res.status(400).send("password is incorrect")
 }

  return res.status(400).send("Login Succesfull")
    } 
    catch(error){
        res.status(500).send(error)
  console.log(error)
    }
})





const port = 8000
app.listen(port, ()=>{
console.log(`app is running on ${port}`)
})
