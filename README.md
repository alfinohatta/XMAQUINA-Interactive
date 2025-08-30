# XMAQUINA Interactive

This is a Next.js project bootstrapped with `create-next-app`.

## Project Structure

The project is organized as follows:

- **/src/app**: Contains the core application logic, including pages and layouts.
  - **/api**: API routes for the application.
  - **/[locale]**: Internationalization support.
  - **globals.css**: Global styles for the application.
  - **layout.tsx**: The main layout for the application.
  - **page.tsx**: The main page of the application.
- **/src/components**: Contains reusable components for the application.
  - **/layout**: Components related to the layout, such as the header and footer.
  - **/sections**: Components for each section of the page, such as "About" and "Services".
  - **/ui**: UI components, such as buttons and cards.
- **/public**: Contains static assets, such as images and fonts.
- **next.config.js**: Configuration file for Next.js.
- **package.json**: Lists the project dependencies and scripts.
- **tailwind.config.js**: Configuration file for Tailwind CSS.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Next, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!
