
import bcrypt from 'bcrypt'
import connectDB from './db/connection.js'
import User from './models/User.js'




const userRegister = async ()=>{
    
    try{
        connectDB()
        const hashPassword = await bcrypt.hash("admin",10)
        const newUser = new User({
            name:"Admin",
            email:"admin@gamil.com",
            password:hashPassword,
            role:"admin"
        })
        await newUser.save()
        console.log("Admin user created successfully");
    }
    catch(error){
          console.log(error)
    }
}

userRegister();
