import mongoose from 'mongoose';

const uri = 'mongodb+srv://greatstack:LmN7yiSqCR51JIu7@cluster0.qpxwnkd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(uri)
  .then(() => console.log('✅ Connected to MongoDB!'))
  .catch((err) => console.error('❌ Connection error:', err));


