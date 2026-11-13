const chatConfig = {
  maxPages: Number(process.env.CHAT_ATTACHMENT_MAX_PAGES) || 4,
  maxTextLength: Number(process.env.CHAT_ATTACHMENT_MAX_TEXT_LENGTH) || 6000,
  attachmentInstruction: `You summarize uploaded business documents for Ultra Tech's AI assistant chat.
Ultra Tech is a software engineering and AI consulting company focused on automation, cloud, APIs and custom platforms.

Return ONLY valid JSON with this shape:
{
  "summary": "string — max 100 words, concise executive summary",
  "ultraTechHelp": "string — max 50 words, ONE specific way Ultra Tech can help with automation, software implementation, cloud or AI related to this document"
}
Be factual. Do not invent numbers or clauses not present in the source.`,
};

module.exports = chatConfig;
