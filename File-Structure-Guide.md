## Foundational Directory Tree

```
tsg-portfolio-website/
├── app/
│   ├── (pages)/                  # Group for all main pages/rooms
│   │   ├── projects/             # The Driveway
│   │   │   └── page.tsx
│   │   ├── musings/              # The Garage
│   │   │   └── page.tsx
│   │   ├── about/                # The Living Room
│   │   │   └── page.tsx
│   │   ├── teaching/             # The Kitchen
│   │   │   └── page.tsx
│   │   └── contact/              # The Bedroom
│   │       └── page.tsx
│   │
│   ├── components/
│   │   ├── navigation/
│   │   │   ├── FloorNavigator.tsx
│   │   │   ├── RoomNavigator.tsx
│   │   │   └── SidebarNavigator.tsx
│   │   ├── rooms/
│   │   │   ├── landing/
│   │   │   │   └── Floorplan.tsx
│   │   │   ├── projects/         # Components for Projects
│   │   │   │   └── ProjectCard.tsx
│   │   │   ├── musings/           # Components for Musings
│   │   │   │   └── MusingEntry.tsx
│   │   │   ├── about/      # Components for About
│   │   │   │   └── CV.tsx
│   │   │   └── teaching/          # Components for Teaching
│   │   │       └── CourseCard.tsx
│   │   └── ui/                   # General, reusable UI components
│   │       ├── Button.tsx
│   │       └── Card.tsx
│   │
│   ├── lib/
│   │   ├── data.ts               # Functions to fetch content
│   │   ├── definitions.ts        # TypeScript type definitions
│   │   ├── content/              # Where all editable content lives
│   │   │   ├── projects.ts
│   │   │   ├── musings/
│   │   │   │   ├── my-first-musing.mdx
│   │   │   │   └── another-musing.mdx
│   │   │   └── teaching.ts
│   │   └── utils.ts              # Utility functions
│   │
│   ├── globals.css
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # The Porch (Landing Page)
│
├── public/
│   ├── floorplan-ground.svg
│   └── ...other assets
│
├── FILE_STRUCTURE_GUIDE.md     # This file
├── next.config.ts
├── package.json
└── tsconfig.json
```