# Django REST Framework (DRF) Serializers — Beginner's Guide

---

## 1. Why Do We Need Serializers?

Your Django backend speaks **Python objects** (like `Projects`, `Skills`, `Contact`).
Your React frontend speaks **JSON** (`{"project_name": "Hotel Diplomat", "project_year": "2024"}`).

React cannot read a Python object directly—if you try to send a Django `Projects` object over HTTP, Python crashes with `TypeError: Object of type Projects is not JSON serializable`.

A **Serializer** sits in the middle as a **two-way translator + validator**:

1. **Outgoing (`GET` — Serialization):** `Django Model (Python)` → `JSON` → sent to React.
2. **Incoming (`POST` — Deserialization):** `JSON from React` → **Validates data** → `Django Model` → saved to `db.sqlite3`.

---

## 2. `ModelSerializer` — The Shortcut

Just like Django has `ModelForm` to auto-build HTML forms from a model, DRF has `serializers.ModelSerializer` to auto-build JSON translators from your models in `app1/models.py`:

```python
from rest_framework import serializers
from .models import Skills

class SkillsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skills       ## Tells DRF which database model to mirror
        fields = "__all__"   ## Include every field from Skills in the JSON output
```

### What Happens When You Use It in Python / Views
```python
## --- 1. SERIALIZING (Python -> JSON) ---
skill = Skills.objects.first()          ## Grab 1 row from db.sqlite3 (a Python object)
serializer = SkillsSerializer(skill)    ## Pass it into the serializer
serializer.data                         ## -> {"id": 1, "skill_name": "React.js", ...} (JSON-ready dict!)

## For MULTIPLE rows (a QuerySet), you MUST add many=True:
all_skills = Skills.objects.all()
serializer = SkillsSerializer(all_skills, many=True)
serializer.data                         ## -> [{"id": 1, ...}, {"id": 2, ...}] (JSON-ready list!)
```

---

## 3. Validating Incoming Data (`POST` Requests)

When a visitor submits your `/contact` form, React sends JSON to `/api/contact/`. The serializer checks every rule from `models.py` (e.g., valid email, required fields, `project_type` is one of the allowed choices) before touching the database:

```python
## --- 2. DESERIALIZING (JSON -> Python -> Database) ---
incoming_json = {
    "sender_name": "Aman",
    "sender_email": "aman@example.com",
    "project_type": "site",
    "sender_message": "Need a portfolio site!",
}

serializer = ContactSerializer(data=incoming_json)  ## Note: data=... for incoming JSON

if serializer.is_valid():                           ## Checks email format, max_length, choices, etc.
    serializer.save()                               ## Creates & saves a new Contact row in db.sqlite3!
else:
    print(serializer.errors)                        ## e.g. {"sender_email": ["Enter a valid email address."]}
```

---

## 4. Controlling Which Fields Are Allowed (`fields` & `read_only_fields`)

Never blindly use `fields = "__all__"` on `POST` endpoints like `Contact`—otherwise a hacker could send `{"is_read": true}` in their JSON!

```python
class ContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contact
        fields = ("id", "sender_name", "sender_email", "project_type", "sender_message", "received_date")
        ## Only these 6 fields exist in the API (is_read & is_replied are hidden!)

        read_only_fields = ("id", "received_date")
        ## Included when sending GET responses, but IGNORED if someone tries to send them in POST
```

---

## 5. Nested Serializers (One-to-Many Relationships)

In `ProjectDetailSerializer`, one `Projects` object has multiple `ProjectScreenshots` (`related_name="screenshots"`). A **nested serializer** puts all screenshots right inside the project's JSON:

```python
class ProjectScreenshotSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectScreenshots
        fields = ("id", "image", "image_url", "caption", "display_order")

class ProjectDetailSerializer(serializers.ModelSerializer):
    screenshots = ProjectScreenshotSerializer(many=True, read_only=True)
    ## "screenshots" matches related_name="screenshots" on ProjectScreenshots.project
    ## DRF automatically loops through project.screenshots.all() and nests them as a JSON array!
```
