# rubberduckdev-gatsby-casper

Blog site https://rubberduckdev.com/

This is a static blog generator and starter gatsby repo. A port of [Casper](https://github.com/TryGhost/Casper) v2 a theme from [Ghost](https://ghost.org/) for [GatsbyJS](https://www.gatsbyjs.org/) using [TypeScript](https://www.typescriptlang.org/).

## Dev container

Install Docker Desktop (or another Docker-compatible engine), VS Code, and the
VS Code Dev Containers extension. Start the Docker engine, open this repository
in VS Code, and select **Dev Containers: Reopen in Container** from the Command
Palette. The first creation downloads the image and installs dependencies using
the committed Yarn lockfile. It requires network access and can take several
minutes. Use a checkout without host-installed `node_modules` to avoid mixing
native dependencies from different operating systems.

The container uses Node.js 16.20, Yarn Classic, and Gatsby CLI 3.15.0, matching
the existing Docker and CI setup. If dependencies change, run
`yarn install --frozen-lockfile` in the container terminal.

### Develop and preview

In the VS Code container terminal:

```bash
gatsby develop --host 0.0.0.0
```

Open [http://localhost:8000](http://localhost:8000). Gatsby's GraphQL explorer
is at [http://localhost:8000/___graphql](http://localhost:8000/___graphql).
Ports 8000 and 8001 are forwarded automatically; Gatsby uses 8001 for its
development status connection. Make sure local port 8001 is available and
forwarded to container port 8001. Stop the server with Ctrl+C.

### Build and serve the static site

```bash
gatsby build
gatsby serve --host 0.0.0.0 --port 9000
```

The build writes the static website to `public/`; the second command previews
it at [http://localhost:9000](http://localhost:9000) through the forwarded
port. Stop the preview with Ctrl+C. Run `npm run lint` to check the existing
lint rules.

Node.js 16 is end-of-life and no longer receives security fixes. This container
preserves the version required by the existing project rather than upgrading
its dependencies. Gatsby may also report plugin compatibility warnings
because the project mixes Gatsby 2 and a Gatsby 4 sharp plugin.

On Windows, Git may check out files with CRLF line endings, causing the
container's lint command to fail. Use LF line endings for the checkout; for
example, clone with `git -c core.autocrlf=input clone <repository-url>`.

## Local build
<!--  -->
### One time installs
Ignore if already installed.

**Only builds with nodejs 16.14**
Use [chocolatey](https://community.chocolatey.org/packages/nodejs/16.14.2) to install it or use docker build instead if cannot install the older 14.2 nodejs version for some reason.

```
npm install --global yarn
npm install --global gatsby-cli@3.15.0
```

### Local dev

```
yarn install
gatsby build
gatsby develop
```

## Docker build

```
docker build -t myproject/website .
docker run --rm -p 80:80 myproject/website
# Open your browser at http://localhost
```

## Blog Post Workflow

1. `/generate-blog-post` with rough notes → creates draft
2. `/review-blog-post` with file path → get feedback
3. Fix issues from the review
4. `/optimise-seo` with file path → polish for search engines
5. Run `gatsby develop` and preview

Also available: `/write-blog-post` to write a post from a topic (without rough notes).

## How to edit your site title and description
Edit `gatsby-config.js` section `siteMetadata`

```javascript
 siteMetadata: {
    title: 'My awesome site name',
    description: 'This is a description for my site',
    siteUrl: 'https://mysite.com', // full path to blog - no ending slash
  },
```

## How to adjust pagination
In `gatsby-node.js`, edit the `postsPerPage` constant. The default value is
six posts per page.
