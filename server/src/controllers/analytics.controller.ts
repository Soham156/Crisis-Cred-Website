import { Response } from 'express';
import { getAllClaims, findClaimsByUserId } from '../models/Claim.model';
import { AuthRequest } from '../middleware/auth.middleware';

// @desc    Get analytics overview
// @route   GET /api/analytics/overview
// @access  Private
export const getOverview = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;

    // Get total claims
    const totalClaims = await Claim.countDocuments({ userId });

    // Get claims by verdict
    const verdictStats = await Claim.aggregate([
      { $match: { userId } },
      { $group: { _id: '$verdict', count: { $sum: 1 } } }
    ]);

    // Get average truth score
    const avgScoreResult = await Claim.aggregate([
      { $match: { userId } },
      { $group: { _id: null, avgScore: { $avg: '$truthScore' } } }
    ]);

    // Get claims by category
    const categoryStats = await Claim.aggregate([
      { $match: { userId } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    // Get recent claims
    const recentClaims = await Claim.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5);

    // Calculate false detection rate
    const falseClaims = verdictStats.find((v: any) => v._id === 'false')?.count || 0;
    const falseRate = totalClaims > 0 ? (falseClaims / totalClaims) * 100 : 0;

    res.status(200).json({
      status: 'success',
      data: {
        totalClaims,
        verdictStats: verdictStats.map((v: any) => ({
          verdict: v._id,
          count: v.count
        })),
        averageTruthScore: avgScoreResult[0]?.avgScore || 0,
        falseDetectionRate: falseRate.toFixed(1),
        categoryStats: categoryStats.map((c: any) => ({
          category: c._id,
          count: c.count
        })),
        recentClaims
      }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to fetch analytics'
    });
  }
};

// @desc    Get category breakdown
// @route   GET /api/analytics/categories
// @access  Private
export const getCategoryBreakdown = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;

    const categories = await Claim.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: '$category',
          total: { $sum: 1 },
          trueClaims: {
            $sum: { $cond: [{ $eq: ['$verdict', 'true'] }, 1, 0] }
          },
          falseClaims: {
            $sum: { $cond: [{ $eq: ['$verdict', 'false'] }, 1, 0] }
          },
          misleadingClaims: {
            $sum: { $cond: [{ $eq: ['$verdict', 'misleading'] }, 1, 0] }
          },
          avgTruthScore: { $avg: '$truthScore' }
        }
      },
      { $sort: { total: -1 } }
    ]);

    res.status(200).json({
      status: 'success',
      data: { categories }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to fetch category breakdown'
    });
  }
};

// @desc    Get regional distribution
// @route   GET /api/analytics/regions
// @access  Private
export const getRegionalDistribution = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;

    const regions = await Claim.aggregate([
      { $match: { userId, region: { $exists: true, $ne: null } } },
      {
        $group: {
          _id: '$region',
          count: { $sum: 1 },
          falseCount: {
            $sum: { $cond: [{ $eq: ['$verdict', 'false'] }, 1, 0] }
          }
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.status(200).json({
      status: 'success',
      data: { regions }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to fetch regional distribution'
    });
  }
};

// @desc    Get platform analysis
// @route   GET /api/analytics/platforms
// @access  Private
export const getPlatformAnalysis = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;

    const platforms = await Claim.aggregate([
      { $match: { userId, 'spreadAnalysis.platforms': { $exists: true } } },
      { $unwind: '$spreadAnalysis.platforms' },
      {
        $group: {
          _id: '$spreadAnalysis.platforms',
          count: { $sum: 1 },
          avgReach: { $avg: '$spreadAnalysis.reach' }
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.status(200).json({
      status: 'success',
      data: { platforms }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to fetch platform analysis'
    });
  }
};

// @desc    Get time series data
// @route   GET /api/analytics/timeseries
// @access  Private
export const getTimeSeries = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;
    const days = parseInt(req.query.days as string) || 7;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const timeSeries = await Claim.aggregate([
      { $match: { userId, createdAt: { $gte: startDate } } },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
          },
          total: { $sum: 1 },
          trueClaims: {
            $sum: { $cond: [{ $eq: ['$verdict', 'true'] }, 1, 0] }
          },
          falseClaims: {
            $sum: { $cond: [{ $eq: ['$verdict', 'false'] }, 1, 0] }
          },
          avgTruthScore: { $avg: '$truthScore' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.status(200).json({
      status: 'success',
      data: { timeSeries }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to fetch time series data'
    });
  }
};
