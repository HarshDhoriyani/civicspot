const { rateLimit } = require('express-rate-limit');

const createAuthLimiter = (windowMs, limit, message) => rateLimit({
  windowMs,
  limit,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message
  }
});

exports.loginLimiter = createAuthLimiter(
  15 * 60 * 1000,
  10,
  'Too many sign-in attempts. Please try again in 15 minutes.'
);

exports.registrationLimiter = createAuthLimiter(
  60 * 60 * 1000,
  5,
  'Too many registration attempts. Please try again in an hour.'
);

exports.adminRegistrationLimiter = createAuthLimiter(
  60 * 60 * 1000,
  5,
  'Too many official registration attempts. Please try again in an hour.'
);
