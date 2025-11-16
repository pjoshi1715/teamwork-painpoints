import chalk from 'chalk';
import {
  AnalysisResult,
  ValueStats,
  DimensionStats,
  ExpertiseAnalysis,
  PainPoint,
  Recommendation,
  RiskLevel,
} from './types';

/**
 * Format a consensus indicator based on standard deviation
 */
function formatConsensus(stdDev: number): string {
  if (stdDev < 1.0) {
    return chalk.green('HIGH CONSENSUS ✓');
  } else if (stdDev < 1.5) {
    return chalk.yellow('MODERATE');
  } else if (stdDev < 2.0) {
    return chalk.yellow('VARIATION');
  } else {
    return chalk.red('HIGH VARIATION ⚠');
  }
}

/**
 * Format dimension statistics
 */
function formatDimension(name: string, stats: DimensionStats): string {
  const consensus = formatConsensus(stats.stdDev);
  return `- ${chalk.bold(name)}: μ=${stats.mean.toFixed(1)}, σ=${stats.stdDev.toFixed(1)} (${consensus})`;
}

/**
 * Format value orientation profile
 */
function formatValueProfile(valueStats: ValueStats): string {
  const sections: string[] = [];

  sections.push(chalk.bold.underline('\nVALUE ORIENTATION PROFILE:'));

  // Group bipolar dimensions
  sections.push(chalk.cyan('\n  Cultural Orientation:'));
  sections.push('  ' + formatDimension('Individualism', valueStats.individualism));
  sections.push('  ' + formatDimension('Collectivism', valueStats.collectivism));

  sections.push(chalk.cyan('\n  Communication Style:'));
  sections.push('  ' + formatDimension('Directness', valueStats.directness));
  sections.push('  ' + formatDimension('Indirectness', valueStats.indirectness));

  sections.push(chalk.cyan('\n  Time Orientation:'));
  sections.push('  ' + formatDimension('Polychronic', valueStats.polychronic));
  sections.push('  ' + formatDimension('Monochronic', valueStats.monochronic));

  sections.push(chalk.cyan('\n  Role Allocation:'));
  sections.push('  ' + formatDimension('Meritocracy', valueStats.meritocracy));
  sections.push('  ' + formatDimension('Ascription', valueStats.ascription));

  sections.push(chalk.cyan('\n  Interaction Style:'));
  sections.push('  ' + formatDimension('Formality', valueStats.formality));
  sections.push('  ' + formatDimension('Informality', valueStats.informality));

  return sections.join('\n');
}

/**
 * Format expertise configuration
 */
function formatExpertiseProfile(analysis: ExpertiseAnalysis): string {
  const sections: string[] = [];

  sections.push(chalk.bold.underline('\nEXPERTISE CONFIGURATION:'));

  // Pattern
  let patternDisplay = '';
  switch (analysis.pattern) {
    case 'hierarchical':
      patternDisplay = chalk.red('Hierarchical ⚠') + ' (Expert-Novice structure)';
      break;
    case 'complementary_distributed':
      patternDisplay = chalk.green('Complementary Distributed ✓') + ' (Balanced strengths)';
      break;
    case 'balanced':
      patternDisplay = chalk.green('Balanced ✓') + ' (Similar skill levels)';
      break;
    case 'mixed':
      patternDisplay = chalk.yellow('Mixed') + ' (Varied configuration)';
      break;
  }
  sections.push(`- ${chalk.bold('Pattern')}: ${patternDisplay}`);

  // Ranges
  const progRangeColor = analysis.programmingRange > 3 ? chalk.red :
                         analysis.programmingRange > 2 ? chalk.yellow :
                         chalk.green;
  sections.push(`- ${chalk.bold('Programming skill range')}: ${progRangeColor(analysis.programmingRange + ' points')}${analysis.programmingRange > 3 ? chalk.red(' ⚠ HIGH GAP') : ''}`);
  sections.push(`- ${chalk.bold('Domain knowledge range')}: ${analysis.domainKnowledgeRange} points`);

  // Expert/novice identification
  if (analysis.expertMembers.length > 0) {
    sections.push(`- ${chalk.bold('Expert members')}: ${analysis.expertMembers.join(', ')}`);
  }
  if (analysis.noviceMembers.length > 0) {
    sections.push(`- ${chalk.bold('Novice members')}: ${analysis.noviceMembers.join(', ')}`);
  }

  return sections.join('\n');
}

