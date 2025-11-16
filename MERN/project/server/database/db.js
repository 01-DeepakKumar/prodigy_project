import mongoose from 'mongoose';

const Connection = async (USERNAME,PASSWORD) => {
  const url = `mongodb+srv://${USERNAME}:${PASSWORD}@cluster0.taitbrl.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

  try {
    await mongoose.connect(url, {
      useUnifiedTopology: true,
      useNewUrlParser: true,
    });
    console.log('✅  Connected to MongoDB');
  } catch (error) {
    console.log('❌ Error while connecting to the database:', error.message);
  }
};

export default Connection;
