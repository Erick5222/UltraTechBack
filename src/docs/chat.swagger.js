/**
 * @swagger
 * /api/chat:
 *   post:
 *     summary: Send a chat message to Gemini
 *     description: Proxies chat history to Google Gemini and returns the assistant reply.
 *     tags:
 *       - Chat
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - messages
 *             properties:
 *               messages:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - role
 *                     - content
 *                   properties:
 *                     id:
 *                       type: string
 *                     role:
 *                       type: string
 *                       enum: [user, assistant]
 *                     content:
 *                       type: string
 *     responses:
 *       200:
 *         description: Chat response generated successfully
 *       502:
 *         description: Gemini returned an error
 */
