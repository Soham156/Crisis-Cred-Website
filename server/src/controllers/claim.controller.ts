import { Response } from 'express';
import { 
  createClaim as createClaimInDB, 
  getAllClaims as getAllClaimsFromDB, 
  findClaimById, 
  findClaimsByUserId, 
  deleteClaim as deleteClaimFromDB, 
  IClaim 
} from '../models/Claim.model';
import { AuthRequest } from '../middleware/auth.middleware';

// Simulated AI verification process
const performAIVerification = async (claimText: string, claimType: string) => {
  // This is a placeholder. In production, this would call actual AI models
  const verificationSteps = [
    {
      step: 'Claim Extraction',
      status: 'completed' as const,
      result: 'Core claim identified and extracted',
      timestamp: new Date()
    },
    {
      step: 'Evidence Retrieval',
      status: 'completed' as const,
      result: 'Retrieved evidence from 15 trusted sources',
      timestamp: new Date()
    },
    {
      step: 'Fact Verification',
      status: 'completed' as const,
      result: 'Cross-checked against verified databases',
      timestamp: new Date()
    },
    {
      step: 'Sentiment Analysis',
      status: 'completed' as const,
      result: 'Analyzed emotional tone and intent',
      timestamp: new Date()
    },
    {
      step: 'Source Cross-Check',
      status: 'completed' as const,
      result: 'Validated source reliability',
      timestamp: new Date()
    },
    {
      step: 'Final Verdict',
      status: 'completed' as const,
      result: 'Generated truth score and verdict',
      timestamp: new Date()
    }
  ];

  // Simulate AI analysis
  const truthScore = Math.floor(Math.random() * 40) + 60; // 60-100
  const confidence = Math.floor(Math.random() * 15) + 85; // 85-100
  const verdict: 'true' | 'false' | 'misleading' | 'unverified' = 
    truthScore > 80 ? 'true' : truthScore < 40 ? 'false' : 'misleading';

  return {
    truthScore,
    confidence,
    verdict,
    verificationSteps,
    sources: [
      { name: 'WHO', url: 'https://who.int', reliability: 95 },
      { name: 'Reuters', url: 'https://reuters.com', reliability: 92 },
      { name: 'PIB India', url: 'https://pib.gov.in', reliability: 90 }
    ],
    evidenceRetrieved: [
      'Evidence from World Health Organization database',
      'Cross-referenced with Reuters fact-check archive',
      'Verified against government press releases'
    ],
    sentimentAnalysis: {
      tone: 'neutral',
      emotionalScore: 50
    },
    manipulationDetection: {
      isManipulated: false,
      confidence: 85,
      details: 'No signs of digital manipulation detected'
    }
  };
};

// @desc    Create new claim verification
// @route   POST /api/claims
// @access  Private
export const createClaim = async (req: AuthRequest, res: Response) => {
  try {
    const { claimText, claimType, category, fileUrl, region, language } = req.body;

    // Perform AI verification
    const aiResult = await performAIVerification(claimText, claimType);

    const claim = createClaimInDB({
      userId: req.user.id,
      claimText,
      claimType: (claimType || 'text') as 'text' | 'image' | 'voice' | 'video',
      category: category || 'Other',
      status: 'completed' as const,
      fileUrl,
      region,
      language,
      truthScore: aiResult.truthScore,
      confidence: aiResult.confidence,
      verdict: aiResult.verdict,
      sources: aiResult.sources,
      evidenceRetrieved: aiResult.evidenceRetrieved,
      sentimentAnalysis: aiResult.sentimentAnalysis,
      manipulationDetection: aiResult.manipulationDetection,
      verificationSteps: aiResult.verificationSteps
    });

    res.status(201).json({
      status: 'success',
      data: { claim }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to create claim'
    });
  }
};

// @desc    Get all claims for user
// @route   GET /api/claims
// @access  Private
export const getClaims = async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    // Get all claims for user
    let claims = findClaimsByUserId(req.user.id);

    // Add filters
    if (req.query.verdict) {
      claims = claims.filter(c => c.verdict === req.query.verdict);
    }
    if (req.query.category) {
      claims = claims.filter(c => c.category === req.query.category);
    }
    if (req.query.search) {
      const searchTerm = (req.query.search as string).toLowerCase();
      claims = claims.filter(c => c.claimText.toLowerCase().includes(searchTerm));
    }

    // Sort by newest first
    claims.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

    const total = claims.length;
    const paginatedClaims = claims.slice(skip, skip + limit);

    res.status(200).json({
      status: 'success',
      data: {
        claims: paginatedClaims,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to fetch claims'
    });
  }
};

// @desc    Get single claim
// @route   GET /api/claims/:id
// @access  Private
export const getClaim = async (req: AuthRequest, res: Response) => {
  try {
    const claim = findClaimById(req.params.id);

    if (!claim) {
      return res.status(404).json({
        status: 'error',
        message: 'Claim not found'
      });
    }

    // Check if user owns this claim or is admin
    if (claim.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to access this claim'
      });
    }

    res.status(200).json({
      status: 'success',
      data: { claim }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to fetch claim'
    });
  }
};

// @desc    Delete claim
// @route   DELETE /api/claims/:id
// @access  Private
export const deleteClaim = async (req: AuthRequest, res: Response) => {
  try {
    const claim = findClaimById(req.params.id);

    if (!claim) {
      return res.status(404).json({
        status: 'error',
        message: 'Claim not found'
      });
    }

    // Check if user owns this claim or is admin
    if (claim.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this claim'
      });
    }

    deleteClaimFromDB(req.params.id);

    res.status(200).json({
      status: 'success',
      message: 'Claim deleted successfully'
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to delete claim'
    });
  }
};

// @desc    Batch create claims
// @route   POST /api/claims/batch
// @access  Private
export const batchCreateClaims = async (req: AuthRequest, res: Response) => {
  try {
    const { claims } = req.body;

    if (!Array.isArray(claims) || claims.length === 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide an array of claims'
      });
    }

    const createdClaims: any[] = [];

    for (const claimData of claims) {
      const aiResult = await performAIVerification(claimData.claimText, claimData.claimType);
      
      const claim = createClaimInDB({
        userId: req.user.id,
        claimText: claimData.claimText,
        claimType: (claimData.claimType || 'text') as 'text' | 'image' | 'voice' | 'video',
        category: claimData.category || 'Other',
        status: 'completed' as const,
        truthScore: aiResult.truthScore,
        confidence: aiResult.confidence,
        verdict: aiResult.verdict,
        sources: aiResult.sources,
        evidenceRetrieved: aiResult.evidenceRetrieved,
        sentimentAnalysis: aiResult.sentimentAnalysis,
        manipulationDetection: aiResult.manipulationDetection,
        verificationSteps: aiResult.verificationSteps
      });

      createdClaims.push(claim);
    }

    res.status(201).json({
      status: 'success',
      data: {
        claims: createdClaims,
        count: createdClaims.length
      }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Batch creation failed'
    });
  }
};
