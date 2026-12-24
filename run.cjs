const {readFileSync}=require('fs')
const code=readFileSync('index.html','utf8').split('<script>')[1].split('const weights=')[0]
const tests=readFileSync('optimal.js','utf8')
new Function('require',code+'\n'+tests)(require)
require('./demo.cjs')
