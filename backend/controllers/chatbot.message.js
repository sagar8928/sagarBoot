import Bot from '../models/bot.model.js';
import User from '../models/user.model.js';

export const Message = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text?.trim()) {
      return res.status(400).json({ error: 'Message cannot be empty' });
    }

    const user = await User.create({
      sender: 'user',
      text,
    });
    //data

    const botResponses = {
      'hi, what can you do?':
        'I can answer questions, help you navigate the app, and guide you through any feature you want to use.',
      'how do i create an account?':
        'Click the Sign Up button, enter your email, choose a password, and verify your account.',
      'how do i update my profile?':
        'Go to Settings → Profile → Edit. Update your details and save changes.',
      'do you have dark mode?':
        'Yes. Toggle it from Settings → Appearance → Dark Mode.',
      'get me customer support.':
        'Sure. Tell me your issue and I’ll connect you to the support team.',
    };

    const normalizedText = text.toLowerCase().trim();
    const botResponse =
      botResponses[normalizedText] || "Sorry , I don't understand";

    const bot = await Bot.create({
      text: botResponse,
    });
    return res.status(200).json({
      userMessage: user.text,
      botMessage: bot.text,
    });
  } catch (error) {
    console.log('Error in message controller', error);
    return res.status(500).json({ error: 'Internal server Error' });
  }
};
