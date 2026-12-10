const express = require('express');
const mongoose = require('mongoose');
const Activity = require('../models/Activity');

const router = express.Router();

/**
 * Validate that the incoming request body is a plain JSON object.
 */
function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Extract allowed activity fields from the request body.
 * For partial updates (PUT), only include fields present in the request.
 */
function buildActivityPayload(body, { partial = false } = {}) {
  const payload = {};

  if (!partial || body.title !== undefined) {
    payload.title = typeof body.title === 'string' ? body.title.trim() : body.title;
  }
  if (!partial || body.sport !== undefined) {
    payload.sport = typeof body.sport === 'string' ? body.sport.trim() : body.sport;
  }
  if (!partial || body.distance !== undefined) {
    payload.distance = body.distance !== undefined && body.distance !== '' ? Number(body.distance) : undefined;
  }
  if (!partial || body.duration !== undefined) {
    payload.duration = body.duration !== undefined && body.duration !== '' ? Number(body.duration) : undefined;
  }
  if (!partial || body.pace !== undefined) {
    payload.pace = body.pace !== undefined && body.pace !== '' ? Number(body.pace) : undefined;
  }
  if (!partial || body.date !== undefined) {
    payload.date = typeof body.date === 'string' ? body.date.trim() : body.date;
  }
  if (!partial || body.location !== undefined) {
    payload.location = typeof body.location === 'string' ? body.location.trim() : '';
  }

  return payload;
}

/**
 * Format Mongoose validation or cast errors into clean user-friendly messages.
 */
function getValidationErrorMessage(error) {
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((err) => err.message);
    return messages.join('. ');
  }
  if (error.name === 'CastError') {
    return 'Invalid input value provided.';
  }
  return null;
}

// GET /api/activities - Read all activities (supports ?sport=Running and ?search=Morning)
router.get('/', async (req, res, next) => {
  try {
    const { sport, search } = req.query;
    const filter = {};

    if (sport && sport !== 'All') {
      filter.sport = sport;
    }

    if (search && typeof search === 'string' && search.trim() !== '') {
      const escapedSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.title = { $regex: escapedSearch, $options: 'i' };
    }

    const activities = await Activity.find(filter).sort({ date: -1, createdAt: -1 });
    return res.status(200).json(activities);
  } catch (error) {
    return next(error);
  }
});

// GET /api/activities/:id - Read a single activity by ID
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid activity ID format.' });
    }

    const activity = await Activity.findById(id);
    if (!activity) {
      return res.status(404).json({ message: 'Activity not found.' });
    }

    return res.status(200).json(activity);
  } catch (error) {
    return next(error);
  }
});

// POST /api/activities - Create a new activity
router.post('/', async (req, res, next) => {
  try {
    if (!isPlainObject(req.body)) {
      return res.status(400).json({ message: 'Request body must be a valid JSON object.' });
    }

    const payload = buildActivityPayload(req.body, { partial: false });
    const createdActivity = await Activity.create(payload);
    return res.status(201).json(createdActivity);
  } catch (error) {
    const validationMessage = getValidationErrorMessage(error);
    if (validationMessage) {
      return res.status(400).json({ message: validationMessage });
    }
    return next(error);
  }
});

// PUT /api/activities/:id - Update an existing activity
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid activity ID format.' });
    }

    if (!isPlainObject(req.body) || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: 'Request body must contain fields to update.' });
    }

    const activity = await Activity.findById(id);
    if (!activity) {
      return res.status(404).json({ message: 'Activity not found.' });
    }

    const payload = buildActivityPayload(req.body, { partial: true });
    activity.set(payload);
    const updatedActivity = await activity.save();

    return res.status(200).json(updatedActivity);
  } catch (error) {
    const validationMessage = getValidationErrorMessage(error);
    if (validationMessage) {
      return res.status(400).json({ message: validationMessage });
    }
    return next(error);
  }
});

// DELETE /api/activities/:id - Delete an activity
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid activity ID format.' });
    }

    const deletedActivity = await Activity.findByIdAndDelete(id);
    if (!deletedActivity) {
      return res.status(404).json({ message: 'Activity not found.' });
    }

    return res.status(200).json({
      message: 'Activity deleted successfully.',
      id: deletedActivity._id
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
