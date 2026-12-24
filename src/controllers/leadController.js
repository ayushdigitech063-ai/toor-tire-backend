const Lead = require('../models/Lead');
const { createLeadSchema } = require('../validators/leadValidator');

async function createLead(req, res, next) {
  try {
    const parsed = createLeadSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Invalid enquiry data',
        errors: parsed.error.issues,
      });
    }

    const data = parsed.data;

    // Prevent accidental duplicate submission within 2 minutes
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000);
    const duplicate = await Lead.findOne({
      email: data.email.toLowerCase(),
      source: data.source || 'contact',
      createdAt: { $gte: twoMinutesAgo },
    });

    if (duplicate) {
      return res.status(200).json({
        success: true,
        message: 'Your enquiry was already received.',
        data: duplicate,
      });
    }

    const lead = await Lead.create(data);
    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: lead,
    });
  } catch (error) {
    next(error);
  }
}

async function getLeads(req, res, next) {
  try {
    const { status, city, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (city) filter.city = city;
    const skip = (Math.max(1, Number(page)) - 1) * Number(limit);

    const [leads, total] = await Promise.all([
      Lead.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Lead.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: leads,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
}

async function getLeadById(req, res, next) {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }
    res.json({ success: true, data: lead });
  } catch (error) {
    next(error);
  }
}

async function updateLeadStatus(req, res, next) {
  try {
    const { status } = req.body;
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }
    res.json({ success: true, data: lead });
  } catch (error) {
    next(error);
  }
}

async function deleteLead(req, res, next) {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }
    res.json({ success: true, message: 'Lead deleted' });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createLead,
  getLeads,
  getLeadById,
  updateLeadStatus,
  deleteLead,
};
