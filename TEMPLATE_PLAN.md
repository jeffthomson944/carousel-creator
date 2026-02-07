# LinkedIn Carousel Templates Implementation Plan

> Research-based template designs for maximum engagement

## Executive Summary

Based on 2024-2025 LinkedIn best practices research, this plan outlines 5 distinct carousel templates designed for different content types and audience engagement patterns. Each template follows proven design principles: mobile-first approach, strong visual hierarchy, and clear storytelling structure.

---

## Simplified Architecture Philosophy

> **Brand config = Visual identity only (colors + optional assets)**  
> **Template selection = CLI argument only**  
> **Typography = Template-defined (matches template vibe)**

This keeps the system modular and clean:
- Brand defines *who* you are (colors, logo)
- Templates define *how* it looks (fonts, layout, style)
- CLI defines *which* template to use

## Research-Backed Best Practices

### Technical Specifications
- **Dimensions**: 1080×1080px (square 1:1) or 1080×1350px (vertical 4:5)
- **Format**: Multi-page PDF (each page = one slide)
- **Optimal slide count**: 3-10 slides (3-5 for ads, 5-10 for educational content)
- **File size**: Under 100MB

### Content Best Practices
- **Text per slide**: Maximum 10-20 words, 120 characters
- **Font size**: Minimum 24pt for mobile readability
- **Hook slide**: Must stop the scroll - bold headline + visual
- **One idea per slide**: Keep focused, digestible content
- **Strong CTA**: Last slide should drive action
- **Dwell time matters**: Longer engagement = more reach

### Design Principles
- High contrast between text and background
- Consistent design template across all slides
- Large, readable fonts optimized for mobile
- Visual cohesion through color scheme
- Problem → Solution → Benefits → CTA structure

---

## Template 1: PROFESSIONAL (Default)

**Purpose**: Business thought leadership, industry insights, professional advice
**Target Audience**: B2B professionals, executives, consultants
**Vibe**: Clean, trustworthy, authoritative

