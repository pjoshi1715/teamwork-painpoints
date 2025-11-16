#!/usr/bin/env node

import { collectTeamData } from './collector';
import { analyzeTeam } from './analyzer';
import { generateRecommendations } from './recommendations';
import { formatReport } from './formatter';
import chalk from 'chalk';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Save report to file
 */
function saveReport(report: string, filename: string = 'team-dynamics-report.txt'): void {
  try {
    // Strip ANSI color codes for file output
    const plainText = report.replace(/\x1b\[[0-9;]*m/g, '');
    fs.writeFileSync(filename, plainText);
    console.log(chalk.green(`\n✓ Report saved to: ${path.resolve(filename)}`));
  } catch (error) {
    console.error(chalk.red(`Failed to save report: ${error}`));
  }
}

/**
 * Main function
 */
async function main() {
  try {
    // Collect team data
    const teamData = await collectTeamData();

    console.log(chalk.cyan('\n⚙ Analyzing team dynamics...\n'));

    // Analyze team
    const analysis = analyzeTeam(teamData);

    // Generate recommendations
    const recommendations = generateRecommendations(analysis);
    analysis.recommendations = recommendations;

    // Format and display report
    const report = formatReport(analysis);
    console.log(report);

    // Ask if user wants to save report
    const inquirer = (await import('inquirer')).default;
    const { saveToFile } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'saveToFile',
        message: 'Would you like to save this report to a file?',
        default: true,
      },
    ]);

    if (saveToFile) {
      const { filename } = await inquirer.prompt([
        {
          type: 'input',
          name: 'filename',
          message: 'Filename:',
          default: 'team-dynamics-report.txt',
        },
      ]);
      saveReport(report, filename);
    }

    console.log(chalk.bold.green('\n✓ Analysis complete!\n'));

  } catch (error) {
    if ((error as any).isTtyError) {
      console.error(chalk.red('Error: Prompt could not be rendered in this environment'));
    } else if ((error as any).name === 'ExitPromptError') {
      console.log(chalk.yellow('\n\nAnalysis cancelled by user.'));
      process.exit(0);
    } else {
      console.error(chalk.red(`\nError: ${error}`));
      process.exit(1);
    }
  }
}

// Run if executed directly
if (require.main === module) {
  main();
}

export { collectTeamData, analyzeTeam, generateRecommendations, formatReport };
