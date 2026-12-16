const pkg = require('./package.json');

module.exports = {
  ...pkg.build,
  artifactName: 'Manka-${version}-${arch}-debug.${ext}',
  extraMetadata: {
    ...(pkg.build.extraMetadata ?? {}),
    mankaDebug: true,
  },
  linux: {
    ...pkg.build.linux,
    artifactName: 'Manka-${version}-${arch}-debug.${ext}',
  },
};
