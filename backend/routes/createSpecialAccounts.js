const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../models/User'); // Adjust path as needed

const specialAccounts = [
  {
    name: 'Main Admin',
    email: 'admin@gmail.com',
    password: 'adminadmin',
    role: 'admin'
  },
  {
    name: 'Business Owner',
    email: 'owner@gmail.com',
    password: 'owner@1234',
    role: 'owner'
  }
];

async function seedSpecialAccounts() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect('mongodb://localhost:27017/multirole_auth', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("Connected to MongoDB");

    console.log('Starting account seeding...');
    
    for (const account of specialAccounts) {
      console.log(`Processing ${account.role} account...`);
      const exists = await User.findOne({ email: account.email.toLowerCase() });
      
      if (!exists) {
        const salt = await bcrypt.genSalt(10);
        account.password = await bcrypt.hash(account.password, salt);
        const newUser = await User.create(account);
        console.log(`Created ${account.role} account:`, newUser.email);
      } else {
        console.log(`${account.role} account already exists:`, account.email);
      }
    }
    
    console.log('Account seeding completed');
  } catch (error) {
    console.error('Seeding error:', error);
    throw error;
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  }
}

// Execute the script
(async () => {
  try {
    await seedSpecialAccounts();
    console.log("Script finished successfully");
    process.exit(0);
  } catch (error) {
    console.error("Script failed:", error);
    process.exit(1);
  }
})();