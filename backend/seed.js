const dotenv = require('dotenv');
const mongoose = require('mongoose');
const Activity = require('./models/Activity');

dotenv.config();

// Helper to create YYYY-MM-DD relative to today so weekly dashboard stats look realistic
function daysAgo(count) {
  const date = new Date();
  date.setDate(date.getDate() - count);
  return date.toISOString().slice(0, 10);
}

const sampleActivities = [
  {
    title: 'Morning Run',
    sport: 'Running',
    distance: 8.2,
    duration: 42,
    pace: 5.12,
    date: daysAgo(1),
    location: 'Bangalore'
  },
  {
    title: 'Evening Lake Ride',
    sport: 'Cycling',
    distance: 22.5,
    duration: 58,
    pace: 2.58,
    date: daysAgo(2),
    location: 'Cubbon Park Loop'
  },
  {
    title: 'Sunset Neighborhood Walk',
    sport: 'Walking',
    distance: 4.5,
    duration: 50,
    pace: 11.11,
    date: daysAgo(3),
    location: 'Indiranagar'
  },
  {
    title: 'Weekend Ridge Trail',
    sport: 'Hiking',
    distance: 11.4,
    duration: 135,
    pace: 11.84,
    date: daysAgo(5),
    location: 'Nandi Hills'
  },
  {
    title: 'Tempo 5K Training',
    sport: 'Running',
    distance: 5.0,
    duration: 24,
    pace: 4.8,
    date: daysAgo(6),
    location: 'Kanteerava Track'
  },
  {
    title: 'Recovery Park Jog',
    sport: 'Running',
    distance: 6.0,
    duration: 36,
    pace: 6.0,
    date: daysAgo(10),
    location: 'Lalbagh Botanical Garden'
  }
];

async function seedDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('Missing MONGODB_URI environment variable.');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    const existingCount = await Activity.countDocuments();
    if (existingCount > 0) {
      console.log(`Database already has ${existingCount} activities. Skipping seed.`);
    } else {
      await Activity.insertMany(sampleActivities);
      console.log(`Inserted ${sampleActivities.length} sample activities.`);
    }
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
