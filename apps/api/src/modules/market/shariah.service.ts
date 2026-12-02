import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../integrations/prisma/prisma.service';

/**
 * 2026 SECP Shariah Compliance Criteria:
 * 1. Debt/Total Assets < 33%
 * 2. Non-Halal Income < 5% of revenue
 * 3. Illiquid Assets > 25% (buffer for compliance)
 */

function screeningRatio(a?: number | null, b?: number | null): number | null {
  if (a == null || b == null || !Number.isFinite(a) || !Number.isFinite(b) || a < 0 || b <= 0) return null;
  const result = a / b;
  return Number.isFinite(result) ? result : null;
}
type ScreeningEvidence = {
  isCompliant: boolean;
  debtAssetsRatio: number | null;
  nonHalalIncomeRatio: number | null;
  illiquidAssetsRatio: number | null;
  failingCriteria: string[];
};

export function screeningOutcome(record: ScreeningEvidence | null) {
  if (!record || record.failingCriteria.includes('INSUFFICIENT_DATA') ||
      [record.debtAssetsRatio, record.nonHalalIncomeRatio, record.illiquidAssetsRatio].some(
        ratio => ratio === null || !Number.isFinite(ratio) || ratio < 0,
      )) return 'INSUFFICIENT_EVIDENCE';
  return record.isCompliant ? 'COMPLIANT' : 'NON_COMPLIANT';
}
@Injectable()
export class ShariaService {
  private logger = new Logger('ShariaService');

  // Thresholds (Hard Gates)
  private DEBT_ASSETS_THRESHOLD = 0.33; // 33%
  private NON_HALAL_INCOME_THRESHOLD = 0.05; // 5%
  private ILLIQUID_ASSETS_THRESHOLD = 0.25; // 25%

  constructor(private prisma: PrismaService) {}

  /**
   * Audit Shariah compliance for a company
   * Returns 5-star rating and compliance status
   */
  async auditCompliance(companyId: string): Promise<any> {
    try {
      this.logger.log(`🕌 Auditing Shariah compliance for company ${companyId}...`);

      const company = await this.prisma.company.findUnique({
        where: { id: companyId },
        include: { fundamentals: true },
      });

      if (!company) {
        throw new Error(`Company not found: ${companyId}`);
      }

      const fundamental = company.fundamentals;
      const debtAssetsRatio = screeningRatio(fundamental?.totalDebt, fundamental?.totalAssets);
      const nonHalalIncomeRatio = screeningRatio(fundamental?.nonHalalIncome, fundamental?.revenue);
      const illiquidAssetsRatio = screeningRatio(fundamental?.illiquidAssets, fundamental?.totalAssets);
      const failingCriteria: string[] = [];
      let complianceRating = 5;

      if (debtAssetsRatio === null) failingCriteria.push('DEBT_ASSETS_EVIDENCE_MISSING_OR_INVALID');
      else if (debtAssetsRatio > this.DEBT_ASSETS_THRESHOLD) {
        failingCriteria.push('DEBT_THRESHOLD');
        complianceRating -= 2;
      }
      if (nonHalalIncomeRatio === null) failingCriteria.push('INCOME_EVIDENCE_MISSING_OR_INVALID');
      else if (nonHalalIncomeRatio > this.NON_HALAL_INCOME_THRESHOLD) {
        failingCriteria.push('HALAL_INCOME');
        complianceRating--;
      }
      if (illiquidAssetsRatio === null) failingCriteria.push('ILLIQUID_ASSETS_EVIDENCE_MISSING_OR_INVALID');
      else if (illiquidAssetsRatio < this.ILLIQUID_ASSETS_THRESHOLD) {
        failingCriteria.push('LIQUIDITY_BUFFER');
        complianceRating--;
      }
      const insufficient = [debtAssetsRatio, nonHalalIncomeRatio, illiquidAssetsRatio].includes(null);
      if (insufficient) {
        failingCriteria.push('INSUFFICIENT_DATA');
        complianceRating = 0;
      }
      const isCompliant = failingCriteria.length === 0;
      const marginOfSafety = insufficient ? null : this.calculateMarginOfSafety(debtAssetsRatio, nonHalalIncomeRatio);

      // Create or update compliance record
      const compliance = await this.prisma.shariaCompliance.upsert({
        where: { companyId },
        update: {
          debtAssetsRatio,
          nonHalalIncomeRatio,
          illiquidAssetsRatio,
          isCompliant,
          complianceRating,
          marginOfSafety,
          failingCriteria,
          flaggedForReview: !isCompliant,
          lastAuditedAt: new Date(),
        },
        create: {
          companyId,
          debtAssetsRatio,
          nonHalalIncomeRatio,
          illiquidAssetsRatio,
          isCompliant,
          complianceRating,
          marginOfSafety,
          failingCriteria,
          flaggedForReview: !isCompliant,
          lastAuditedAt: new Date(),
        },
      });

      // Log the audit
      if (!isCompliant) {
        this.logger.warn(`🔴 ${company.symbol} FAILED Shariah compliance: ${failingCriteria.join(', ')}`);
      } else {
        this.logger.log(`✓ ${company.symbol} PASSED Shariah compliance with ${complianceRating}/5 rating`);
      }

      return { ...compliance, outcome: insufficient ? 'INSUFFICIENT_EVIDENCE' : isCompliant ? 'COMPLIANT' : 'NON_COMPLIANT' };
    } catch (error) {
      this.logger.error('Shariah audit failed', error);
      throw error;
    }
  }

