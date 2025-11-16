import {
  TeamData,
  TeamMember,
  DimensionStats,
  ValueStats,
  ExpertisePattern,
  ExpertiseAnalysis,
  AnalysisResult,
  PainPoint,
  RiskLevel,
} from './types';

/**
 * Calculate mean of an array of numbers
 */
function calculateMean(values: number[]): number {
  return values.reduce((sum, val) => sum + val, 0) / values.length;
}

/**
 * Calculate standard deviation
 */
function calculateStdDev(values: number[]): number {
  const mean = calculateMean(values);
  const squaredDiffs = values.map(val => Math.pow(val - mean, 2));
  const variance = calculateMean(squaredDiffs);
  return Math.sqrt(variance);
}

/**
 * Calculate dimension statistics
 */
function calculateDimensionStats(values: number[]): DimensionStats {
  const mean = calculateMean(values);
  const stdDev = calculateStdDev(values);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min;

  return { mean, stdDev, min, max, range };
}

/**
 * Calculate value orientation statistics for the team
 */
export function calculateValueStats(members: TeamMember[]): ValueStats {
  const dimensions: (keyof ValueStats)[] = [
    'individualism',
    'collectivism',
    'directness',
    'indirectness',
    'polychronic',
    'monochronic',
    'meritocracy',
    'ascription',
    'formality',
    'informality',
  ];

  const stats: Partial<ValueStats> = {};

  for (const dimension of dimensions) {
    const values = members.map(m => m.valueOrientations[dimension]);
    stats[dimension] = calculateDimensionStats(values);
  }

  return stats as ValueStats;
}

/**
 * Analyze expertise configuration
 */
export function analyzeExpertise(members: TeamMember[]): ExpertiseAnalysis {
  const programmingScores = members.map(m => m.expertise.programming);
  const domainScores = members.map(m => m.expertise.domainKnowledge);

  const programmingRange = Math.max(...programmingScores) - Math.min(...programmingScores);
  const domainKnowledgeRange = Math.max(...domainScores) - Math.min(...domainScores);

  // Identify expert and novice members
  const avgProgramming = calculateMean(programmingScores);
  const expertMembers = members
    .filter(m => m.expertise.programming >= avgProgramming + 2)
    .map(m => m.name);
  const noviceMembers = members
    .filter(m => m.expertise.programming <= avgProgramming - 1)
    .map(m => m.name);

  // Determine pattern
  let pattern: ExpertisePattern;
  const hasLargeGap = programmingRange > 3;
  const hasModerateGap = programmingRange > 2;

  if (expertMembers.length === 1 && noviceMembers.length >= 2) {
    pattern = 'hierarchical';
  } else if (programmingRange <= 1 && domainKnowledgeRange <= 1) {
    pattern = 'balanced';
  } else if (hasLargeGap) {
    pattern = 'hierarchical';
  } else {
    // Check for complementary: different members strong in different areas
    const hasComplementary = members.some(m => m.expertise.domainKnowledge > m.expertise.programming) &&
                             members.some(m => m.expertise.programming > m.expertise.domainKnowledge);
    pattern = hasComplementary ? 'complementary_distributed' : 'mixed';
  }

  return {
    pattern,
    programmingRange,
    domainKnowledgeRange,
    expertMembers,
    noviceMembers,
    hasLargeGap,
    hasModerateGap,
  };
}

/**
 * Identify value orientation pain points
 */
