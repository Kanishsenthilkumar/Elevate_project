import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const run = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('MONGO_URI is not set');
    process.exit(1);
  }
  try {
    const conn = await mongoose.connect(uri);
    const db = conn.connection.db;
    const collection = db.collection('customers');

    const indexes = await collection.indexes();
    const toDrop = indexes
      .filter(ix => ix.name === 'email_1' || ix.name === 'phone_1')
      .map(ix => ix.name);

    for (const name of toDrop) {
      try {
        console.log(`Dropping index ${name}...`);
        await collection.dropIndex(name);
      } catch (e) {
        console.warn(`Skip drop ${name}:`, e.message);
      }
    }

    // Recreate as partial unique indexes
    console.log('Creating partial unique indexes...');
    await collection.createIndex(
      { email: 1 },
      { unique: true, partialFilterExpression: { email: { $type: 'string' } } }
    );
    await collection.createIndex(
      { phone: 1 },
      { unique: true, partialFilterExpression: { phone: { $type: 'string' } } }
    );

    console.log('Indexes fixed.');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Failed to fix indexes:', err);
    process.exit(1);
  }
};

run();
