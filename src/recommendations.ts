import {
  AnalysisResult,
  Recommendation,
  PainPoint,
  ExpertisePattern,
  RelationshipStatus,
  ProximityStatus,
} from './types';

/**
 * Generate recommendations for communication style diversity
 */
function communicationStyleRecommendations(painPoints: PainPoint[]): Recommendation | null {
  const hasCommunicationUncertainty = painPoints.some(
    p => p.title === 'COMMUNICATION UNCERTAINTY'
  );
  const hasInteractionStyleUncertainty = painPoints.some(
    p => p.title === 'INTERACTION STYLE UNCERTAINTY'
  );

  if (!hasCommunicationUncertainty && !hasInteractionStyleUncertainty) {
    return null;
  }

  const actions: string[] = [];

  if (hasCommunicationUncertainty) {
    actions.push(
      'Schedule 30-min discussion on communication preferences (directness, context-sensitivity)',
      'Create team norms document covering:',
      '  - Preferred level of directness in feedback',
      '  - Response time expectations',
      '  - When to use which communication channel',
      'Implement structured turn-taking in meetings to ensure all voices heard',
      'Establish "no dumb questions" culture explicitly',
      'Use written communication for complex technical issues to allow time for thoughtful responses'
    );
  }

  if (hasInteractionStyleUncertainty) {
    actions.push(
      'Explicitly negotiate meeting formality level (casual vs. structured)',
      'Decide collectively on communication channels for different purposes',
      'Balance social and task time in meetings',
      'Allow flexibility for different interaction preferences'
    );
  }

  return {
    priority: 1,
    title: 'Address Communication Style Diversity',
    actions,
  };
}

/**
 * Generate recommendations for expertise configuration
 */
function expertiseRecommendations(
  expertisePattern: ExpertisePattern,
  painPoints: PainPoint[]
): Recommendation | null {
  const hasBottleneck = painPoints.some(p => p.title === 'EXPERTISE BOTTLENECK');
  const hasComplementary = painPoints.some(
    p => p.title === 'COMPLEMENTARY EXPERTISE OPPORTUNITY'
  );

  if (expertisePattern === 'hierarchical' || hasBottleneck) {
    return {
      priority: 2,
      title: 'Prevent Expertise Bottleneck',
      actions: [
        'Complete expertise biographies in Week 1 (document strengths AND weaknesses)',
        'Develop knowledge-sharing plan with scheduled teaching sessions:',
        '  - Weekly code walkthroughs led by different members',
        '  - Pair programming sessions (expert + novice)',
        '  - "Lunch and learn" sessions on specialized topics',
        'Assign rotating domain leadership (each person leads in an area)',
        'Set individual learning goals alongside project goals',
        'Create documentation as you go (not at the end)',
        'Schedule early integration milestones (not just end-of-project)',
        'Update expertise biographies at project end to track growth'
      ],
    };
  }

  if (hasComplementary) {
    return {
      priority: 2,
      title: 'Leverage Complementary Expertise',
      actions: [
        'Implement distributed leadership (each person leads in their domain)',
        'Structure reciprocal learning opportunities',
        'Assign integration coordinator role to manage cross-domain work',
        'Schedule knowledge-sharing sessions where each expert teaches others',
        'Create clear documentation for each specialized area'
      ],
    };
  }

  return null;
}

/**
 * Generate recommendations for building relationship foundation
 */
function relationshipRecommendations(
  relationshipStatus: RelationshipStatus,
  proximity: ProximityStatus,
  painPoints: PainPoint[]
): Recommendation | null {
  const hasCohesionRisk = painPoints.some(
    p => p.title === 'COHESION DEVELOPMENT RISK' || p.title === 'COHESION DEVELOPMENT CHALLENGE'
  );

  const noFriendship = relationshipStatus === 'strangers' || relationshipStatus === 'acquaintances';
  const noProximity = proximity === 'different_locations';

  if (!hasCohesionRisk && !noFriendship && !noProximity) {
    return null;
  }

  const actions: string[] = [];
  let priority = 3;

  if (hasCohesionRisk) {
    priority = 1; // Elevate priority for high-risk cohesion issues
  }

  if (noFriendship) {
    actions.push(
      'Schedule informal social time in Week 1 (virtual coffee chat, casual conversation)',
      'Dedicate first 5 minutes of each meeting to non-work conversation',
      'Plan one social gathering by Week 3 (virtual game, casual hangout)',
      'Share personal backgrounds and interests early'
    );
  }

  if (noProximity) {
    actions.push(
      'Use video calls for synchronous meetings (not just text/audio)',
      'Schedule regular check-ins (at least weekly)',
      'Consider in-person kickoff meeting if feasible',
      'Use shared virtual workspace for casual interactions'
    );
  }

  if (noFriendship || noProximity) {
    actions.push(
      'Be patient with cohesion development (may take 2-4 weeks)',
      'Explicitly discuss and iterate on team norms'
    );
  }

  return {
    priority,
    title: 'Build Relationship Foundation',
    actions,
  };
}

