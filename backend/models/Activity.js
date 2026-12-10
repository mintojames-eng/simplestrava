const mongoose = require('mongoose');

const SUPPORTED_SPORTS = ['Running', 'Cycling', 'Walking', 'Hiking'];

const activitySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Activity title is required'],
      trim: true,
      minlength: [2, 'Activity title must be at least 2 characters'],
      maxlength: [100, 'Activity title cannot exceed 100 characters']
    },
    sport: {
      type: String,
      required: [true, 'Sport type is required'],
      trim: true,
      enum: {
        values: SUPPORTED_SPORTS,
        message: `Sport must be one of: ${SUPPORTED_SPORTS.join(', ')}`
      }
    },
    distance: {
      type: Number,
      required: [true, 'Distance is required'],
      validate: {
        validator: (value) => typeof value === 'number' && Number.isFinite(value) && value > 0,
        message: 'Distance must be a positive number'
      }
    },
    duration: {
      type: Number,
      required: [true, 'Duration is required'],
      validate: {
        validator: (value) => typeof value === 'number' && Number.isFinite(value) && value > 0,
        message: 'Duration must be a positive number'
      }
    },
    pace: {
      type: Number,
      required: [true, 'Pace is required'],
      validate: {
        validator: (value) => typeof value === 'number' && Number.isFinite(value) && value > 0,
        message: 'Pace must be a positive number'
      }
    },
    date: {
      type: String,
      required: [true, 'Activity date is required'],
      trim: true,
      validate: {
        validator: (value) => {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
            return false;
          }
          const parsed = new Date(`${value}T00:00:00Z`);
          return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value);
        },
        message: 'Date must be a valid date in YYYY-MM-DD format'
      }
    },
    location: {
      type: String,
      trim: true,
      default: '',
      maxlength: [100, 'Location cannot exceed 100 characters'],
      validate: {
        validator: (value) => value === '' || /^[a-zA-Z0-9\s,.'-]+$/.test(value),
        message: 'Location contains invalid characters'
      }
    }
  },
  {
    collection: 'activities',
    timestamps: true
  }
);

module.exports = mongoose.model('Activity', activitySchema);
module.exports.SUPPORTED_SPORTS = SUPPORTED_SPORTS;
