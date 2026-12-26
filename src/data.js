const shots=import.meta.glob('./shots/*.webp',{eager:true,import:'default'})
const gh=r=>'https://github.com/daljitkaur0129/'+r
const p=(id,title,tags,color,text,live,code)=>({id,title,tags,color,text,live,code,shot:shots[`./shots/${id}.webp`]})
// To add a project: put its picture in src/shots, then add one line here.
export const projects=[
p('denora','Denora Candles','Next.js, Three.js','#ff9a4d','A candle store in a dark haveli that you light one candle at a time.','https://denora-candles-pi.vercel.app/',gh('denora-candles')),
p('tangy','Tangy Jar','React, 3D store','#ffb02e','Homemade pickle store. Fill your own jar in 3D and order it.','https://tangy-jar.vercel.app/',gh('tangy-jar')),
p('findora','Findora','React, 3D map','#7d8bff','Campus lost and found. Report an item and pin it on a 3D campus.','https://findora-pi-seven.vercel.app/',gh('Findora')),
p('muki','MukiCart','React, MongoDB','#ffb547','One basket for all the local shops of Mukerian. My BCA major project.'),
p('sushi','Sushiman','React, 3D booking','#ff6b7d','See the view from your table before you book it.','https://sushi-website-main.vercel.app/',gh('Sushi-Website-main')),
p('playnest','PlayNest','React, games','#8fe07a','Eleven little games in one nest.','https://playnest-n6ov.vercel.app/',gh('playnest')),
p('bloom','Bloom & Root','Next.js, e-commerce','#7fcf9a','Plant and flower store with a bouquet builder and gift finder.','https://bloom-and-root.vercel.app/',gh('bloom-and-root')),
p('tide','Low Tide','React, parallax','#4fd8ff','Scroll from a neon city to the bottom of a lake.','https://paralaxwebsite-2e92.vercel.app/',gh('paralaxwebsite')),
p('menu','Menu Rest','React, full stack','#ff9440','Order food, follow it on a 3D map and run the kitchen from one dashboard.','https://menures-o6nt.vercel.app/',gh('menures')),
p('vpn','LaslesVPN','Three.js, full stack','#ff5c62','A VPN product concept with a 3D globe and dashboards.','https://vpnwebsite-sigma.vercel.app/',gh('vpnwebsite')),
p('ember','Morning Ember','Three.js, JavaScript','#e0935a','Cold brew coffee with a 3D can that turns as you scroll.','https://coffee-starter.vercel.app/',gh('coffee-starter')),
p('price','The Pricing Table','React, services','#a78bff','My services and prices, laid out on an actual 3D table.','https://price-table-bk3p.vercel.app/',gh('price-table')),
]
export const skills=[['Design','Figma, UI design, UX design, Illustrator, Spline'],['Front end','HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind, Three.js, GSAP'],['Back end','Node.js, Express, PHP, Python, MySQL, PostgreSQL, MongoDB'],['Tools','Git, GitHub, Vercel, WordPress, Shopify, Testing']]
export const journey=[['Jun to Jul 2026','UI/UX Design with AI, 97%','Internshala Trainings, top performer'],['Mar to Apr 2026','Web development intern','Cognifyz Technologies'],['Jul to Dec 2025','Web development intern','Skill Dunia'],['2024 to 2027','BCA','CT Group of Institutions']]
export const about={lead:'I take a website from the first sketch to the live link.',
text:'I am Daljit, a full stack developer and UI/UX designer from Mukerian, Punjab. I plan the screens, write the code, set up the database and put it online, so one person looks after the whole thing.',
rows:[['Experience',[['Cognifyz Technologies','Web development intern'],['Skill Dunia','Web development intern']]],
['Studying',[['CT Group of Institutions','BCA, 2024 to 2027']]],
['Certificates',[['Internshala','UI/UX Design with AI, 97%'],['Nasscom','HTML and CSS'],['Google','Python'],['IBM','Generative AI']]],
['Trained in',[['UI/UX design','Internshala Trainings. Top performer, with real projects built.'],['Computer hardware and networking','ACIT Institute, Mukerian (NIELIT). Affiliated with NIELIT Ropar, a Government of India institute.']],'Training']]}
export const links=[['LinkedIn','https://www.linkedin.com/in/daljit-kaur-8a44b1351/'],['GitHub','https://github.com/daljitkaur0129']]
export const email='daljitkaur0329@gmail.com'
export const FIRST=2, LAST=FIRST+projects.length-1
export const chapters=[['About',1],['The work',FIRST],['Skills',LAST+1],['Journey',LAST+2],['Contact me',LAST+3]]
export const STOPS=LAST+4
