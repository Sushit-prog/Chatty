import User from "../models/user.model.js"
import {Message} from "../models/message.model.js"

import cloudinary from "../lib/cloudinary.js"


export const getUsersForSidebar = async(req,res)=>{
  try {
    const loggedInUser = req.user._id
    
  } catch (error) {
    
  }
}

export const getMessages = async(req,res)=>{}

export const sendMessage = async(req,res)=>{}