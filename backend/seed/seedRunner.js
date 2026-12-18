import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import Technology from '../models/Technology.js';
import IndiaProgress from '../models/IndiaProgress.js';
import FutureInnovation from '../models/FutureInnovation.js';
import ResearchItem from '../models/ResearchItem.js';
import Feedback from '../models/Feedback.js';
import {
  technologiesSeed,
  indiaProgressSeed,
  futureInnovationsSeed,
  researchItemsSeed,
} from './pptData.js';

dotenv.config();

export async function runSeed({ closeAfter = false } = {}) {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/railway_tech_platform';
  await connectDB(uri);

  await Technology.deleteMany({});
  await Technology.insertMany(technologiesSeed);

  await IndiaProgress.deleteMany({});
  await IndiaProgress.insertMany(indiaProgressSeed);

  await FutureInnovation.deleteMany({});
  await FutureInnovation.insertMany(futureInnovationsSeed);

  await ResearchItem.deleteMany({});
  await ResearchItem.insertMany(researchItemsSeed);

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@railtech.local').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'RailAdmin@2026';
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await User.create({
      name: 'Railway Platform Admin',
      email: adminEmail,
      passwordHash,
      role: 'admin',
    });
  }

  const feedbackCount = await Feedback.countDocuments();
  if (feedbackCount === 0) {
    await Feedback.insertMany([
      {
        name: 'Apoorva (Presentation Team)',
        email: 'team@railtech.local',
        topic: 'Kavach 4.0 & 5G-R Evolution',
        rating: 5,
        message: 'Initial seed entry verifying PPT alignment with Slide 10 and Slide 12.',
        status: 'reviewed',
      },
    ]);
  }

  if (closeAfter) {
    const mongoose = (await import('mongoose')).default;
    await mongoose.connection.close();
  }
}

const isDirectRun =
  process.argv[1] && process.argv[1].toLowerCase().includes('seedrunner.js');

if (isDirectRun) {
  runSeed({ closeAfter: true })
    .then(() => {
      console.log('Seed completed successfully using PPT presentation data.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seed failed:', err.message);
      process.exit(1);
    });
}
