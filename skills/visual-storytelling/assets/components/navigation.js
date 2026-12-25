// Build the chapter tree once, in scene order.
function createNavigation(nav,sections,jump){
 const stack=[]
 let count=0
 const owners=sections.map((section,i)=>{
  const {title,depth='1'}=section.dataset
  if(!title)return stack.at(-1)??null
  const level=Number(depth)
  if(!Number.isInteger(level)||level<1||level>stack.length+1)
   throw new Error('Invalid chapter depth at scene '+(i+1))
  stack.length=level-1
  const parent=stack.at(-1)
  const item=document.createElement('div')
  item.className='chapter'
  const button=document.createElement('button')
  button.textContent=title
  button.title=title
  button.style.setProperty('--indent',Math.min(level-1,4)*.54+'rem')
  button.onclick=()=>{button.blur();jump(i)}
  item.append(button)
  if(parent&&!parent.branch){
   const branch=document.createElement('div')
   branch.className='branch'
   branch.inert=true
   parent.button.setAttribute('aria-expanded','false')
   parent.children=document.createElement('div')
   branch.append(parent.children)
   parent.item.append(branch)
   parent.branch=branch
  }
  const container=parent?parent.children:nav
  container.append(item)
  const entry={item,button,parent}
  stack.push(entry)
  count++
  return entry
 })
 const enabled=count>1
 if(!enabled)document.body.classList.add('no-outline')
 let current
 function follow(){
  const box=nav.getBoundingClientRect(),row=current.button.getBoundingClientRect()
  if(row.top<box.top||row.bottom>box.bottom)
   nav.scrollTop+=row.top-box.top+(row.height-box.height)/2
 }
 function expand(node,open){
  for(;node;node=node.parent){
   node.item.classList.toggle('on-path',open)
   if(node.branch){
    node.branch.inert=!open
    node.button.setAttribute('aria-expanded',String(open))
   }
  }
 }
 function fit(){
  if(nav.hidden)return
  nav.classList.remove('compact')
  if(nav.scrollHeight>nav.clientHeight+1)nav.classList.add('compact')
  follow()
 }
 nav.addEventListener('transitionend',e=>{
  if(e.propertyName==='grid-template-rows')fit()
 })
 addEventListener('resize',fit)
 return i=>{
  const next=enabled&&!sections[i].hasAttribute('data-hide-nav')?owners[i]:null
  if(current===next)return
  if(current){
   current.button.removeAttribute('aria-current')
   expand(current,false)
  }
  current=next
  nav.hidden=!current
  if(!current)return
  current.button.setAttribute('aria-current','true')
  expand(current,true)
  fit()
 }
}
