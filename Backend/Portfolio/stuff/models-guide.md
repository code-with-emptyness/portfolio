# Portfolio Backend — Model Design Guide (Frontend Data Spec)

This guide maps every piece of information shown on your predesigned React frontend (`https://portfolio-of-full-stack-developer.vercel.app/`) to the database models you need to build in Django.

> **Note:** No code is included here—use this as your blueprint when writing `app1/models.py` in your own words.

---

## How to Approach Model Design

1. **Think in "entities" (tables):** Each distinct section or repeating card group on the frontend becomes a model.
2. **Single-record vs. repeating items:**
   - Site-wide identity (Hero, About, Social links) only needs **one active record**.
   - Skills, Services, Process Steps, Projects, and Contact Messages are **repeating lists** (multiple rows).
3. **Simple lists vs. separate tables:**
   - Short tag lists (like a project's technologies or a service's 4 tags) can be stored as a JSON list field on the model, or as a separate related model if you want to filter/manage them independently.
   - Multi-field child items (like multiple screenshots with captions for a single project) should be a **separate child model** linked back to the parent via a one-to-many relationship.

---

## Data Required by the Frontend

### 1. Site / Developer Profile (Home `/` & Global Header/Footer)
Used across the Hero banner, Availability badge, About section, Header, and Footer. Expects **1 active record**.

- **Brand & Hero Identity:**
  - Brand name (e.g., `GOD GAMER`) and short monogram (e.g., `GG`)
  - Short tagline (e.g., `Design. Develop. Create.`)
  - Role / title (e.g., `Full-Stack Developer`)
  - Hero main heading (e.g., `BUILDING DIGITAL EXPERIENCES.`)
  - Hero subtitle / short intro paragraph
  - Hero highlight technologies list (3 items, e.g., React, Node.js, TypeScript)
- **Availability & Location:**
  - Boolean flag for whether you are currently available for work
  - Availability badge text (e.g., `Available for new projects · Kanpur, India`)
  - Location text (e.g., `Kanpur, Uttar Pradesh, India`) and remote-work note
- **Social & Contact Links:**
  - Public contact email address
  - GitHub profile URL (optional)
  - LinkedIn profile URL (optional)
  - WhatsApp link / number URL (optional)
- **About Section:**
  - About heading (e.g., `The Developer Behind the Code.`)
  - About bio (2 paragraphs of background and approach)
  - Highlighted quote
  - Portrait image (optional upload)
  - Trait pills / highlights list (e.g., `Creative Problem Solver`, `Full-Stack Thinker`, `Design Enthusiast`, `Kanpur, India`)
  - Display stats labels (optional, e.g., `20+` Technologies)

---

### 2. Skills / Expertise (Home `/`)
Powers the Skills grid grouped by category. **Multiple rows.**

- **Skill name** (e.g., `React.js`, `Node.js`, `MongoDB`, `Figma`)
- **Icon / symbol** (short text/emoji or icon identifier)
- **Category** (choices matching the 4 frontend groups):
  - `FRONTEND`
  - `BACKEND`
  - `DATABASE`
  - `TOOLS & DESIGN`
- **Featured flag** (boolean—controls the `★` star indicator on key skills)
- **Display order** (integer so you control the sort order)

---

### 3. Services (Home `/`)
Powers the numbered Services cards (`01`–`04`). **Multiple rows.**

- **Display order / number** (e.g., `1`–`4`)
- **Title** (e.g., `Website Development`, `Full-Stack Applications`, `E-commerce Development`, `Website Maintenance`)
- **Description** (short paragraph)
- **Tags** (list of 4 short keywords shown on each card, e.g., `React`, `Next.js`, `TypeScript`, `Responsive`)

---

### 4. Development Process Steps (Home `/`)
Powers the 4-step workflow (`01`–`04`: Discover, Design, Develop, Launch). **Multiple rows.**

- **Step number / order** (e.g., `1`–`4`)
- **Title** (e.g., `Discover`, `Design`, `Develop`, `Launch`)
- **Description** (short explanation of that phase)

---

### 5. Projects & Case Studies (`/`, `/projects`, and `/projects/<slug>`)
Powers the 3 featured cards on Home, the filterable Projects list page, and the full Case Study detail page. **Multiple rows.**

- **Core Card Fields (used on Home `/` and `/projects`):**
  - **Slug** (unique URL-friendly identifier, e.g., `hotel-diplomat-website`)
  - **Title** (e.g., `Hotel Diplomat`)
  - **Subtitle** (e.g., `Premium Hospitality Website`)
  - **Category** (choices matching the frontend filter tabs):
    - `WEBSITE`
    - `FULL-STACK`
    - `WEB APP`
    - `E-COMMERCE`
  - **Year** (e.g., `2024`)
  - **Status** (choices: `Completed`, `In Progress`)
  - **Featured flag** (boolean—marks which 3 projects appear on the Home page)
  - **Display order** (integer—also helps determine the "Next Project" navigation link on the Case Study page)
  - **Short description** (summary shown on project cards)
  - **Cover image** (image upload or URL)
  - **Technologies** (list of tech tags; Home shows first 4, Projects/Detail pages show all)
- **Case Study Detail Fields (used on `/projects/<slug>`):**
  - **Live demo URL** (optional—frontend shows "Live Demo — Coming Soon" if empty)
  - **GitHub URL** (optional—frontend shows "GitHub — TBA" if empty)
  - **Overview** (long text)
  - **Problem** ("The Problem" section, long text)
  - **Approach** ("Design & Approach" section, long text)
  - **Key features** (list of feature bullet strings)

#### 5b. Project Screenshots (Child Model of Project)
Powers the screenshot gallery on `/projects/<slug>`. **Multiple rows per project.**

- **Parent Project** (many-to-one link to Project)
- **Image** (uploaded screenshot image)
- **Caption** (optional short description)
- **Display order** (integer)

---

### 6. Contact Form Submissions (`/contact`)
Replaces the frontend's demo-mode banner so visitors can actually send enquiries. **Multiple rows (created via `POST`).**

- **Sender name** (required text)
- **Email address** (required email)
- **Project type** (choices matching the dropdown):
  - `Website Development`
  - `Full-Stack Application`
  - `E-commerce Site`
  - `Website Maintenance`
  - `Other / General Enquiry`
- **Message** (required long text)
- **Created timestamp** (auto-set when submitted)
- **Is read** (boolean, default false—useful for tracking replies in Django Admin)

---

## Sections NOT Needed (Not Present on Frontend)
Do not spend time building models for these unless you expand the frontend later:
- Blog posts
- Testimonials
- Work Experience / Education timeline
