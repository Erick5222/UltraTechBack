/**
 * @swagger
 * /api/dashboard:
 *   post:
 *     summary: Execute a dashboard action
 *     description: Proxies dashboard actions to Google Sheets (load, save, recordChat).
 *     tags:
 *       - Dashboard
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - action
 *             properties:
 *               action:
 *                 type: string
 *                 enum: [load, save, recordChat]
 *               workbook:
 *                 type: object
 *               interaction:
 *                 type: object
 *     responses:
 *       200:
 *         description: Dashboard action completed successfully
 *       400:
 *         description: Invalid payload
 *       502:
 *         description: Google Sheets provider error
 */
