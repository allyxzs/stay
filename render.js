// Orthographic sphere, directional light and an inclined ring plane.
const palette = [[171,155,136],[234,176,99],[52,126,199],[207,97,56],
 [222,178,139],[231,193,142],[138,219,224],[64,111,222]]
function render(canvas,id){
 const w=canvas.width,h=canvas.height, ctx=canvas.getContext('2d')
 const pixels=ctx.createImageData(w,h), data=pixels.data
 const radius=Math.min(w/6.1,h/3.95)*(id===5?1:1.42)
 const sin=Math.sin, cos=Math.cos
 for(let j=0;j<h;j++) for(let i=0;i<w;i++){
  const u=(i-w/2)/radius,v=(j-h/2)/radius
  const x=.927*u-.375*v,y=.375*u+.927*v
  const r=x*x+y*y, ring=Math.sqrt(x*x+10*y*y)
  let rgb=palette[id], light,alpha=1
  const grain=Math.random()-.5
  if(id===5 && ring>1.18 && ring<2.31 && (r>1||y>0)){
   const gap=ring>1.93 && ring<2.01
   light=(.82+.08*sin(55*ring)+.095*sin(82*ring)+.045*sin(129*ring)+grain*.15)
   if(x>0 && y<0 && x*x+44*y*y<2.8) light*=.25
   alpha=gap?.1:ring<1.45?.27:ring>2.01?.67:.95
   rgb=[219,193,163]
  }else if(r<=1){
   const z=Math.sqrt(1-r),t=y+.31*z
   const wave=sin(19*x+5*sin(7*y)+z*9)+sin(30*y+12*z)+.5*sin(65*x+44*y)
   const bands=t+.005*wave
   const shade=Math.max(0,-.77*x-.45*y+.43*z)
   light=.064+1.03*Math.pow(shade,.62)+.12*Math.pow(1-z,4)
   if(id===5||id===4){
    const stripe=id===4?bands*1.4:bands
    const k=sin(19*stripe)+.45*sin(44*stripe)+.21*sin(171*stripe)+.14*sin(422*stripe)
    light*=1+k*(id===5?.085:.19)
    if(id===5 && t>.07 && t<.11) light*=.53
    if(id===4 && ((x+.32)**2*33+(t-.46)**2*130)<1) rgb=[193,99,61]
   }else if(id===2){
    if(wave+sin(9*x+3*y)>.85) rgb=[98,144,99]
    if(wave+sin(42*t+wave)>2||Math.abs(y)>.94) rgb=[220,230,241]
   }else light*=1+(id<4?wave*.095:.046*sin(24*bands))
   light+=grain*.036
  }else continue
  const offset=(j*w+i)*4
  for(let c=0;c<3;c++) data[offset+c]=rgb[c]*light+5+c*3
  data[offset+3]=255*alpha
 }
 ctx.putImageData(pixels,0,0)
}
const sky=document.createElement('canvas')
sky.id='sky'
sky.width=1800
sky.height=1100
const brush=sky.getContext('2d')
for(let i=0;i<1950;i++){
 brush.fillStyle='rgba(213,224,255,'+Math.random()*.75+')'
 const x=Math.random()*1800,y=Math.random()*1100
 brush.beginPath()
 brush.arc(x,y,Math.random()**5*1.35+.32,0,Math.PI*2)
 brush.fill()
 if(i%75===0){
  brush.fillRect(x-4,y,8,.65)
  brush.fillRect(x,y-4,.65,8)
 }
}
document.body.prepend(sky)
