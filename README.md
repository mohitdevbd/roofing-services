# Roofing Services

![Next.js](https://img.shields.io/badge/Next.js-BBFF39?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-151815?style=flat-square) ![Service website](https://img.shields.io/badge/Service%20website-151815?style=flat-square)

A Next.js landing page that guides homeowners from roofing service options to an estimate request form.

[**Live preview ↗**](https://mohitdevbd.github.io/mohitdevbd/roofing-services/) &nbsp; · &nbsp; [**Case study**](https://mohitdevbd.github.io/mohitdevbd/roofing-services/case/) &nbsp; · &nbsp; [All projects](https://mohitdevbd.github.io/mohitdevbd/)

[![Roofing Services — desktop and mobile screenshots](https://raw.githubusercontent.com/mohitdevbd/mohitdevbd/47fb55887fa94fe7d5e511b644cbcfc7dd968c1a/docs/screens/roofing-services.jpg)](https://mohitdevbd.github.io/mohitdevbd/roofing-services/)

## Case study · Helping a homeowner request an estimate

**The challenge**  
A homeowner comparing repair and replacement options needs a clear route from a service description to a quote request.

**Design decisions**  
I grouped the services into cards and placed estimate actions along the same page. The form provides a concrete end point for the browsing flow.

**What you can verify**  
Choose a service and reach the estimate form on a phone-sized screen. This walkthrough covers inquiry design only and does not schedule real work.

## Review the estimate flow

1. Start at the main call to action and browse the roofing service cards.
2. Follow the estimate link and inspect the information requested from a homeowner.
3. Try the form with fictional details at a narrow screen width to review the mobile experience.

> [!NOTE]
> The page uses illustrative business information. The form is for interface testing only. No contractor or appointment is confirmed.

## Run locally

Use Node.js 22.13+ or 24 and npm. From the repository root, run

```bash
npm ci --legacy-peer-deps
npm run dev
```

Open the URL printed in the terminal. Run `npm run build` to create a production build.

## Explore the code

- [Landing page](./app/page.tsx)
- [Page layout](./app/layout.tsx)

---

[More projects by Mohit](https://github.com/mohitdevbd?tab=repositories)
