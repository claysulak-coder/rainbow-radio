// After changing this file, change the letters after "categories.js?" in index.html so phones fetch the new copy.
// Which kind each recording is: 'songs', 'spoken', 'sound', or 'show' (the long Muddy Boots radio shows).
// The archive has no such label, so these lists were sorted from titles and performers.
// To move one recording, add "title" or "title | performer" to MOVE.
const MOVE={
songs:`bill fox remix (i have no memory making this)
belly dance backing music
montana camp lounge jam
butoh backing music
bajo mendez group instrumental 1
bajo mendez group instrumental 2
pilando arroz
río chiriquí nuevo
dance with metal guitar
naked
cyphertrain sillyness takey take 1
cyphertrain sillyness takey take 2
tea time sunset horns
tea time wedding horns
4th boogie pit i
4th boogie pit ii
4th boogie pit iii
sounboard harp flourishes
somewhere over the creekbow
culvert shuffle in the jitterbug waltz
dugga dugga choo choo in the moonscape
3 yr. old plays melodica in coffee camp
babylon come home | stephen wing
agriculture song | sugra
song with a bucket | dale
love is a story | tal
taint song`,
spoken:`the most intelligent being
fantuzzi gets everyone to take a deep breath
take a left if you're going to kid village
gfunk shitter psa
glowing rambles
word for when things get fucked up
gong show outake 1
gong show outake 2
july 5th open mic circle share
pa prism july 4th prayer for peace
rainbow campfire psa about the new rainbow order
at the gathering
earth prayer | unknown
censored poet
make it up as they go poem
we don't need a permit
there's enough time to change my mind
words & thoughts
a message for her 30 year old self
pennsylvania '26
the smoke off
the great smoke off
perfect high
hamlet act 1, scene 5
jabberwocky
the ten codes
the lorax
the lorax sequel (the truffula
mad beat poets
tongue twisters
the magic lightbulb
breathing | dr. chakra
i's & me's & you's & we's
breathe deep
america when will you let your
what we forgot to bring
australian world rainbow birth
journal entry | easy
memory from serving in the isr
wee creature dream
reoccuring dream pool
lucid dreaming
energy line meditation
meditation | drew all
missing backpack
q&a
epic dream
sherpa complaint
fuzzy borders
the great gathering in the sky
city of fat elbows
a day in the life of a squat
a pixie hollow dream
1978 new mexico rainbow
psalm 119
a rainbow miracle
an array of nursery ditties
wenebojo & the creation of the
permit rap
elvis is already dead
first gathering in 1977
1st rainbow gathering
charades
kayleigh
supercalifragilisticexpialidocious
words | felipe
circus act
a dream had
cherry hill & the invention of
eva | joseph
pat & the squirrel
a love strategy
some words for rainbow
penny, audra, and sadie
lemonade stand at a california
dark when night
light | river
song (giving thanks to the creator)
excerpt from the mysticism
oneness with a live oak tree
communique
bring back the moist
live learn listen love
i talk slowly
solo story poem
the night of the kings castration
noise pollution
burping
ritual more than a poem
be an actor
a (morning) prayer
secret prayer
our father prayer
loss | sarah the poet
4th prayer for peace
jalāl al-dīn
in your view, what is the most
holographic universe
cute little caterpillar
what is this rainbow gathering
once upon a time there lived
old man & the bird
jack & jill on a journey
spirit house reflections
portland limmerick
parable of the hare disco
mas poesia tolteca
we love you!`,
sound:`rain | lake
guitar solo at gfunk nm | nobody
motions of the wind
listen to the wind
waveland | nobody
birds in zee afternoon
waterwheel can't handle it
eating sticky buns from lovin
chopping + who needs cream
tongue is a rudderless ship
preppin' food
percolating coffee
from behind the oven
the water wheel & robbin
two dogs knock over a tray
the walker`};
const PEOPLE={
spoken:`the moist hecklers
austin boston
owen
satori
satori & owen
rowen
marcus meadow
lotus street poet
ol' tiger catnap
minnesota sugar plum f*
zoltar
chips with eclipse
rainbow rumor survey*
bee bones
sarah the poet
stephen wing
stephen daniel
sugra
dale
the teafaerie
medicine story
chad faires
garrick beck
adel
humble before god
leia
lori with a story
poptart
kimberly
kristen
a many named man
precious
ta-da
the forced
silver gold sparkles
easy
born reddy
honest henry
dan farkas
elorie
jason
tantalizing tiger
reconnect
rico riconekt*
patches
chris
gladys
halli
scottie
scottie addiso*
clover
count meaning
patch adams
roach
swan
the agape thespians
the other agape*
mama loa
rob
special k
dopey
beat kerouac*
caiden
eli
jonathan zap
glowing feather
bear feather vortex*
diamond dave
diamond dave y sol
mc she
shipwreck
zero boy
bo
that great guy`,
sound:`42
crickets
the walker*
meadow in mexico
pauraque nightjar*
by a stream
in a meadow
the tent dweller
along a forest edge
chattin'people
choppin' veggies
frogs froggin'
kitchen preppers
mixing cake
walkin' the walker
funkapoo knoll
heart fire & the dug*
drum ambiance*
songbird & the*
campfire & the crackl*
piney run
elcaro`};
const SPOKEN=/\b(poems?|poetry|poesia|haikus?|limm?eri?cks?|jokes?|riddles?|story|stories|storyteller|tales?|spoken word|interview|psa|npr|broadcast|stand[- ]up comedy|crowd (control|warm up)|rant|hakim bey|workshop|words & thoughts|knock knocks?|saga|legend|dream talk|sleepover|kitchen talk)\b/;
const clean=s=>String(s||'').normalize('NFC').toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/\s+/g,' ').trim();
const lines=s=>s.split('\n').map(x=>clean(x));
const moves=Object.entries(MOVE).flatMap(([k,v])=>lines(v).map(x=>{const[t,a]=x.split(' | ');return{k,t,a}}));
const people=Object.entries(PEOPLE).flatMap(([k,v])=>lines(v).map(x=>({k,a:x.replace(/\*$/,''),open:x.endsWith('*')})));
// The radio shows all share one very long title, so show the part and side instead.
function showTitle(title,file){
  const part=/part[ _]+([ivx]+)/i.exec(title)||/part[ _]+([ivx]+)/i.exec(file),side=/^([ab])[ _]side/i.exec(title);
  return part?'Muddy Boots, Part '+part[1].toUpperCase()+(side?', Side '+side[1].toUpperCase():''):title;
}
function kindOf(title,artist){
  const t=clean(title),a=clean(artist);
  if(/^muddy boots, part|totally[ _]high[ _]holy/.test(t))return'show';
  const m=moves.find(m=>t.startsWith(m.t)&&(!m.a||a.startsWith(m.a)));
  // short one-word entries must match the whole title
  if(m&&(m.a||m.t.length>11||m.t===t))return m.k;
  const p=people.find(p=>p.open?a.startsWith(p.a):a===p.a);if(p)return p.k;
  const noOne=!a||a===t; // field recordings have no performer
  if(noOne&&!/^(some|abc)\b/.test(t))return'sound';
  return SPOKEN.test(t)?'spoken':'songs';
}
// Which gathering a recording is from, such as 'Vermont 2016'. Mixed 'Leftovers' say it in short form, such as CO2006.
const SHORT={MNT:'Montana',ID:'Idaho',MI:'Michigan',UT:'Utah',CA:'California',MEX:'Mexico',WV:'West Virginia',CO:'Colorado',WY:'Wyoming',NM:'New Mexico',NZ:'New Zealand',PA:'Pennsylvania'};
function gatheringOf(file,album,title){
  const tidy=(name,year)=>(name=name.replace(/\s*\(.*?\)/,'').trim())+' '+(name==='New Zealand'?'2009-10':year);
  for(const d of file.split('/').slice(0,-1).reverse()){
    const m=/^\d+[.-]\s*([A-Za-z][A-Za-z() ]*?)\s+(20\d\d)\b/.exec(d),y=/^(20\d\d) ([A-Za-z ]+)$/.exec(d);
    if(m&&!/leftovers/i.test(m[1]))return tidy(m[1],m[2]);
    if(y)return tidy(y[2],y[1]);
  }
  const c=/\b(MNT|ID|MI|UT|CA|MEX|WV|CO|WY|NM|NZ|PA) ?(20\d\d)/.exec(title+' '+file);
  if(c)return tidy(SHORT[c[1]],c[2]);
  const a=/^([A-Za-z][A-Za-z() ]*?)\s+(20\d\d)\b/.exec(album||'');
  return a&&!/leftovers|muddy/i.test(a[1])?tidy(a[1],a[2]):'';
}
const isLeftover=file=>/leftovers/i.test(file);
if(typeof module!=='undefined')module.exports={kindOf,showTitle,gatheringOf};
