---
title: "LarAgent v1.2 Release"
author: "LarAgent Team"
date: "2024-02-07"
---

# LarAgent v1.2 is here
Automatic provider failover & smarter tools

---

# Multi-Provider Fallback
What happens when OpenAI goes down?

```php
protected $provider = [
    'openai',
    'gemini',
    'claude'
];
```

Automatic switching to next provider

---

# How It Works
Define providers in order of preference

```php
protected $provider = [
    'openai',
    'gemini' => [
        'model' => 'gemini-2.0-flash'
    ],
    'claude'
];
```

First = primary, others = fallbacks

---

# Debug Methods
Check provider sequence & active provider

```php
$agent->getProviderSequence();
// ['openai', 'gemini', 'claude']

$agent->getActiveProviderName();
// 'gemini' (after failover)
```

---

# Enhanced DataModel Support
Work with complex structured inputs

```php
$tool = Tool::create('schedule_meeting')
    ->addProperty('attendee', PersonDataModel::class)
    ->addProperty('location', AddressDataModel::class);
```

No more manual array parsing

---

# Use DataModel as Schema
Complete tool input from DataModel

```php
class TaskDataModel extends DataModel
{
    public string $title;
    public int $estimatedHours;
}

$tool = Tool::create('create_task')
    ->addDataModelAsProperties(TaskDataModel::class);
```

---

# Class-Based Tools
Set $dataModelClass property

```php
class CreateTaskTool extends Tool
{
    protected ?string $dataModelClass = TaskDataModel::class;
    
    protected function handle(array|DataModel $input): mixed
    {
        // $input is already a TaskDataModel instance
    }
}
```

---

# Upgrade Today
```bash
composer require logixsol/laragent
```

Read the full docs at laragent.ai
