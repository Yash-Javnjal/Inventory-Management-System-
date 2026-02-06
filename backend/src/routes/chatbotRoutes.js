const express = require('express');
const router = express.Router();
const chatbotController = require('../chatbot/chatbot');

// Chatbot endpoint
router.post('/chat', async (req, res) => {
    try {
        const { message, lang } = req.body;

        if (!message) {
            return res.status(400).json({
                success: false,
                error: 'Message is required'
            });
        }

        // Call chatbot processer
        const reply = await chatbotController.processChat(message, lang || 'en-US');

        res.status(200).json({
            success: true,
            reply: reply
        });
    } catch (error) {
        console.error('Chatbot error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to process chatbot request',
            reply: 'Sorry, I encountered an error. Please try again later.'
        });
    }
});

module.exports = router;
