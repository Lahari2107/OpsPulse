const mongoose = require('mongoose');
const { SEVERITIES, STATUSES } = require('../utils/constants');

const timelineEntrySchema = new mongoose.Schema(
  {
    from: { type: String, enum: STATUSES }, // absent on the creation entry
    to: { type: String, enum: STATUSES, required: true },
    note: {
      type: String,
      trim: true,
      maxlength: [500, 'note must be at most 500 characters'],
      default: '',
    },
    at: { type: Date, default: Date.now },
  },
  { _id: false }
);

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'title is required'],
      trim: true,
      minlength: [5, 'title must be at least 5 characters'],
      maxlength: [100, 'title must be at most 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'description must be at most 1000 characters'],
      default: '',
    },
    service: {
      type: String,
      required: [true, 'service is required'],
      trim: true,
      maxlength: [50, 'service must be at most 50 characters'],
    },
    severity: {
      type: String,
      required: [true, 'severity is required'],
      enum: {
        values: SEVERITIES,
        message: 'severity must be one of ' + SEVERITIES.join(', '),
      },
    },
    status: { type: String, enum: STATUSES, default: 'open' },
    reporter: {
      type: String,
      required: [true, 'reporter is required'],
      trim: true,
      maxlength: [50, 'reporter must be at most 50 characters'],
    },
    timeline: { type: [timelineEntrySchema], default: [] },
    resolvedAt: { type: Date },
  },
  { timestamps: true }
);

// Speeds up the filter queries and the newest-first sort
incidentSchema.index({ status: 1, severity: 1 });
incidentSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Incident', incidentSchema);