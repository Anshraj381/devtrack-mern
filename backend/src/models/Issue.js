
import mongoose from 'mongoose';

export const issueFields = {
  title: {
    type: String,
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 120,
  },

  description: {
    type: String,
    required: true,
    trim: true,
    minlength: 1,
    maxlength: 5000,
  },

  status: {
    type: String,
    required: true,
    enum: ['open', 'in_progress', 'resolved'],
    default: 'open',
  },

  priority: {
    type: String,
    required: true,
    enum: ['low', 'medium', 'high'],
    default: 'medium',
  },

  resolutionNotes: {
    type: String,
    trim: true,
    maxlength: 2000,
    default: '',
  },
};

const issueSchema = new mongoose.Schema(issueFields, {
  timestamps: true,
  collection: 'issues',
});

export default mongoose.model('Issue', issueSchema);
