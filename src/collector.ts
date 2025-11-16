import inquirer from 'inquirer';
import chalk from 'chalk';
import {
  TeamData,
  TeamMember,
  TeamContext,
  ValueOrientations,
  TechnicalExpertise,
  RelationshipStatus,
  ProximityStatus,
} from './types';

/**
 * Validate number input within range
 */
function validateNumberRange(min: number, max: number) {
  return (input: string): boolean | string => {
    const num = parseInt(input);
    if (isNaN(num)) {
      return `Please enter a valid number`;
    }
    if (num < min || num > max) {
      return `Please enter a number between ${min} and ${max}`;
    }
    return true;
  };
}

/**
 * Collect value orientations for a team member
 */
async function collectValueOrientations(memberName: string): Promise<ValueOrientations> {
  console.log(chalk.cyan(`\nCollecting value orientations for ${chalk.bold(memberName)}...`));
  console.log(chalk.dim('Rate each dimension on a scale of 1-8'));
  console.log('');

  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'individualism',
      message: 'Individualism (personal achievement, autonomy) [1-8]:',
      validate: validateNumberRange(1, 8),
      filter: (input) => parseInt(input),
    },
    {
      type: 'input',
      name: 'collectivism',
      message: 'Collectivism (group harmony, collective responsibility) [1-8]:',
      validate: validateNumberRange(1, 8),
      filter: (input) => parseInt(input),
    },
    {
      type: 'input',
      name: 'directness',
      message: 'Directness (explicit, straightforward communication) [1-8]:',
      validate: validateNumberRange(1, 8),
      filter: (input) => parseInt(input),
    },
    {
      type: 'input',
      name: 'indirectness',
      message: 'Indirectness (diplomatic, context-dependent communication) [1-8]:',
      validate: validateNumberRange(1, 8),
      filter: (input) => parseInt(input),
    },
    {
      type: 'input',
      name: 'polychronic',
      message: 'Polychronic time (simultaneous tasks, flexible scheduling) [1-8]:',
      validate: validateNumberRange(1, 8),
      filter: (input) => parseInt(input),
    },
    {
      type: 'input',
      name: 'monochronic',
      message: 'Monochronic time (sequential tasks, schedule adherence) [1-8]:',
      validate: validateNumberRange(1, 8),
      filter: (input) => parseInt(input),
    },
    {
      type: 'input',
      name: 'meritocracy',
      message: 'Meritocracy (performance-based role allocation) [1-8]:',
      validate: validateNumberRange(1, 8),
      filter: (input) => parseInt(input),
    },
    {
      type: 'input',
      name: 'ascription',
      message: 'Ascription (relationship-based role allocation) [1-8]:',
      validate: validateNumberRange(1, 8),
      filter: (input) => parseInt(input),
    },
    {
      type: 'input',
      name: 'formality',
      message: 'Formality (structured, protocol-driven interaction) [1-8]:',
      validate: validateNumberRange(1, 8),
      filter: (input) => parseInt(input),
    },
    {
      type: 'input',
      name: 'informality',
      message: 'Informality (casual, unstructured interaction) [1-8]:',
      validate: validateNumberRange(1, 8),
      filter: (input) => parseInt(input),
    },
  ]);

  return answers as ValueOrientations;
}

/**
 * Collect technical expertise for a team member
 */
