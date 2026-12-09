'use strict';

const { createHash } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const stylesheet = join(__dirname, '../source/css/style.css');

hexo.extend.helper.register('linen_stylesheet_url', function () {
  const version = createHash('sha256').update(readFileSync(stylesheet)).digest('hex').slice(0, 12);
  return `${this.url_for('css/style.css')}?v=${version}`;
});
