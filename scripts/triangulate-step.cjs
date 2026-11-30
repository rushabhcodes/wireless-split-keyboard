// Asset preparation only; ordinary builds use the embedded catalog.
const fs = require('node:fs')
require('occt-import-js')().then(occt => {
  const result = occt.ReadStepFile(new Uint8Array(fs.readFileSync(process.argv[2])), {
    linearUnit: 'millimeter', linearDeflectionType: 'absolute_value',
    linearDeflection: .02, angularDeflection: .15,
  })
  if (!result.success) throw new Error('STEP import failed')
  fs.writeFileSync(process.argv[3], JSON.stringify(result))
})
