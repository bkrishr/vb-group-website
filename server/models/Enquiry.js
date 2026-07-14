import mongoose from 'mongoose';

const BUSINESS_LINES = [
  'construction-pmc',
  'ai-it',
  'training-placement',
  'healthcare-sms',
  'unsure',
];

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 120,
    },
    organisation: {
      type: String,
      trim: true,
      maxlength: 200,
      default: '',
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 20,
      default: '',
    },
    business: {
      type: String,
      enum: BUSINESS_LINES,
      required: [true, 'Business line is required'],
    },
    message: {
      type: String,
      required: [true, 'Project brief is required'],
      trim: true,
      maxlength: 3000,
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'in-progress', 'closed'],
      default: 'new',
    },
  },
  { timestamps: true }
);

enquirySchema.index({ business: 1, status: 1, createdAt: -1 });

export const Enquiry = mongoose.model('Enquiry', enquirySchema);
export { BUSINESS_LINES };
