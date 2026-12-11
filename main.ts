f=require('fs')
n=f.globSync('/input/*')[0]
f.writeFileSync(`/output/${n.slice(7,-2)}out`,(''+f.readFileSync(n)).replace(/\d+\n|(.)\1*/g,m=>+m?'':m.length+m[0]))
