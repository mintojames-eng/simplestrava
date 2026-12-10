export const SPORTS_OPTIONS = ['Running', 'Cycling', 'Walking', 'Hiking'];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'distance-desc', label: 'Distance: High to Low' },
  { value: 'distance-asc', label: 'Distance: Low to High' }
];

export const SPORT_STYLES = {
  Running: {
    badge: 'bg-orange-50 text-orange-700 border-orange-200',
    bar: 'bg-orange-500'
  },
  Cycling: {
    badge: 'bg-sky-50 text-sky-700 border-sky-200',
    bar: 'bg-sky-500'
  },
  Walking: {
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    bar: 'bg-emerald-500'
  },
  Hiking: {
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    bar: 'bg-amber-500'
  }
};

export function formatDistance(distance) {
  const value = Number(distance);
  if (!Number.isFinite(value)) return '0.0 km';
  return `${value.toFixed(1)} km`;
}

export function formatDuration(minutes) {
  const value = Number(minutes);
  if (!Number.isFinite(value) || value <= 0) return '0 min';
  const rounded = Math.round(value);
  if (rounded < 60) {
    return `${rounded} min`;
  }
  const hours = Math.floor(rounded / 60);
  const mins = rounded % 60;
  return mins === 0 ? `${hours}h` : `${hours}h ${mins}m`;
}

export function formatPace(pace) {
  const value = Number(pace);
  if (!Number.isFinite(value) || value <= 0) return '0.00 min/km';
  return `${value.toFixed(2)} min/km`;
}

export function formatDate(dateString) {
  if (!dateString) return 'N/A';
  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

/**
 * Search by activity title, filter by sport, and sort dynamically on the client.
 */
export function filterAndSortActivities(
  activities,
  { searchTerm = '', selectedSport = 'All', sortOption = 'newest' }
) {
  const normalizedTerm = searchTerm.trim().toLowerCase();

  const filtered = activities.filter((activity) => {
    const matchesSport = selectedSport === 'All' || activity.sport === selectedSport;
    const matchesTitle =
      normalizedTerm === '' ||
      (activity.title && activity.title.toLowerCase().includes(normalizedTerm));
    return matchesSport && matchesTitle;
  });

  return [...filtered].sort((a, b) => {
    switch (sortOption) {
      case 'oldest':
        return a.date.localeCompare(b.date);
      case 'distance-desc':
        return Number(b.distance) - Number(a.distance);
      case 'distance-asc':
        return Number(a.distance) - Number(b.distance);
      case 'newest':
      default:
        return b.date.localeCompare(a.date);
    }
  });
}

/**
 * Compute dashboard statistics using reduce, filter, and map.
 */
export function calculateDashboardStats(activities) {
  const totalActivities = activities.length;

  const totalDistance = activities.reduce((sum, item) => sum + Number(item.distance || 0), 0);
  const totalDuration = activities.reduce((sum, item) => sum + Number(item.duration || 0), 0);
  const paceSum = activities.reduce((sum, item) => sum + Number(item.pace || 0), 0);
  const averagePace = totalActivities > 0 ? paceSum / totalActivities : 0;

  // Weekly window: today and the previous 6 days (7 days total)
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 6);

  const weeklyActivities = activities.filter((activity) => {
    const activityDate = new Date(`${activity.date}T00:00:00`);
    return !Number.isNaN(activityDate.getTime()) && activityDate >= sevenDaysAgo && activityDate <= today;
  });

  const weeklyDistance = weeklyActivities.reduce((sum, item) => sum + Number(item.distance || 0), 0);
  const weeklyDuration = weeklyActivities.reduce((sum, item) => sum + Number(item.duration || 0), 0);

  const dailySeries = Array.from({ length: 7 }, (_, index) => {
    const dayDate = new Date(sevenDaysAgo);
    dayDate.setDate(sevenDaysAgo.getDate() + index);
    const isoDate = dayDate.toISOString().slice(0, 10);
    const dayLabel = dayDate.toLocaleDateString('en-US', { weekday: 'short' });

    const dayDistance = weeklyActivities
      .filter((item) => item.date === isoDate)
      .reduce((sum, item) => sum + Number(item.distance || 0), 0);

    return {
      date: isoDate,
      label: dayLabel,
      distance: Number(dayDistance.toFixed(1))
    };
  });

  const sportBreakdown = SPORTS_OPTIONS.map((sport) => {
    const matching = activities.filter((item) => item.sport === sport);
    const distance = matching.reduce((sum, item) => sum + Number(item.distance || 0), 0);
    return {
      sport,
      count: matching.length,
      distance: Number(distance.toFixed(1))
    };
  }).filter((entry) => entry.count > 0);

  const recentActivities = [...activities]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  return {
    totalActivities,
    totalDistance,
    totalDuration,
    averagePace,
    weeklyCount: weeklyActivities.length,
    weeklyDistance,
    weeklyDuration,
    dailySeries,
    sportBreakdown,
    recentActivities
  };
}

/**
 * Validate activity form inputs before sending JSON to the backend.
 */
export function validateActivityForm(formData) {
  const errors = {};

  if (!formData.title || formData.title.trim() === '') {
    errors.title = 'Activity title is required.';
  } else if (formData.title.trim().length < 2) {
    errors.title = 'Activity title must be at least 2 characters.';
  }

  if (!formData.sport || !SPORTS_OPTIONS.includes(formData.sport)) {
    errors.sport = 'Please select a sport.';
  }

  const distance = Number(formData.distance);
  if (formData.distance === '' || Number.isNaN(distance) || distance <= 0) {
    errors.distance = 'Distance must be greater than 0.';
  }

  const duration = Number(formData.duration);
  if (formData.duration === '' || Number.isNaN(duration) || duration <= 0) {
    errors.duration = 'Duration must be greater than 0.';
  }

  const pace = Number(formData.pace);
  if (formData.pace === '' || Number.isNaN(pace) || pace <= 0) {
    errors.pace = 'Pace must be greater than 0.';
  }

  if (!formData.date) {
    errors.date = 'Date is required.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(formData.date)) {
    errors.date = 'Please enter a valid date.';
  } else {
    const parsed = new Date(`${formData.date}T00:00:00Z`);
    if (Number.isNaN(parsed.getTime()) || !parsed.toISOString().startsWith(formData.date)) {
      errors.date = 'Please enter a valid date.';
    }
  }

  if (formData.location && formData.location.trim() !== '') {
    const trimmedLocation = formData.location.trim();
    if (!/^[a-zA-Z0-9\s,.'-]+$/.test(trimmedLocation)) {
      errors.location = 'Location contains invalid characters.';
    } else if (trimmedLocation.length > 100) {
      errors.location = 'Location cannot exceed 100 characters.';
    }
  }

  return errors;
}
