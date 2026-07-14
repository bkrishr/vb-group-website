import { Enquiry, BUSINESS_LINES } from '../models/Enquiry.js';

// POST /api/enquiries  (public — website contact form)
export async function createEnquiry(req, res, next) {
  try {
    const { name, organisation, email, phone, business, message } = req.body;

    const enquiry = await Enquiry.create({
      name,
      organisation,
      email,
      phone,
      business,
      message,
    });

    // TODO: plug in email notification here (e.g. nodemailer / Resend)
    // so the right team gets an email whenever an enquiry lands.

    res.status(201).json({
      success: true,
      message: 'Enquiry received. We will get back to you shortly.',
      id: enquiry._id,
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      res.status(400);
      return next(new Error(Object.values(err.errors).map(e => e.message).join(', ')));
    }
    next(err);
  }
}

// GET /api/enquiries  (admin — protect before production!)
export async function listEnquiries(req, res, next) {
  try {
    const { business, status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (business && BUSINESS_LINES.includes(business)) filter.business = business;
    if (status) filter.status = status;

    const enquiries = await Enquiry.find(filter)
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const total = await Enquiry.countDocuments(filter);
    res.json({ total, page: Number(page), enquiries });
  } catch (err) {
    next(err);
  }
}

// PATCH /api/enquiries/:id/status  (admin — protect before production!)
export async function updateEnquiryStatus(req, res, next) {
  try {
    const { status } = req.body;
    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!enquiry) {
      res.status(404);
      return next(new Error('Enquiry not found'));
    }
    res.json(enquiry);
  } catch (err) {
    next(err);
  }
}