function identifyValuePainPoints(
  valueStats: ValueStats,
  teamData: TeamData
): PainPoint[] {
  const painPoints: PainPoint[] = [];
  const { relationshipStatus, proximity } = teamData.context;

  // High directness-indirectness variation
  if (valueStats.directness.stdDev > 2.0 || valueStats.indirectness.stdDev > 2.0) {
    painPoints.push({
      title: 'COMMUNICATION UNCERTAINTY',
      severity: 'high',
      description: `High directness-indirectness variation (directness σ=${valueStats.directness.stdDev.toFixed(1)}, indirectness σ=${valueStats.indirectness.stdDev.toFixed(1)}) creates uncertainty about how explicitly to express concerns. Team members may experience:
- Hesitation in asking questions
- Delayed responses
- Misunderstandings despite moderate mean scores
- Difficulty knowing appropriate level of explicitness`,
      thesisQuote: 'Theme 2: "The variation in directness-indirectness created communication uncertainty... Members were unsure whether to be explicit or rely on context, leading to hesitation and delayed responses in critical moments."',
      indicators: [
        `Directness variation: ${valueStats.directness.stdDev.toFixed(1)}`,
        `Indirectness variation: ${valueStats.indirectness.stdDev.toFixed(1)}`,
      ],
    });
  }

  // High informality variation
  if (valueStats.informality.stdDev > 1.5 || valueStats.formality.stdDev > 1.5) {
    painPoints.push({
      title: 'INTERACTION STYLE UNCERTAINTY',
      severity: 'moderate',
      description: `Team may experience uncertainty about appropriate interaction style due to variation in formality preferences (informality σ=${valueStats.informality.stdDev.toFixed(1)}, formality σ=${valueStats.formality.stdDev.toFixed(1)}). This can lead to:
- Discomfort in meetings (too casual vs. too structured)
- Uncertainty about communication channel appropriateness
- Difficulty establishing comfortable norms`,
      indicators: [
        `Informality variation: ${valueStats.informality.stdDev.toFixed(1)}`,
        `Formality variation: ${valueStats.formality.stdDev.toFixed(1)}`,
      ],
    });
  }

  // Collectivism patterns and conflict management
  if (valueStats.collectivism.mean > 6.0) {
    painPoints.push({
      title: 'CONFLICT AVOIDANCE PATTERN',
      severity: 'moderate',
      description: `High team collectivism (μ=${valueStats.collectivism.mean.toFixed(1)}) suggests the team will likely avoid direct conflict through harmony preservation. While this maintains surface-level cohesion, it may lead to:
- Unaddressed tensions
- Indirect conflict management
- Delayed resolution of substantive disagreements
- Suppression of dissenting opinions`,
      thesisQuote: 'Theme 3: "High collectivism teams preserved group harmony by avoiding direct confrontation, managing tensions through silence and withdrawal rather than explicit discussion."',
      indicators: [`Team collectivism mean: ${valueStats.collectivism.mean.toFixed(1)}`],
    });
  } else if (valueStats.collectivism.mean < 4.0 && valueStats.individualism.mean > 6.0) {
    painPoints.push({
      title: 'ISOLATION-BASED CONFLICT MANAGEMENT',
      severity: 'moderate',
      description: `High individualism (μ=${valueStats.individualism.mean.toFixed(1)}) with low collectivism (μ=${valueStats.collectivism.mean.toFixed(1)}) suggests team will manage tensions through individual self-reliance and separation rather than group discussion. This may result in:
- Limited collaborative problem-solving during conflicts
- Parallel work with minimal integration
- Reduced mutual support during challenges`,
      indicators: [
        `Individualism mean: ${valueStats.individualism.mean.toFixed(1)}`,
        `Collectivism mean: ${valueStats.collectivism.mean.toFixed(1)}`,
      ],
    });
  }

  // High ascription with hierarchical expertise
  if (valueStats.ascription.mean > 5.0) {
    painPoints.push({
      title: 'RELATIONSHIP-BASED HESITATION',
      severity: 'moderate',
      description: `High ascription orientation (μ=${valueStats.ascription.mean.toFixed(1)}) combined with expertise differences may create reluctance to burden senior or more experienced members. Team members may:
- Hesitate to ask for help from experts
- Defer excessively to experience/seniority
- Create bottlenecks by not distributing tasks based on merit`,
      indicators: [`Ascription mean: ${valueStats.ascription.mean.toFixed(1)}`],
    });
  }

  // Cohesion development risks (high value diversity + no buffers)
  const highValueDiversity =
    valueStats.directness.stdDev > 2.0 ||
    valueStats.informality.stdDev > 1.5 ||
    valueStats.collectivism.stdDev > 1.5;

  const noFriendship = relationshipStatus === 'strangers' || relationshipStatus === 'acquaintances';
  const noProximity = proximity === 'different_locations';

  if (highValueDiversity && noFriendship && noProximity) {
    painPoints.push({
      title: 'COHESION DEVELOPMENT RISK',
      severity: 'high',
      description: `High risk of struggling to develop comfortable interaction patterns. The combination of:
- High value diversity across multiple dimensions
- No pre-existing relationship (${relationshipStatus})
- No physical proximity (${proximity})

...creates significant challenges for establishing team norms and building trust. Without buffering factors, value differences become more pronounced.`,
      thesisQuote: 'Thesis finding: "Pre-existing friendships and physical proximity buffered the impact of value diversity. Teams lacking these buffers struggled significantly more with cohesion development, particularly in early project stages."',
      indicators: [
        `Relationship: ${relationshipStatus}`,
        `Proximity: ${proximity}`,
        'High value diversity detected',
      ],
    });
  } else if (highValueDiversity && (noFriendship || noProximity)) {
    painPoints.push({
      title: 'COHESION DEVELOPMENT CHALLENGE',
      severity: 'moderate',
      description: `Moderate risk for cohesion development. High value diversity combined with ${noFriendship ? 'lack of pre-existing relationships' : 'lack of physical proximity'} may slow the development of comfortable interaction patterns. The team has ${noFriendship ? 'physical proximity' : 'pre-existing relationships'} as a buffering factor.`,
      indicators: [
        `Relationship: ${relationshipStatus}`,
        `Proximity: ${proximity}`,
      ],
    });
  }

  return painPoints;
}

