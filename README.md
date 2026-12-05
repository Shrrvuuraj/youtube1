# YouTube UI

A React single-page video browsing interface built with Vite, React Router, Tailwind CSS, and `react-shimmer-effects`.

## Run locally

```bash
npm install
npm run dev
```

Other useful commands:

```bash
npm run build
npm run lint
npm run preview
```

## Routes

| URL | Page | Behavior |
| --- | --- | --- |
| `/` | Home | Displays the video browsing page. |
| `/signin` | Sign in | Displays the sign-in form. |
| `/signup` | Sign up | Displays the account creation form. |
| `/under-work` | Under development | Placeholder page for features that are not implemented yet. |
| Any unmatched URL | 404 | Displays the not-found page; its Home link returns to `/`. |

Routes are declared in [`src/App.jsx`](./src/App.jsx). The app is wrapped in a `BrowserRouter` in [`src/main.jsx`](./src/main.jsx).

## Navigation changes

- The header's **Sign In** control navigates to `/signin`.
- The sign-in page's **Sign up** link navigates to `/signup`.
- The sign-up page's **Sign In** link navigates to `/signin`.
- The sidebar's **Home** item navigates to `/`.
- Other sidebar items currently navigate to `/under-work`.
- Both the 404 and under-development pages include a link back to `/`.
- The catch-all route (`*`) displays the 404 page for unknown URLs.

Sidebar items are rendered by [`src/components/Bars.jsx`](./src/components/Bars.jsx). Pass a `to` prop to render an item as a React Router `Link`; items without a specific route currently use the under-development route in [`src/components/Sidebar.jsx`](./src/components/Sidebar.jsx).

## Sign-in and sign-up status

The sign-in and sign-up screens are UI forms only. Submitting either form currently prevents a browser form submission and navigates to `/`. There is no authentication service, account creation, validation against a server, or persistence wired up yet. The **Forgot password?**, **Terms of Service**, and **Privacy Policy** links are also placeholders.

## Shimmer video placeholder

[`src/components/ShadowVideo.jsx`](./src/components/ShadowVideo.jsx) renders loading placeholders for topic badges, a video thumbnail, a channel avatar, a title, and text.

The `react-shimmer-effects` component props that represent counts and dimensions must be numbers. For example, use `line={1}`, `width={120}`, and `size={40}`, not quoted strings. The title and text placeholders are placed in a flexible container beside the avatar so their bars have room to render.

## Page components

- [`src/components/SignIn.jsx`](./src/components/SignIn.jsx): sign-in form and link to sign-up.
- [`src/components/SignUp.jsx`](./src/components/SignUp.jsx): account creation form and link to sign-in.
- [`src/components/UnderWork.jsx`](./src/components/UnderWork.jsx): under-development notice with a Home link.
- [`src/components/Eroor.jsx`](./src/components/Eroor.jsx): 404 not-found page with a Home link. The filename is currently spelled `Eroor.jsx`.
