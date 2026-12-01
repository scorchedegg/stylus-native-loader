module.exports = (api) => {
  api.assertVersion('^7.0.0 || ^8.0.0');
  api.cache(true);

  return {
    presets: [
      [
        '@babel/preset-env',
        {
          modules: 'commonjs',
          targets: {
            node: '16',
          },
        },
      ],
    ],
  };
};