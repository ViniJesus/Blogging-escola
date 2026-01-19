const express = require("express");
const routes = express.Router();
const AuthController = require("./controllers/AuthController");
const PostController = require("./controllers/PostController");

//Middlewares
const authMiddleware = require("./middlewares/auth");
const checkRole = require("./middlewares/permission");
const isProfessor = checkRole("professor");

//Rotas Públicas

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Autenticação de usuários
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Cadastro de usuário
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - senha
 *               - role
 *             properties:
 *               name:
 *                 type: string
 *                 example: João Silva
 *               email:
 *                 type: string
 *                 example: joao@email.com
 *               senha:
 *                 type: string
 *                 example: 123456
 *               role:
 *                 type: string
 *                 example: professor
 *     responses:
 *       201:
 *         description: Usuário criado com sucesso
 */
routes.post("/auth/register", AuthController.register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login do usuário
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - senha
 *             properties:
 *               email:
 *                 type: string
 *               senha:
 *                 type: string
 *     responses:
 *       200:
 *         description: Retorna token JWT
 *       401:
 *         description: Credenciais inválidas
 */
routes.post("/auth/login", AuthController.login);

// --- Daqui para baixo, precisa estar logado (Aluno ou Professor) ---
routes.use(authMiddleware);

// Leitura (Aluno e Professor)
/**
 * @swagger
 * tags:
 *   name: Posts
 *   description: Gerenciamento de posts
 */

/**
 * @swagger
 * /posts:
 *   get:
 *     summary: Lista todos os posts
 *     tags: [Posts]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de posts
 */
routes.get("/posts", PostController.index);

/**
 * @swagger
 * /posts/search:
 *   get:
 *     summary: Busca posts por título
 *     tags: [Posts]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Resultado da busca
 */
routes.get("/posts/search", PostController.search);

/**
 * @swagger
 * /posts/{id}:
 *   get:
 *     summary: Busca um post pelo ID
 *     tags: [Posts]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Post encontrado
 *       404:
 *         description: Post não encontrado
 */
routes.get("/posts/:id", PostController.show);

// Escrita/Gestão (Apenas Professor)

/**
 * @swagger
 * /posts:
 *   post:
 *     summary: Cria um post (Apenas Professor)
 *     tags: [Posts]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - titulo
 *               - conteudo
 *             properties:
 *               titulo:
 *                 type: string
 *                 example: Meu primeiro post
 *               conteudo:
 *                 type: string
 *                 example: Conteúdo do post
 *               autor:
 *                 type: string
 *                 example: Vinícius
 *     responses:
 *       201:
 *         description: Post criado
 *       403:
 *         description: Acesso restrito a professores
 */
routes.post("/posts", isProfessor, PostController.store);

/**
 * @swagger
 * /posts/{id}:
 *   put:
 *     summary: Atualiza um post (Apenas Professor)
 *     tags: [Posts]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *                 example: Novo título
 *               conteudo:
 *                 type: string
 *                 example: Novo conteúdo
 *               autor:
 *                 type: string
 *                 example: Vinícius
 *     responses:
 *       200:
 *         description: Post atualizado
 *       404:
 *         description: Post não encontrado
 */
routes.put("/posts/:id", isProfessor, PostController.update);

/**
 * @swagger
 * /posts/{id}:
 *   delete:
 *     summary: Remove um post (Apenas Professor)
 *     tags: [Posts]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *     responses:
 *       204:
 *         description: Post removido
 */
routes.delete("/posts/:id", isProfessor, PostController.delete);

module.exports = routes;
