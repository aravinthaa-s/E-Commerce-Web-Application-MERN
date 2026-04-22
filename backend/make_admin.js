const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/ecommerce-app')
  .then(async () => {
    console.log('Connected to DB...');
    const result = await mongoose.connection.db.collection('users').updateMany({}, { $set: { isAdmin: true } });
    console.log(`Updated ${result.modifiedCount} users to Admin.`);
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