### Design Specs
- **Primary Color**: LinkedIn Blue (#0A66C2) or navy (from brand)
- **Secondary**: White (#FFFFFF) (from brand)
- **Accent**: Dark gray (#333333) (from brand)
- **Typography**: Inter, Roboto, or system sans-serif (template-defined)
- **Style**: Minimalist, generous whitespace, subtle shadows

### Slide Structure
1. **Cover**: Bold headline + subtle gradient background + author name
2. **Content Slides**: Clean bullet points, numbered lists, icons
3. **CTA**: Professional headshot + LinkedIn connect CTA

### Best For
- Industry trend analysis
- Leadership lessons
- Business frameworks
- Professional development tips

---

## Template 2: TECH (Code/Developer Focus)

**Purpose**: Developer content, VS Code themes, coding tips, tech tutorials
**Target Audience**: Software engineers, developers, tech professionals
**Vibe**: Dark mode, monospace fonts, code-friendly

### Design Specs
- **Primary Color**: VS Code Dark Blue (#1E1E1E) or GitHub Dark (#0D1117) (from brand, defaults dark)
- **Secondary**: Terminal Green (#4EC9B0) or Syntax Orange (#CE9178) (from brand)
- **Accent**: Code Purple (#C586C0) or Electric Blue (#569CD6) (from brand)
- **Typography**: 
  - Headings: JetBrains Mono, Fira Code, or Cascadia Code (template-defined)
  - Body: monospace stack (template-defined)
- **Style**: Dark mode default, code blocks, terminal aesthetic

### Slide Structure
1. **Cover**: Code snippet preview + "//" comment style headline
2. **Content Slides**: 
   - Code syntax highlighting blocks
   - Terminal/command line styling
   - Keyboard shortcuts in code style
   - File tree or config visuals
3. **CTA**: GitHub link + VS Code marketplace link + "Star this repo"

### Special Features
- Syntax highlighting color scheme
- Code block backgrounds with rounded corners
- Monospace everything for authenticity
- Terminal window chrome (title bar with buttons)
- Dark/light mode toggle option

### Best For
- VS Code extension announcements
- Coding tutorials
- Developer tool recommendations
- GitHub project showcases
- Quick code tips/tricks

---

## Template 3: BOLD (High Contrast)

**Purpose**: Maximum visual impact, breaking news, hot takes, viral content
**Target Audience**: Personal brands, influencers, marketers
**Vibe**: Aggressive, attention-grabbing, high energy

### Design Specs
- **Primary Color**: Hot Pink (#FF006E) or Electric Yellow (#FFBE0B) (from brand)
- **Secondary**: Black (#000000) or Deep Purple (#8338EC) (from brand)
- **Accent**: Cyan (#3A86FF) or Bright Orange (#FB5607) (from brand)
- **Typography**: 
  - Headings: Bold sans-serif (Poppins, Montserrat Black) (template-defined)
  - Body: Heavy weight for impact (template-defined)
- **Style**: Maximalist, gradient backgrounds, bold typography

### Slide Structure
1. **Cover**: Full-bleed gradient + oversized typography + emoji
2. **Content Slides**: 
   - Large single statements
   - Numbered with big bold digits
   - High contrast blocks
   - Icon + text combinations
3. **CTA**: "Follow for more" + pattern background

### Special Features
- Oversized typography (headlines 80px+)
- Gradient backgrounds (animated feel)
- Emoji integration
- High contrast for thumb-stopping power
- Pattern overlays

### Best For
- Hot takes and contrarian opinions
- "X things I wish I knew" content
- Motivational quotes
- Trending topic commentary
- Listicles designed to go viral

---

## Template 4: MINIMAL (Clean & Modern)

**Purpose**: Design-focused content, agency work, portfolio showcases
**Target Audience**: Designers, creatives, agencies, startups
**Vibe**: Swiss design, typography-focused, elegant

### Design Specs
- **Primary Color**: Near-black (#1A1A1A) (from brand)
- **Secondary**: Off-white (#FAFAFA) or cream (from brand)
- **Accent**: Single accent color (from brand)
- **Typography**: 
  - Headings: Helvetica Neue, Arial, or geometric sans (template-defined)
  - Body: Light weight, generous line height (template-defined)
- **Style**: Grid-based, lots of whitespace, thin lines

### Slide Structure
1. **Cover**: Typography-only cover, aligned to grid
2. **Content Slides**: 
   - Swiss-style layouts
   - Thin dividing lines
   - Numbered with elegant typography
   - Quote-focused designs
3. **CTA**: Simple text link, understated

### Special Features
- Grid system (8px or 12px baseline)
- Thin horizontal rules as dividers
- Negative space as design element
- All-caps small text for labels
- Asymmetric layouts

### Best For
- Design principles and theory
- Typography tips
- Portfolio case studies
- Creative process explanations
- Brand design showcases

---

## Template 5: DATA (Charts & Infographics)

**Purpose**: Data storytelling, research findings, analytics, reports
**Target Audience**: Analysts, marketers, researchers, data professionals
**Vibe**: Trustworthy, analytical, evidence-based

### Design Specs
- **Primary Color**: Corporate Blue (#2563EB) (from brand)
- **Secondary**: White with subtle gray grid (from brand)
- **Accent**: Dataviz accent colors (orange, teal, purple) (from brand)
- **Typography**: 
  - Headings: Clean sans-serif (template-defined)
  - Numbers: Tabular figures, clear legibility (template-defined)
- **Style**: Grid backgrounds, chart-friendly, clean lines

### Slide Structure
1. **Cover**: Big number/stat + context headline
2. **Content Slides**: 
   - Bar charts and line graphs
   - Percentage callouts
   - Comparison tables
   - Key metric highlights
3. **CTA**: "Download full report" or "See the data"

### Special Features
- Built-in chart styling (bars, lines, donuts)
- Big number displays
- Comparison layouts
- Source citation areas
- Percentage/progress indicators
- Table styling

### Best For
- Industry research reports
- "State of X" annual reports
- Analytics breakdowns
- Survey results
- Year-in-review data stories

---

## Simplified Brand Configuration

Brand config is **minimal by design** - only visual identity, no template selection:

```json
{
  "name": "My Brand",
  "colors": {
    "primary": "#0A66C2",
    "secondary": "#FFFFFF",
    "accent": "#0F172A"
  },
  "logo": "./logo.png",
  "authorPhoto": "./author.jpg"
}
```

### Brand Config Rules
- **Template selection**: Always via CLI `--template <name>`, never in brand config
- **Optional assets**: `logo` and `authorPhoto` are optional - templates skip them if not provided
- **Default colors**: If brand not provided, templates use their own default palette

### Handlebars Conditional for Assets

Templates must conditionally render optional assets:

```handlebars
{{#if brand.logo}}
  <img class="brand-logo" src="file://{{brand.logo}}" alt="{{brand.name}}" />
{{/if}}

{{#if brand.authorPhoto}}
  <img class="author-photo" src="file://{{brand.authorPhoto}}" alt="{{meta.author}}" />
{{/if}}
```

## Template Directory Structure

```
src/templates/
├── default/                    # Current templates (keep as fallback)
│   ├── cover.hbs
│   ├── content.hbs
│   └── cta.hbs
├── professional/               # Template 1
│   ├── cover.hbs
│   ├── content.hbs
│   └── cta.hbs
├── tech/                       # Template 2
│   ├── cover.hbs
│   ├── content.hbs
│   └── cta.hbs
├── bold/                       # Template 3
│   ├── cover.hbs
│   ├── content.hbs
│   └── cta.hbs
├── minimal/                    # Template 4
│   ├── cover.hbs
│   ├── content.hbs
│   └── cta.hbs
└── data/                       # Template 5
    ├── cover.hbs
    ├── content.hbs
    └── cta.hbs
```

---

## CSS Variable System

Each template defines its own CSS with brand colors injected at runtime:

```css
/* Template defines its own typography and spacing */
:root {
  /* From brand config (injected) */
  --color-primary: #0A66C2;
  --color-secondary: #FFFFFF;
  --color-accent: #0F172A;
  
  /* Template-specific (defined in template CSS) */
  --font-heading: 'Inter', sans-serif;  /* or JetBrains Mono for TECH */
  --font-body: 'Inter', sans-serif;
  --font-code: 'JetBrains Mono', monospace;
  
  --space-xs: 8px;
  --space-sm: 16px;
  --space-md: 24px;
  --space-lg: 48px;
  --space-xl: 64px;
  
  --border-radius: 8px;
}
```

**Note**: Fonts are template-defined, not brand-defined. Each template uses typography that matches its vibe (e.g., TECH uses monospace, BOLD uses heavy sans-serif).

---

## CLI Usage Examples

```bash
# Professional template
node src/cli.js content.md --template professional --brand brand.json

# Tech template (dark mode, code-friendly)
node src/cli.js vscode-theme.md --template tech --brand brand.json

# Bold template (high contrast, viral)
node src/cli.js hot-take.md --template bold --brand brand.json

# Minimal template (clean, Swiss design)
node src/cli.js design-tips.md --template minimal --brand brand.json

# Data template (charts, infographics)
node src/cli.js report.md --template data --brand brand.json
```

---

## Implementation Priority

1. **Phase 1**: TECH template (requested)
2. **Phase 2**: BOLD template (high engagement potential)
3. **Phase 3**: PROFESSIONAL template (refine existing)
4. **Phase 4**: MINIMAL template
5. **Phase 5**: DATA template

---

## Success Metrics

- Visual distinctiveness between templates
- Mobile readability (test at 375px width)
- Brand consistency within each template
- Ease of customization via CSS variables
- Performance (no external font dependencies if possible)

---

## Next Steps

1. ✅ Review and confirm this plan
2. 🔄 Generate template assets (CSS, Handlebars)
3. 🔄 Update CLI to support template selection
4. 🔄 Create example content for each template
5. 🔄 Test all templates with real content

---

*Plan created based on 2024-2025 LinkedIn best practices research*
*Sources: UseVisuals, PostNitro, Expandi, DesignBuffs, SproutSocial*
