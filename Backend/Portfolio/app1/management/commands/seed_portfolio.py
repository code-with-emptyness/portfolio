from django.core.management.base import BaseCommand
from app1.models import (
    SiteProfile,
    Skills,
    Services,
    Dev_Process,
    Projects,
    ProjectScreenshots,
)


class Command(BaseCommand):
    help = "Seeds initial portfolio data if tables are empty."

    def handle(self, *args, **options):
        if not SiteProfile.objects.exists():
            SiteProfile.objects.create(
                name_monogram="GG",
                name="GOD GAMER",
                tagline="BUILDING DIGITAL EXPERIENCES.",
                short_tagline="Design. Develop. Create.",
                role="Full-Stack Developer",
                is_available=True,
                availibility="Available for new projects · Kanpur, India",
                location="Kanpur, Uttar Pradesh, India",
                technologies=["React", "Node.js", "TypeScript"],
                dev_email="g7226143@gmail.com",
                dev_whatsapp="+918887331101",
                dev_whatsapp_link="https://wa.me/918887331101",
                dev_github_link="https://github.com/g7226143",
                dev_linkedin_link="https://linkedin.com/in/yourusername",
            )
            self.stdout.write(self.style.SUCCESS("Created SiteProfile"))

        if not Skills.objects.exists():
            skills_data = [
                (1, "React.js", "⚛", "#61DAFB", Skills.Category.FRONTEND, True),
                (2, "Next.js", "▲", "#F5F2EA", Skills.Category.FRONTEND, False),
                (3, "JavaScript", "JS", "#F7DF1E", Skills.Category.FRONTEND, True),
                (4, "TypeScript", "TS", "#3178C6", Skills.Category.FRONTEND, False),
                (5, "HTML5", "◈", "#E34F26", Skills.Category.FRONTEND, False),
                (6, "CSS3", "◉", "#1572B6", Skills.Category.FRONTEND, False),
                (7, "Tailwind CSS", "~", "#06B6D4", Skills.Category.FRONTEND, False),
                (8, "Bootstrap", "B", "#7952B3", Skills.Category.FRONTEND, False),
                (9, "Node.js", "⬡", "#339933", Skills.Category.BACKEND, True),
                (10, "Express.js", "—", "#F5F2EA", Skills.Category.BACKEND, False),
                (11, "Python", "🐍", "#3776AB", Skills.Category.BACKEND, False),
                (12, "Flask", "🌶", "#F5F2EA", Skills.Category.BACKEND, False),
                (13, "MongoDB", "🍃", "#47A248", Skills.Category.DATABASE, False),
                (14, "Firebase", "🔥", "#FFCA28", Skills.Category.DATABASE, False),
                (15, "Git / GitHub", "⌥", "#F05032", Skills.Category.TOOLS_DESIGN, False),
                (16, "REST APIs", "⇄", "#C9F36B", Skills.Category.TOOLS_DESIGN, False),
                (17, "Three.js", "△", "#F5F2EA", Skills.Category.TOOLS_DESIGN, False),
                (18, "Motion", "◎", "#C9F36B", Skills.Category.TOOLS_DESIGN, False),
                (19, "GSAP", "▶", "#88CE02", Skills.Category.TOOLS_DESIGN, False),
                (20, "Figma", "◑", "#F24E1E", Skills.Category.TOOLS_DESIGN, True),
            ]
            for no, name, icon, color, cat, feat in skills_data:
                Skills.objects.create(
                    skill_no=no,
                    skill_name=name,
                    icon=icon,
                    color=color,
                    skill_category=cat,
                    is_featured=feat,
                )
            self.stdout.write(self.style.SUCCESS("Created 20 Skills"))

        if not Services.objects.exists():
            services_data = [
                (
                    1,
                    "Website Development",
                    "Custom-designed, performant websites built with modern technologies. From landing pages to multi-page editorial sites — optimized for speed, SEO and conversions.",
                    ["React", "Next.js", "TypeScript", "Responsive"],
                ),
                (
                    2,
                    "Full-Stack Applications",
                    "End-to-end web applications with robust backend architecture, RESTful APIs, authentication systems and database design. Scalable, secure and maintainable.",
                    ["Node.js", "Express", "MongoDB", "REST APIs"],
                ),
                (
                    3,
                    "E-commerce Development",
                    "High-converting e-commerce experiences with product catalogues, cart systems, payment integrations and admin dashboards. Built for growth.",
                    ["Product Listings", "Cart", "Checkout", "Dashboard"],
                ),
                (
                    4,
                    "Website Maintenance",
                    "Ongoing technical support, performance audits, feature additions and content updates. Keep your digital presence current, fast and secure.",
                    ["Updates", "Performance", "Security", "Support"],
                ),
            ]
            for no, title, desc, tags in services_data:
                Services.objects.create(
                    service_no=no,
                    service_name=title,
                    service_description=desc,
                    service_tags=tags,
                )
            self.stdout.write(self.style.SUCCESS("Created 4 Services"))

        if not Dev_Process.objects.exists():
            steps_data = [
                (1, "Discover", "Understand the client's business goals, target audience, technical requirements and project scope."),
                (2, "Design", "Establish the layout, visual identity, component structure and responsive wireframes before writing a single line of code."),
                (3, "Develop", "Build the frontend interface, backend architecture, APIs and integrations with clean, maintainable code."),
                (4, "Launch", "Thorough testing, performance optimization, deployment to production and final handoff with documentation."),
            ]
            for no, name, desc in steps_data:
                Dev_Process.objects.create(step_no=no, step_name=name, step_description=desc)
            self.stdout.write(self.style.SUCCESS("Created 4 Process Steps"))

        if not Projects.objects.exists():
            projects_data = [
                {
                    "slug": "hotel-diplomat-website",
                    "project_name": "Hotel Diplomat",
                    "mini_bio": "Premium Hospitality Website",
                    "display_order": 1,
                    "is_featured": True,
                    "project_category": Projects.Category.WEBSITE,
                    "status": Projects.Status.COMPLETED,
                    "project_description": "A cinematic, luxury hotel website built for Hotel Diplomat in Fatehpur, Uttar Pradesh. Features an immersive hero, gallery lightbox, enquiry system and embedded location mapping.",
                    "project_image_url": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
                    "project_year": "2024",
                    "project_technologies": ["React", "TypeScript", "Vite", "CSS3", "Google Maps API"],
                    "overview": "A full-featured premium hospitality website designed to serve as a compelling pitch and eventual production site for Hotel Diplomat. The design system uses dark charcoals, champagne gold and ivory tones to create a sophisticated visual language.",
                    "problem": "The hotel lacked a professional online presence that could attract travellers and business guests looking for quality accommodation along State Highway 13 in Fatehpur.",
                    "approach": "I designed and developed the entire site from scratch inside a Vite + React + TypeScript project. The design language draws from luxury editorial and cinematic hospitality brands while remaining practical for a mid-tier property.",
                    "features": [
                        "Cinematic full-screen hero with parallax and Ken-Burns zoom",
                        "Interactive gallery with full-screen lightbox",
                        "Animated room showcase with enquiry integration",
                        "Google Maps embed with directions CTA",
                        "Fully validated guest enquiry form",
                        "Luxury footer with legal disclaimer",
                    ],
                    "screenshots": [
                        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
                    ],
                },
                {
                    "slug": "food-delivery-platform",
                    "project_name": "QuickBite",
                    "mini_bio": "Food Delivery Web App",
                    "display_order": 2,
                    "is_featured": True,
                    "project_category": Projects.Category.FULL_STACK,
                    "status": Projects.Status.COMPLETED,
                    "project_description": "A full-stack food delivery platform with real-time order tracking, restaurant menus, cart management and user authentication.",
                    "project_image_url": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80",
                    "project_year": "2024",
                    "project_technologies": ["React", "Node.js", "Express.js", "MongoDB", "JavaScript", "REST APIs"],
                    "overview": "QuickBite is a modern food delivery web application that connects customers with local restaurants. It features a responsive UI, real-time updates, and a secure checkout flow.",
                    "problem": "Local restaurants needed an affordable, modern platform to reach online customers without relying on expensive third-party aggregators.",
                    "approach": "Built with React on the frontend and Node.js/Express with MongoDB on the backend. JWT authentication, REST APIs and real-time order status updates using polling.",
                    "features": [
                        "Restaurant discovery and menu browsing",
                        "Shopping cart with persistent state",
                        "JWT-based user authentication",
                        "Order placement and status tracking",
                        "Admin panel for restaurant owners",
                        "Mobile-responsive layout",
                    ],
                    "screenshots": [
                        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1200&q=80",
                    ],
                },
                {
                    "slug": "dev-portfolio",
                    "project_name": "GOD GAMER Portfolio",
                    "mini_bio": "Personal Developer Portfolio",
                    "display_order": 3,
                    "is_featured": True,
                    "project_category": Projects.Category.WEBSITE,
                    "status": Projects.Status.IN_PROGRESS,
                    "project_description": "This very portfolio — a cinematic full-stack developer portfolio with Three.js 3D visuals, Framer Motion animations, project showcases and a contact system.",
                    "project_image_url": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
                    "project_year": "2024",
                    "project_technologies": ["React", "TypeScript", "Three.js", "Framer Motion", "GSAP", "Vite"],
                    "overview": "A personal portfolio designed from the ground up to reflect a cinematic, editorial aesthetic while showcasing technical depth. Built with performance, accessibility and creative design as equal priorities.",
                    "problem": "Standard portfolio templates fail to communicate a developer's creative vision and technical identity in a memorable way.",
                    "approach": "Designed entirely custom — no templates. The design system uses charcoal, paper and lime-green as a distinctive palette. Three.js provides the 3D hero object; Framer Motion drives all animations.",
                    "features": [
                        "Cinematic intro loader with brand reveal",
                        "Three.js abstract 3D hero object",
                        "Mouse-responsive 3D parallax",
                        "GSAP scroll-triggered animations",
                        "Full project gallery with filtering",
                        "Individual project detail pages",
                        "Animated skills grid",
                        "Validated contact form connected to Django API",
                    ],
                    "screenshots": [
                        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
                        "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=1200&q=80",
                    ],
                },
            ]
            for item in projects_data:
                shots = item.pop("screenshots")
                proj = Projects.objects.create(**item)
                for idx, url in enumerate(shots, start=1):
                    ProjectScreenshots.objects.create(project=proj, image_url=url, display_order=idx)
            self.stdout.write(self.style.SUCCESS("Created 3 Projects with Screenshots"))

