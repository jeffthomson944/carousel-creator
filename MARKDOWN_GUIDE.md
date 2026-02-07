# Carousel Markdown Writing Guide

> Guidelines for writing content that works perfectly with carousel-creator templates

## Overview

This guide ensures your markdown produces clean, professional carousels. Follow these constraints to avoid text overflow, awkward breaks, and layout issues.

---

## File Structure

```markdown
---
title: "Main Title of Carousel"
author: "Your Name"
date: "2024-02-08"
---

# Slide 1 Title
Body content for first slide

---

# Slide 2 Title
Body content for second slide

---

# Final Slide Title
Call to action text
```

---

## Character Limits (Critical)

### Slide Titles (H1)
- **Maximum**: 40 characters
- **Optimal**: 20-35 characters
- **Why**: Long titles wrap awkwardly and break layout

✅ **Good**: `# 1. Structured Outputs`  
✅ **Good**: `# Multi-Provider Fallback`  
❌ **Bad**: `# This is a very long title that will definitely wrap and look bad`

### Slide Body Text
- **Maximum per paragraph**: 120 characters
- **Maximum per bullet**: 80 characters
- **Bullet count**: 3-5 bullets per slide (max 7)
- **Why**: Mobile viewers need scannable content

✅ **Good**:
```markdown
- Type-safe outputs with DataModel
- Validated inputs prevent errors
- DTO-like objects as responses
```

❌ **Bad**:
```markdown
- Type-safe outputs with DataModel prevent errors and make integration easier
- This bullet is way too long and will wrap awkwardly on mobile devices
```

### Cover Slide Subtitle
- **Maximum**: 60 characters
- **Optimal**: 40-50 characters
- **One sentence only**

✅ **Good**: `Production-ready AI agents for Laravel`  
❌ **Bad**: `Production-ready AI agents for Laravel with structured outputs and intelligent context management`

---

## Slide Count

- **Minimum**: 3 slides
- **Optimal**: 5-7 slides
- **Maximum**: 10 slides
- **Why**: LinkedIn users swipe less on very long carousels

---

## Content Structure per Slide

### Content Slide Formula
```markdown
# Short Title (max 40 chars)

One-sentence hook (max 120 chars)

- 3-5 bullet points (max 80 chars each)
- Focus on benefits, not features
- Use action verbs

[Optional: code block]
```

### Code Blocks
- **Maximum lines**: 15 lines
- **Maximum width**: 50 characters per line
- **Language tag**: Always use ```php, ```js, etc.

✅ **Good**:
```php
class WeatherResponse extends DataModel
{
    public float $temperature;
}
```

❌ **Bad**:
```php
class WeatherResponse extends DataModel
{
    #[Desc('Temperature in Celsius and other weather conditions')]
    public float $temperature;
    // 20 more lines...
}
```

---

## Template-Specific Guidelines

### TECH / TECH-BOLD Templates

**Title Style**: Use numbering for feature slides
```markdown
# 1. Structured Outputs
# 2. Storage Abstraction
# 3. Context Truncation
```

**Cover Slide**:
- Title: Product name + version
- Subtitle: One-line value proposition

**CTA Slide**:
- Title: Action word ("Upgrade Now", "Get Started")
- Body: Single URL or short phrase

### BOLD Template
- Use emoji in titles: `# 🔥 Hot Take`
- ALL CAPS for emphasis: `# REMOTE WORK IS BROKEN`
- Shorter, punchier text

### MINIMAL Template
- No numbering
- Focus on whitespace
- Short, philosophical titles

### PROFESSIONAL Template
- Formal language
- No abbreviations
- Full sentences

---

## Writing Tips for LLMs

### 1. Be Concise
Every word must earn its place. If you can remove a word without losing meaning, remove it.

❌ "In order to improve performance, you should use caching"  
✅ "Use caching to improve performance"

### 2. Use Active Voice
❌ "The feature was designed by our team"  
✅ "We designed this feature"

### 3. One Idea Per Slide
Each slide should communicate one clear concept. Don't pack multiple features into one slide.

### 4. Lead with Benefits
❌ "We added Redis support"  
✅ "Faster responses with Redis caching"

### 5. Numbers Catch Attention
- Use specific numbers: "50% faster" not "much faster"
- List with numbers: "3 ways to..." not "Ways to..."

---

## Complete Example

```markdown
---
title: "LarAgent v1.0"
author: "LarAgent Team"
date: "2024-02-08"
---

# LarAgent v1.0 Is Here
Production-ready AI agents for Laravel

---

# 1. Structured Outputs
Type-safe responses with DataModel.

- No more guessing response keys
- Full schema validation
- Easy UI integration

```php
class WeatherResponse extends DataModel
{
    public float $temperature;
}
```

---

# 2. Storage Abstraction
Pluggable storage for any scale.

- Redis, Cache, or Database
- Automatic failover
- Zero config changes

---

# 3. Smart Context
Never hit token limits again.

- Sliding window strategy
- AI-powered summarization
- Cost-optimized

---

# Upgrade Now
docs.laragent.ai
```

---

## Quick Reference Card

| Element | Max Chars | Max Lines | Notes |
|---------|-----------|-----------|-------|
| Title | 40 | 1 | No wrapping |
| Subtitle | 60 | 1 | Cover only |
| Paragraph | 120 | 2 | Rarely use |
| Bullet | 80 | 1 | 3-5 per slide |
| Code block | - | 15 | 50 chars width |
| Total slides | - | 10 | 5-7 optimal |

---

## Common Mistakes

1. **Writing essays**: Carousels are micro-content, not blog posts
2. **No visual hierarchy**: Use bullets, not paragraphs
3. **Inconsistent formatting**: Stick to one style per carousel
4. **Too many slides**: Edit ruthlessly, combine where possible
5. **Weak CTA**: Last slide must have clear next step

---

## Testing Your Content

Before finalizing, check:
- [ ] All titles under 40 characters
- [ ] All bullets under 80 characters
- [ ] 5-7 slides total
- [ ] One clear CTA on last slide
- [ ] No paragraphs longer than 2 lines

---

*Follow these guidelines for carousels that convert and engage.*
