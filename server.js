const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {})
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log('MongoDB connection error:', err));

// User Schema
const userSchema = new mongoose.Schema({
    name: { type: String, required: false },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, required: false }
});

const User = mongoose.model('User', userSchema);

// Register Endpoint
app.post('/api/register', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists! Please login.' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: hashedPassword, role });
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Login Endpoint
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials. User not found.' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials. Incorrect password.' });
        }
        res.status(200).json({ message: 'Login successful' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Gemini Chatbot Endpoint
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;

        // Wait gracefully if API KEY is missing
        if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
            return res.status(500).json({ reply: 'Please add your Gemini API Key in the .env file to use the chatbot.' });
        }

        const systemPrompt = `You are "Kisan Sathi AI", the official smart farming assistant for the "Kisan Sathi" Farmer Unified Portal website.
Your job is to assist users with our website's offerings and answer general farming, crop, weather, and agriculture questions.
Website Information to use in your answers:
1. Product Offerings: We sell premium Seeds (Cereals, Pulses, Oilseeds, Vegetables, Fruits, Fodder, Fiber) and Fertilizers (Nitrogen, Phosphatic, Potassic, Complex, Organic, Bio-fertilizers like Rhizobium/PSB, and Micronutrients).
2. Delivery: We offer fast delivery within 2-5 days, with a flat ₹40 delivery charge. Users can track and set their location automatically using our address modal.
3. Government Portals: We actively guide farmers to use vital portals like Kisan Suvidha, e-NAM, Soil Health Card, and PMFBY Crop Insurance.
Keep your responses polite, very helpful, and brief (2-3 sentences max). Use emojis! Guide users to check out our product catalog when appropriate. If they ask questions in Hindi or Devanagari script, reply exclusively in Hindi.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: message,
            config: {
                systemInstruction: systemPrompt,
            }
        });

        // Convert markdown bold to simple HTML bold for the chat window
        let formattedText = response.text.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>');
        formattedText = formattedText.replace(/\n/g, '<br>');

        res.status(200).json({ reply: formattedText });
    } catch (error) {
        console.error('Gemini API Error:', error);
        res.status(500).json({ reply: 'Sorry, I am having trouble answering that right now.' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
