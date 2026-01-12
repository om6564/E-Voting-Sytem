const mongoose = require("mongoose");

const electionSchema = new mongoose.Schema({
  status: {
    type: String,
    enum: ["idle", "running", "ended", "results_declared"],
    default: "idle",
  },
  startedAt: { type: Date },
  endedAt: { type: Date },
});

module.exports = mongoose.model("Election", electionSchema);