import { Response } from 'express';
import { createReport, getAllReports, findReportById, findReportsByUserId, deleteReport as deleteReportFromDB } from '../models/Report.model';
import { findClaimsByUserId, getAllClaims } from '../models/Claim.model';
import { AuthRequest } from '../middleware/auth.middleware';

// @desc    Generate report
// @route   POST /api/reports
// @access  Private
export const generateReport = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, reportType, claimIds, format } = req.body;

    // Get claims
    const claims = await Claim.find({
      _id: { $in: claimIds },
      userId: req.user.id
    });

    if (claims.length === 0) {
      return res.status(400).json({
        status: 'error',
        message: 'No valid claims found for report'
      });
    }

    // Calculate metadata
    const trueClaims = claims.filter(c => c.verdict === 'true').length;
    const falseClaims = claims.filter(c => c.verdict === 'false').length;
    const misleadingClaims = claims.filter(c => c.verdict === 'misleading').length;
    const totalScores = claims.reduce((sum, c) => sum + c.truthScore, 0);

    const report = await Report.create({
      userId: req.user.id,
      title,
      description,
      reportType: reportType || 'individual',
      claims: claimIds,
      format: format || 'json',
      metadata: {
        totalClaims: claims.length,
        trueClaims,
        falseClaims,
        misleadingClaims,
        averageTruthScore: totalScores / claims.length
      }
    });

    res.status(201).json({
      status: 'success',
      data: { report }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to generate report'
    });
  }
};

// @desc    Get all reports for user
// @route   GET /api/reports
// @access  Private
export const getReports = async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const reports = await Report.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('claims', 'claimText verdict truthScore');

    const total = await Report.countDocuments({ userId: req.user.id });

    res.status(200).json({
      status: 'success',
      data: {
        reports,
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
      message: error.message || 'Failed to fetch reports'
    });
  }
};

// @desc    Get single report
// @route   GET /api/reports/:id
// @access  Private
export const getReport = async (req: AuthRequest, res: Response) => {
  try {
    const report = await Report.findById(req.params.id).populate('claims');

    if (!report) {
      return res.status(404).json({
        status: 'error',
        message: 'Report not found'
      });
    }

    // Check ownership
    if (report.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to access this report'
      });
    }

    res.status(200).json({
      status: 'success',
      data: { report }
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to fetch report'
    });
  }
};

// @desc    Delete report
// @route   DELETE /api/reports/:id
// @access  Private
export const deleteReport = async (req: AuthRequest, res: Response) => {
  try {
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        status: 'error',
        message: 'Report not found'
      });
    }

    // Check ownership
    if (report.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this report'
      });
    }

    await report.deleteOne();

    res.status(200).json({
      status: 'success',
      message: 'Report deleted successfully'
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to delete report'
    });
  }
};
