// const express = require('express');
// const cors = require('cors');
// const mongoose = require('mongoose');
// const Booking = require('./booking');

// const app = express();


// app.use(express.json());
// app.use(cors());

// // connect DB
// mongoose.connect('mongodb://localhost:27017/hotel');

// // test route
// app.get('/', (req, res) => {
//   res.send("Server is working");
// });
// // ADD booking
// app.post('/add', async (req, res) => {
//   const data = await Booking.create(req.body);
//   res.send(data);
// });
// // VIEW bookings
// app.get('/view', async (req, res) => {
//   const data = await Booking.find();
//   res.send(data);
// });
// app.get('/addtest', async (req, res) => {
//   const data = await Booking.create({
//     name: "madhu",
//     phone: "1234567890",
//     people: 4,
//     date: "2026-04-30",
//     time: "7PM"
//   });

//   res.send(data);
// });

// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/restaurant")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Booking Schema
const bookingSchema = new mongoose.Schema({
  name: String,
  people: Number,
  table: Number
});

const Booking = mongoose.model("Booking", bookingSchema);

// =======================
// ADD BOOKING
// =======================
app.post("/add", async (req, res) => {
  try {
    const { name, people, table } = req.body;

    const newBooking = new Booking({
      name,
      people,
      table
    });

    await newBooking.save();

    res.json({ message: "Booking saved successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

// =======================
// VIEW BOOKINGS
// =======================
app.get("/view", async (req, res) => {
  try {
    const data = await Booking.find();
    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Server start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});