/**
 * Identify expertise-related pain points
 */
function identifyExpertisePainPoints(analysis: ExpertiseAnalysis): PainPoint[] {
  const painPoints: PainPoint[] = [];

  if (analysis.pattern === 'hierarchical') {
    painPoints.push({
      title: 'EXPERTISE BOTTLENECK',
      severity: 'high',
      description: `Hierarchical expertise structure detected (range: ${analysis.programmingRange} points). Expect:
- Technical work concentrated in ${analysis.expertMembers.length === 1 ? '1 member' : 'few members'} (${analysis.expertMembers.join(', ')})
- Contribution inequity for less experienced members
- Limited hands-on learning opportunities for novices
- End-of-project stress as integration occurs
- Knowledge bottleneck if expert becomes unavailable`,
      thesisQuote: 'Theme 5 & 6: "Hierarchical expertise structures led to bottlenecks where one member handled most technical implementation. Novice members struggled to contribute meaningfully, resulting in contribution inequity and limited learning. Integration happened late in the project timeline, creating time pressure."',
      indicators: [
        `Programming skill range: ${analysis.programmingRange} points`,
        `Expert members: ${analysis.expertMembers.join(', ') || 'None identified'}`,
        `Novice members: ${analysis.noviceMembers.join(', ') || 'None identified'}`,
      ],
    });
  }

  if (analysis.hasLargeGap) {
    painPoints.push({
      title: 'EXTREME SKILL GAP',
      severity: 'high',
      description: `Extreme skill gap detected (>${analysis.programmingRange} points). This creates:
- Difficulty with balanced participation
- Challenge in finding appropriate tasks for all skill levels
- Risk of frustration for both experts (carrying load) and novices (feeling unable to contribute)
- Communication challenges (different technical vocabularies)`,
      indicators: [`Skill gap: ${analysis.programmingRange} points`],
    });
  }

  if (analysis.pattern === 'complementary_distributed') {
    painPoints.push({
      title: 'COMPLEMENTARY EXPERTISE OPPORTUNITY',
      severity: 'low',
      description: `Complementary distributed expertise detected. This is a positive configuration that offers:
- Opportunity for distributed leadership (each person leads in their domain)
- Balanced contribution potential
- Mutual learning opportunities
- Reduced bottleneck risk

However, requires explicit coordination to leverage effectively.`,
      indicators: [
        `Pattern: ${analysis.pattern}`,
        'Different members strong in different areas',
      ],
    });
  }

  return painPoints;
}

/**
 * Identify computational work coordination constraints
 */
function identifyCoordinationConstraints(): PainPoint[] {
  return [
    {
      title: 'COMPUTATIONAL WORK COORDINATION',
      severity: 'moderate',
      description: `Computational work inherently constrains synchronous collaboration. Individual coding work requires focused, uninterrupted time. Team should expect:
- Limited real-time collaboration during implementation
- Primarily asynchronous individual work patterns
- Synchronous time most valuable for planning and integration
- Code review as primary collaborative touchpoint`,
      thesisQuote: 'Theme 7: "Computational work fundamentally constrained real-time collaboration. Teams found synchronous coding inefficient, defaulting to asynchronous individual work with periodic integration points."',
      indicators: ['Nature of computational work'],
    },
  ];
}

/**
 * Main analysis function
 */
export function analyzeTeam(teamData: TeamData): AnalysisResult {
  // Calculate statistics
  const valueStats = calculateValueStats(teamData.members);
  const expertiseAnalysis = analyzeExpertise(teamData.members);

  // Identify pain points
  const valuePainPoints = identifyValuePainPoints(valueStats, teamData);
  const expertisePainPoints = identifyExpertisePainPoints(expertiseAnalysis);
  const coordinationPainPoints = identifyCoordinationConstraints();

  const painPoints = [
    ...valuePainPoints,
    ...expertisePainPoints,
    ...coordinationPainPoints,
  ];

  return {
    teamProfile: {
      memberCount: teamData.members.length,
      relationshipStatus: teamData.context.relationshipStatus,
      proximity: teamData.context.proximity,
      valueStats,
      expertiseAnalysis,
    },
    painPoints,
    recommendations: [], // Will be generated separately
  };
}
