/**
 * @swagger
 * /api/contact:
 *   post:
 *     summary: Submit a contact inquiry
 *     description: Persists a contact inquiry through the Google Sheets provider.
 *     tags:
 *       - Contact
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - message
 *             properties:
 *               id:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date-time
 *               status:
 *                 type: string
 *               name:
 *                 type: string
 *               company:
 *                 type: string
 *               email:
 *                 type: string
 *               projectType:
 *                 type: object
 *                 properties:
 *                   value:
 *                     type: string
 *                   label:
 *                     type: string
 *               preferredContactMethod:
 *                 type: object
 *                 nullable: true
 *               message:
 *                 type: string
 *     responses:
 *       201:
 *         description: Contact inquiry submitted successfully
 *       400:
 *         description: Invalid payload
 *       502:
 *         description: Google Sheets provider error
 */
