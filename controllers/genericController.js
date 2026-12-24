import Generic from '../models/GenericModel.js';

const getAllData = async (req, res) => {
  try {
    const data = await Generic.find({}).sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


import mongoose from 'mongoose';

// Define a schema for call_logs (adjust fields as needed)
const callLogSchema = new mongoose.Schema({}, { strict: false, collection: 'call_logs' });

// Use a separate connection for exotel_db
const exotelDB = mongoose.createConnection(
  process.env.MONGO_URI_CALLLOGS,
);

const CallLog = exotelDB.model('CallLog', callLogSchema, 'call_logs');

export const getCallData = async (req, res) => {
  try {
    const data = await CallLog.find({});
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export { getAllData };