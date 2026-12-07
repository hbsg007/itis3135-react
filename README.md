# ITIS 3135 React

A React and Vite recreation of the Home, Introduction, Contract, and About pages of Himmat Grewal's ITIS 3135 course site. The pages share React header and footer components. Production builds include a pre-rendered HTML entry for each page so direct URLs and refreshes work on static hosting.

- `npm ci` installs the locked dependencies.
- `npm run dev` runs the development site.
- `npm run build` creates the deployable site in `dist/`.
- `npm run preview` checks that production build locally.

Publish the contents of `dist/` to a static host. Vite uses relative asset paths so the same build works in a GitHub Pages project directory.
