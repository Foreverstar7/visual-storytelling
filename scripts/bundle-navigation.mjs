// Refresh the offline example after editing assets/components. No runtime build.
import {readFileSync,writeFileSync} from 'node:fs'
const assets=new URL('../skills/visual-storytelling/assets/',import.meta.url)
const template=new URL('talk.html',assets)
const read=url=>readFileSync(url,'utf8').replaceAll('\r\n','\n')
const original=read(template)
let html=original
for(const [tag,id,ext] of [['style','chapter-styles','css'],['script','chapter-navigation','js']]){
 const start='<'+tag+' id="'+id+'">'
 const end='</'+tag+'>'
 const i=html.indexOf(start),j=html.indexOf(end,i)
 if(i<0||j<0)throw Error('Missing '+id+' block')
 const source=read(new URL('components/navigation.'+ext,assets)).trimEnd()
 html=html.slice(0,i+start.length)+'\n'+source+'\n'+html.slice(j)
}
if(process.argv.includes('--check')){
 if(html!==original)throw Error('Run node scripts/bundle-navigation.mjs to update talk.html')
}else if(html!==original)writeFileSync(template,html)
