---
title: "LarAgent v1.0"
author: "LarAgent Team"
date: "2024-02-08"
---

# LarAgent v1.0 Is Here
Production-Ready AI Agents for Laravel

---

# 1. Structured Outputs with DataModel
LarAgent introduces DataModel-based structured responses.

- Type-safe outputs — no more guessing keys
- Responses conform to a defined schema
- DTO-like object as response
- Easier integration with UIs and APIs

```php
class WeatherResponse extends DataModel
{
    #[Desc('Temperature in Celsius')]
    public float $temperature;

    #[Desc('Condition (sunny/cloudy/etc.)')]
    public string $condition;
}

$response = WeatherAgent::ask('Weather in Tbilisi?');
echo $response->temperature;
```

---

# 2. Storage Abstraction Layer
Pluggable storage layer for chat history and context.

- Eloquent & SimpleEloquent drivers included
- Swap between memory, cache, or database
- Fallback mechanism with primary and secondary drivers

```php
protected $history = [
    CacheStorage::class, // Primary
    FileStorage::class,  // Fallback
];
```

---

# 3. Intelligent Context Truncation
Smart context management strategies.

- Sliding Window: drop oldest messages
- Summarization: compress context using AI
- Symbolization: replace with symbolic tags

```php
protected $enableTruncation = true;
protected $truncationThreshold = 50000;
```

---

# 4. Enhanced Session + Identity
Identity-based sessions for multi-tenant SaaS.

```php
Context::of(MyAgent::class)
    ->forUser($userId)
    ->clearAllChats();
```

Better support for shared agents and enterprise apps.

---

# 5. Tooling Enhancements

## New Artisan Command
```bash
php artisan make:agent:tool WeatherTool
```

Generates fully-formed custom tool classes.

---

# Upgrade Now
docs.laragent.ai
