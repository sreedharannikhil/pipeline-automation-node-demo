import test from 'node:test';
import assert from 'node:assert/strict';
import { renderHelloWorld } from '../src/index.js';

test('renders a static Hello World page', () => {
  const html = renderHelloWorld();

  assert.match(html, /<title>Pipeline Automation Demo<\/title>/);
  assert.match(html, /<h1>Hello, world!<\/h1>/);
  assert.match(html, /Every integration update runs the development pipeline\./);
});
