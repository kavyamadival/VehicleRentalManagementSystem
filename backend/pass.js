const mongoose = require('mongoose');
const Driver = require('./models/Driver'); // Adjust path if different

mongoose.connect('mongodb://localhost:27017/your-db-name', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(async () => {
  console.log('MongoDB connected');

  await Driver.findByIdAndUpdate(
    "67f0d0a5ac97ff94ef306409",
    {
      $set: {
        available: true,
        vehicleType: "2-Wheeler",
        license: "uploads/licenses/kavyaaa11-license.jpg",
        resume: "uploads/resumes/kavyaaa11-resume.pdf",
        experience: "2 years",
        vehicleDetails: {
          make: "Bajaj",
          model: "Pulsar",
          year: 2022,
          licensePlate: "KA01AB1234"
        }
      }
    }
  );

  console.log("Driver updated successfully");
  mongoose.disconnect();
})
.catch(err => {
  console.error("Connection failed:", err);
});
