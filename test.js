const test = require('node:test');
const assert = require('node:assert/strict');
const { auditHtmlContent } = require('./guard.js');

const DEFAULT_CFG = {
  minTitleLength: 10,
  maxTitleLength: 70,
  minDescLength: 40,
  maxDescLength: 165,
};

test('detects accidental noindex in production page', () => {
  const html = '<html><head><meta name="robots" content="noindex, follow"><title>Valid Production Title</title><meta name="description" content="Valid description with more than forty characters here."><link rel="canonical" href="https://ag.tavardt.com/"></head><body><h1>Hi</h1></body></html>';
  const res = auditHtmlContent('index.html', html, DEFAULT_CFG);
  assert.equal(res.issues.some(i => i.type === 'ACCIDENTAL_NOINDEX'), true);
});

test('skips meta-refresh redirect stubs cleanly', () => {
  const html = '<html><head><meta http-equiv="refresh" content="0;url=/uk/"><meta name="robots" content="noindex, follow"></head><body></body></html>';
  const res = auditHtmlContent('redirect.html', html, DEFAULT_CFG);
  assert.equal(res.issues.length, 0);
  assert.equal(res.warnings.length, 0);
});

test('passes valid production HTML with canonical, title, description, H1, og tags', () => {
  const html = '<html lang="en"><head><title>TAVARDT Cybersecurity & Web</title><meta name="description" content="Enterprise cybersecurity, compliance, and web engineering services."><link rel="canonical" href="https://ag.tavardt.com/"><meta property="og:title" content="TAVARDT"><meta property="og:image" content="https://ag.tavardt.com/og.jpg"></head><body><h1>TAVARDT</h1><img src="/logo.png" alt="TAVARDT Logo"></body></html>';
  const res = auditHtmlContent('index.html', html, DEFAULT_CFG);
  assert.equal(res.issues.length, 0);
});
