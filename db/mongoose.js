const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017');
const newDb = mongoose.connection;
newDb.on('error', (error) => {
  console.error('Connection error:', error);
});
newDb.on('open', () => {
  console.log('Connected to MongoDB');
}); 