  /**
   * Batch audit all KMI-30 companies
   */
  async auditAllKMI30(): Promise<void> {
    try {
      this.logger.log('🕌 Running batch Shariah audit for all KMI-30 companies...');

      const companies = await this.prisma.kMI30Index.findMany({
        include: { company: true },
        orderBy: { ranking: 'asc' },
      });

      let compliantCount = 0;
      let nonCompliantCount = 0;

      for (const index of companies) {
        try {
          const compliance = await this.auditCompliance(index.company.id);
          if (compliance.isCompliant) {
            compliantCount++;
          } else {
            nonCompliantCount++;
          }
        } catch (error) {
          this.logger.error(`Failed to audit ${index.company.symbol}`, error);
        }
      }

      this.logger.log(
        `✓ Batch audit complete: ${compliantCount} compliant, ${nonCompliantCount} non-compliant`,
      );
    } catch (error) {
      this.logger.error('Batch audit failed', error);
      throw error;
    }
  }

  /**
   * Get companies that failed Shariah compliance
   */
  async getNonCompliantCompanies(): Promise<any[]> {
    try {
      const nonCompliant = await this.prisma.shariaCompliance.findMany({
        where: { OR: [{ isCompliant: false }, { debtAssetsRatio: null }, { nonHalalIncomeRatio: null }, { illiquidAssetsRatio: null }] },
        include: {
          company: true,
        },
        orderBy: { complianceRating: 'asc' },
      });

      return nonCompliant.map(record => ({ ...record, outcome: screeningOutcome(record) }));
    } catch (error) {
      this.logger.error('Failed to fetch non-compliant companies', error);
      throw error;
    }
  }

  /**
   * Flag alert if company breaches Shariah threshold
   */
  async checkAndFlagThresholdBreach(symbol: string): Promise<boolean> {
    try {
      const company = await this.prisma.company.findUnique({
        where: { symbol },
        include: { shariah: true },
      });

      if (!company || !company.shariah) {
        return false;
      }

      const breached: boolean = !!(company.shariah.debtAssetsRatio 
        && company.shariah.debtAssetsRatio > this.DEBT_ASSETS_THRESHOLD);

      if (breached) {
        this.logger.warn(`🔴 THRESHOLD BREACH: ${symbol} Debt/Assets = ${company.shariah.debtAssetsRatio}`);
      }

      return breached;
    } catch (error) {
      this.logger.error(`Failed to check threshold for ${symbol}`, error);
      return false;
    }
  }

  /**
   * Calculate margin of safety (how far below threshold)
   */
  private calculateMarginOfSafety(
    debtAssetsRatio: number | null,
    nonHalalIncomeRatio: number | null,
  ): number {
    if (debtAssetsRatio === null) return 0;

    // Margin of safety = (Threshold - Actual) / Threshold * 100
    const debtMargin = ((this.DEBT_ASSETS_THRESHOLD - debtAssetsRatio) / this.DEBT_ASSETS_THRESHOLD) * 100;
    
    if (nonHalalIncomeRatio !== null) {
      const halalMargin = ((this.NON_HALAL_INCOME_THRESHOLD - nonHalalIncomeRatio) / this.NON_HALAL_INCOME_THRESHOLD) * 100;
      return Math.min(debtMargin, halalMargin); // Return most conservative margin
    }

    return debtMargin;
  }

  /**
   * Get compliance summary for UI dashboard
   */
  async getComplianceSummary(): Promise<any> {
    try {
      const records = await this.prisma.shariaCompliance.findMany({
        select: { isCompliant: true, flaggedForReview: true, failingCriteria: true,
          debtAssetsRatio: true, nonHalalIncomeRatio: true, illiquidAssetsRatio: true },
      });
      const outcomes = records.map(screeningOutcome);
      const total = records.length;
      const compliant = outcomes.filter(outcome => outcome === 'COMPLIANT').length;
      const insufficientEvidence = outcomes.filter(outcome => outcome === 'INSUFFICIENT_EVIDENCE').length;
      const flagged = records.filter((record, index) =>
        record.flaggedForReview || outcomes[index] !== 'COMPLIANT',
      ).length;
      return {
        total,
        compliant,
        nonCompliant: total - compliant - insufficientEvidence,
        insufficientEvidence,
        flagged,
        complianceRate: total > 0 ? Number((compliant / total * 100).toFixed(2)) : 0,
      };
    } catch (error) {
      this.logger.error('Failed to get compliance summary', error);
      throw error;
    }
  }
}
