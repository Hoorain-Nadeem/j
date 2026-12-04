import mongoose from 'mongoose';

export async function connectDB() {
  mongoose.set('strictQuery', true);
  await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://hoorain2192010_db_user:hoorain123@cluster0.bsdfiy8.mongodb.net/MaintainIQ');
  console.log('MongoDB connected');
}
