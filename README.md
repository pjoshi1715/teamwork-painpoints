# Team Dynamics CLI

A command-line tool for analyzing team dynamics and identifying potential collaboration pain points based on the Team Dynamics Theory framework.

## Overview

This tool helps teams proactively identify and address potential collaboration challenges by assessing:

- **Value orientations** across 5 bipolar dimensions (10 variables)
- **Technical expertise** distribution and configuration
- **Relationship context** (pre-existing relationships, physical proximity)

Based on this data, the tool provides:
- Detailed analysis of team composition and dynamics
- Risk assessment for specific pain points
- Actionable recommendations grounded in research

## Installation

```bash
npm install
npm run build
```

## Usage

Run the interactive assessment:

```bash
npm start
```

Or if installed globally:

```bash
team-dynamics
```

For development:

```bash
npm run dev
```

## Assessment Process

### 1. Team Context
First, you'll provide information about:
- Number of team members (2-10)
- Pre-existing relationship status (strangers, acquaintances, colleagues, friends)
- Physical proximity (same room, floor, building, or remote)

### 2. Value Orientations Survey

For each team member, rate on a 1-8 scale:

**Cultural Orientation:**
- Individualism (personal achievement, autonomy)
- Collectivism (group harmony, collective responsibility)

**Communication Style:**
- Directness (explicit, straightforward communication)
- Indirectness (diplomatic, context-dependent communication)

**Time Orientation:**
- Polychronic time (simultaneous tasks, flexible scheduling)
- Monochronic time (sequential tasks, schedule adherence)

**Role Allocation:**
- Meritocracy (performance-based role allocation)
- Ascription (relationship-based role allocation)

**Interaction Style:**
- Formality (structured, protocol-driven interaction)
- Informality (casual, unstructured interaction)

### 3. Technical Expertise Assessment

For each team member, rate on a 1-5 scale (1=beginner, 5=expert):
- Programming skills
- Domain-specific knowledge
- Computational modeling experience
- Research capabilities
- Specialized software proficiency (list)

## Analysis Framework

### Team-Level Metrics

The tool calculates:
- **Team means (μ)** for each value dimension
- **Within-team standard deviations (σ)** for diversity measurement
- **Expertise distribution patterns** (hierarchical, complementary distributed, balanced, or mixed)
- **Value consensus scores** (low SD = high consensus)

### Risk Patterns Identified

**Value Orientation Risks:**
- **High directness-indirectness variation** (σ > 2.0): Communication uncertainty, hesitation
- **High informality variation** (σ > 1.5): Difficulty establishing interaction norms
- **Collectivism patterns**: Conflict avoidance vs. isolation-based management
- **High ascription + expertise gaps**: Reluctance to burden senior members

**Expertise Configuration Risks:**
- **Hierarchical structure**: Bottlenecks, contribution inequity, limited learning
- **Extreme skill gaps** (>3 points): Difficulty with balanced participation
- **Complementary distributed**: Opportunity for balanced contribution (positive)

**Relationship & Proximity Buffers:**
- Pre-existing friendships buffer value diversity impacts
- Physical proximity enables spontaneous coordination
- Strangers + remote + value diversity = highest risk

## Output

The tool generates a comprehensive report including:

### Team Profile Summary
- Member count
- Relationship and proximity context
- Value orientation statistics for all dimensions
- Expertise configuration analysis

### Pain Points
Each identified risk includes:
- **Severity level** (high, moderate, low)
- **Detailed description** of expected challenges
- **Research-based thesis quotes** supporting the analysis
- **Specific indicators** from your team data

### Recommended Actions
Prioritized, actionable advice such as:
- Communication style alignment strategies
- Expertise bottleneck prevention measures
- Relationship foundation building activities
- Conflict management approaches
- Coordination optimization tactics

### Example Report Section

```
⚠ COMMUNICATION UNCERTAINTY (HIGH RISK)
High directness-indirectness variation (σ=2.5) creates uncertainty about
how explicitly to express concerns. Team members may experience:
- Hesitation in asking questions
- Delayed responses
- Misunderstandings despite moderate mean scores

"Theme 2: The variation in directness-indirectness created communication
uncertainty... Members were unsure whether to be explicit or rely on context,
leading to hesitation and delayed responses in critical moments."

PRIORITY 1: Address Communication Style Diversity
☐ Schedule 30-min discussion on communication preferences
☐ Create team norms document (directness, response times, formality)
☐ Implement structured turn-taking in meetings
☐ Establish "no dumb questions" culture explicitly
```

## Theoretical Foundation

This tool is based on the Team Dynamics Theory framework, which identifies key themes in computational team collaboration:

1. **Value orientation diversity** impacts communication and cohesion
2. **Communication style variation** creates uncertainty and hesitation
3. **Cultural patterns** influence conflict management approaches
4. **Expertise configuration** affects contribution equity and learning
5. **Hierarchical expertise** leads to bottlenecks
6. **Computational work nature** constrains synchronous collaboration
7. **Relationship and proximity** buffer value diversity impacts

## Project Structure

```
src/
├── index.ts           # Main entry point
├── types.ts           # TypeScript type definitions
├── collector.ts       # Interactive data collection
├── analyzer.ts        # Analysis engine (metrics & risk detection)
├── recommendations.ts # Recommendation generation
└── formatter.ts       # Report formatting and display
```

## Development

### Building

```bash
npm run build
```

### Type Checking

TypeScript compilation will catch type errors:

```bash
npx tsc --noEmit
```

## License

MIT

## Contributing

Contributions welcome! Please feel free to submit issues or pull requests.

## Citation

If you use this tool in research, please cite the underlying Team Dynamics Theory framework.
