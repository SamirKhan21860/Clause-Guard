import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import auditRoutes from './routes/auditRoutes.js';

dotenv.config();

const app = express();
app.set('trust proxy', 1);

app.use(
    cors({
        origin: [process.env.CLIENT_URL, 'http://localhost:5173', 'http://localhost:5174'].filter(Boolean),
        credentials: true
    })
);
app.use(express.json({ limit: '5mb' }));
app.use(cookieParser());

// Ensure DB is connected before handling API routes in serverless mode
app.use(async (req, res, next) => {
    await connectDB();
    next();
});

app.get('/api/health', (req, res) => res.json({ status: 'ClauseGuard API Running' }));
app.use('/api/auth', authRoutes);
app.use('/api/audits', auditRoutes);

if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

export default app;
