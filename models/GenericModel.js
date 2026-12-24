import mongoose from 'mongoose';

const collectionName = process.env.COLLECTION_NAME; // e.g., 'users'

const GenericSchema = new mongoose.Schema({}, { strict: false, collection: collectionName });

const Generic = mongoose.model('Generic', GenericSchema, collectionName);

export default Generic;