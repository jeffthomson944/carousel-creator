# Carousel Creator

Generate LinkedIn-style carousel PDFs from markdown files.

## Install

```bash
npm install
```

## Usage

```bash
node src/cli.js examples/sample-content.md --brand examples/brand-config.json
```

### CLI Options

- `--brand <config.json>` Brand configuration file
- `--output <dir>` Output directory (default: `./output`)
- `--format <pdf|html>` Output format (default: `pdf`)
- `--template <name>` Template set to use

## Example

```bash
node src/cli.js examples/sample-content.md --brand examples/brand-config.json --format pdf
```

Outputs to `./output/carousel.pdf`.
