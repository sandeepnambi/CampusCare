
const mongoose = require('mongoose');
require('dotenv').config({ path: './backend/.env' });

const User = require('./backend/models/User');

const checkUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const users = await User.find({});
        console.log('Users in DB:');
        users.forEach(u => console.log(`Email: ${u.email}, Role: ${u.role}`));
        mongoose.connection.close();
    } catch (err) {
        console.error(err);
    }
};

checkUsers();
