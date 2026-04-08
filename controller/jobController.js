const Job = require('../models/Jobs');

// GET
exports.getJobs = async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
};

// POST
exports.createJob = async (req, res) => {
  const job = new Job(req.body);
  await job.save();
  res.send("Job Added");
};

// DELETE
exports.deleteJob = async (req, res) => {
  await Job.findByIdAndDelete(req.params.id);
  res.send("Deleted");
};