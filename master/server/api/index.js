import express from "express";
import cors from "cors";
import { getPosts, addPost, getMessages, addMessage, getEvents, addEvent } from "../../forge-core/db/db.js";

const app = express();
app.use(cors());
app.use(express.json());

// Feed
app.get("/api/community/feed", (req,res)=> res.json(getPosts()));
app.post("/api/community/feed", (req,res)=> res.json(addPost(req.body)));

// Messages
app.get("/api/community/messages", (req,res)=> res.json(getMessages()));
app.post("/api/community/messages", (req,res)=> res.json(addMessage(req.body)));

// Events
app.get("/api/community/events", (req,res)=> res.json(getEvents()));
app.post("/api/community/events", (req,res)=> res.json(addEvent(req.body)));

// Printful mock
app.get("/api/printful/products",(req,res)=>{
  res.json([{id:1,name:"Ash2Armor Hoodie",thumbnail:"/img/ash2armor.png"}]);
});

// Stripe mock
app.post("/api/stripe/create-checkout-session",(req,res)=>{
  res.json({url:"https://checkout.stripe.com/pay/test_session"});
});

// Riffusion mock
app.post("/riffusion",(req,res)=>{
  res.json({url:"/audio/generated-track.mp3"});
});

// Voiceclone mock
app.post("/api/voiceclone",(req,res)=>{
  res.json({url:"/audio/voiceclone.mp3"});
});

// Vision mock
app.post("/api/vision/gen",(req,res)=>{
  res.json({url:"/img/generated.png"});
});
app.post("/api/vision/video",(req,res)=>{
  res.json({url:"/video/generated.mp4"});
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`ForgeOS API running on ${PORT}`));
