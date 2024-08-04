# Welcome to ReactStudyKit

Prod: https://reactstudykit.com/

Dev: https://dev.reactstudykit.com/

## Tech Stack

- [Next.js](https://nextjs.org/) - Full-stack React framework
- [Tailwind CSS](https://tailwindcss.com/) - utility-first CSS framework
- [Tailwind UI](https://tailwindui.com/) - components and templates designed by Tailwind CSS team (paid version - Hemesh)
- [shadcn/ui](https://app.clickup.com/t/86az6140a) - open source component library
- [useHooks](https://usehooks.com/) - collection of modern, server-safe React hooks
- [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels) - resizable panel groups/layouts
- [React Icons](https://react-icons.github.io/react-icons/) - popular icons
- [heroicons](https://heroicons.com/) - icons from makers of Tailwind CSS
- [Clerk](https://clerk.com/) - authentication and user management as a service
- [TanStack Table](https://tanstack.com/table/latest) - headless UI for building powerful tables & datagrids
- [Tiptapr](https://tiptap.dev/) - rich text editor
- [Sonner](https://sonner.emilkowal.ski/) - toast notifications
- [console-feed](npm i console-feed) - console feed for code playground

## Getting Started

### Recommended VS Code extensions

- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=Prisma.prisma)
- [Markdown Preview Github Styling](https://marketplace.visualstudio.com/items?itemName=bierner.markdown-preview-github-styles)

### Prerequisites

1. Clone [react-study-kit repo](https://github.com/StudyKits/react-study-kit)
2. Create a .env.local file in root
3. Ask Hemesh for env file details

### Run local dev environment

1. Install dependencies

```
npm install
```

2. Run the development server on port 4000:

```
npm run dev
```

3.  Open [http://localhost:4000](http://localhost:4000) with your browser to see the result.

### Release to Production

Note: If db changes to schema, ensure ability to push changes without modifying all records (TBD - more in depth instructions on this as we develop seed file etc).

1. Navigate to [releases](https://github.com/StudyKits/react-study-kit/releases)
2. Click 'Draft a new release
3. Click 'Choose a tag' dropdown and create a new tag in sequence starting with 'v' (Ex. v0.0.15 - you should see the option to 'Create new tag: v0.0.15 on publish')
4. Target: main - this should be autopopulated
5. Click 'Generate release notes'
6. Ensure everything looks good (excpected changes are going to production)
7. Click 'Publish release'
8. Navigate to [Actions](https://github.com/StudyKits/react-study-kit/actions) and monitor release

### Conventions

- Naming components: PascalCase

### Resources

- Markdown [cheat sheet](https://www.markdownguide.org/cheat-sheet/)