/**
 * Generate recommendations for conflict management
 */
function conflictManagementRecommendations(painPoints: PainPoint[]): Recommendation | null {
  const hasConflictAvoidance = painPoints.some(p => p.title === 'CONFLICT AVOIDANCE PATTERN');
  const hasIsolationPattern = painPoints.some(
    p => p.title === 'ISOLATION-BASED CONFLICT MANAGEMENT'
  );

  if (!hasConflictAvoidance && !hasIsolationPattern) {
    return null;
  }

  const actions: string[] = [];

  if (hasConflictAvoidance) {
    actions.push(
      'Establish safe channels for raising concerns (e.g., anonymous feedback, retrospectives)',
      'Schedule regular check-ins to surface tensions early',
      'Frame disagreements as "problem-solving" rather than "conflict"',
      'Normalize healthy debate in team norms',
      'Designate a neutral facilitator for difficult conversations'
    );
  }

  if (hasIsolationPattern) {
    actions.push(
      'Create structured touchpoints to prevent excessive isolation',
      'Establish escalation path for when individual solutions fail',
      'Schedule integration milestones to catch issues early',
      'Balance autonomy with accountability (check-ins without micromanagement)'
    );
  }

  return {
    priority: 3,
    title: 'Establish Constructive Conflict Management',
    actions,
  };
}

/**
 * Generate recommendations for computational work coordination
 */
function coordinationRecommendations(painPoints: PainPoint[]): Recommendation | null {
  const hasCoordinationConstraint = painPoints.some(
    p => p.title === 'COMPUTATIONAL WORK COORDINATION'
  );

  if (!hasCoordinationConstraint) {
    return null;
  }

  return {
    priority: 4,
    title: 'Optimize Computational Work Coordination',
    actions: [
      'Accept asynchronous individual coding as the norm',
      'Focus synchronous time on:',
      '  - Planning and architecture decisions',
      '  - Integration and debugging',
      '  - Parameter validation and results discussion',
      '  - Knowledge sharing and code walkthroughs',
      'Use code review as primary collaborative touchpoint',
      'Implement clear documentation practices:',
      '  - Comment complex code',
      '  - Document API/interface decisions',
      '  - Maintain shared decision log',
      'Establish core "collaboration hours" for overlap (if distributed)',
      'Use version control effectively (meaningful commits, branches)',
      'Set expectations for response times on code reviews'
    ],
  };
}

/**
 * Generate recommendations for ascription/relationship-based hesitation
 */
function ascriptionRecommendations(painPoints: PainPoint[]): Recommendation | null {
  const hasRelationshipHesitation = painPoints.some(
    p => p.title === 'RELATIONSHIP-BASED HESITATION'
  );

  if (!hasRelationshipHesitation) {
    return null;
  }

  return {
    priority: 3,
    title: 'Address Relationship-Based Hesitation',
    actions: [
      'Explicitly establish that questions and requests are welcome regardless of seniority',
      'Senior/expert members: actively invite questions and offer help',
      'Rotate responsibilities to break rigid role patterns',
      'Focus on task-based contributions rather than seniority',
      'Celebrate contributions from all members equally'
    ],
  };
}

/**
 * Main function to generate all recommendations
 */
export function generateRecommendations(analysis: AnalysisResult): Recommendation[] {
  const recommendations: Recommendation[] = [];

  // Communication style
  const commRec = communicationStyleRecommendations(analysis.painPoints);
  if (commRec) recommendations.push(commRec);

  // Expertise
  const expRec = expertiseRecommendations(
    analysis.teamProfile.expertiseAnalysis.pattern,
    analysis.painPoints
  );
  if (expRec) recommendations.push(expRec);

  // Relationship building
  const relRec = relationshipRecommendations(
    analysis.teamProfile.relationshipStatus,
    analysis.teamProfile.proximity,
    analysis.painPoints
  );
  if (relRec) recommendations.push(relRec);

  // Conflict management
  const conflictRec = conflictManagementRecommendations(analysis.painPoints);
  if (conflictRec) recommendations.push(conflictRec);

  // Coordination
  const coordRec = coordinationRecommendations(analysis.painPoints);
  if (coordRec) recommendations.push(coordRec);

  // Ascription
  const ascRec = ascriptionRecommendations(analysis.painPoints);
  if (ascRec) recommendations.push(ascRec);

  // Sort by priority
  recommendations.sort((a, b) => a.priority - b.priority);

  return recommendations;
}
