# Django Models Explained (`app1/models.py`)

This note walks through **what** was built in `app1/models.py`, **why** each Django field and option was chosen, and **what happens** when you run migrations.

---

## 1. First Fix: The Trailing-Comma Trap in Python

In your starter `SiteProfile`, lines 5–6 had trailing commas:

```python
## WRONG: trailing comma turns the field into a 1-element tuple: (CharField,)
## Django only inspects actual Field instances, so it silently skips tuples!
name_monogram = models.CharField(max_length=10),
name = models.CharField(max_length=20),

## RIGHT: no trailing comma — assigns the actual CharField object
name_monogram = models.CharField(max_length=10)
name = models.CharField(max_length=20)
```

---

## 2. Core Django Concepts Used Across Your Models

### `CharField` vs `TextField`
```python
title = models.CharField(max_length=150)  ## Short single-line text with a max length (indexed well by DBs)
description = models.TextField()          ## Long multi-line text with no arbitrary length cap
```

### `blank=True` vs `null=True`
```python
subtitle = models.CharField(max_length=200, blank=True)
## blank=True  -> forms/admin allow leaving this field empty (saved as "" in DB)
## No null=True on text fields -> avoids having both "" and NULL represent "empty"

portrait_image = models.ImageField(upload_to="profile/", blank=True, null=True)
## ImageField / FileField needs both blank=True and null=True when optional
```

### `JSONField(default=list, blank=True)`
```python
technologies = models.JSONField(default=list, blank=True)
## Stores a Python list/dict directly as JSON (e.g. ["React", "TypeScript"])
## Always pass `list` (the callable), NEVER `[]` (which would share one list across all rows!)
```

### `models.TextChoices`
```python
class Category(models.TextChoices):
    ## FORMAT: CONSTANT = "stored_db_value", "Human-Readable Label"
    FRONTEND = "FRONTEND", "Frontend"
    BACKEND = "BACKEND", "Backend"

category = models.CharField(
    max_length=20,
    choices=Category.choices,    ## Restricts valid values + builds dropdown in Django Admin
    default=Category.FRONTEND,   ## Default value if none is provided
)
```

### `ImageField` + `URLField` Together
```python
cover_image = models.ImageField(upload_to="projects/covers/", blank=True, null=True)  ## Uploaded file -> MEDIA_ROOT/projects/covers/
cover_image_url = models.URLField(blank=True)                                         ## External image link (e.g. Unsplash URLs)
```
Having both lets your frontend work immediately with external URLs from `portfolioData.ts` *and* supports real image uploads later via Django Admin.

### `ForeignKey` & `on_delete=models.CASCADE`
```python
## Many-to-one link: many ProjectScreenshots belong to one Project
project = models.ForeignKey(
    Project,
    on_delete=models.CASCADE,    ## Automatically deletes child screenshots if parent Project is deleted
    related_name="screenshots",  ## Lets you fetch them from a Project via: project.screenshots.all()
)
```

### `auto_now_add=True` vs `auto_now=True`
```python
created_at = models.DateTimeField(auto_now_add=True)  ## Set ONCE when the row is first created
updated_at = models.DateTimeField(auto_now=True)      ## Updated EVERY TIME .save() is called
```

### `class Meta` and `__str__`
```python
class Meta:
    ordering = ["display_order", "-year", "title"]  ## Default sort order ("-" means descending)
    verbose_name = "Project"                        ## Singular name shown in Django Admin

def __str__(self):
    return self.title  ## Human-readable label in Admin, shell, and logs (instead of "Project object (1)")
```

---

## 3. Model-by-Model Breakdown

| Model | Purpose | Key Design Choice |
| :--- | :--- | :--- |
| `SiteProfile` | Hero, availability, bio, social links | `is_active` boolean so you can keep 1 active profile record |
| `Skill` | Tech stack items grouped into 4 categories | `Category` `TextChoices` + `display_order` for custom sorting |
| `Service` | Numbered `01`–`04` service cards | `tags` as `JSONField(default=list)` |
| `ProcessStep` | 4-step workflow (`Discover` → `Launch`) | `step_number = PositiveIntegerField(unique=True)` prevents duplicate step numbers |
| `Project` | Portfolio cards + full case study page | `SlugField(unique=True)` for clean URLs like `/projects/hotel-diplomat-website` |
| `ProjectScreenshot` | Gallery images per project | Child model with `ForeignKey(Project, related_name="screenshots")` |
| `ContactSubmission` | Messages from `/contact` | `is_read = BooleanField(default=False)` to track enquiries in Django Admin |

---

## 4. What `makemigrations` and `migrate` Just Did

1. `python manage.py check` — Verified all model syntax, field types, and `Pillow` availability (required by `ImageField`) with 0 errors.
2. `python manage.py makemigrations` — Read your Python classes in `app1/models.py` and generated `app1/migrations/0001_initial.py`, which is a blueprint of the database schema.
3. `python manage.py migrate` — Executed that blueprint against `db.sqlite3`, creating the actual SQL tables (`app1_siteprofile`, `app1_skill`, `app1_project`, etc.).

> **Remember:** Whenever you edit `models.py` in the future, run `makemigrations` then `migrate` so the database stays in sync with your Python code.

