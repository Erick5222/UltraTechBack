const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');

const env = require('./config/env');
const { corsOptions } = require('./config/cors.config');
const swaggerSpec = require('./config/swagger');
const apiRoutes = require('./routes');
const originGuard = require('./middlewares/origin-guard.middleware');
const notFoundHandler = require('./middlewares/not-found.middleware');
const errorHandler = require('./middlewares/error.middleware');

const app = express();

app.use(express.json({ limit: env.jsonBodyLimitBytes }));
app.use(express.urlencoded({ extended: true, limit: env.jsonBodyLimitBytes }));
app.use(helmet());
app.use(cors(corsOptions));
app.use(morgan('dev'));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api', originGuard, apiRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
