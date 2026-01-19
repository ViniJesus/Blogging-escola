const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "BLOGGING API",
      version: "1.0.0",
      description: "Backend do projeto Blogging Escola",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
    tags: [
      {
        name: "Auth",
        description: "Autenticação de usuários",
      },
      {
        name: "Posts",
        description: "Gerenciamento de posts",
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        BearerAuth: [],
      },
    ],
  },
  apis: ["./src/routes.js"], // 🚨 NÃO MUDE ISSO
};

module.exports = swaggerJsdoc(options);
