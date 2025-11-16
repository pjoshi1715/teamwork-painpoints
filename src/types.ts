/**
 * Value orientation dimensions (bipolar scales, 1-8)
 */
export interface ValueOrientations {
  individualism: number;      // vs collectivism
  collectivism: number;
  directness: number;          // vs indirectness
  indirectness: number;
  polychronic: number;         // vs monochronic
  monochronic: number;
  meritocracy: number;         // vs ascription
  ascription: number;
  formality: number;           // vs informality
  informality: number;
}

/**
 * Technical expertise assessment (1-5 scale)
 */
export interface TechnicalExpertise {
  programming: number;
  domainKnowledge: number;
  computationalModeling: number;
  research: number;
  specializedSoftware: string[];
}

/**
 * Relationship context
 */
export type RelationshipStatus = 'strangers' | 'acquaintances' | 'lab_colleagues' | 'friends';
export type ProximityStatus = 'same_room' | 'same_floor' | 'same_building' | 'different_locations';

/**
 * Team member data
 */
export interface TeamMember {
  name: string;
  valueOrientations: ValueOrientations;
  expertise: TechnicalExpertise;
}

/**
 * Team context
 */
export interface TeamContext {
  relationshipStatus: RelationshipStatus;
  proximity: ProximityStatus;
}

/**
 * Complete team data
 */
export interface TeamData {
  members: TeamMember[];
  context: TeamContext;
}

/**
 * Statistical metrics for a dimension
 */
export interface DimensionStats {
  mean: number;
  stdDev: number;
  min: number;
  max: number;
  range: number;
}

/**
 * Team-level value orientation statistics
 */
export interface ValueStats {
  individualism: DimensionStats;
  collectivism: DimensionStats;
  directness: DimensionStats;
  indirectness: DimensionStats;
  polychronic: DimensionStats;
  monochronic: DimensionStats;
  meritocracy: DimensionStats;
  ascription: DimensionStats;
  formality: DimensionStats;
  informality: DimensionStats;
}

/**
 * Expertise configuration pattern
 */
export type ExpertisePattern =
  | 'hierarchical'           // One expert, others novice
  | 'complementary_distributed'  // Everyone strong in different areas
  | 'balanced'               // Everyone similar skill levels
  | 'mixed';                 // Mixed pattern

/**
 * Expertise analysis
 */
export interface ExpertiseAnalysis {
  pattern: ExpertisePattern;
  programmingRange: number;
  domainKnowledgeRange: number;
  expertMembers: string[];
  noviceMembers: string[];
  hasLargeGap: boolean;      // >3 points
  hasModerateGap: boolean;   // >2 points
}

/**
 * Risk severity levels
 */
export type RiskLevel = 'low' | 'moderate' | 'high';

/**
 * Individual pain point
 */
export interface PainPoint {
  title: string;
  severity: RiskLevel;
  description: string;
  thesisQuote?: string;
  indicators: string[];
}

/**
 * Actionable recommendation
 */
export interface Recommendation {
  priority: number;
  title: string;
  actions: string[];
}

/**
 * Complete analysis result
 */
export interface AnalysisResult {
  teamProfile: {
    memberCount: number;
    relationshipStatus: RelationshipStatus;
    proximity: ProximityStatus;
    valueStats: ValueStats;
    expertiseAnalysis: ExpertiseAnalysis;
  };
  painPoints: PainPoint[];
  recommendations: Recommendation[];
}
