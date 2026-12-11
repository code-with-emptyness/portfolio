from django.db import models
from django.utils import timezone


## Callable defaults for JSONField (Django forbids mutable literals like [] or [{}])
def default_hero_technologies():
    return ["React", "Node.js", "TypeScript"]


def default_about_pills():
    return ["Creative Problem Solver", "Full-Stack Thinker", "Design Enthusiast", "Kanpur, India"]


def default_about_stats():
    return [
        {"value": "∞", "label": "Projects"},
        {"value": "20+", "label": "Technologies"},
    ]


class SiteProfile(models.Model):
    ## Brand & Hero Identity
    name_monogram = models.CharField(max_length=10, default="WC")
    name = models.CharField(max_length=50, default="Webholic Coders")
    tagline = models.TextField(default="BUILDING DIGITAL EXPERIENCES.")
    bio = models.TextField(
        default="I design and develop modern websites and powerful web applications, combining creativity with technology. Based in Kanpur — available worldwide."
    )
    short_tagline = models.CharField(max_length=100, default="Design. Develop. Create.")
    role = models.CharField(max_length=80, default="Full-Stack Developer")

    ## Availability, Location & Contact Links
    is_available = models.BooleanField(default=True)
    availibility = models.CharField(max_length=120, default="Available for new projects · Kanpur, India.")
    location = models.CharField(max_length=100, default="Kanpur, Uttar Pradesh, India")
    technologies = models.JSONField(default=default_hero_technologies, blank=True)
    logo = models.ImageField(upload_to="logo/", null=True, blank=True)
    dev_email = models.EmailField(default="g7226143@gmail.com")
    dev_whatsapp = models.CharField(max_length=25, default="+918887331101")
    dev_whatsapp_link = models.URLField(max_length=250, default="https://wa.me/918887331101", blank=True)
    dev_github_link = models.URLField(max_length=250, default="https://github.com/g7226143", blank=True)
    dev_linkedin_link = models.URLField(max_length=250, default="https://www.linkedin.com/in/yourusername", blank=True)

    ## About Section
    about_title = models.CharField(max_length=150, default="The Developer Behind the Code.")
    about_description = models.TextField(
        default=(
            "I'm an independent full-stack developer based in Kanpur, India. I combine a passion for creative design "
            "with engineering depth to build digital products that are both visually compelling and technically robust.\n\n"
            "My work spans across the entire development stack — from crafting responsive, animated user interfaces "
            "to architecting backend systems and APIs. I approach every project as a craft, paying close attention to "
            "performance, accessibility and the small details that elevate an ordinary website into a memorable experience."
        )
    )
    about_image = models.ImageField(upload_to="about/", null=True, blank=True)
    about_quote = models.TextField(
        default="Good code is invisible. Great design is unforgettable. The best work is both."
    )
    about_pills = models.JSONField(default=default_about_pills, blank=True)
    about_stats = models.JSONField(default=default_about_stats, blank=True)

    def __str__(self):
        return self.name


class Skills(models.Model):
    class Category(models.TextChoices):
        FRONTEND = "Frontend", "Frontend"
        BACKEND = "Backend", "Backend"
        DATABASE = "Database", "Database"
        TOOLS_DESIGN = "Tools & Design", "Tools & Design"

    skill_no = models.IntegerField(default=1)
    skill_name = models.CharField(max_length=60, default="React.js")
    skill_logo = models.ImageField(upload_to="skill/", null=True, blank=True)
    icon = models.CharField(max_length=20, default="⚛", blank=True)
    color = models.CharField(max_length=20, default="#61DAFB", blank=True)
    skill_category = models.CharField(
        max_length=30,
        choices=Category.choices,
        default=Category.FRONTEND,
    )
    skill_type = models.CharField(max_length=40, default="Core", blank=True)
    is_featured = models.BooleanField(default=False)

    class Meta:
        ordering = ["skill_no", "skill_name"]
        verbose_name_plural = "Skills"

    def __str__(self):
        return f"{self.skill_name} ({self.skill_category})"


