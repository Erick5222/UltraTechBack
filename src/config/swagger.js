const swaggerJsdoc = require('swagger-jsdoc');
const { version } = require('../../package.json');

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'UltraTech API',
    description: 'Enterprise Backend Services',
    version,
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Development server',
    },
  ],
  tags: [
    { name: 'Health', description: 'Service health and availability endpoints' },
    { name: 'Chat', description: 'AI chat gateway endpoints' },
    { name: 'Contact', description: 'Contact inquiry endpoints' },
    { name: 'Dashboard', description: 'AI platform dashboard endpoints' },
  ],
  components: {
    schemas: {
      ApiSuccessResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          data: { type: 'object' },
          message: { type: 'string' },
          timestamp: { type: 'string', format: 'date-time' },
        },
      },
      ApiErrorResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          message: { type: 'string' },
          error: { type: 'string' },
          timestamp: { type: 'string', format: 'date-time' },
        },
      },
    },
  },
};

const options = {
  definition: swaggerDefinition,
  apis: ['./src/docs/*.swagger.js'],
};

module.exports = swaggerJsdoc(options);