async function collectTechnicalExpertise(memberName: string): Promise<TechnicalExpertise> {
  console.log(chalk.cyan(`\nCollecting technical expertise for ${chalk.bold(memberName)}...`));
  console.log(chalk.dim('Rate each skill on a scale of 1-5 (1=beginner, 5=expert)'));
  console.log('');

  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'programming',
      message: 'Programming skills [1-5]:',
      validate: validateNumberRange(1, 5),
      filter: (input) => parseInt(input),
    },
    {
      type: 'input',
      name: 'domainKnowledge',
      message: 'Domain-specific knowledge [1-5]:',
      validate: validateNumberRange(1, 5),
      filter: (input) => parseInt(input),
    },
    {
      type: 'input',
      name: 'computationalModeling',
      message: 'Computational modeling experience [1-5]:',
      validate: validateNumberRange(1, 5),
      filter: (input) => parseInt(input),
    },
    {
      type: 'input',
      name: 'research',
      message: 'Research capabilities [1-5]:',
      validate: validateNumberRange(1, 5),
      filter: (input) => parseInt(input),
    },
    {
      type: 'input',
      name: 'specializedSoftware',
      message: 'Specialized software proficiency (comma-separated list, or press Enter to skip):',
      filter: (input: string) => {
        if (!input.trim()) return [];
        return input.split(',').map(s => s.trim()).filter(s => s.length > 0);
      },
    },
  ]);

  return answers as TechnicalExpertise;
}

/**
 * Collect data for a single team member
 */
async function collectTeamMember(): Promise<TeamMember> {
  const { name } = await inquirer.prompt([
    {
      type: 'input',
      name: 'name',
      message: 'Team member name:',
      validate: (input: string) => input.trim().length > 0 || 'Please enter a name',
    },
  ]);

  const valueOrientations = await collectValueOrientations(name);
  const expertise = await collectTechnicalExpertise(name);

  console.log(chalk.green(`✓ Completed data collection for ${name}\n`));

  return {
    name,
    valueOrientations,
    expertise,
  };
}

/**
 * Collect team context
 */
async function collectTeamContext(): Promise<TeamContext> {
  console.log(chalk.cyan.bold('\n=== Team Context ===\n'));

  const answers = await inquirer.prompt([
    {
      type: 'list',
      name: 'relationshipStatus',
      message: 'What is the relationship status among team members?',
      choices: [
        { name: 'Strangers (never met before)', value: 'strangers' },
        { name: 'Acquaintances (met briefly)', value: 'acquaintances' },
        { name: 'Lab colleagues (worked in same environment)', value: 'lab_colleagues' },
        { name: 'Friends (established relationship)', value: 'friends' },
      ],
    },
    {
      type: 'list',
      name: 'proximity',
      message: 'What is the physical proximity of team members?',
      choices: [
        { name: 'Same room', value: 'same_room' },
        { name: 'Same floor', value: 'same_floor' },
        { name: 'Same building', value: 'same_building' },
        { name: 'Different locations (remote)', value: 'different_locations' },
      ],
    },
  ]);

  return {
    relationshipStatus: answers.relationshipStatus as RelationshipStatus,
    proximity: answers.proximity as ProximityStatus,
  };
}

/**
 * Main data collection function
 */
export async function collectTeamData(): Promise<TeamData> {
  console.log(chalk.bold.blue('\n╔════════════════════════════════════════════════════════════════╗'));
  console.log(chalk.bold.blue('║  Team Dynamics Assessment - Data Collection                   ║'));
  console.log(chalk.bold.blue('╚════════════════════════════════════════════════════════════════╝\n'));

  // Get number of team members
  const { memberCount } = await inquirer.prompt([
    {
      type: 'input',
      name: 'memberCount',
      message: 'How many team members to assess?',
      validate: (input: string) => {
        const num = parseInt(input);
        if (isNaN(num) || num < 2 || num > 10) {
          return 'Please enter a number between 2 and 10';
        }
        return true;
      },
      filter: (input) => parseInt(input),
    },
  ]);

  // Collect team context
  const context = await collectTeamContext();

  // Collect data for each member
  const members: TeamMember[] = [];
  for (let i = 0; i < memberCount; i++) {
    console.log(chalk.cyan.bold(`\n=== Team Member ${i + 1}/${memberCount} ===\n`));
    const member = await collectTeamMember();
    members.push(member);
  }

  console.log(chalk.green.bold('\n✓ Data collection complete!\n'));

  return {
    members,
    context,
  };
}
