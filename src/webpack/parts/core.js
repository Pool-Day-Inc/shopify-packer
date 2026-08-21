const path = require('path');
const PackerConfig = require('../../config');
const config = new PackerConfig(require('../../../packer.schema'));

const core = {
  context: config.get('root'),

  output: {
    filename: '[name].js',
    path: config.get('theme.dist.assets'),
    clean: true,
    // webpack defaults to md4, which OpenSSL 3 (Node 17+) refuses to run.
    // xxhash64 is webpack 5's built-in non-crypto hash and needs no Node
    // crypto support at all, so this works on any modern Node version.
    hashFunction: 'xxhash64',
  },
  resolveLoader: {
    modules: [
      path.resolve(__dirname, '../../../node_modules'),
      path.resolve(__dirname, '../../'),
      path.resolve(config.get('root'), 'node_modules'),
      config.get('root'),
    ],
  },
  module: {
    rules: [
      {
        test: /\.(ts|js)$/,
        loader: 'babel-loader',
        exclude: config.get('commonExcludes'),
      },
    ],
  },
  plugins: [],
};

module.exports = core;
