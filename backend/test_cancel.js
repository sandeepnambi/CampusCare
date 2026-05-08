const mongoose = require('mongoose');
require('dotenv').config();
const Appointment = require('./models/Appointment');
const User = require('./models/User');

const testCancel = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to DB');

        const student = await User.findOne({ role: 'Student' });
        if (!student) {
            console.log('No student found');
            return;
        }

        const app = new Appointment({
            student: student._id,
            date: new Date(),
            time: '10:00 AM',
            status: 'Pending'
        });
        await app.save();
        console.log('Created appointment:', app._id);

        // Try to cancel as student
        const foundApp = await Appointment.findById(app._id);
        if (String(foundApp.student) === String(student._id) && foundApp.status === 'Pending') {
            foundApp.status = 'Cancelled';
            await foundApp.save();
            console.log('Cancelled successfully');
        } else {
            console.log('Cancel failed');
        }

        await Appointment.findByIdAndDelete(app._id);
        console.log('Cleaned up');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

testCancel();
