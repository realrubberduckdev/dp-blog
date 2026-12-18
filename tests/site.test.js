const assert = require('node:assert/strict');
const path = require('node:path');
const test = require('node:test');

const { createPages, onCreateNode } = require('../gatsby-node');
const config = require('../gatsby-config');

test('post slugs preserve explicit permalinks and default to the content filename', () => {
  for (const [permalink, expected] of [['/custom/', '/custom/'], [undefined, '/example/']]) {
    const fields = {};
    onCreateNode({
      node: { internal: { type: 'MarkdownRemark' }, frontmatter: { permalink }, parent: 'file' },
      getNode: () => ({ relativePath: 'example.md' }),
      actions: { createNodeField: ({ name, value }) => { fields[name] = value; } },
    });
    assert.equal(fields.slug, expected);
  }
});

test('page creation preserves pagination, post neighbors, tags and author routes', async () => {
  const posts = Array.from({ length: 7 }, (_, index) => ({
    node: {
      fields: { slug: `/post-${index}/`, layout: '' },
      frontmatter: { tags: ['Azure'], title: `Post ${index}` },
    },
  }));
  const pages = [];
  await createPages({
    graphql: async () => ({
      data: { allMarkdownRemark: { edges: posts }, allAuthorYaml: { edges: [{ node: { id: 'Jane Doe' } }] } },
    }),
    actions: { createPage: page => pages.push(page) },
  });

  assert.deepEqual(pages.filter(page => path.basename(page.component) === 'index.tsx').map(page => page.path), ['/', '/2']);
  const post = pages.find(page => page.path === '/post-1/');
  assert.equal(post.context.prev.fields.slug, '/post-0/');
  assert.equal(post.context.next.fields.slug, '/post-2/');
  assert.equal(post.context.primaryTag, 'Azure');
  assert.ok(pages.some(page => page.path === '/tags/azure/'));
  assert.ok(pages.some(page => page.path === '/author/jane-doe/'));
});

test('RSS serialization retains post URLs, excerpts and full HTML', () => {
  const feed = config.plugins.find(plugin => plugin.resolve === 'gatsby-plugin-feed').options.feeds[0];
  const [entry] = feed.serialize({
    query: {
      site: { siteMetadata: { siteUrl: 'https://example.com' } },
      allMarkdownRemark: {
        edges: [{ node: {
          frontmatter: { title: 'Post', date: '2026-01-01' },
          fields: { slug: '/post/' },
          excerpt: 'Summary',
          html: '<p>Content</p>',
        } }],
      },
    },
  });
  assert.equal(entry.url, 'https://example.com/post/');
  assert.equal(entry.guid, entry.url);
  assert.equal(entry.description, 'Summary');
  assert.deepEqual(entry.custom_elements, [{ 'content:encoded': '<p>Content</p>' }]);
});