/**
 * Get severity icon and color
 */
function getSeverityDisplay(severity: RiskLevel): { icon: string; color: typeof chalk.red } {
  switch (severity) {
    case 'high':
      return { icon: '⚠', color: chalk.red };
    case 'moderate':
      return { icon: '⚡', color: chalk.yellow };
    case 'low':
      return { icon: 'ℹ', color: chalk.blue };
  }
}

/**
 * Format pain points
 */
function formatPainPoints(painPoints: PainPoint[]): string {
  const sections: string[] = [];

  sections.push(chalk.bold.underline('\n\nPAIN POINTS:'));
  sections.push('');

  if (painPoints.length === 0) {
    sections.push(chalk.green('✓ No significant pain points detected. This is a well-aligned team!'));
    return sections.join('\n');
  }

  // Sort by severity
  const sortOrder = { high: 0, moderate: 1, low: 2 };
  const sorted = [...painPoints].sort((a, b) => sortOrder[a.severity] - sortOrder[b.severity]);

  for (const painPoint of sorted) {
    const { icon, color } = getSeverityDisplay(painPoint.severity);

    sections.push(color.bold(`${icon} ${painPoint.title} (${painPoint.severity.toUpperCase()} RISK)`));

    // Description with proper indentation
    const descLines = painPoint.description.split('\n');
    descLines.forEach(line => {
      sections.push(color(line));
    });

    // Thesis quote if available
    if (painPoint.thesisQuote) {
      sections.push('');
      sections.push(chalk.italic.gray(`"${painPoint.thesisQuote}"`));
    }

    // Indicators
    if (painPoint.indicators && painPoint.indicators.length > 0) {
      sections.push('');
      sections.push(chalk.dim('Indicators:'));
      painPoint.indicators.forEach(indicator => {
        sections.push(chalk.dim(`  • ${indicator}`));
      });
    }

    sections.push('');
  }

  return sections.join('\n');
}

/**
 * Format recommendations
 */
function formatRecommendations(recommendations: Recommendation[]): string {
  const sections: string[] = [];

  sections.push(chalk.bold.underline('\nRECOMMENDED ACTIONS:'));
  sections.push('');

  if (recommendations.length === 0) {
    sections.push(chalk.green('No specific actions needed at this time.'));
    return sections.join('\n');
  }

  for (const rec of recommendations) {
    sections.push(chalk.bold.cyan(`PRIORITY ${rec.priority}: ${rec.title}`));

    rec.actions.forEach(action => {
      // Check if it's a sub-item (starts with spaces)
      if (action.startsWith('  ')) {
        sections.push(chalk.gray(`  ${action.trim()}`));
      } else {
        sections.push(`☐ ${action}`);
      }
    });

    sections.push('');
  }

  return sections.join('\n');
}

/**
 * Main formatting function
 */
export function formatReport(analysis: AnalysisResult): string {
  const sections: string[] = [];

  // Header
  sections.push('');
  sections.push(chalk.bold.blue('═'.repeat(70)));
  sections.push(chalk.bold.blue.inverse('  TEAM DYNAMICS ANALYSIS REPORT  '));
  sections.push(chalk.bold.blue('═'.repeat(70)));

  // Team composition
  sections.push(chalk.bold.underline('\nTEAM COMPOSITION:'));
  sections.push(`- ${chalk.bold('Members')}: ${analysis.teamProfile.memberCount}`);
  sections.push(`- ${chalk.bold('Relationship')}: ${analysis.teamProfile.relationshipStatus.replace('_', ' ')}`);
  sections.push(`- ${chalk.bold('Proximity')}: ${analysis.teamProfile.proximity.replace('_', ' ')}`);

  // Value orientation profile
  sections.push(formatValueProfile(analysis.teamProfile.valueStats));

  // Expertise configuration
  sections.push(formatExpertiseProfile(analysis.teamProfile.expertiseAnalysis));

  // Pain points
  sections.push(formatPainPoints(analysis.painPoints));

  // Recommendations
  sections.push(formatRecommendations(analysis.recommendations));

  // Footer
  sections.push('');
  sections.push(chalk.bold.blue('═'.repeat(70)));
  sections.push(chalk.dim('Analysis based on Team Dynamics Theory framework'));
  sections.push(chalk.bold.blue('═'.repeat(70)));
  sections.push('');

  return sections.join('\n');
}
