// Illustrations describe availability, never the actual geometry or capacity of a vessel.
const series=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const svg=(w,h,body,cls)=>`<svg viewBox="0 0 ${w} ${h}" class="${cls}" aria-hidden="true" focusable="false" fill="none">${body}</svg>`
const label=(x,y,t,c='#fcf7e8',size=24)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${c}">${t}</text>`
const lights=(x,y,n,step=20)=>series(n,i=>`<circle cx="${x+i*step}" cy="${y}" r="2.8" fill="#ffdc96"/>`)
const burst=(x,y,r,c,n=23)=>`<g transform="translate(${x} ${y})" stroke="${c}" stroke-linecap="round" stroke-width="2">${series(n,i=>`<path transform="rotate(${360*i/n})" d="M0 ${r*.2}v${r*(i%2?.48:.61)}m0 6v2"/>`)}</g>`
const wake=`<g stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M32 249H605M81 260h93m34 0h235m30 0h94M155 271h108m75 0h134" opacity=".66"/></g>`
const hull=`<path d="M42 205h554l-32 38H85Z" fill="currentColor"/><path d="M66 219h509" stroke="#10223b" stroke-width="4"/>${wake}`
const gold='#ffca71',ink='#132839'
export const boats={
  145:['Both halls · side view','Gold marks the middle of each hall. Windows, roof and bow were full.'],
  30:['Deck 1 · overhead view',''],
  148:['Covered upper deck','Gold marks the open-air area under the roof. The air-conditioned room was full.'],
  149:['Ratchawong Pier','']
}
export function boat(id){
 const drawings={
  145:`<path d="M152 77V46h278v31m-310 5h354l31 57h44v62H88v-62h32Z" stroke="currentColor" stroke-width="3"/>${lights(175,57,12)}
  <path d="M108 141h397" stroke="currentColor" stroke-width="3"/>
  ${[1,2].map(i=>`<g transform="translate(0 ${i===1?152:92})"><rect x="186" width="248" height="39" rx="6" fill="${gold}"/>${label(310,28,'DECK '+i+'   /   CENTRE',ink)}</g>`).join('')}${hull}`,
  30:`<g stroke="currentColor" stroke-width="3"><path d="M40 66Q40 55 68 55H418Q516 55 602 142Q516 229 418 229H68Q40 229 40 218Z"/><path d="M94 55v174m362-166v157M60 108h15m-15 36h15m-15 36h15"/></g>
  ${lights(122,78,16)}${lights(122,206,16)}
  <rect x="114" y="102" width="323" height="80" rx="12" fill="${gold}"/>${label(275,151,'DECK 1   /   CENTRE',ink,28)}${label(509,149,'BOW','#dce7ed',24)}
  <path d="M25 30h300m30 0h58M49 253h141m24 0h174" stroke="currentColor" stroke-width="2"/>`,
  148:`<path d="M90 64L148 40H441L507 64Z" fill="currentColor"/><path d="M117 68v69h357V68m-334 62V68m309 62V68M94 201v-55h423l31 55" stroke="currentColor" stroke-width="4"/>
  <rect x="151" y="77" width="289" height="48" rx="6" fill="${gold}"/>${label(295,109,'OPEN AIR',ink,27)}${label(315,183,'INDOORS   /   FULL','#bfced9')}
  ${hull}`,
  149:`${burst(493,67,62,gold)}${burst(149,96,47,'#fa90ae',15)}
  <path d="M173 198l90-132-48 131m255 0L350 65l66 134" fill="#d28cfc" opacity=".25"/>
  <path d="M93 202v-48h454v48M160 153v-46q148 62 316 0v46" stroke="currentColor" stroke-width="3"/>${lights(111,177,7)}${lights(413,177,7)}
  ${label(320,186,'DJ','#ffca71',30)}${hull}`
 }
 return svg(640,286,drawings[id],'boat')
}
export function scene(river){
 const skyline=series(24,i=>{
   const h=14+(i*31%41)+(i===5||i===19?40:0)
   return `<rect x="${i*20}" y="${149-h}" width="17" height="${h}" fill="#26516a"/><path stroke="#fcca86" stroke-dasharray="3 6" stroke-width="3" d="M${i*20+5} 143v-${h-10}"/>`
 })
 return river?svg(480,196,`${burst(292,59,59,'#ffb477',27)}${burst(372,69,30,'#78dace',17)}${skyline}
 <path d="M0 151H480" stroke="#68cbc6" stroke-width="2"/>
 ${series(4,i=>`<path d="M${50+i*80} ${161+i*7}h159m20 0h37" stroke="#70d7ce" opacity=".55" stroke-width="2"/>`)}
 <g class="skiff"><path d="M80 142h157l-16 17H97Z" fill="#f7deb1"/><path d="M99 140v-20h97l19 20m-94-20v-14h54v14" fill="#0c2039" stroke="#7ce8d8" stroke-width="3"/>${lights(110,131,8,11)}</g>`,'scene'):
 svg(480,196,`<g stroke="#c398ff" opacity=".45"><path d="M0 154 294 8 85 154 66 35 358 154 415 33 116 154"/></g>
 <g transform="rotate(19 262 85)"><defs><pattern id="mirror" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="10" height="10" rx="1" fill="#d5adf8"/><path d="M0 5h10" stroke="white"/></pattern></defs>
 <circle cx="262" cy="85" r="57" fill="url(#mirror)"/><ellipse cx="262" cy="85" rx="31" ry="57" stroke="#471e58" stroke-width="2"/><path d="M206 85q53 16 112 0M214 55q53 13 96 0M214 115q53 13 96 0" stroke="#471e58" stroke-width="3"/></g>
 ${burst(336,46,27,'#ffca71',9)}${burst(180,97,18,'#f791a0',7)}
 ${series(60,i=>{const h=10+Math.round((1+Math.sin(i*.63))*(i%7+2)*3);return `<rect x="${i*8}" y="${183-h}" width="5" height="${h}" rx="2" fill="${i%3?'#ff9380':'#ffcb8b'}"/>`})}`,'scene')
}
