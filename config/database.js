const mongoose = require("mongoose");

const db = () => {
  mongoose
    .connect(process.env.MONGO_URI).then(() => {
      console.log("mongoDB connect");
    }).catch(() => {
      console.log("err");
    });
};

module.exports = db;
