const path = require('path');

const webpack = require('webpack');
const { merge } = require('webpack-merge');

const common = require('./webpack.common');

module.exports = merge(common, {
  entry: {
    demo: './example/index.tsx',
  },
  output: {
    clean: true,
    filename: '[name].js',
    path: path.resolve(__dirname, 'preview-dist'),
    publicPath: './',
  },
  module: {
    rules: [
      {
        test: /\.(txt|mdx?)$/i,
        type: 'asset/source',
      },
    ],
  },
  plugins: [
    new webpack.ProvidePlugin({
      process: 'process/browser',
    }),
  ],
  resolve: {
    fallback: {
      fs: require.resolve('browserify-fs'),
      path: require.resolve('path-browserify'),
      stream: require.resolve('stream-browserify'),
    },
  },
});
