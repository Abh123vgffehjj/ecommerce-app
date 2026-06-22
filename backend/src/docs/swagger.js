const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'E-Commerce API',
      version: '1.0.0',
      description:
        'REST API documentation for the MERN E-Commerce application. Includes Auth, Products, Cart, Orders, Wishlist, Users and Analytics endpoints.',
      contact: { name: 'API Support' },
    },
    servers: [
      { url: 'http://localhost:5000', description: 'Local server' },
      { url: 'https://your-backend.onrender.com', description: 'Production server' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
