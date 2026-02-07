: "# Carousel Creator - Implementation Plan

LinkedIn-style carousel generator with PDF and HTML5 output.

## Phase 1: Project Structure & Templates
- [x] Set up package.json with dependencies
- [ ] Create project directory structure
- [ ] Build Handlebars templates for slides
  - Cover slide template
  - Content slide template
  - Final/CTA slide template
- [ ] Create CSS styling (LinkedIn carousel aesthetic)

## Phase 2: Core Generation Engine
- [ ] Markdown parser (convert content to slide data)
- [ ] Slide data validator
- [ ] Template engine integration
- [ ] HTML renderer (assemble slides into full document)

## Phase 3: Output Generators
- [ ] PDF generation (Puppeteer → PDF)
- [ ] HTML5 interactive carousel export
- [ ] Image export (PNG sequence via Sharp)

## Phase 4: CLI & Interface
- [ ] Input file watcher (dev mode)
- [ ] CLI argument parsing
- [ ] Example content files
- [ ] Documentation

## Current Status
Starting Phase 1. Templates and core structure needed first.

## Next Task
Create the directory structure and Handlebars templates.
"
