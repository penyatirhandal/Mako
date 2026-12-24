const pkg = require('./package.json');

module.exports = {
  ...pkg.build,
  artifactName: 'Mabu-${version}-${arch}-debug.${ext}',
  extraMetadata: {
    ...(pkg.build.extraMetadata ?? {}),
    mabuDebug: true,
    mankaDebug: true,
  },
  linux: {
    ...pkg.build.linux,
    artifactName: 'Mabu-${version}-${arch}-debug.${ext}',
  },
};
