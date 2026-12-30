export const ISSUE_CATEGORIES = [
  { value: 'pothole', label: 'Pothole', color: 'bg-orange-500' },
  { value: 'streetlight', label: 'Street Light', color: 'bg-yellow-500' },
  { value: 'garbage', label: 'Garbage', color: 'bg-green-500' },
  { value: 'power_cut', label: 'Power Cut', color: 'bg-red-500' },
  { value: 'water_supply', label: 'Water Supply', color: 'bg-blue-500' },
  { value: 'other', label: 'Other', color: 'bg-gray-500' },
];

export const ISSUE_STATUS = [
  { value: 'pending', label: 'Pending', color: 'bg-amber-glow/10 text-amber-light' },
  { value: 'in_progress', label: 'In Progress', color: 'bg-blue-glow/10 text-blue-light' },
  { value: 'resolved', label: 'Resolved', color: 'bg-green-500/10 text-success' },
  { value: 'rejected', label: 'Rejected', color: 'bg-red-500/10 text-danger' },
];

export const ISSUE_PRIORITY = [
  { value: 'low', label: 'Low', color: 'text-gray-600' },
  { value: 'medium', label: 'Medium', color: 'text-yellow-600' },
  { value: 'high', label: 'High', color: 'text-orange-600' },
  { value: 'urgent', label: 'Urgent', color: 'text-red-600' },
];

export const DEFAULT_LOCATION = {
  lat: 28.6139,
  lng: 77.2090,
  address: 'New Delhi, India',
};