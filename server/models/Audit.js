import mongoose from 'mongoose';

const auditSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    contractTitle: { type: String, default: 'Untitled Contract' },
    originalText: { type: String, required: true },
    overallRiskScore: { type: Number, required: true },
    summary: { type: String, required: true },
    flags: [
      {
        severity: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' },
        clauseQuote: { type: String },
        issueExplanation: { type: String },
        suggestedRewrite: { type: String }
      }
    ],
    negotiationEmail: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model('Audit', auditSchema);
