#!/usr/bin/env node
'use strict';

/**
 * Syncs up to 6 verified, sanitized Google News RSS headlines strictly about
 * the Municipality of Agno, Pangasinan (Guardrails G7 & G8).
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const OUT_PATH = path.resolve(__dirname, '../data/news-headlines.json');
const USER_AGENT = 'BetterAgnoNewsBot/1.0 (+https://betteragno.org)';
const QUERY = '"Agno, Pangasinan" -Switzerland -"Agno River" -"Agno Valley" -Tayug';
const RSS_URL = `https://news.google.com/rss/search?q=${encodeURIComponent(QUERY)}&hl=en-PH&gl=PH&ceid=PH:en`;

// Guardrail G8: Disambiguation & mojibake/truncation filters
const EXCLUDE_RE = /\b(switzerland|ticino|lugano|agno river|agno valley|tayug|rosales|villasis|bamban|tarlac)\b/i;
const MOJIBAKE_RE = /\uFFFD|Ã[\x80-\xBF]|â€|&amp;#|\.{3}$|…$/;

function decodeEntities(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { 'User-Agent': USER_AGENT } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return fetchUrl(res.headers.location).then(resolve, reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode}`));
      }
      let data = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => resolve(data));
    });
    req.on('error', reject);
    req.setTimeout(15000, () => {
      req.destroy(new Error('Request timeout'));
    });
  });
}

function parseItems(xml) {
  const items = [];
  const itemRe = /<item>([\s\S]*?)<\/item>/gi;
  let m;
  while ((m = itemRe.exec(xml)) !== null) {
    const block = m[1];
    const getTag = (tag) => {
      const tm = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
      return tm ? decodeEntities(tm[1]) : '';
    };
    const rawTitle = getTag('title');
    const link = getTag('link');
    const pubDate = getTag('pubDate');
    const source = getTag('source') || 'News Report';

    // Strip trailing " - Source" from Google News title
    const cleanTitle = rawTitle.replace(/\s+-\s+[^-]+$/, '').trim();
    if (!cleanTitle || cleanTitle.length < 18 || cleanTitle.length > 155) continue;
    if (/^(facebook|instagram|tiktok|youtube|accuweather)$/i.test(source.trim())) continue;
    if (/\bweather forecast\b/i.test(cleanTitle)) continue;
    if (MOJIBAKE_RE.test(cleanTitle)) continue;
    if (EXCLUDE_RE.test(cleanTitle) || EXCLUDE_RE.test(source)) continue;
    if (!/agno/i.test(cleanTitle) && !/pangasinan/i.test(cleanTitle)) continue;
    if (!/^https?:\/\//i.test(link)) continue;

    let isoDate = '';
    if (pubDate) {
      const d = new Date(pubDate);
      if (!Number.isNaN(d.getTime())) isoDate = d.toISOString().slice(0, 10);
    }

    items.push({
      title: cleanTitle,
      source,
      date: isoDate,
      url: link
    });
    if (items.length >= 6) break;
  }
  return items;
}

async function main() {
  try {
    const xml = await fetchUrl(RSS_URL);
    const items = parseItems(xml);
    const payload = {
      source: 'Google News RSS (Disambiguated: Municipality of Agno, Pangasinan)',
      syncedAt: new Date().toISOString(),
      headlines: items
    };
    fs.writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + '\n');
    console.log(`✅ Synced ${items.length} sanitized Agno headlines to data/news-headlines.json`);
    items.forEach((h, i) => console.log(`  ${i + 1}. [${h.date}] ${h.title} (${h.source})`));
  } catch (err) {
    console.error('⚠️ RSS sync error:', err.message);
    process.exit(1);
  }
}

main();
