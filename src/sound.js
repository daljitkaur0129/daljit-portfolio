// The music is played by the browser itself, so there is no music file.
// Tempo comes from the dance: one round of her dance is 32 beats in 18.23 seconds, about 105 beats a minute.
export const SPB=18.233333/32
const hz=m=>440*2**((m-69)/12)
// D, Bm, G, A: one bar each
const CH=[[50,[62,66,69]],[47,[59,62,66]],[43,[59,62,67]],[45,[61,64,69]]]
const TUNE=['8..a..d.b.a.8.6.','6..8..b.a.8.6.5.','5..6..a.8.6.5.3.','3..5..8.a.b.d.a.']
const N={3:69,5:71,6:74,8:76,a:78,b:81,d:83}
let noise
function hit(c,out,t,type,vol){const g=c.createGain();g.connect(out)
  if(type=='kick'){const o=c.createOscillator();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(46,t+.11);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g);o.start(t);o.stop(t+.32);return}
  if(type=='tum'||type=='tak'){const o=c.createOscillator(),f=type=='tum'?190:330;o.type='sine';o.frequency.setValueAtTime(f*1.35,t);o.frequency.exponentialRampToValueAtTime(f,t+.05);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+(type=='tum'?.2:.1));o.connect(g);o.start(t);o.stop(t+.22);return}
  if(!noise||noise.sampleRate!=c.sampleRate){noise=c.createBuffer(1,c.sampleRate/2,c.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const s=c.createBufferSource(),f=c.createBiquadFilter(),l=type=='clap'?.16:type=='open'?.13:.045;s.buffer=noise;f.type=type=='clap'?'bandpass':'highpass';f.frequency.value=type=='clap'?1700:7800;f.Q.value=.8
  g.gain.setValueAtTime(vol,t);if(type=='clap'){g.gain.setValueAtTime(vol*.3,t+.011);g.gain.setValueAtTime(vol,t+.02)}g.gain.exponentialRampToValueAtTime(.001,t+l);s.connect(f).connect(g);s.start(t);s.stop(t+l+.02)}
function tone(c,out,t,f,len,vol,type,cut){const o=c.createOscillator(),g=c.createGain(),b=c.createBiquadFilter();o.type=type;o.frequency.value=f;b.type='lowpass';b.frequency.setValueAtTime(cut,t);b.frequency.exponentialRampToValueAtTime(Math.max(200,cut*.35),t+len)
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(b).connect(g).connect(out);o.start(t);o.stop(t+len+.02)}
/* one sixteenth note */
export function step(c,out,n,t){const s=n%16,bar=(n/16|0)%8,big=(n/16|0)%16,[root,chord]=CH[bar%4],q=SPB/4,fill=bar==7&&s>11
  if(s%4==0&&!fill)hit(c,out,t,'kick',s?.5:.6)
  if(s==4||s==12)hit(c,out,t,'clap',.2)
  if(s%4==2)hit(c,out,t,'open',.07);else hit(c,out,t,'hat',s%2?.025:.045)
  if([3,6,11,14].includes(s))hit(c,out,t,s==6||s==14?'tum':'tak',.13);if(fill)hit(c,out,t,s%2?'tak':'tum',.2)
  if([0,3,6,10,14].includes(s))tone(c,out,t,hz(root-(s==10?0:12)),q*2.4,.2,'triangle',700)
  if(s%8==6||s==3)for(const m of chord)tone(c,out,t,hz(m),q*2.6,.032,'sawtooth',1500)
  if(s==0)for(const m of chord)tone(c,out,t,hz(m),SPB*3.9,.024,'triangle',1100)
  if(big>1){const k=TUNE[bar%4][s];if(k!='.'){tone(c,out,t,hz(N[k]),.42,.085,'sine',5000);tone(c,out,t,hz(N[k])*2,.16,.022,'sine',7000)}}}
let ctx,out,timer,start=0,next=0,on=false
/* where the music is now, in beats, or null when it is off */
export const beat=()=>on&&ctx&&ctx.state=='running'?Math.max(0,(ctx.currentTime-(ctx.outputLatency||ctx.baseLatency||0)-start)/SPB):null
export async function sound(play){
  if(!ctx){if(!play)return;ctx=new(window.AudioContext||window.webkitAudioContext)();out=ctx.createGain();out.gain.value=0;const c=ctx.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=4;out.connect(c).connect(ctx.destination)
    document.addEventListener('visibilitychange',()=>document.hidden?ctx.suspend():on&&ctx.resume())}
  clearInterval(timer);on=play
  if(play){await ctx.resume();start=ctx.currentTime+.12;next=0;const plan=()=>{while(start+next*SPB/4<ctx.currentTime+.25){step(ctx,out,next,start+next*SPB/4);next++}};plan();timer=setInterval(plan,50)}
  out.gain.cancelScheduledValues(ctx.currentTime);out.gain.setTargetAtTime(play?1:0,ctx.currentTime,play?.08:.12)}
