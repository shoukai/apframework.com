import assert from 'node:assert/strict'
import test from 'node:test'
import { generateRss } from '../scripts/rss-xml.mjs'

const config = {
  siteUrl: 'https://apframework.com',
  title: 'ApFramework',
  description: 'Articles',
  language: 'zh',
  email: 'reader@example.com',
  author: 'Reader',
}

test('a reading feed uses reading article URLs and excludes drafts', () => {
  const xml = generateRss(
    config,
    [
      {
        path: 'read/notes/first-book',
        title: 'A & B',
        date: '2026-10-17',
        summary: 'A short note',
        tags: [],
        draft: false,
      },
      {
        path: 'read/notes/private',
        title: 'Private',
        date: '2026-10-18',
        tags: [],
        draft: true,
      },
    ],
    'read/feed.xml',
    'read',
    '我的阅读'
  )

  assert.match(xml, /<link>https:\/\/apframework\.com\/read\/notes\/first-book<\/link>/)
  assert.match(xml, /<title>A &amp; B<\/title>/)
  assert.match(xml, /href="https:\/\/apframework\.com\/read\/feed\.xml"/)
  assert.doesNotMatch(xml, /Private|\/read\/notes\/private/)
  assert.doesNotMatch(xml, /\/blog\/first-book/)
})

test('a feed with a limit includes the newest published posts in date order', () => {
  const posts = [
    { path: 'blog/oldest', title: 'Oldest', date: '2026-11-01' },
    { path: 'blog/second', title: 'Second newest', date: '2026-11-02' },
    { path: 'blog/draft', title: 'Draft', date: '2026-11-04', draft: true },
    { path: 'blog/newest', title: 'Newest', date: '2026-11-03' },
  ]

  const xml = generateRss(config, posts, 'feed.xml', 'blog', config.title, 2)
  const titles = [...xml.matchAll(/<item>\s*<guid>[^<]+<\/guid>\s*<title>([^<]+)<\/title>/g)].map(
    ([, title]) => title
  )

  assert.deepEqual(titles, ['Newest', 'Second newest'])
})
