import {
  Construction, Trash2, Lightbulb, Droplets, Waves, TrafficCone,
  Bus, TreePine, Zap, Building2, Wind, HelpCircle
} from 'lucide-react';

export const CATEGORIES = [
  { name: 'Roads & Potholes', icon: Construction, description: 'Potholes, broken roads, damaged pavements', color: '#c67c11' },
  { name: 'Garbage & Waste', icon: Trash2, description: 'Uncollected garbage, overflowing bins', color: '#0c9670' },
  { name: 'Streetlights', icon: Lightbulb, description: 'Non-working or damaged streetlights', color: '#e89b1f' },
  { name: 'Water Supply', icon: Droplets, description: 'No water, low pressure, contamination', color: '#2f7286' },
  { name: 'Drainage & Sewage', icon: Waves, description: 'Blocked drains, sewage overflow', color: '#215a6d' },
  { name: 'Traffic & Signals', icon: TrafficCone, description: 'Broken signals, traffic congestion', color: '#c53a27' },
  { name: 'Public Transport', icon: Bus, description: 'Bus stops, routes, transport issues', color: '#4a8fa2' },
  { name: 'Parks & Public Spaces', icon: TreePine, description: 'Damaged park equipment, upkeep', color: '#0b785c' },
  { name: 'Electricity', icon: Zap, description: 'Power cuts, exposed wiring, faults', color: '#e89b1f' },
  { name: 'Illegal Construction', icon: Building2, description: 'Unauthorized construction activity', color: '#193F52' },
  { name: 'Pollution', icon: Wind, description: 'Air, water, noise or land pollution', color: '#c53a27' },
  { name: 'Other', icon: HelpCircle, description: 'Any other civic issue', color: '#75aebd' }
];

export const STATUS_LIST = ['Pending', 'Verified', 'Assigned', 'In Progress', 'Resolved', 'Rejected'];

export const PRIORITY_LIST = ['Low', 'Medium', 'High', 'Critical'];

export const STATUS_STYLES = {
  Pending: 'bg-amber-50 text-amber-600 border border-amber-200',
  Verified: 'bg-civic-50 text-civic-600 border border-civic-200',
  Assigned: 'bg-civic-100 text-civic-700 border border-civic-200',
  'In Progress': 'bg-signal-50 text-signal-700 border border-signal-200',
  Resolved: 'bg-signal-100 text-signal-800 border border-signal-300',
  Rejected: 'bg-red-50 text-coral-600 border border-red-200'
};

export const PRIORITY_STYLES = {
  Low: 'bg-civic-50 text-civic-500 border border-civic-200',
  Medium: 'bg-amber-50 text-amber-600 border border-amber-200',
  High: 'bg-orange-50 text-orange-600 border border-orange-200',
  Critical: 'bg-red-50 text-coral-600 border border-red-200'
};

export const TIMELINE_STAGES = [
  'Complaint Submitted',
  'Complaint Verified',
  'Assigned to Department',
  'Officer Assigned',
  'Work In Progress',
  'Resolved',
  'Citizen Verification'
];

export const formatDate = (date) => {
  if (!date) return '-';
  return new Date(date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
};

export const formatDateTime = (date) => {
  if (!date) return '-';
  return new Date(date).toLocaleString('en-IN', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
};
