# Welcome to ReactStudyKit

Local: http://localhost:4000

Prod: https://reactstudykit.com/

## Tech Stack

- [Next.js](https://nextjs.org/) - Full-stack React framework
- [Tailwind CSS](https://tailwindcss.com/) - utility-first CSS framework
- [Tailwind UI](https://tailwindui.com/) - components and templates designed by Tailwind CSS team (paid version - Hemesh)
- [shadcn/ui](https://app.clickup.com/t/86az6140a) - open source component library
- [Magic UI](https://magicui.design/) - open source animated component library
- [usehooks-ts](https://usehooks-ts.com/) - react hooks library, ready to use, written in Typescript
- [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels) - resizable panel groups/layouts
- [React Icons](https://react-icons.github.io/react-icons/) - popular icons
- [heroicons](https://heroicons.com/) - icons from makers of Tailwind CSS
- [Clerk](https://clerk.com/) - authentication and user management as a service
- [TanStack Table](https://tanstack.com/table/latest) - headless UI for building powerful tables & datagrids
- [Tiptapr](https://tiptap.dev/) - rich text editor
- [Sonner](https://sonner.emilkowal.ski/) - toast notifications
- [console-feed](npm i console-feed) - console feed for code playground
- [Posthog](https://posthog.com/) - platform to analyze, test, observe, and deploy new features

## Getting Started

### Recommended VS Code extensions

- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=Prisma.prisma)
- [Markdown Preview Github Styling](https://marketplace.visualstudio.com/items?itemName=bierner.markdown-preview-github-styles)
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
- [ESlint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)

### Prerequisites

1. Clone [react-study-kit repo](https://github.com/StudyKits/react-study-kit)
2. Create a .env.local file in root
3. Ask Hemesh for env file details

---

### Run local dev environment

_Note: Ensure you have your .env.local file set up (Ask Hemesh for details)_

1. Install dependencies

```
npm install
```

2. Run the development server on port 4000:

```
npm run dev
```

3.  Open [http://localhost:4000](http://localhost:4000) with your browser to see the result.

---

### Add a new challenge

1. Create a new folder in '/content/challenges/[topic]/[challenge-handle]'
2. Copy contents from another challenge folder (this is easiest to ensure files and format are consistent)
3. Add new challenge data in '/seed-data/challenges.ts' file
4. Run seed command to update db

```
npm run convex:seed-challenges
```

---

### Release to Production

_Note: If db changes to schema, ensure ability to push changes without modifying all records (TBD - more in depth instructions on this as we develop seed file etc)._

1. Navigate to [releases](https://github.com/StudyKits/react-study-kit/releases)
2. Click 'Draft a new release
3. Click 'Choose a tag' dropdown and create a new tag in sequence starting with 'v' (Ex. v0.0.15 - you should see the option to 'Create new tag: v0.0.15 on publish')
4. Target: main - this should be autopopulated
5. Click 'Generate release notes'
6. Ensure everything looks good (excpected changes are going to production)
7. Click 'Publish release'
8. Navigate to [Actions](https://github.com/StudyKits/react-study-kit/actions) and monitor release

---

### Conventions

- Naming components: PascalCase

---

### Resources

- Markdown [cheat sheet](https://www.markdownguide.org/cheat-sheet/)
