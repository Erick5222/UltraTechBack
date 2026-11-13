const env = require('./env');

function parseAllowedOrigins(value) {
  if (!value) {
    return [];
  }

  return value
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function getAllowedOrigins() {
  const configuredOrigins = parseAllowedOrigins(process.env.ALLOWED_ORIGINS);

  if (configuredOrigins.length > 0) {
    return configuredOrigins;
  }

  if (env.nodeEnv === 'production') {
    return ['https://ultratechweb.netlify.app'];
  }

  return ['http://localhost:4200', 'http://127.0.0.1:4200'];
}

function isAllowedOrigin(origin) {
  if (!origin) {
    return false;
  }

  return getAllowedOrigins().includes(origin);
}

const corsOptions = {
  origin(origin, callback) {
    if (env.nodeEnv !== 'production') {
      return callback(null, !origin || isAllowedOrigin(origin));
    }

    return callback(null, isAllowedOrigin(origin));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

module.exports = {
  corsOptions,
  getAllowedOrigins,
  isAllowedOrigin,
};
