#!/usr/bin/env node
const path = require('path');
const { program } = require('commander');
const chalk = require('chalk');
const { run } = require('./index');

program
  .name('carousel-creator')
  .description('Generate LinkedIn-style carousel PDFs from markdown')
  .argument('<input>', 'Markdown input file')
  .option('--brand <config.json>', 'Brand configuration file')
  .option('--output <dir>', 'Output directory', './output')
  .option('--format <pdf|html>', 'Output format', 'pdf')
  .option('--template <name>', 'Template set to use', 'default')
  .showHelpAfterError();

program.parse(process.argv);

const input = program.args[0];
const options = program.opts();

if (!input) {
  program.help({ error: true });
}

const resolved = {
  input: path.resolve(input),
  brand: options.brand ? path.resolve(options.brand) : null,
  output: path.resolve(options.output),
  format: options.format,
  template: options.template
};

run(resolved)
  .then((result) => {
    const rel = path.relative(process.cwd(), result.outputPath);
    console.log(chalk.green(`Done. Output saved to ${rel}`));
  })
  .catch((err) => {
    console.error(chalk.red('Error:'), err.message);
    if (err.details) {
      console.error(chalk.gray(err.details));
    }
    process.exit(1);
  });
