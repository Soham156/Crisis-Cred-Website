import { Response } from 'express';
import { getAllTrends, findTrendById, findTrendByTopic, createTrend, updateTrend as updateTrendInDB } from '../models/Trend.model';
import { getAllClaims } from '../models/Claim.model';
import { AuthRequest } from '../middleware/auth.middleware';

// @desc    Get trending topics
// @route   GET /api/trends
// @access  Public
export const getTrends = async (req: AuthRequest, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    const status = req.query.status as string;

    const filter: any = {};
    if (status) {
      filter.status = status;
    }

    const trends = await Trend.find(filter)
      .sort({ velocity: -1, falseRate: -1 })
      .limit(limit)
      .populate('relatedClaims', 'claimText verdict truthScore');

    res.status(200).json({
      status: 'success',
      data: { trends }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to fetch trends'
    });
  }
};

// @desc    Get single trend
// @route   GET /api/trends/:id
// @access  Public
export const getTrend = async (req: AuthRequest, res: Response) => {
  try {
    const trend = await Trend.findById(req.params.id).populate(
      'relatedClaims',
      'claimText verdict truthScore category createdAt'
    );

    if (!trend) {
      return res.status(404).json({
        status: 'error',
        message: 'Trend not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: { trend }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to fetch trend'
    });
  }
};

// @desc    Get emerging threats
// @route   GET /api/trends/emerging
// @access  Public
export const getEmergingThreats = async (req: AuthRequest, res: Response) => {
  try {
    // Get trends with high velocity and high false rate
    const threats = await Trend.find({
      velocity: { $in: ['high', 'very-high'] },
      falseRate: { $gte: 60 }
    })
      .sort({ velocity: -1, falseRate: -1 })
      .limit(5);

    res.status(200).json({
      status: 'success',
      data: { threats }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to fetch emerging threats'
    });
  }
};

// @desc    Create or update trend
// @route   POST /api/trends
// @access  Private (Admin only)
export const createOrUpdateTrend = async (req: AuthRequest, res: Response) => {
  try {
    const { topic, category, affectedRegions, platforms } = req.body;

    // Check if trend already exists
    let trend = await Trend.findOne({ topic });

    if (trend) {
      // Update existing trend
      trend.claimCount += 1;
      trend.lastUpdated = new Date();
      
      // Update affected regions and platforms
      if (affectedRegions) {
        trend.affectedRegions = [
          ...new Set([...trend.affectedRegions, ...affectedRegions])
        ];
      }
      if (platforms) {
        trend.platforms = [...new Set([...trend.platforms, ...platforms])];
      }

      // Recalculate velocity and status based on growth
      const daysSinceFirst = Math.floor(
        (Date.now() - trend.firstDetected.getTime()) / (1000 * 60 * 60 * 24)
      );
      const claimsPerDay = trend.claimCount / Math.max(daysSinceFirst, 1);

      if (claimsPerDay > 50) {
        trend.velocity = 'very-high';
        trend.status = 'critical';
        trend.severity = 'high';
      } else if (claimsPerDay > 20) {
        trend.velocity = 'high';
        trend.status = 'warning';
        trend.severity = 'medium';
      } else if (claimsPerDay > 10) {
        trend.velocity = 'medium';
        trend.status = 'warning';
        trend.severity = 'medium';
      } else {
        trend.velocity = 'low';
        trend.status = 'normal';
        trend.severity = 'low';
      }

      await trend.save();
    } else {
      // Create new trend
      trend = await Trend.create({
        topic,
        category,
        claimCount: 1,
        falseRate: 0,
        velocity: 'low',
        status: 'normal',
        severity: 'low',
        affectedRegions: affectedRegions || [],
        platforms: platforms || []
      });
    }

    res.status(200).json({
      status: 'success',
      data: { trend }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to create/update trend'
    });
  }
};

// @desc    Update trend false rate
// @route   PATCH /api/trends/:id/false-rate
// @access  Private (System)
export const updateTrendFalseRate = async (req: AuthRequest, res: Response) => {
  try {
    const trend = await Trend.findById(req.params.id);

    if (!trend) {
      return res.status(404).json({
        status: 'error',
        message: 'Trend not found'
      });
    }

    // Recalculate false rate based on related claims
    const claims = await Claim.find({ _id: { $in: trend.relatedClaims } });
    const falseClaims = claims.filter(c => c.verdict === 'false').length;
    trend.falseRate = claims.length > 0 ? (falseClaims / claims.length) * 100 : 0;

    await trend.save();

    res.status(200).json({
      status: 'success',
      data: { trend }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to update trend false rate'
    });
  }
};
