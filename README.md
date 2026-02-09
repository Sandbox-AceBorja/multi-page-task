# Blue River – Multi Page Site Task

This project is a simple multi-page website built using **Next.js**, **TypeScript**, and **Tailwind CSS**.  
The goal is to demonstrate clean structure, scalability, and clarity rather than visual design.

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Shared layout (header, footer)
│   ├── page.tsx            # Homepage (/)
│   └── about/
│       └── page.tsx        # Secondary page (/about)
├── components/             # Reusable UI components
└── styles/                 # Global styles
```

**Key Points:**

- The `app` directory uses Next.js App Router
- Each folder inside `app` represents a route
- Shared UI is handled in `layout.tsx`

---

## Running the Project Locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the browser:

```bash
http://localhost:3000
```

---

## Deployment

The project can be deployed easily using platforms such as Vercel or Netlify.

For Vercel:

- Push the repository to GitHub
- Import the project in Vercel
- Use default Next.js settings

---

## Adding New Pages

New pages are created using Next.js App Router’s folder-based routing.

To add a new page:
Create a new folder (eg. contact) inside src/app
Add a page.tsx file inside it

Example:

```bash
src/app/contact/page.tsx
```

This automatically maps and creates a new route at:

```bash
/contact
```

Then add the Contact <Link> to the nav bar and

```bash
<Link href='/contact' className='hover:underline'>
    Contact
</Link>
```

or

```bash
<a href="/contact" className='hover:underline'>Contact</a>
```

This approach keeps the project consistent and scalable.
