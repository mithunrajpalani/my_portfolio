# Guide: Updating Your Projects

To update the projects section with your own work, you only need to modify one file: `src/config/portfolio.config.ts`.

## Steps

1.  **Open the Config File**:
    Navigate to `src/config/portfolio.config.ts` in your editor.

2.  **Locate the `projects` Array**:
    Look for the section that starts with `projects: [`.

3.  **Edit Project Objects**:
    Each project is represented as an object. You can change the following fields:
    - `title`: The name of your project.
    - `description`: A short summary of what it does.
    - `tags`: An array of technologies used (e.g., `["React", "Firebase"]`).
    - `demo`: Link to the live website.
    - `github`: Link to the GitHub repository.
    - `image`: Path to the thumbnail image (put images in the `public/images/` folder).

### Example Modification:

```typescript
{
  title: "My Awesome App",
  description: "A revolutionary application that solves real-world problems.",
  tags: ["Next.js", "TailwindCSS", "Prisma"],
  demo: "https://myawesomeapp.com",
  github: "https://github.com/myusername/awesome-app",
  image: "/projects/awesome-app.jpg",
}
```

4.  **Save the File**:
    Once you save, the website will automatically reload (if `npm run dev` is running) and show your new projects!

## 💡 Pro Tip
You can add as many projects as you like to the array. The grid layout will automatically adjust to fit them all.
