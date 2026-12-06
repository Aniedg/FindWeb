# SG FIND website

A website for SG FIND, a lost-and-found app idea for Singapore. It explains how someone can post a lost item, share an optional route to help others search, and coordinate a return. It also contains the project's privacy and terms pages.

![Screens from the SG FIND app](Photos1.jpg)

## What is in this repo

This is the **website**, built with React and Vite. The companion mobile app is in a separate private repository, so this repo does not contain the app's backend or prove that every feature described on the landing page is live.

The main landing page is in `src/pages/Landing.jsx`. Additional pages cover privacy and terms.

## Run it

```sh
npm install
npm run dev
```

To build and preview the production version:

```sh
npm run build
npm start
```

Open the address printed by Vite for development, or `http://localhost:3000/` for the production server. The screenshot files at the repository root are used by the landing page.

The download button currently opens an email request rather than an app-store listing. Update it when there is a public release.
