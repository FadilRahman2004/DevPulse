# DevPulse — Student Project Teammate Matchmaker

## Problem Statement
VIT Students often struggle to find reliable teammates with complementary skill sets (e.g., a frontend developer needing a backend developer or designer) for course projects, hackathons, and side projects. Current solutions like generic messaging groups lead to spam, unmatched skill expectations, and project dropouts.

## Target Users (Personas)
1. **The Project Leader (Alex):** Has an innovative project idea but lacks specific technical skills (e.g., mobile dev or UI design) to bring it to life.
2. **The Skill Seeker (Sam):** Wants to gain hands-on experience in a specific tech stack (e.g., React, Go) by joining an existing team.
3. **The Recruiter Student (Jordan):** Looking to build a portfolio for job applications and needs team-based projects to show off on GitHub.

## Vision Statement
To empower university students to effortlessly discover, collaborate, and build dream project teams based on skill, availability, and project goals.

## Key Features & Goals
* **Skill-Based Teammate Matching:** Filter projects and developers by tech stack, role, and effort commitment.
* **Streamlined Applications:** Simple apply/accept flow for open teammate slots on a project.
* **Project Showcase:** Detailed project pages highlighting milestones, required roles, and tech stack tags.

## Success Metrics
* **Match Rate:** Over 70% of posted open slots successfully filled within 7 days.
* **Project Completion:** Percentage of formed teams that reach their first milestone.

## Assumptions & Constraints
* **Assumptions:** Users have active university email accounts for authentication.
* **Constraints:** Local deployment using Docker Compose for evaluation; target scope limited to course demonstration.

## Branching Strategy & Workflow
We follow **GitHub Flow** for development:
* `main`: Represents production-ready code.
* `feature/*`: Short-lived feature branches created from `main` for individual user stories or setup tasks (e.g., `feature/docker-setup`, `feature/user-auth`).
* All changes are merged into `main` via Pull Requests after review.

---

## Quick Start – Local Development

### Prerequisites
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

### Steps to Run
1. Clone the repository (if not already done):
   ```bash
   git clone [https://github.com/FadilRahman2004/DevPulse.git](https://github.com/FadilRahman2004/DevPulse.git)
   cd DevPulse
