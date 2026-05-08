require('dotenv').config();
console.log('MONGO_URI start:', process.env.MONGO_URI ? process.env.MONGO_URI.substring(0, 20) : 'undefined');
if (process.env.MONGO_URI && !process.env.MONGO_URI.startsWith('mongodb')) {
    console.log('WARNING: MONGO_URI does not start with mongodb!');
}