class Services(models.Model):
    service_no = models.IntegerField(default=1)
    service_name = models.CharField(max_length=100, default="Website Development")
    service_description = models.TextField(
        default="Custom-designed, performant websites built with modern technologies."
    )
    service_tags = models.JSONField(default=list, blank=True)

    class Meta:
        ordering = ["service_no"]
        verbose_name_plural = "Services"

    def __str__(self):
        return f"{self.service_no:02d} - {self.service_name}"


class Dev_Process(models.Model):
    step_no = models.IntegerField(default=1)
    step_name = models.CharField(max_length=60, default="Discover")
    step_description = models.TextField(
        default="Understand the client's business goals, target audience, technical requirements and project scope."
    )

    class Meta:
        ordering = ["step_no"]
        verbose_name = "Development Process Step"
        verbose_name_plural = "Development Process Steps"

    def __str__(self):
        return f"{self.step_no:02d} - {self.step_name}"


class Projects(models.Model):
    class Category(models.TextChoices):
        WEBSITE = "Website", "Website"
        FULL_STACK = "Full-Stack", "Full-Stack"
        WEB_APP = "Web App", "Web App"
        E_COMMERCE = "E-commerce", "E-commerce"

    class Status(models.TextChoices):
        COMPLETED = "completed", "Completed"
        IN_PROGRESS = "in-progress", "In Progress"

    slug = models.SlugField(max_length=150, unique=True)
    project_name = models.CharField(max_length=150)
    mini_bio = models.CharField(max_length=200, blank=True, default="")
    display_order = models.IntegerField(default=1)
    is_featured = models.BooleanField(default=False)
    project_category = models.CharField(
        max_length=30,
        choices=Category.choices,
        default=Category.WEBSITE,
    )
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.COMPLETED,
    )
    project_description = models.TextField(blank=True, default="")
    project_image = models.ImageField(upload_to="project/", null=True, blank=True)
    project_image_url = models.URLField(max_length=500, blank=True, default="")
    project_url = models.URLField(max_length=500, blank=True, default="")
    project_tags = models.JSONField(default=list, blank=True)
    project_year = models.CharField(max_length=10, default="2024")
    project_technologies = models.JSONField(default=list, blank=True)
    github_repo = models.URLField(blank=True, null=True, max_length=500)
    overview = models.TextField(blank=True, default="")
    problem = models.TextField(blank=True, default="")
    approach = models.TextField(blank=True, default="")
    features = models.JSONField(default=list, blank=True)

    class Meta:
        ordering = ["display_order", "-project_year", "project_name"]
        verbose_name_plural = "Projects"

    def __str__(self):
        return self.project_name


class ProjectScreenshots(models.Model):
    project = models.ForeignKey(Projects, on_delete=models.CASCADE, related_name="screenshots")
    image = models.ImageField(upload_to="project_screenshots/", null=True, blank=True)
    caption = models.CharField(max_length=150, default="", blank=True)
    image_url = models.URLField(max_length=500, blank=True, null=True)
    display_order = models.IntegerField(default=1)

    class Meta:
        ordering = ["display_order"]
        verbose_name = "Project Screenshot"
        verbose_name_plural = "Project Screenshots"

    def __str__(self):
        return f"{self.project.project_name} - Screenshot {self.display_order}"


class Contact(models.Model):
    project_type_Choice = [
        ("site", "Web Development"),
        ("rag", "RAG Pipeline"),
        ("Web App", "Web App"),
        ("full stack", "Full-Stack Application"),
        ("e-commerce", "E-Commerce"),
        ("Website", "Website Maintenance"),
        ("add-ons", "Website Add-Ons"),
        ("voice-bot", "Voice Bot"),
        ("other", "Other"),
    ]

    sender_name = models.CharField(max_length=100)
    sender_email = models.EmailField()
    sender_message = models.TextField()
    project_type = models.CharField(max_length=30, choices=project_type_Choice, default="site")
    received_date = models.DateTimeField(default=timezone.now)
    is_read = models.BooleanField(default=False)
    is_replied = models.BooleanField(default=False)

    class Meta:
        ordering = ["-received_date"]

    def __str__(self):
        return f"{self.sender_name} : {self.project_type}"
