# Django `class Meta` & `TextChoices` Explained

---

## 1. `class Meta` Inside a Django Model

### Concept: What is it?
In Django, `class Meta` is an **inner configuration class** inside your model.
- Normal attributes on a model (`title`, `year`, `status`) become **database columns**.
- Attributes inside `class Meta` (`ordering`, `verbose_name`, etc.) are **metadata / settings** about the model itself—they do **not** become columns.

> **Important distinction:** In pure Python, a *metaclass* is a class that creates other classes (like `type`). In Django, `class Meta` is **not** a Python metaclass—it is just a container of options. Behind the scenes, Django's real Python metaclass (`ModelBase`) reads your `class Meta` when the class is loaded and builds `Model._meta`.

### Mechanism: How does it work under the hood?
When Python reads your `class Project(models.Model):` definition:
1. Django's `ModelBase` metaclass intercepts class creation.
2. It pops `class Meta` off the class and passes its attributes into a Django `Options` object stored at `Project._meta`.
3. Whenever you run `Project.objects.all()`, open Django Admin, or run `makemigrations`, Django reads `Project._meta` to know how to sort rows, what to name the table, and how to label it in the UI.

### Common `class Meta` Options (with `##` comments)
```python
class Project(models.Model):
    title = models.CharField(max_length=150)
    year = models.CharField(max_length=10)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "-year", "title"]
        ## Default SQL ORDER BY when querying Project.objects.all():
        ## 1st by display_order (ascending), then year ("-" = descending), then title (A-Z)

        verbose_name = "Project"
        ## Singular label shown in Django Admin (e.g. "Add Project")

        verbose_name_plural = "Projects"
        ## Plural label shown in Django Admin sidebar (overrides Django's auto "+s")

        db_table = "portfolio_projects"
        ## Optional: custom SQL table name instead of default "app1_project"
```

---

## 2. Choice Classes (`models.TextChoices` & `models.IntegerChoices`)

### Concept: What are they?
Introduced in Django 3.0, `TextChoices` and `IntegerChoices` combine **Python's `Enum`** with **Django field choices**. Instead of scattering magic strings like `"in-progress"` across views, models, and tests, you define them once inside the model.

### Mechanism: How does it work?
Each member has:
- **Enum name (constant):** `IN_PROGRESS` (used in Python code)
- **Database value:** `"in-progress"` (1st string — saved in SQLite & sent in JSON)
- **Display label:** `"In Progress"` (2nd string — shown in Django Admin & `get_<field>_display()`)

### The Right Way to Define & Use `TextChoices`
```python
class Project(models.Model):
    ## 1. Define the TextChoices class (usually inside the model that uses it)
    class Status(models.TextChoices):
        COMPLETED = "completed", "Completed"       ## ("db_value", "Admin Label")
        IN_PROGRESS = "in-progress", "In Progress" ## ("db_value", "Admin Label")

    ## 2. Attach it to a CharField
    status = models.CharField(
        max_length=20,               ## Must be >= longest db_value ("in-progress" = 11 chars)
        choices=Status.choices,      ## Passes [("completed", "Completed"), ...] to Django
        default=Status.COMPLETED,    ## Reference the Enum member, NOT a raw string!
    )
```

### Using `TextChoices` in Queries, Python, and Admin
```python
## Creating a record — use the Enum constant (prevents typos!)
p = Project.objects.create(title="QuickBite", status=Project.Status.IN_PROGRESS)

## Filtering in ORM queries — use the Enum constant
active = Project.objects.filter(status=Project.Status.IN_PROGRESS)

## Reading the stored DB/API value vs human label
p.status               ## -> "in-progress" (stored in DB, returned in API JSON)
p.get_status_display() ## -> "In Progress" (auto-generated method from choices!)

## Comparing values safely
if p.status == Project.Status.COMPLETED:
    print("Done!")

## Inspecting available choices programmatically
Project.Status.values  ## -> ["completed", "in-progress"]
Project.Status.labels  ## -> ["Completed", "In Progress"]
Project.Status.choices ## -> [("completed", "Completed"), ("in-progress", "In Progress")]
```

### When to use `IntegerChoices` instead?
If you want to store numbers in the DB (e.g., priority `1, 2, 3`) instead of strings, use `models.IntegerChoices` with an `IntegerField`:
```python
class Priority(models.IntegerChoices):
    LOW = 1, "Low"       ## Stored as integer 1 in DB, displayed as "Low"
    HIGH = 2, "High"     ## Stored as integer 2 in DB, displayed as "High"
```
