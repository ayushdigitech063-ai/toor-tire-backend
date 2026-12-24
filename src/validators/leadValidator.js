const { z } = require('zod');

const createLeadSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  city: z.string().min(2, 'City is required').optional(),
  province: z.string().min(2, 'Province is required'),
  postalCode: z
    .string()
    .regex(/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/, 'Valid Canadian postal code is required'),
  vehicleYear: z.string().optional(),
  vehicleMake: z.string().optional(),
  vehicleModel: z.string().optional(),
  tireSize: z.string().optional(),
  interestedIn: z.string().optional(),
  source: z
    .enum(['hero', 'contact', 'product', 'tire-finder', 'service-booking'])
    .optional(),
  message: z.string().max(1000).optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Privacy consent is required' }),
  }),
});

module.exports = { createLeadSchema };
