// Swagger configuration for To-Do List API
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'To-Do List API',
      version: '1.0.0',
      description: 'Simple To-Do List API for beginners. Create, read, update, and delete tasks.',
      contact: {
        name: 'API Support'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server'
      }
    ]
  },
  apis: ['./server.js'] // Path to API routes file
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
