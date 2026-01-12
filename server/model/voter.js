const mongoose = require("mongoose");

const VoterSchema = new mongoose.Schema({
  name: String,
  email: String,
  state: String,
  voterId: { type: String, unique: true },
  password: String,
  hasVoted: { type: Boolean, default: false }
});

module.exports = mongoose.model("Voter", VoterSchema);