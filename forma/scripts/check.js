// Evaluate as an expression in a rendered page. No writes or network access.
(() => {
  const width = document.documentElement.clientWidth
  const findings = []
  const nodes = [...document.querySelectorAll('body *')]
  const photos = [...document.images].filter(i=>i.naturalWidth && getComputedStyle(i).visibility==='visible')
    .map(i=>i.getBoundingClientRect()).filter(r=>r.width>48 && r.height>48 && r.bottom>0 && r.top<innerHeight)
  for (const [index, el] of nodes.entries()) {
    const {left,right,width:w,height:h} = el.getBoundingClientRect()
    const style = getComputedStyle(el)
    if (!w || !h || style.visibility !== 'visible' || el.closest('[hidden],[inert]')) continue
    const flag = (issue,value) => findings.push({index,element:el.localName,id:el.id,issue,value})
    if (photos.length && [...el.childNodes].some(n=>n.nodeType===3 && n.textContent.trim())) {
      const {top,bottom}=el.getBoundingClientRect()
      if (photos.some(r=>Math.min(right,r.right,width)>Math.max(left,r.left,0) && Math.min(bottom,r.bottom,innerHeight)>Math.max(top,r.top,0)))
        flag('inspect text over photo for contrast and occlusion',null)
    }
    if (el.matches('img')) {
      if (!el.hasAttribute('alt')) flag('missing alt',null)
      if (el.complete && !el.naturalWidth) flag('failed image',null)
    }
    if (el.matches('button,a[href],input,select,textarea,[role=button],[tabindex="0"]')) {
      if (Math.min(w,h)<24) flag('small target',[w,h])
      if (left < -1 || right > width+1) flag('offscreen control',[left,right])
      if (!(el.innerText?.trim() || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.labels?.length || el.querySelector('img[alt],title') || el.title)) flag('check accessible name',null)
    }
    if (style.overflowX==='hidden' && el.scrollWidth>el.clientWidth+1 && el.childElementCount===0 && el.textContent.trim()) flag('clipped text',el.scrollWidth-el.clientWidth)
  }
  return {width,overflow:document.documentElement.scrollWidth-width,headings:document.querySelectorAll('h1').length,findings}
})()
