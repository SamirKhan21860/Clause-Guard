import Audit from '../models/Audit.js';
import User from '../models/User.js';
import { analyzeContractWithAI } from '../services/aiService.js';

export const uploadAndAnalyze = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (user.scansRemaining <= 0) {
            return res.status(403).json({ message: 'No scan credits remaining' });
        }

        const rawText = req.body.rawText || '';
        let contractTitle = req.body.contractTitle || 'Pasted Contract';

        if (!req.file && (!rawText || rawText.trim().length < 40)) {
            return res.status(400).json({ message: 'Please upload a PDF or paste at least 40 characters of contract text.' });
        }

        if (req.file) {
            contractTitle = req.file.originalname.replace(/\.pdf$/i, '');
        }

        const aiAnalysis = await analyzeContractWithAI({
            pdfBuffer: req.file ? req.file.buffer : null,
            contractText: rawText
        });

        const finalOriginalText = req.file ? (aiAnalysis.extractedText || 'PDF Document') : rawText;

        const audit = await Audit.create({
            user: user._id,
            contractTitle,
            originalText: finalOriginalText,
            overallRiskScore: aiAnalysis.overallRiskScore,
            summary: aiAnalysis.summary,
            flags: aiAnalysis.flags,
            negotiationEmail: aiAnalysis.negotiationEmail
        });

        user.scansRemaining -= 1;
        await user.save();

        res.status(201).json(audit);
    } catch (error) {
        console.error('Audit Error:', error);
        res.status(500).json({ message: error.message || 'Failed to analyze contract' });
    }
};

export const getAudits = async (req, res) => {
    try {
        const audits = await Audit.find({ user: req.user._id })
            .select('-originalText')
            .sort({ createdAt: -1 });
        res.json(audits);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAuditById = async (req, res) => {
    try {
        const audit = await Audit.findOne({ _id: req.params.id, user: req.user._id });
        if (!audit) return res.status(404).json({ message: 'Audit not found' });
        res.json(audit);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteAudit = async (req, res) => {
    try {
        const audit = await Audit.findOneAndDelete({ _id: req.params.id, user: req.user._id });
        if (!audit) return res.status(404).json({ message: 'Audit not found' });
        res.json({ message: 'Audit deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
