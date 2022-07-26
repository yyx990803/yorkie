const fs = require('fs')
const path = require('path')
const execa = require('execa')
const findParent = require('./utils/find-parent')

const depDir = path.join(__dirname, '..')
const projectDir = findParent(depDir, 'package.json')
const pkg = fs.readFileSync(path.join(projectDir, 'package.json'))
const hooks = JSON.parse(pkg).gitHooks
if (!hooks) {
  process.exit(0)
}

const hook = process.argv[2]
const command = hooks[hook]
if (!command) {
  process.exit(0)
}

console.log(` > running ${hook} hook: ${command}`)
try {
  execa.shellSync(command, { stdio: 'inherit' })
} catch (e) {
  process.exit(1)
}
