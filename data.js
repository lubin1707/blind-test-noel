/* Blind test de Noël : listes des thèmes.
   Chansons : une par ligne, « Titre | Artiste | Réponse à deviner (facultatif) | Recherche Spotify libre (facultatif) »
   Répliques (en français uniquement) : « Réplique | Film (année) | vf (si film étranger doublé) | ID YouTube (facultatif) | Début en secondes (facultatif) » */
(function(){
const L = s => s.trim().split("\n").map(l=>l.trim()).filter(Boolean).map(l=>l.split("|").map(x=>x.trim()));
window.BT_THEMES = [
{id:"facile", name:"Facile (pour tous)", kind:"song", items:L(`
Dancing Queen|ABBA
Billie Jean|Michael Jackson
Happy|Pharrell Williams
I Will Survive|Gloria Gaynor
Bohemian Rhapsody|Queen
Alexandrie Alexandra|Claude François
Macarena|Los Del Rio
Shape of You|Ed Sheeran
Y.M.C.A.|Village People
Despacito|Luis Fonsi
Uptown Funk|Mark Ronson
Les Champs-Élysées|Joe Dassin
We Will Rock You|Queen
Hey Jude|The Beatles
Wake Me Up|Avicii
Freed from Desire|Gala
Papaoutai|Stromae
Le lion est mort ce soir|Henri Salvador
Africa|Toto
Gangnam Style|PSY
Rolling in the Deep|Adele
La Bamba|Ritchie Valens
Mamma Mia|ABBA
Don't Stop Me Now|Queen
Beat It|Michael Jackson
Let It Be|The Beatles
Yellow Submarine|The Beatles
Hotel California|Eagles
Imagine|John Lennon
Le Freak|CHIC
September|Earth, Wind & Fire
Stand by Me|Ben E. King
Twist and Shout|The Beatles
Johnny B. Goode|Chuck Berry
Jailhouse Rock|Elvis Presley
What a Wonderful World|Louis Armstrong
Hallelujah|Jeff Buckley
Can't Stop the Feeling!|Justin Timberlake
Shake It Off|Taylor Swift
bad guy|Billie Eilish
Ça plane pour moi|Plastic Bertrand
Les sardines|Patrick Sébastien
La danse des canards|J.J. Lionel
Born to Be Alive|Patrick Hernandez
Waka Waka (This Time for Africa)|Shakira
Oh Happy Day|The Edwin Hawkins Singers
Highway to Hell|AC/DC
Smoke on the Water|Deep Purple
(I Can't Get No) Satisfaction|The Rolling Stones
Superstition|Stevie Wonder
Sweet Caroline|Neil Diamond
Can't Help Falling in Love|Elvis Presley
Respect|Aretha Franklin
Ain't No Mountain High Enough|Marvin Gaye
I Got You (I Feel Good)|James Brown
Shout|The Isley Brothers
Waterloo|ABBA
Gimme! Gimme! Gimme! (A Man After Midnight)|ABBA
Daddy Cool|Boney M.
Rasputin|Boney M.
Sunny|Boney M.
Viens boire un p'tit coup à la maison|Licence IV
La chenille|La Bande à Basile
Pata Pata|Miriam Makeba
Volare|Gipsy Kings
Djobi Djoba|Gipsy Kings
The Lion Sleeps Tonight|The Tokens
Don't Worry Be Happy|Bobby McFerrin
Three Little Birds|Bob Marley & The Wailers
Could You Be Loved|Bob Marley & The Wailers
Hit the Road Jack|Ray Charles
Fly Me to the Moon|Frank Sinatra
My Way|Frank Sinatra
Feeling Good|Nina Simone
Rock Around the Clock|Bill Haley & His Comets
Tutti Frutti|Little Richard
Great Balls of Fire|Jerry Lee Lewis
Blue Suede Shoes|Elvis Presley
Il est cinq heures, Paris s'éveille|Jacques Dutronc
Les cactus|Jacques Dutronc
Aline|Christophe
Le téléphone pleure|Claude François
Cette année-là|Claude François
Tata Yoyo|Annie Cordy
La bonne du curé|Annie Cordy
Le bal masqué|La Compagnie Créole
C'est bon pour le moral|La Compagnie Créole
Tic Tic Tac|Carrapicho
Lambada|Kaoma
Ai Se Eu Te Pego|Michel Teló
Danza Kuduro|Don Omar
Bailando|Enrique Iglesias
Mr. Blue Sky|Electric Light Orchestra
Dancing in the Moonlight|Toploader
Walking on Sunshine|Katrina & The Waves
I'm a Believer|The Monkees
Sugar, Sugar|The Archies
Get Down On It|Kool & The Gang
Celebration|Kool & The Gang
Boogie Wonderland|Earth, Wind & Fire
Night Fever|Bee Gees
`)},
{id:"avant80", name:"Avant les années 80", kind:"song", items:L(`
Rock Around the Clock|Bill Haley & His Comets
Blue Suede Shoes|Elvis Presley
Hound Dog|Elvis Presley
Can't Help Falling in Love|Elvis Presley
Suspicious Minds|Elvis Presley
Tutti Frutti|Little Richard
Great Balls of Fire|Jerry Lee Lewis
Peggy Sue|Buddy Holly
Only You|The Platters
Diana|Paul Anka
Unchained Melody|The Righteous Brothers
Be My Baby|The Ronettes
My Girl|The Temptations
I Heard It Through the Grapevine|Marvin Gaye
Ain't No Mountain High Enough|Marvin Gaye
Respect|Aretha Franklin
Stop! In the Name of Love|The Supremes
I Got You (I Feel Good)|James Brown
Sittin' On the Dock of the Bay|Otis Redding
Hit the Road Jack|Ray Charles
Georgia on My Mind|Ray Charles
I Want to Hold Your Hand|The Beatles
She Loves You|The Beatles
Help!|The Beatles
Yesterday|The Beatles
Here Comes the Sun|The Beatles
Come Together|The Beatles
Ob-La-Di, Ob-La-Da|The Beatles
(I Can't Get No) Satisfaction|The Rolling Stones
Paint It Black|The Rolling Stones
Angie|The Rolling Stones
My Generation|The Who
You Really Got Me|The Kinks
Waterloo Sunset|The Kinks
The House of the Rising Sun|The Animals
California Dreamin'|The Mamas & the Papas
Good Vibrations|The Beach Boys
Surfin' U.S.A.|The Beach Boys
Mrs. Robinson|Simon & Garfunkel
The Sound of Silence|Simon & Garfunkel
Bridge Over Troubled Water|Simon & Garfunkel
Like a Rolling Stone|Bob Dylan
Light My Fire|The Doors
Proud Mary|Creedence Clearwater Revival
Bad Moon Rising|Creedence Clearwater Revival
Space Oddity|David Bowie
Starman|David Bowie
Your Song|Elton John
Rocket Man|Elton John
Crocodile Rock|Elton John
Waterloo|ABBA
Fernando|ABBA
Killer Queen|Queen
Go Your Own Way|Fleetwood Mac
Dreams|Fleetwood Mac
Stayin' Alive|Bee Gees
Night Fever|Bee Gees
How Deep Is Your Love|Bee Gees
Superstition|Stevie Wonder
Isn't She Lovely|Stevie Wonder
Sir Duke|Stevie Wonder
Let's Stay Together|Al Green
Lean on Me|Bill Withers
Ain't No Sunshine|Bill Withers
Kung Fu Fighting|Carl Douglas
Rasputin|Boney M.
Daddy Cool|Boney M.
Rivers of Babylon|Boney M.
Hot Stuff|Donna Summer
I Feel Love|Donna Summer
Car Wash|Rose Royce
Boogie Wonderland|Earth, Wind & Fire
Fly Me to the Moon|Frank Sinatra
My Way|Frank Sinatra
Strangers in the Night|Frank Sinatra
Oh, Pretty Woman|Roy Orbison
Mr. Tambourine Man|The Byrds
Wild Thing|The Troggs
Sugar, Sugar|The Archies
Let's Twist Again|Chubby Checker
Lollipop|The Chordettes
Mr. Sandman|The Chordettes
Dancing in the Street|Martha and the Vandellas
I'm a Believer|The Monkees
Take Me Home, Country Roads|John Denver
Jolene|Dolly Parton
Ring of Fire|Johnny Cash
Comme d'habitude|Claude François
Cette année-là|Claude François
Le Téléphone pleure|Claude François
Le Sud|Nino Ferrer
Les Cornichons|Nino Ferrer
La Bohème|Charles Aznavour
Emmenez-moi|Charles Aznavour
Non, je ne regrette rien|Édith Piaf
La Vie en rose|Édith Piaf
L'Hymne à l'amour|Édith Piaf
Milord|Édith Piaf
Poupée de cire, poupée de son|France Gall
Laisse tomber les filles|France Gall
Tous les garçons et les filles|Françoise Hardy
Comment te dire adieu|Françoise Hardy
Le Poinçonneur des Lilas|Serge Gainsbourg
La Javanaise|Serge Gainsbourg
Bonnie and Clyde|Serge Gainsbourg
L'Été indien|Joe Dassin
Siffler sur la colline|Joe Dassin
Salut les amoureux|Joe Dassin
Retiens la nuit|Johnny Hallyday
Que je t'aime|Johnny Hallyday
Da dou ron ron|Johnny Hallyday
Paroles, paroles|Dalida
Gigi l'amoroso|Dalida
Laissez-moi danser|Dalida
Il venait d'avoir 18 ans|Dalida
Les Feuilles mortes|Yves Montand
Le Métèque|Georges Moustaki
J'ai encore rêvé d'elle|Il était une fois
Il est cinq heures, Paris s'éveille|Jacques Dutronc
Et moi, et moi, et moi|Jacques Dutronc
Aline|Christophe
Les Mots bleus|Christophe
Capri c'est fini|Hervé Vilard
Message personnel|Françoise Hardy
Mon vieux|Daniel Guichard
Le Lundi au soleil|Claude François
Les Démons de minuit|Images
Nathalie|Gilbert Bécaud
Et maintenant|Gilbert Bécaud
La Montagne|Jean Ferrat
Les Copains d'abord|Georges Brassens
La Mauvaise Réputation|Georges Brassens
`)},
{id:"80", name:"Années 80", kind:"song", items:L(`
Take On Me|a-ha
Thriller|Michael Jackson
Girls Just Want to Have Fun|Cyndi Lauper
Sweet Dreams (Are Made of This)|Eurythmics
Like a Virgin|Madonna
Livin' on a Prayer|Bon Jovi
Don't You (Forget About Me)|Simple Minds
Eye of the Tiger|Survivor
Footloose|Kenny Loggins
Never Gonna Give You Up|Rick Astley
Wake Me Up Before You Go-Go|Wham!
Another One Bites the Dust|Queen
Tainted Love|Soft Cell
The Final Countdown|Europe
Ella, elle l'a|France Gall
Les démons de minuit|Images
Femme libérée|Cookie Dingler
L'Aziza|Daniel Balavoine
Marcia Baïla|Les Rita Mitsouko
Joe le taxi|Vanessa Paradis
Words|F.R. David
Jump|Van Halen
Every Breath You Take|The Police
Smalltown Boy|Bronski Beat
Voyage, voyage|Desireless
Toute première fois|Jeanne Mas
La Isla Bonita|Madonna
Careless Whisper|George Michael
Total Eclipse of the Heart|Bonnie Tyler
Don't Stop Believin'|Journey
Purple Rain|Prince
Karma Chameleon|Culture Club
Relax|Frankie Goes To Hollywood
Enola Gay|Orchestral Manoeuvres In The Dark
Just Can't Get Enough|Depeche Mode
Self Control|Laura Branigan
Flashdance... What a Feeling|Irene Cara
Call Me|Blondie
Under Pressure|Queen
Let's Dance|David Bowie
Pour le plaisir|Herbert Léonard
Ville de lumière|Gold
Nuit de folie|Début De Soirée
Partenaire particulier|Partenaire Particulier
Cendrillon|Téléphone
L'aventurier|Indochine
Quand la musique est bonne|Jean-Jacques Goldman
Macumba|Jean-Pierre Mader
Il tape sur des bambous|Philippe Lavil
Bamboléo|Gipsy Kings
With or Without You|U2
Bad|Michael Jackson
Like a Prayer|Madonna
Everybody Wants to Rule the World|Tears for Fears
Shout|Tears for Fears
Don't You Want Me|The Human League
Sweet Child O' Mine|Guns N' Roses
Here I Go Again|Whitesnake
Pour Some Sugar on Me|Def Leppard
Rosanna|Toto
Hungry Like the Wolf|Duran Duran
True|Spandau Ballet
Time After Time|Cyndi Lauper
I Wanna Dance with Somebody (Who Loves Me)|Whitney Houston
Faith|George Michael
Club Tropicana|Wham!
Kids in America|Kim Wilde
99 Luftballons|Nena
Major Tom (Völlig losgelöst)|Peter Schilling
Rock Me Amadeus|Falco
Big in Japan|Alphaville
Maniac|Michael Sembello
Walk Like an Egyptian|The Bangles
Heaven Is a Place on Earth|Belinda Carlisle
Running Up That Hill (A Deal with God)|Kate Bush
Down Under|Men At Work
Mickey|Toni Basil
Video Killed the Radio Star|The Buggles
It's a Sin|Pet Shop Boys
Blue Monday|New Order
Love Shack|The B-52's
Back in Black|AC/DC
I Just Called to Say I Love You|Stevie Wonder
Hello|Lionel Richie
Never Tear Us Apart|INXS
Encore et encore|Francis Cabrel
Ouragan|Stéphanie de Monaco
Mise au point|Jakie Quartz
Les bêtises|Sabine Paturel
Comment ça va|The Shorts
On va s'aimer|Gilbert Montagné
Vacances j'oublie tout|Elegance
Banana Split|Lio
Hélène|Roch Voisine
Pump Up the Jam|Technotronic
Ride on Time|Black Box
Wonderful Life|Black
Mon mec à moi|Patricia Kaas
Sledgehammer|Peter Gabriel
Take My Breath Away|Berlin
The Power of Love|Huey Lewis & The News
Dancing in the Dark|Bruce Springsteen
Summer of '69|Bryan Adams
In the Air Tonight|Phil Collins
Uptown Girl|Billy Joel
`)},
{id:"90", name:"Années 90", kind:"song", items:L(`
Wannabe|Spice Girls
...Baby One More Time|Britney Spears
Smells Like Teen Spirit|Nirvana
I Want It That Way|Backstreet Boys
Blue (Da Ba Dee)|Eiffel 65
Rhythm Is a Dancer|SNAP!
What Is Love|Haddaway
Barbie Girl|Aqua
Mambo No. 5 (a Little Bit of...)|Lou Bega
Californication|Red Hot Chili Peppers
Wonderwall|Oasis
Saturday Night|Whigfield
Gonna Make You Sweat (Everybody Dance Now)|C+C Music Factory
Mr. Vain|Culture Beat
The Rhythm of the Night|Corona
Be My Lover|La Bouche
No Limit|2 Unlimited
Coco Jamboo|Mr. President
Tubthumping|Chumbawamba
Zombie|The Cranberries
Losing My Religion|R.E.M.
Torn|Natalie Imbruglia
Kiss from a Rose|Seal
Genie in a Bottle|Christina Aguilera
Ironic|Alanis Morissette
Bitter Sweet Symphony|The Verve
Livin' la Vida Loca|Ricky Martin
Believe|Cher
Ray of Light|Madonna
MMMBop|Hanson
All That She Wants|Ace of Base
Sing Hallelujah!|Dr. Alban
Children|Robert Miles
Sandstorm|Darude
Show Me Love|Robin S
Music Sounds Better with You|Stardust
Around the World|Daft Punk
Pour que tu m'aimes encore|Céline Dion
Aïcha|Khaled
La tribu de Dana|Manau
Tomber la chemise|Zebda
Belle|Garou
Désenchantée|Mylène Farmer
Tu m'oublieras|Larusso
Ice Ice Baby|Vanilla Ice
U Can't Touch This|MC Hammer
Two Princes|Spin Doctors
Don't Speak|No Doubt
Lemon Tree|Fools Garden
Wind of Change|Scorpions
Vogue|Madonna
Black or White|Michael Jackson
Back for Good|Take That
Angels|Robbie Williams
Song 2|Blur
Creep|Radiohead
Enter Sandman|Metallica
November Rain|Guns N' Roses
I'll Be There for You|The Rembrandts
Cotton Eye Joe|Rednex
Scatman (ski-ba-bop-ba-dop-bop)|Scatman John
Boom, Boom, Boom, Boom!!|Vengaboys
Better Off Alone|Alice Deejay
Insomnia|Faithless
Born Slippy .NUXX|Underworld
Firestarter|The Prodigy
Missing|Everything But The Girl
Another Night|Real McCoy
What's Up?|4 Non Blondes
Truly Madly Deeply|Savage Garden
Smooth|Santana
Free|Ultra Naté
Everybody's Free (To Feel Good)|Rozalla
Ecuador|Sash!
9 PM (Till I Come)|ATB
L'amour toujours|Gigi D'Agostino
Un homme heureux|William Sheller
Savoir aimer|Florent Pagny
Au nom de la rose|Moos
Juste quelqu'un de bien|Enzo Enzo
Je t'aime|Lara Fabian
Partir un jour|2Be3
Dieu m'a donné la foi|Ophélie Winter
Common People|Pulp
Iris|Goo Goo Dolls
Semi-Charmed Life|Third Eye Blind
Kiss Me|Sixpence None The Richer
Self Esteem|The Offspring
Basket Case|Green Day
Freestyler|Bomfunk MC's
Samba de Janeiro|Bellini
Feel It|The Tamperer
One of Us|Joan Osborne
Jump|Kris Kross
Fantasy|Mariah Carey
Stay (I Missed You)|Lisa Loeb
Teardrop|Massive Attack
Glory Box|Portishead
Sing It Back|Moloko
`)},
{id:"2000", name:"2000-2010", kind:"song", items:L(`
Hey Ya!|Outkast
Mr. Brightside|The Killers
Seven Nation Army|The White Stripes
Poker Face|Lady Gaga
Hips Don't Lie|Shakira
Dragostea Din Tei|O-Zone
I Gotta Feeling|Black Eyed Peas
Aserejé|Las Ketchup
Bring Me to Life|Evanescence
Bye Bye Bye|NSYNC
Toxic|Britney Spears
Crazy|Gnarls Barkley
Since U Been Gone|Kelly Clarkson
Complicated|Avril Lavigne
Chasing Cars|Snow Patrol
Feel Good Inc.|Gorillaz
Rehab|Amy Winehouse
Hung Up|Madonna
Can't Get You out of My Head|Kylie Minogue
Numb|Linkin Park
Boulevard of Broken Dreams|Green Day
Viva La Vida|Coldplay
Hey There Delilah|Plain White T's
Rock DJ|Robbie Williams
Murder On The Dancefloor|Sophie Ellis-Bextor
Call on Me|Eric Prydz
Lady (Hear Me Tonight)|Modjo
One More Time|Daft Punk
When Love Takes Over|David Guetta
Hot N Cold|Katy Perry
Bleeding Love|Leona Lewis
Apologize|OneRepublic
Maneater|Nelly Furtado
Fireflies|Owl City
Use Somebody|Kings of Leon
Mercy|Duffy
Bad Day|Daniel Powter
You're Beautiful|James Blunt
Le vent nous portera|Noir Désir
Sous le vent|Garou
J'en rêve encore|Gérald De Palmas
Tu es foutu|In-Grid
Coup de boule|La Plage
Relax, Take It Easy|MIKA
L'envie d'aimer|Daniel Lévi
Ça m'énerve|Helmut Fritz
Moi... Lolita|Alizée
Respire|Mickey 3D
Ces soirées-là|Yannick
Tout le bonheur du monde|Sinsemilia
Oops!...I Did It Again|Britney Spears
It's My Life|Bon Jovi
Whenever, Wherever|Shakira
Beautiful Day|U2
In the End|Linkin Park
Chop Suey!|System Of A Down
How You Remind Me|Nickelback
Take Me Out|Franz Ferdinand
Last Nite|The Strokes
Valerie|Amy Winehouse
Clocks|Coldplay
Don't Stop The Music|Rihanna
Just Dance|Lady Gaga
Hey, Soul Sister|Train
I'm Yours|Jason Mraz
Love Story|Taylor Swift
Hollaback Girl|Gwen Stefani
Don't Cha|The Pussycat Dolls
Halo|Beyoncé
SexyBack|Justin Timberlake
Kids|MGMT
Paper Planes|M.I.A.
D.A.N.C.E.|Justice
Satisfaction|Benny Benassi
Infinity 2008|Guru Josh Project
Stereo Love|Edward Maya
Gasolina|Daddy Yankee
La Camisa Negra|Juanes
Obsesión|Aventura
Unwritten|Natasha Bedingfield
Starlight|Muse
Smile|Lily Allen
Chasing Pavements|Adele
Ruby|Kaiser Chiefs
I Bet You Look Good on the Dancefloor|Arctic Monkeys
Tu trouveras|Natasha St-Pier
La lettre|Renan Luce
Comme des enfants|Cœur de pirate
Hey oh|Tragédie
Fous ta cagoule|Fatal Bazooka
Caravane|Raphaël
Manhattan-Kaboul|Renaud
Si seulement je pouvais lui manquer|Calogero
C'est une belle journée|Mylène Farmer
Mon cœur, mon amour|Anaïs
This Love|Maroon 5
Where Is The Love?|Black Eyed Peas
Beautiful|Christina Aguilera
Love Generation|Bob Sinclar
Put Your Hands Up for Detroit|Fedde Le Grand
Lola's Theme|Shapeshifters
`)},
{id:"2010", name:"2010-2020", kind:"song", items:L(`
Someone Like You|Adele
Get Lucky|Daft Punk
Royals|Lorde
Somebody That I Used to Know|Gotye
Call Me Maybe|Carly Rae Jepsen
Party Rock Anthem|LMFAO
Moves Like Jagger|Maroon 5
Titanium|David Guetta
Counting Stars|OneRepublic
Radioactive|Imagine Dragons
Let Her Go|Passenger
All of Me|John Legend
Thinking out Loud|Ed Sheeran
Blank Space|Taylor Swift
Sorry|Justin Bieber
Lean On|Major Lazer
Chandelier|Sia
Can't Hold Us|Macklemore & Ryan Lewis
Wrecking Ball|Miley Cyrus
Firework|Katy Perry
Rather Be|Clean Bandit
Shut Up and Dance|WALK THE MOON
Pompeii|Bastille
Dance Monkey|Tones And I
Old Town Road|Lil Nas X
Señorita|Shawn Mendes
Havana|Camila Cabello
Stressed Out|Twenty One Pilots
Riptide|Vance Joy
Timber|Pitbull
Prayer in C|Lilly Wood and The Prick
Lonely Boy|The Black Keys
Pumped Up Kicks|Foster The People
Formidable|Stromae
Tout oublier|Angèle
Tourner dans le vide|Indila
Color Gitano|Kendji Girac
On écrit sur les murs|Kids United
Christine|Christine and the Queens
Avenir|Louane
Il est où le bonheur|Christophe Maé
Faded|Alan Walker
Animals|Martin Garrix
Turn Down for What|DJ Snake
Cheerleader|OMI
Don't Start Now|Dua Lipa
Sweet but Psycho|Ava Max
Someone You Loved|Lewis Capaldi
Rude|MAGIC!
Price Tag|Jessie J
Set Fire to the Rain|Adele
Grenade|Bruno Mars
Levels|Avicii
Clarity|Zedd
Summer|Calvin Harris
We Found Love|Rihanna
Love Me Like You Do|Ellie Goulding
Starboy|The Weeknd
Happier|Marshmello
Closer|The Chainsmokers
Take Me to Church|Hozier
Budapest|George Ezra
Ho Hey|The Lumineers
Little Talks|Of Monsters and Men
Home|Edward Sharpe & The Magnetic Zeros
We Are Young|fun.
Safe and Sound|Capital Cities
Midnight City|M83
Do I Wanna Know?|Arctic Monkeys
Feel It Still|Portugal. The Man
Mi Gente|J Balvin
Taki Taki|DJ Snake
Chantaje|Shakira
Sign of the Times|Harry Styles
Attention|Charlie Puth
Cake By The Ocean|DNCE
Waves|Mr. Probz
Are You With Me|Lost Frequencies
Stolen Dance|Milky Chance
Don't You Worry Child|Swedish House Mafia
J'ai cherché|Amir
La grenade|Clara Luciani
Le sens de la vie|Tal
Lost on You|LP
Habits (Stay High)|Tove Lo
Lush Life|Zara Larsson
Problem|Ariana Grande
On The Floor|Jennifer Lopez
Mr. Saxobeat|Alexandra Stan
TiK ToK|Kesha
Hall of Fame|The Script
Love Me Again|John Newman
Latch|Disclosure
Stay With Me|Sam Smith
`)},
{id:"2020", name:"Après 2020", kind:"song", items:L(`
Blinding Lights|The Weeknd
Levitating|Dua Lipa
drivers license|Olivia Rodrigo
Bad Habits|Ed Sheeran
As It Was|Harry Styles
Flowers|Miley Cyrus
Anti-Hero|Taylor Swift
STAY|The Kid LAROI
Heat Waves|Glass Animals
Calm Down|Rema
Unholy|Sam Smith
Espresso|Sabrina Carpenter
Beggin'|Måneskin
Water|Tyla
Paint The Town Red|Doja Cat
Easy On Me|Adele
MONTERO (Call Me By Your Name)|Lil Nas X
Peaches|Justin Bieber
Dynamite|BTS
positions|Ariana Grande
Mood|24kGoldn
Golden Hour|JVKE
Tattoo|Loreen
Lose Control|Teddy Swims
Beautiful Things|Benson Boone
greedy|Tate McRae
Too Sweet|Hozier
BIRDS OF A FEATHER|Billie Eilish
APT.|ROSÉ
Die With A Smile|Lady Gaga
Good Luck, Babe!|Chappell Roan
Messy|Lola Young
Daylight|David Kushner
I Ain't Worried|OneRepublic
Miracle|Calvin Harris
Last Night|Morgan Wallen
Voilà|Barbara Pravi
Mon amour|Slimane
Santé|Stromae
Petit génie|Jungeli
La symphonie des éclairs|Zaho de Sagazan
Tití Me Preguntó|Bad Bunny
Quevedo: Bzrp Music Sessions, Vol. 52|Bizarrap
TQG|KAROL G
Seven|Jung Kook
Cupid|FIFTY FIFTY
Cold Heart|Elton John
The Business|Tiësto
Where Are You Now|Lost Frequencies
Head & Heart|Joel Corry
Padam Padam|Kylie Minogue
A Bar Song (Tipsy)|Shaboozey
Save Your Tears|The Weeknd
good 4 u|Olivia Rodrigo
Houdini|Dua Lipa
Shivers|Ed Sheeran
Watermelon Sugar|Harry Styles
Kiss Me More|Doja Cat
INDUSTRY BABY|Lil Nas X
Butter|BTS
Cruel Summer|Taylor Swift
Enemy|Imagine Dragons
abcdefu|GAYLE
Bad Habit|Steve Lacy
About Damn Time|Lizzo
Escapism.|RAYE
Please Please Please|Sabrina Carpenter
Million Dollar Baby|Tommy Richman
Stargazing|Myles Smith
I Had Some Help|Post Malone
TEXAS HOLD 'EM|Beyoncé
Last Last|Burna Boy
Rush|Ayra Starr
love nwantiti (ah ah ah)|CKay
DESPECHÁ|ROSALÍA
Ella Baila Sola|Eslabon Armado
Rain On Me|Lady Gaga
Astronaut In The Ocean|Masked Wolf
Glimpse of Us|Joji
Until I Found You|Stephen Sanchez
Like Crazy|Jimin
Super Shy|NewJeans
Pink Venom|BLACKPINK
Bruxelles je t'aime|Angèle
Maman|Louane
Dégaine|Aya Nakamura
Le dernier jour du disco|Juliette Armanet
I'm Good (Blue)|David Guetta
Ordinary|Alex Warren
Golden|HUNTR/X
The Emptiness Machine|Linkin Park
Columbia|Quevedo
La Bachata|Manuel Turizo
HAWÁI|Maluma
Tacones Rojos|Sebastián Yatra
Good Days|SZA
UNAVAILABLE|Davido
Prada|cassö
Pepas|Farruko
Lil Boo Thang|Paul Russell
Pedro|Jaxomy
Gata Only|FloyyMenor
Mwaki|Zerb
`)},
{id:"pop", name:"Pop", kind:"song", items:L(`
Like a Prayer|Madonna
Vogue|Madonna
Material Girl|Madonna
Hung Up|Madonna
Toxic|Britney Spears
...Baby One More Time|Britney Spears
Oops!... I Did It Again|Britney Spears
Wannabe|Spice Girls
Spice Up Your Life|Spice Girls
I Want It That Way|Backstreet Boys
Everybody (Backstreet's Back)|Backstreet Boys
Bye Bye Bye|*NSYNC
Can't Get You Out of My Head|Kylie Minogue
Spinning Around|Kylie Minogue
Bad Romance|Lady Gaga
Poker Face|Lady Gaga
Just Dance|Lady Gaga
Shallow|Lady Gaga
Abracadabra|Lady Gaga
Roar|Katy Perry
Firework|Katy Perry
I Kissed a Girl|Katy Perry
Teenage Dream|Katy Perry
Shake It Off|Taylor Swift
Blank Space|Taylor Swift
Love Story|Taylor Swift
Anti-Hero|Taylor Swift
Cruel Summer|Taylor Swift
Bad Guy|Billie Eilish
Birds of a Feather|Billie Eilish
Levitating|Dua Lipa
Don't Start Now|Dua Lipa
New Rules|Dua Lipa
Houdini|Dua Lipa
As It Was|Harry Styles
Watermelon Sugar|Harry Styles
What Makes You Beautiful|One Direction
Story of My Life|One Direction
Sorry|Justin Bieber
Baby|Justin Bieber
Love Yourself|Justin Bieber
Thinking Out Loud|Ed Sheeran
Perfect|Ed Sheeran
Bad Habits|Ed Sheeran
Photograph|Ed Sheeran
Someone Like You|Adele
Hello|Adele
Easy on Me|Adele
Diamonds|Rihanna
We Found Love|Rihanna
Blinding Lights|The Weeknd
Save Your Tears|The Weeknd
Flowers|Miley Cyrus
Wrecking Ball|Miley Cyrus
Party in the U.S.A.|Miley Cyrus
Since U Been Gone|Kelly Clarkson
Complicated|Avril Lavigne
Girlfriend|Avril Lavigne
Hips Don't Lie|Shakira
Whenever, Wherever|Shakira
Waka Waka (This Time for Africa)|Shakira
Call Me Maybe|Carly Rae Jepsen
Price Tag|Jessie J
Grenade|Bruno Mars
Just the Way You Are|Bruno Mars
When I Was Your Man|Bruno Mars
Locked Out of Heaven|Bruno Mars
Die With a Smile|Lady Gaga & Bruno Mars
APT.|ROSÉ & Bruno Mars
Espresso|Sabrina Carpenter
Please Please Please|Sabrina Carpenter
Drivers License|Olivia Rodrigo
Good 4 U|Olivia Rodrigo
Señorita|Shawn Mendes & Camila Cabello
Havana|Camila Cabello
Treat You Better|Shawn Mendes
Counting Stars|OneRepublic
Viva la Vida|Coldplay
Paradise|Coldplay
A Sky Full of Stars|Coldplay
Yellow|Coldplay
Fix You|Coldplay
Clocks|Coldplay
Believer|Imagine Dragons
Thunder|Imagine Dragons
Pompeii|Bastille
Riptide|Vance Joy
Somewhere Only We Know|Keane
Chasing Cars|Snow Patrol
Torn|Natalie Imbruglia
Barbie Girl|Aqua
Genie in a Bottle|Christina Aguilera
Beautiful|Christina Aguilera
Careless Whisper|George Michael
Faith|George Michael
Freedom! '90|George Michael
I Wanna Dance with Somebody (Who Loves Me)|Whitney Houston
Black or White|Michael Jackson
Smooth Operator|Sade
Tainted Love|Soft Cell
Don't You Want Me|The Human League
Everybody Wants to Rule the World|Tears for Fears
Just Can't Get Enough|Depeche Mode
Enjoy the Silence|Depeche Mode
Blue (Da Ba Dee)|Eiffel 65
Mambo No. 5|Lou Bega
Livin' la Vida Loca|Ricky Martin
Angels|Robbie Williams
Feel|Robbie Williams
Rock DJ|Robbie Williams
Back for Good|Take That
Patience|Take That
Murder on the Dancefloor|Sophie Ellis-Bextor
About Damn Time|Lizzo
Dance Monkey|Tones and I
Cheap Thrills|Sia
Chandelier|Sia
Rather Be|Clean Bandit
Stay With Me|Sam Smith
Unholy|Sam Smith
Greedy|Tate McRae
Lose Control|Teddy Swims
Beautiful Things|Benson Boone
Golden|HUNTR/X
Dynamite|BTS
Butter|BTS
How You Like That|BLACKPINK
`)},
{id:"rock", name:"Rock", kind:"song", items:L(`
Smells Like Teen Spirit|Nirvana
Come as You Are|Nirvana
Seven Nation Army|The White Stripes
Back in Black|AC/DC
Highway to Hell|AC/DC
Thunderstruck|AC/DC
You Shook Me All Night Long|AC/DC
Sweet Child O' Mine|Guns N' Roses
Welcome to the Jungle|Guns N' Roses
November Rain|Guns N' Roses
Paradise City|Guns N' Roses
Livin' on a Prayer|Bon Jovi
It's My Life|Bon Jovi
Enter Sandman|Metallica
Nothing Else Matters|Metallica
Master of Puppets|Metallica
The Final Countdown|Europe
Jump|Van Halen
Pour Some Sugar on Me|Def Leppard
Rock You Like a Hurricane|Scorpions
Wind of Change|Scorpions
Still Loving You|Scorpions
Here I Go Again|Whitesnake
I Love Rock 'n' Roll|Joan Jett & the Blackhearts
We're Not Gonna Take It|Twisted Sister
Bring Me to Life|Evanescence
In the End|Linkin Park
Numb|Linkin Park
Chop Suey!|System of a Down
Toxicity|System of a Down
Killing in the Name|Rage Against the Machine
Bulls on Parade|Rage Against the Machine
Californication|Red Hot Chili Peppers
Under the Bridge|Red Hot Chili Peppers
Can't Stop|Red Hot Chili Peppers
Otherside|Red Hot Chili Peppers
Wonderwall|Oasis
Don't Look Back in Anger|Oasis
Champagne Supernova|Oasis
Song 2|Blur
Parklife|Blur
Creep|Radiohead
Karma Police|Radiohead
Zombie|The Cranberries
Linger|The Cranberries
Basket Case|Green Day
Boulevard of Broken Dreams|Green Day
American Idiot|Green Day
All the Small Things|blink-182
Mr. Brightside|The Killers
Somebody Told Me|The Killers
Use Somebody|Kings of Leon
Sex on Fire|Kings of Leon
Take Me Out|Franz Ferdinand
Do I Wanna Know?|Arctic Monkeys
I Bet You Look Good on the Dancefloor|Arctic Monkeys
Supermassive Black Hole|Muse
Uprising|Muse
Plug In Baby|Muse
Everlong|Foo Fighters
The Pretender|Foo Fighters
Learn to Fly|Foo Fighters
Best of You|Foo Fighters
Black Hole Sun|Soundgarden
Alive|Pearl Jam
Losing My Religion|R.E.M.
Bitter Sweet Symphony|The Verve
Beautiful Day|U2
With or Without You|U2
Sunday Bloody Sunday|U2
One|U2
Should I Stay or Should I Go|The Clash
London Calling|The Clash
Another One Bites the Dust|Queen
Under Pressure|Queen
Born in the U.S.A.|Bruce Springsteen
Born to Run|Bruce Springsteen
Stairway to Heaven|Led Zeppelin
Whole Lotta Love|Led Zeppelin
Immigrant Song|Led Zeppelin
Kashmir|Led Zeppelin
Smoke on the Water|Deep Purple
Paranoid|Black Sabbath
Iron Man|Black Sabbath
Sweet Home Alabama|Lynyrd Skynyrd
Free Bird|Lynyrd Skynyrd
Purple Haze|Jimi Hendrix
All Along the Watchtower|Jimi Hendrix
Fortunate Son|Creedence Clearwater Revival
Comfortably Numb|Pink Floyd
Dream On|Aerosmith
Walk This Way|Aerosmith
I Don't Want to Miss a Thing|Aerosmith
More Than a Feeling|Boston
Don't Stop Believin'|Journey
Ace of Spades|Motörhead
The Number of the Beast|Iron Maiden
Run to the Hills|Iron Maiden
Crazy Train|Ozzy Osbourne
Lonely Boy|The Black Keys
Last Nite|The Strokes
Reptilia|The Strokes
No One Knows|Queens of the Stone Age
L'Aventurier|Indochine
J'ai demandé à la lune|Indochine
Le vent nous portera|Noir Désir
Aux sombres héros de l'amer|Noir Désir
Un autre monde|Téléphone
Ça (c'est vraiment toi)|Téléphone
New York avec toi|Téléphone
Cendrillon|Téléphone
J't'emmène au vent|Louise Attaque
Antisocial|Trust
`)},
{id:"films", name:"Musiques de films", kind:"song", items:L(`
My Heart Will Go On|Céline Dion|Titanic
Gonna Fly Now|Bill Conti|Rocky
Main Title|John Williams|Star Wars|Star Wars Main Title John Williams
He's a Pirate|Klaus Badelt|Pirates des Caraïbes
Hedwig's Theme|John Williams|Harry Potter
Time|Hans Zimmer|Inception
Ghostbusters|Ray Parker Jr.|SOS Fantômes
(I've Had) The Time of My Life|Bill Medley|Dirty Dancing
Stayin' Alive|Bee Gees|La Fièvre du samedi soir
I Will Always Love You|Whitney Houston|Bodyguard
Mission: Impossible Theme|Lalo Schifrin|Mission impossible
James Bond Theme|Monty Norman|James Bond
Theme From Jurassic Park|John Williams|Jurassic Park
Back to the Future|Alan Silvestri|Retour vers le futur
Comptine d'un autre été, l'après-midi|Yann Tiersen|Le Fabuleux Destin d'Amélie Poulain
The Good, the Bad and the Ugly|Ennio Morricone|Le Bon, la Brute et le Truand
Lose Yourself|Eminem|8 Mile
Shallow|Lady Gaga|A Star Is Born
Skyfall|Adele|Skyfall (James Bond)
Oh, Pretty Woman|Roy Orbison|Pretty Woman
Misirlou|Dick Dale|Pulp Fiction
The Pink Panther Theme|Henry Mancini|La Panthère rose
Axel F|Harold Faltermeyer|Le Flic de Beverly Hills
Chariots of Fire|Vangelis|Les Chariots de feu
Vois sur ton chemin|Les Petits Chanteurs de Saint-Marc|Les Choristes
Jaws|John Williams|Les Dents de la mer|Jaws main title John Williams
The Imperial March|John Williams|Star Wars (La Marche impériale)
Concerning Hobbits|Howard Shore|Le Seigneur des anneaux
Now We Are Free|Hans Zimmer|Gladiator
Raiders March|John Williams|Indiana Jones
Flying|John Williams|E.T. l'extra-terrestre|Flying theme E.T. John Williams
Superman March|John Williams|Superman
Love Theme from The Godfather|Nino Rota|Le Parrain|Godfather love theme Nino Rota
Tubular Bells|Mike Oldfield|L'Exorciste
Halloween Theme|John Carpenter|Halloween
Danger Zone|Kenny Loggins|Top Gun
(Everything I Do) I Do It for You|Bryan Adams|Robin des Bois, prince des voleurs
Unchained Melody|The Righteous Brothers|Ghost
Men in Black|Will Smith|Men in Black
Mrs. Robinson|Simon & Garfunkel|Le Lauréat
Born to Be Wild|Steppenwolf|Easy Rider
Dreams Are My Reality|Richard Sanderson|La Boum
Chi Mai|Ennio Morricone|Le Professionnel
Man with a Harmonica|Ennio Morricone|Il était une fois dans l'Ouest
Cornfield Chase|Hans Zimmer|Interstellar
The Avengers|Alan Silvestri|Avengers
Married Life|Michael Giacchino|Là-haut
City of Stars|Ryan Gosling|La La Land
See You Again|Wiz Khalifa|Fast & Furious 7
Lux Aeterna|Clint Mansell|Requiem for a Dream
The Entertainer|Scott Joplin|L'Arnaque
Un homme et une femme|Francis Lai|Un homme et une femme|Un homme et une femme Francis Lai
Can You Feel the Love Tonight|Elton John|Le Roi lion
Theme from Shaft|Isaac Hayes|Shaft
Stuck in the Middle with You|Stealers Wheel|Reservoir Dogs
Bang Bang (My Baby Shot Me Down)|Nancy Sinatra|Kill Bill
Raindrops Keep Fallin' on My Head|B.J. Thomas|Butch Cassidy et le Kid
Moon River|Audrey Hepburn|Diamants sur canapé
Singin' in the Rain|Gene Kelly|Chantons sous la pluie
Over the Rainbow|Judy Garland|Le Magicien d'Oz
As Time Goes By|Dooley Wilson|Casablanca
I Don't Want to Miss a Thing|Aerosmith|Armageddon
Up Where We Belong|Joe Cocker|Officier et Gentleman
Nothing's Gonna Stop Us Now|Starship|Mannequin
St. Elmo's Fire (Man in Motion)|John Parr|St. Elmo's Fire
Goldfinger|Shirley Bassey|Goldfinger (James Bond)
Live and Let Die|Paul McCartney|Vivre et laisser mourir (James Bond)
GoldenEye|Tina Turner|GoldenEye (James Bond)
No Time To Die|Billie Eilish|Mourir peut attendre (James Bond)
I'm Just Ken|Ryan Gosling|Barbie
This Is Me|Keala Settle|The Greatest Showman
Gabriel's Oboe|Ennio Morricone|Mission
Cinema Paradiso|Ennio Morricone|Cinema Paradiso
Les parapluies de Cherbourg|Michel Legrand|Les Parapluies de Cherbourg
Thème de Camille|Georges Delerue|Le Mépris
Fly|Ludovico Einaudi|Intouchables
Theme From Schindler's List|John Williams|La Liste de Schindler
Hold My Hand|Lady Gaga|Top Gun : Maverick
For the Love of a Princess|James Horner|Braveheart
The Batman Theme|Danny Elfman|Batman
Forrest Gump Suite|Alan Silvestri|Forrest Gump
You're the One That I Want|John Travolta|Grease
Fame|Irene Cara|Fame
Wild Wild West|Will Smith|Wild Wild West
Conquest of Paradise|Vangelis|1492 : Christophe Colomb
Zorba|Mikis Theodorakis|Zorba le Grec
Lara's Theme|Maurice Jarre|Le Docteur Jivago
Also sprach Zarathustra|Richard Strauss|2001 : L'Odyssée de l'espace
Ride of the Valkyries|Richard Wagner|Apocalypse Now
Where Is My Mind?|Pixies|Fight Club
Holding Out for a Hero|Bonnie Tyler|Footloose
Old Time Rock & Roll|Bob Seger|Risky Business
Jump in the Line|Harry Belafonte|Beetlejuice
Bad to the Bone|George Thorogood & The Destroyers|Terminator 2
Hooked on a Feeling|Blue Swede|Les Gardiens de la Galaxie
The John Dunbar Theme|John Barry|Danse avec les loups
Le grand blond avec une chaussure noire|Vladimir Cosma|Le Grand Blond avec une chaussure noire
Les aventures de Rabbi Jacob|Vladimir Cosma|Les Aventures de Rabbi Jacob
Your Eyes|Cook da Books|La Boum 2
`)},
{id:"repliques", name:"Répliques de films (VF)", kind:"quote", items:L(`
Non, je suis ton père.|Star Wars : L'Empire contre-attaque (1980)|vf|UQVV-IW2Vsc|0
Houston, nous avons un problème.|Apollo 13 (1995)|vf
Vous ne passerez pas !|Le Seigneur des anneaux : La Communauté de l'anneau (2001)|vf
Je vais lui faire une offre qu'il ne pourra pas refuser.|Le Parrain (1972)|vf
Je reviendrai.|Terminator (1984)|vf
Je m'appelle Bond. James Bond.|James Bond 007 contre Dr. No (1962)|vf
Atmosphère, atmosphère… Est-ce que j'ai une gueule d'atmosphère ?|Hôtel du Nord (1938)|vf|KYic1U1a6yw|0
Les cons, ça ose tout. C'est même à ça qu'on les reconnaît.|Les Tontons flingueurs (1963)|vf|HmI6co3ensE|0
Faut reconnaître, c'est du brutal !|Les Tontons flingueurs (1963)|vf|WJYmC5FQ06A|0
C'est à moi que tu parles ?|Taxi Driver (1976)|vf
Il s'appelle Juste Leblanc.|Le Dîner de cons (1998)|vf|S8qLfJpciWI|0
Okayyyy !|Les Visiteurs (1993)|vf|L48rDuvgYKk|0
Merci la gueuse. Tu es un laideron mais tu es bien bonne.|Les Visiteurs (1993)|vf|cGMl7YmaQhc|0
Barrez-vous, cons de mimes !|La Cité de la peur (1994)|vf|YLaATzHHdIs|0
Comment est votre blanquette ?|OSS 117 : Le Caire, nid d'espions (2006)|vf|4fsfvQkMV9Q|0
J'aime me beurrer la biscotte.|OSS 117 : Le Caire, nid d'espions (2006)|vf|DDJdkJ6-RQg|0
Vous savez, moi je ne crois pas qu'il y ait de bonne ou de mauvaise situation.|Astérix & Obélix : Mission Cléopâtre (2002)|vf|FjvMvLoKvE0|0
C'est c'la, oui…|Le père Noël est une ordure (1982)|vf|dyV_lCw-v4E|0
C'est fin, c'est très fin, ça se mange sans faim.|Le père Noël est une ordure (1982)|vf|gnazrMKLTdU|0
Maman disait toujours : la vie, c'est comme une boîte de chocolats, on ne sait jamais sur quoi on va tomber.|Forrest Gump (1994)|vf
Je suis le roi du monde !|Titanic (1997)|vf|RxzM-vKpyVo|0
E.T. téléphone maison.|E.T. l'extra-terrestre (1982)|vf
Nom de Zeus !|Retour vers le futur (1985)|vf
Sur un malentendu, ça peut marcher.|Les Bronzés font du ski (1979)|vf|DWvSJ0LnMdE|0
Jusqu'ici tout va bien…|La Haine (1995)|vf|FKqUTBNuyWg|0
Il n'y a pas de cuillère.|Matrix (1999)|vf
Vers l'infini et au-delà !|Toy Story (1995)|vf
Ah ben maintenant elle va marcher beaucoup moins bien, forcément !|Le Corniaud (1965)|vf|FNVQg0DBLwo|0
Il n'y a pas d'hélice, hélas ! — C'est là qu'est l'os.|La Grande Vadrouille (1966)|vf|lLV_zZr3spw|0
T'as d'beaux yeux, tu sais.|Le Quai des brumes (1938)
Bizarre, vous avez dit bizarre ? Comme c'est bizarre.|Drôle de drame (1937)
Qu'est-ce que j'peux faire ? J'sais pas quoi faire…|Pierrot le Fou (1965)
Il est l'or, monseignor ! L'or de se réveiller.|La Folie des grandeurs (1971)|vf|zhCXC0hbc9c|0
Salomon, vous êtes juif ?!|Les Aventures de Rabbi Jacob (1973)|vf|m1vL8iTNJmg|0
Pas de bras, pas de chocolat.|Intouchables (2011)|vf|Gw0Xg5Lft48|0
Un étranger qui vient vivre dans le Nord, il brait deux fois : quand il arrive et quand il repart.|Bienvenue chez les Ch'tis (2008)|vf|te6f7yrt_5k|0
Cassé !|Brice de Nice (2005)|vf|Tm8sZ30Ud9k|0
Alors, on attend pas Patrick ?|Camping 2 (2010)|vf|O_27-LhybxI|0
Multipass !|Le Cinquième Élément (1997)
Que la Force soit avec toi.|Star Wars (1977)|vf
Souviens-toi qui tu es.|Le Roi lion (1994)|vf
Continue de nager, continue de nager…|Le Monde de Nemo (2003)|vf
On est bientôt arrivés ?|Shrek 2 (2004)|vf
Tu es un sorcier, Harry.|Harry Potter à l'école des sorciers (2001)|vf
Capitaine. Capitaine Jack Sparrow.|Pirates des Caraïbes (2003)|vf
Après tout, demain est un autre jour.|Autant en emporte le vent (1939)|vf
Toto, j'ai l'impression qu'on n'est plus au Kansas.|Le Magicien d'Oz (1939)|vf
Je vois des gens qui sont morts.|Sixième Sens (1999)|vf
Adriaaaan !|Rocky (1976)|vf
La première règle du Fight Club est : il est interdit de parler du Fight Club.|Fight Club (1999)|vf
Pourquoi cet air si sérieux ?|The Dark Knight (2008)|vf
Je s'appelle Groot.|Les Gardiens de la Galaxie (2014)|vf
Le monde se divise en deux catégories : ceux qui ont un pistolet chargé et ceux qui creusent. Toi, tu creuses.|Le Bon, la Brute et le Truand (1966)|vf
Ils appellent ça un Royal Cheese.|Pulp Fiction (1994)|vf
Tout le monde peut cuisiner !|Ratatouille (2007)|vf
Pas de capes !|Les Indestructibles (2004)|vf
Il n'y a pas d'ingrédient secret.|Kung Fu Panda (2008)|vf
`)},
{id:"rnb", name:"RnB", kind:"song", items:L(`
No Scrubs|TLC
Crazy in Love|Beyoncé
Umbrella|Rihanna
Yeah!|Usher
Say My Name|Destiny's Child
No Diggity|Blackstreet
Waterfalls|TLC
Family Affair|Mary J. Blige
Fallin'|Alicia Keys
Cry Me a River|Justin Timberlake
We Belong Together|Mariah Carey
Let Me Love You|Mario
Burn|Usher
Irreplaceable|Beyoncé
Leave the Door Open|Bruno Mars
Kill Bill|SZA
Ordinary People|John Legend
Lady Marmalade|Christina Aguilera
Doo Wop (That Thing)|Ms. Lauryn Hill
Un-Break My Heart|Toni Braxton
Pony|Ginuwine
The Boy Is Mine|Brandy
Ma philosophie|Amel Bent
Femme Like U|K-Maro
The Hills|The Weeknd
Single Ladies (Put a Ring on It)|Beyoncé
Diamonds|Rihanna
Adorn|Miguel
Thinkin Bout You|Frank Ocean
Redbone|Childish Gambino
Best Part|Daniel Caesar
Killing Me Softly With His Song|Fugees
I'll Make Love to You|Boyz II Men
Too Close|Next
Rock with You|Michael Jackson
Sexual Healing|Marvin Gaye
Let's Stay Together|Al Green
Ain't Nobody|Chaka Khan
Hold On|En Vogue
This Is How We Do It|Montell Jordan
Try Again|Aaliyah
So Sick|Ne-Yo
Kiss Kiss|Chris Brown
Pretty Wings|Maxwell
Location|Khalid
Boo'd Up|Ella Mai
Essence|Wizkid
Sobri (notre destin)|Leslie
Reine|Dadju
Le temps|Tayc
Rude Boy|Rihanna
No One|Alicia Keys
Return of the Mack|Mark Morrison
My Prerogative|Bobby Brown
Poison|Bell Biv DeVoe
I'm Every Woman|Whitney Houston
Foolish|Ashanti
Dilemma|Nelly
Beautiful|Akon
Beautiful Girls|Sean Kingston
No Air|Jordin Sparks
Buy U a Drank|T-Pain
Untitled (How Does It Feel)|D'Angelo
On & On|Erykah Badu
Golden|Jill Scott
Signed, Sealed, Delivered (I'm Yours)|Stevie Wonder
What's Going On|Marvin Gaye
Ain't No Sunshine|Bill Withers
Just the Two of Us|Grover Washington, Jr.
Human Nature|Michael Jackson
Never Too Much|Luther Vandross
Kiss|Prince
Snooze|SZA
Sure Thing|Miguel
Pink + White|Frank Ocean
Hrs and Hrs|Muni Long
Pick Up Your Feelings|Jazmine Sullivan
Damage|H.E.R.
Wild Thoughts|DJ Khaled
Exchange|Bryson Tiller
Femme de couleur|Shy'm
Où je vais|Amel Bent
Hommes... Femmes|Lynnsha
N'y pense plus|Tayc
Jaloux|Dadju
Copines|Aya Nakamura
4 Kampé|Joé Dwèt Filé
Juste une photo de toi|M. Pokora
Parce qu'on vient de loin|Corneille
Il avait les mots|Sheryfa Luna
Love|Keyshia Cole
Goodies|Ciara
Me & U|Cassie
7 Days|Craig David
Case of the Ex|Mýa
1 Thing|Amerie
Milkshake|Kelis
Girls Need Love|Summer Walker
On My Mama|Victoria Monét
Free Mind|Tems
Heartbreak Anniversary|Giveon
`)},
{id:"rapus", name:"Rap US", kind:"song", items:L(`
The Real Slim Shady|Eminem
Without Me|Eminem
Gangsta's Paradise|Coolio
In Da Club|50 Cent
California Love|2Pac
Juicy|The Notorious B.I.G.
Still D.R.E.|Dr. Dre
Gin and Juice|Snoop Dogg
C.R.E.A.M.|Wu-Tang Clan
It Was A Good Day|Ice Cube
Straight Outta Compton|N.W.A.
Ms. Jackson|Outkast
Hot In Herre|Nelly
Get Ur Freak On|Missy Elliott
Gold Digger|Kanye West
Empire State Of Mind|JAY-Z
Lollipop|Lil Wayne
HUMBLE.|Kendrick Lamar
Not Like Us|Kendrick Lamar
God's Plan|Drake
SICKO MODE|Travis Scott
rockstar|Post Malone
Jump Around|House Of Pain
Walk This Way|Run–D.M.C.
The Message|Grandmaster Flash
Rapper's Delight|The Sugarhill Gang
Fight The Power|Public Enemy
Shoop|Salt-N-Pepa
Regulate|Warren G
Gettin' Jiggy Wit It|Will Smith
No Role Modelz|J. Cole
Bad and Boujee|Migos
Super Bass|Nicki Minaj
Bodak Yellow|Cardi B
Mask Off|Future
XO Tour Llif3|Lil Uzi Vert
Lucid Dreams|Juice WRLD
Thrift Shop|Macklemore & Ryan Lewis
Party Up (Up in Here)|DMX
Hate It or Love It|The Game
Low|Flo Rida
Crank That (Soulja Boy)|Soulja Boy
Black Beatles|Rae Sremmurd
Shook Ones, Pt. II|Mobb Deep
N.Y. State of Mind|Nas
Ready or Not|Fugees
Intergalactic|Beastie Boys
Ridin'|Chamillionaire
Hustlin'|Rick Ross
First Class|Jack Harlow
Praise The Lord (Da Shine)|A$AP Rocky
Hypnotize|The Notorious B.I.G.
Changes|2Pac
Nuthin' But A "G" Thang|Dr. Dre
The Next Episode|Dr. Dre
Drop It Like It's Hot|Snoop Dogg
99 Problems|JAY-Z
Stronger|Kanye West
Hotline Bling|Drake
One Dance|Drake
goosebumps|Travis Scott
Sunflower|Post Malone
Mo Bamba|Sheck Wes
Gucci Gang|Lil Pump
21 Questions|50 Cent
Ride Wit Me|Nelly
Roses|Outkast
Paid in Full|Eric B. & Rakim
It Takes Two|Rob Base & DJ E-Z Rock
Push It|Salt-N-Pepa
Funky Cold Medina|Tone-Loc
Bust a Move|Young MC
The Humpty Dance|Digital Underground
Insane in the Brain|Cypress Hill
Hip Hop Hooray|Naughty By Nature
Can I Kick It?|A Tribe Called Quest
Rebirth of Slick (Cool Like Dat)|Digable Planets
Shimmy Shimmy Ya|Ol' Dirty Bastard
Get Low|Lil Jon & The East Side Boyz
Tipsy|J-Kwon
Lean Back|Terror Squad
Hey Ma|Cam'ron
Black and Yellow|Wiz Khalifa
Airplanes|B.o.B
Fancy|Iggy Azalea
Trap Queen|Fetty Wap
I Like It|Cardi B
The Box|Roddy Ricch
ROCKSTAR|DaBaby
Savage|Megan Thee Stallion
Tuesday|ILOVEMAKONNEN
Big Energy|Latto
Lovin On Me|Jack Harlow
Like That|Future
Thuggish Ruggish Bone|Bone Thugs-N-Harmony
Bring Em Out|T.I.
Whatever You Like|T.I.
Kiss Me Thru The Phone|Soulja Boy
Work It|Missy Elliott
Teach Me How to Dougie|Cali Swag District
`)},
{id:"rapfr", name:"Rap FR", kind:"song", items:L(`
Je danse le Mia|IAM
Ma Benz|Suprême NTM
Bouge de là|MC Solaar
Bad Boys de Marseille|Akhenaton
Ma France à moi|Diam's
Désolé|Sexion d'Assaut
Bella|GIMS
Tout va bien|Orelsan
Sur ma route|Black M
Tchikita|JUL
Bande organisée|13'Organisé
Au DD|PNL
Lettre à une femme|Ninho
DKR|Booba
On verra|Nekfeu
Macarena|Damso||Macarena Damso
Cosmo|Soprano
Gravé dans la roche|Sniper
Ma meilleure|La Fouine
Lettre à la République|Kery James
L'enfant seul|Oxmo Puccino
Tonton du bled|113
J'pète les plombs|Disiz
Art de rue|Fonky Family
Angela|Saïan Supa Crew
Boxe avec les mots|Ärsenik
Né ici|Doc Gynéco
Réseaux|Niska
La kiffance|Naps
Khapta|Heuss L'enfoiré
DIE|Gazo
Meuda|Tiakola
Solitaire|Werenoi
Désaccordé|Vald
Dommage|Bigflo & Oli
Trop beau|Lomepal
Afro Trap Part. 3 (Champions League)|MHD
Madrina|Maes
RR 9.1|Koba LaD
Air Max|Rim'K
Ne reviens pas|Gradur
Zoo|Kaaris
Oh bah oui|Lacrim
Dalida|Soolking
Qui est l'exemple ?|Rohff
La rage|Keny Arkana
Bolide allemand|SDM
Petit frère|IAM
Laisse pas traîner ton fils|Suprême NTM
Basique|Orelsan
Caroline|MC Solaar
La boulette|Diam's
Wati by Night|Sexion d'Assaut
J'me tire|GIMS
Je suis chez moi|Black M
On m'appelle l'ovni|JUL
DA|PNL
Le monde ou rien|PNL
Validée|Booba
Jefe|Ninho
Princesse|Nekfeu
Bruxelles vie|Damso
Mwaka Moon|Kalash
En feu|Soprano
Du ferme|La Fouine
Les princes de la ville|113
Pour ceux|Mafia K'1 Fry
Le son des bandits|Psy 4 De La Rime
Je zappe et je mate|Passi
Nirvana|Doc Gynéco
Mon papa à moi est un gangster|Stomy Bugsy
Le bilan|Neg' Marrons
Dreamin'|Youssoupha
Saint-Denis|Grand Corps Malade
Gibraltar|Abd al Malik
Petit pays|Gaël Faye
Yeux disent|Lomepal
Malade|Roméo Elvis
Commando|Niska
Tout va bien|Alonzo
Pas les mêmes|PLK
Chocolat|Lartiste
Suavemente|Soolking
Bazardée|KeBlack
Anissa|Wejdene
Les menottes|L'Algérino
Notre Dame|Gazo
Dybala|Maes
Best Life|Naps
Banlieusards|Kery James
`)},
{id:"starac", name:"Star Academy", kind:"song", items:L(`
La Musique (Angelica)|Star Academy
Paris Latino|Star Academy
Gimme Gimme Gimme|Star Academy
Laissez-moi danser|Star Academy
Ne partez pas sans moi|Star Academy
Voulez-vous|Star Academy
L'Orange|Star Academy
Y'a qu'un ch'veu|Star Academy
Porque te vas|Star Academy
Des étoiles plein les yeux|Star Academy
Recommence-moi|Star Academy
Et si tu sens|Star Academy
Santiano|Star Academy
Parce qu'on vient de loin|Star Academy
J'attends l'amour|Jenifer
Au soleil|Jenifer
Donne-moi le temps|Jenifer
Ma révolution|Jenifer
Tourner ma page|Jenifer
Sur le fil|Jenifer
J'traîne des pieds|Olivia Ruiz
La Femme chocolat|Olivia Ruiz
Miss météores|Olivia Ruiz
Cassé|Nolwenn Leroy
Nolwenn Ohwo !|Nolwenn Leroy
Suis-je assez claire ?|Nolwenn Leroy
Mademoiselle Opéra|Nolwenn Leroy
Tri Martolod|Nolwenn Leroy
Brest|Nolwenn Leroy
Juste pour me souvenir|Nolwenn Leroy
Tu seras|Emma Daumas
Le Saut de l'ange|Emma Daumas
Je te dis non|Élodie Frégé
La Ceinture|Élodie Frégé
Écris l'histoire|Grégory Lemarchal
Le Feu sacré|Grégory Lemarchal
De temps en temps|Grégory Lemarchal
Même si (What You're Made Of)|Grégory Lemarchal & Lucie Silvas
Je suis en vie|Grégory Lemarchal
SOS d'un terrien en détresse|Grégory Lemarchal
Dancing On My Own|Mosimann
Comme avant|Mathieu Edward & Sheryfa Luna
Les filles, les meufs|Marguerite
Ceux qu'on était|Pierre Garnier
L'Horizon|Pierre Garnier
Nous on sait|Pierre Garnier
Tout a changé (Rien n'a changé)|Helena
Aimée pour de vrai|Helena
Autrement|Julien Lieb
Le Jeu|Julien Lieb
Fleurs fanées|Candice
Cœur maladroit|Marine
Restes d'averses|Marine
Ma faute|Star Academy & Marine
RAGE|Ebony
`)},
{id:"noel", name:"Noël", kind:"song", items:L(`
All I Want for Christmas Is You|Mariah Carey
Last Christmas|Wham!
Jingle Bell Rock|Bobby Helms
Rockin' Around the Christmas Tree|Brenda Lee
Petit papa Noël|Tino Rossi
Let It Snow! Let It Snow! Let It Snow!|Dean Martin
Feliz Navidad|José Feliciano
It's Beginning to Look a Lot Like Christmas|Michael Bublé
Santa Tell Me|Ariana Grande
Happy Xmas (War Is Over)|John Lennon
Driving Home for Christmas|Chris Rea
Do They Know It's Christmas?|Band Aid
White Christmas|Bing Crosby
Underneath the Tree|Kelly Clarkson
Mistletoe|Justin Bieber
Jingle Bells|Frank Sinatra
Fairytale of New York|The Pogues
Christmas (Baby Please Come Home)|Darlene Love
Blue Christmas|Elvis Presley
Santa Claus Is Coming to Town|The Jackson 5
Wonderful Christmastime|Paul McCartney
Merry Christmas Everyone|Shakin' Stevens
Step Into Christmas|Elton John
Have Yourself a Merry Little Christmas|Judy Garland
Santa Baby|Eartha Kitt
Run Rudolph Run|Chuck Berry
Rudolph the Red-Nosed Reindeer|Gene Autry
Frosty the Snowman|Jimmy Durante
Sleigh Ride|The Ronettes
The Christmas Song (Merry Christmas To You)|Nat King Cole
A Holly Jolly Christmas|Burl Ives
Little Saint Nick|The Beach Boys
Christmas Lights|Coldplay
Merry Xmas Everybody|Slade
Thank God It's Christmas|Queen
Mary's Boy Child / Oh My Lord|Boney M.
Snowman|Sia
Christmas Tree Farm|Taylor Swift
One More Sleep|Leona Lewis
My Only Wish (This Year)|Britney Spears
8 Days of Christmas|Destiny's Child
Cozy Little Christmas|Katy Perry
Vive le vent|||Vive le vent chanson de Noël
Petit garçon|Graeme Allwright
Mon beau sapin|||Mon beau sapin chanson de Noël
Mistletoe and Wine|Cliff Richard
Wonderful Dream (Holidays Are Coming)|Melanie Thornton
Christmas Time Is Here|Vince Guaraldi Trio
It's the Most Wonderful Time of the Year|Andy Williams
Winter Wonderland|||Winter Wonderland Michael Bublé
Silent Night|Bing Crosby
O Holy Night|Céline Dion
Little Drummer Boy|Pentatonix
Joy to the World|Whitney Houston
Here Comes Santa Claus|Gene Autry
Someday at Christmas|Stevie Wonder
This Christmas|Donny Hathaway
Please Come Home for Christmas|Eagles
Christmas Wrapping|The Waitresses
Merry Christmas|Ed Sheeran
Hard Candy Christmas|Dolly Parton
Carol of the Bells|||Carol of the Bells
Stop the Cavalry|Jona Lewie
Lonely This Christmas|Mud
I Wish It Could Be Christmas Everyday|Wizzard
2000 Miles|Pretenders
A Spaceman Came Travelling|Chris de Burgh
Merry Christmas, Happy Holidays|NSYNC
Santa Claus Is Comin' to Town|Bruce Springsteen
Christmas Time|Bryan Adams
Douce nuit|||Douce nuit, sainte nuit
Il est né le divin enfant|||Il est né le divin enfant
Les anges dans nos campagnes|||Les anges dans nos campagnes
Minuit, chrétiens|||Minuit chrétiens
Noël blanc|||Noël blanc
Le petit renne au nez rouge|||Le petit renne au nez rouge
L'enfant au tambour|Nana Mouskouri
You're a Mean One, Mr. Grinch|Thurl Ravenscroft
Christmas Eve / Sarajevo 12/24|Trans-Siberian Orchestra
Linus and Lucy|Vince Guaraldi Trio
Christmas in Hollis|Run–D.M.C.
Mi burrito sabanero|||Mi burrito sabanero
Santa Claus Is Back in Town|Elvis Presley
Pretty Paper|Roy Orbison
Back Door Santa|Clarence Carter
Father Christmas|The Kinks
The Christmas Waltz|Frank Sinatra
`)},
{id:"filmsnoel", name:"Films de Noël", kind:"song", items:L(`
Somewhere in My Memory|John Williams|Maman, j'ai raté l'avion
Carol of the Bells|John Williams|Maman, j'ai raté l'avion
All Alone on Christmas|Darlene Love|Maman, j'ai encore raté l'avion
This Is Halloween|The Citizens of Halloween|L'Étrange Noël de Monsieur Jack
What's This?|Danny Elfman|L'Étrange Noël de Monsieur Jack
Believe|Josh Groban|Le Pôle Express
The Polar Express|Tom Hanks|Le Pôle Express
Baby, It's Cold Outside|Zooey Deschanel|Elfe
Christmas Is All Around||Love Actually|Christmas Is All Around Bill Nighy
All I Want for Christmas Is You|Olivia Olson|Love Actually
Both Sides Now|Joni Mitchell|Love Actually
Where Are You Christmas?|Faith Hill|Le Grinch
Je voudrais un bonhomme de neige||La Reine des neiges|Je voudrais un bonhomme de neige Reine des neiges
Christmas Vacation|Mavis Staples|Le sapin a les boules
Skating|Vince Guaraldi Trio|Joyeux Noël, Charlie Brown
Gremlins Rag|Jerry Goldsmith|Gremlins
Ice Dance|Danny Elfman|Edward aux mains d'argent
Maestro|Hans Zimmer|The Holiday
Put a Little Love in Your Heart|Annie Lennox|Fantômes en fête
It Feels Like Christmas|The Muppets|Noël chez les Muppets
Walking in the Air||Le Bonhomme de neige|Walking in the Air The Snowman
Happy Holiday|Bing Crosby|L'Amour chante et danse (Holiday Inn)
Sisters|Rosemary Clooney|Noël blanc (White Christmas)
`)},
{id:"fr", name:"Chanson française", kind:"song", items:L(`
La bohème|Charles Aznavour
Non, je ne regrette rien|Édith Piaf
Ne me quitte pas|Jacques Brel
Le sud|Nino Ferrer
Comme d'habitude|Claude François
Foule sentimentale|Alain Souchon
Allumer le feu|Johnny Hallyday
Mistral gagnant|Renaud
Andalouse|Kendji Girac
Dernière danse|Indila
Alors on danse|Stromae
Je veux|ZAZ
Résiste|France Gall
Le chanteur|Daniel Balavoine
Mourir sur scène|Dalida
Les lacs du Connemara|Michel Sardou
Casser la voix|Patrick Bruel
Balance ton quoi|Angèle
Djadja|Aya Nakamura
Elle me dit|MIKA
Ma préférence|Julien Clerc
Une belle histoire|Michel Fugain
La vie en rose|Édith Piaf
La Javanaise|Serge Gainsbourg
Les copains d'abord|Georges Brassens
L'aigle noir|Barbara
Les feuilles mortes|Yves Montand
La mer|Charles Trenet
Et maintenant|Gilbert Bécaud
Le métèque|Georges Moustaki
J'ai demandé à la lune|Indochine
Je l'aime à mourir|Francis Cabrel
Les mots bleus|Christophe
Tous les garçons et les filles|Françoise Hardy
Le petit bal perdu|Bourvil
Ma liberté de penser|Florent Pagny
Envole-moi|Jean-Jacques Goldman
La ballade des gens heureux|Gérard Lenorman
L'été indien|Joe Dassin
Pour un flirt|Michel Delpech
Belle-Île-en-Mer, Marie-Galante|Laurent Voulzy
Pull marine|Isabelle Adjani
Mademoiselle chante le blues|Patricia Kaas
Sensualité|Axelle Red
Lucie|Pascal Obispo
Madame rêve|Alain Bashung
Les rois du monde|||Les rois du monde Roméo et Juliette
Elle a les yeux revolver|Marc Lavoine
La groupie du pianiste|Michel Berger
La montagne|Jean Ferrat
Emmenez-moi|Charles Aznavour
Amsterdam|Jacques Brel
À bicyclette|Yves Montand
Le poinçonneur des Lilas|Serge Gainsbourg
Le gorille|Georges Brassens
Göttingen|Barbara
Je suis malade|Serge Lama
Douce France|Charles Trenet
Le temps de l'amour|Françoise Hardy
Laisse tomber les filles|France Gall
Siffler sur la colline|Joe Dassin
Petite Marie|Francis Cabrel
En chantant|Michel Sardou
Que je t'aime|Johnny Hallyday
SOS d'un terrien en détresse|Daniel Balavoine
Mirza|Nino Ferrer
Laisse béton|Renaud
J'ai dix ans|Alain Souchon
Rockollection|Laurent Voulzy
Je marche seul|Jean-Jacques Goldman
Il me dit que je suis belle|Patricia Kaas
Mon vieux|Daniel Guichard
Vertige de l'amour|Alain Bashung
J't'emmène au vent|Louise Attaque
Les nuits d'une demoiselle|Colette Renard
Le tourbillon|Jeanne Moreau
Nathalie|Gilbert Bécaud
Lettre à France|Michel Polnareff
Elle est d'ailleurs|Pierre Bachelet
Ce n'est rien|Julien Clerc
Gigi l'amoroso|Dalida
Syracuse|Henri Salvador
Un autre monde|Téléphone
Je te survivrai|Jean-Pierre François
Né quelque part|Maxime Le Forestier
Tombe la neige|Salvatore Adamo
C'est extra|Léo Ferré
Le coup de soleil|Richard Cocciante
Le temps des cathédrales|Bruno Pelletier
Fais comme l'oiseau|Michel Fugain
La complainte du phoque en Alaska|Beau Dommage
Cœur de loup|Philippe Lafontaine
Chacun sa route|Tonton David
Déshabillez-moi|Juliette Gréco
Laisse-moi t'aimer|Mike Brant
Mon truc en plumes|Zizi Jeanmaire
J'ai deux amours|Joséphine Baker
Il est libre Max|Hervé Cristiani
Mexico|Luis Mariano
`)},
{id:"belges", name:"Artistes belges", kind:"song", items:L(`
Ne me quitte pas|Jacques Brel
Amsterdam|Jacques Brel
Le Plat Pays|Jacques Brel
Ces gens-là|Jacques Brel
La Valse à mille temps|Jacques Brel
Quand on n'a que l'amour|Jacques Brel
Vesoul|Jacques Brel
Mathilde|Jacques Brel
Jef|Jacques Brel
Bruxelles|Jacques Brel
Madeleine|Jacques Brel
La Chanson des vieux amants|Jacques Brel
Les Marquises|Jacques Brel
Ça plane pour moi|Plastic Bertrand
Tombe la neige|Salvatore Adamo
Inch'Allah|Salvatore Adamo
Vous permettez, Monsieur ?|Salvatore Adamo
Sans toi ma mie|Salvatore Adamo
Alors on danse|Stromae
Papaoutai|Stromae
Formidable|Stromae
Tous les mêmes|Stromae
Ta fête|Stromae
Santé|Stromae
L'enfer|Stromae
Carmen|Stromae
Quand c'est ?|Stromae
Somebody That I Used to Know|Gotye
Sensualité|Axelle Red
Parce que c'est toi|Axelle Red
Rester femme|Axelle Red
À tâtons|Axelle Red
Pump Up the Jam|Technotronic
Get Up! (Before the Night Is Over)|Technotronic
Balance ton quoi|Angèle
La Thune|Angèle
Ta reine|Angèle
Tout oublier|Angèle
Bruxelles je t'aime|Angèle
Oui ou non|Angèle
Flou|Angèle
Je veux tes yeux|Angèle
Libre|Angèle
Fever|Dua Lipa & Angèle
Malade|Roméo Elvis
Soleil|Roméo Elvis
Macarena|Damso|Macarena (Damso)|Damso Macarena
Rhythm Inside|Loïc Nottet
Million Eyes|Loïc Nottet
City Lights|Blanche
Mad About You|Hooverphonic
2 Wicky|Hooverphonic
Suds & Soda|dEUS
Nah Neh Nah|Vaya Con Dios
Just a Friend of Mine|Vaya Con Dios
What's a Woman|Vaya Con Dios
Sur un prélude de Bach|Maurane
Toutes les mamas|Maurane
Je t'aime|Lara Fabian
Je suis malade|Lara Fabian
Tout|Lara Fabian
Adagio|Lara Fabian
J'y crois encore|Lara Fabian
Cœur de loup|Philippe Lafontaine
Les Filles du bord de mer|Arno
Putain putain|TC Matic
Dans les yeux de ma mère|Arno
Headhunter|Front 242
Banana Split|Lio
Amoureux solitaires|Lio
La Bonne du curé|Annie Cordy
Tata Yoyo|Annie Cordy
Hello le soleil brille|Annie Cordy
Hemelsblauw|Will Tura
E Talking|Soulwax
Walk on Water|Milk Inc.
Land of the Living|Milk Inc.
Something|Lasgo
Désenchantée|Kate Ryan
Ella elle l'a|Kate Ryan
Are You with Me|Lost Frequencies
Reality|Lost Frequencies
Where Are You Now|Lost Frequencies
The Hum|Dimitri Vegas & Like Mike
Princes|Oscar and the Wolf
Raggamuffin|Selah Sue
This World|Selah Sue
Ayo Technology|Milow
You Don't Know|Milow
Howling at the Moon|Milow
When You Know|Puggy
Sweet Instigator|Ozark Henry
Not an Addict|K's Choice
I Follow Rivers|Triggerfinger
Daar gaat ze|Clouseau
Vous êtes fous !|Benny B
J'aime la vie|Sandra Kim
Je t'aime à l'italienne|Frédéric François
Mon cœur te dit je t'aime|Frédéric François
Les Rives|Pierre Rapsat
Dusty Men|Saule
Miss You|Jérémie Makiese
Because of You|Gustaph
Un jour je marierai un ange|Pierre de Maere
Et bam|Mentissa
Easy Come Easy Go|Alice on the Roof
Taboo|Typh Barrow
Synrise|Goose
Fever|Balthazar
`)},
{id:"dessins", name:"Dessins animés & Disney", kind:"song", items:L(`
Libérée, délivrée|Anaïs Delva|La Reine des neiges
Il en faut peu pour être heureux||Le Livre de la jungle|Il en faut peu pour être heureux Livre de la jungle
Ce rêve bleu||Aladdin|Ce rêve bleu Aladdin
Sous l'océan||La Petite Sirène|Sous l'océan La Petite Sirène
Hakuna Matata||Le Roi lion|Hakuna Matata Le Roi lion
On ne parle pas de Bruno||Encanto|On ne parle pas de Bruno Encanto
Le bleu lumière||Vaiana|Le bleu lumière Vaiana
Je suis ton ami||Toy Story|Je suis ton ami Toy Story
Tout le monde veut devenir un cat||Les Aristochats|Tout le monde veut devenir un cat Aristochats
Ne m'oublie pas||Coco|Ne m'oublie pas Coco
Hé ho||Blanche-Neige et les Sept Nains|Hé ho Blanche-Neige
Bibbidi-Bobbidi-Boo||Cendrillon|Bibbidi Bobbidi Boo Cendrillon
Supercalifragilisticexpidélilicieux||Mary Poppins|Supercalifragilistic Mary Poppins français
C'est la fête||La Belle et la Bête|C'est la fête La Belle et la Bête
L'air du vent||Pocahontas|L'air du vent Pocahontas
Comme un homme||Mulan|Comme un homme Mulan
De zéro en héros||Hercule|De zéro en héros Hercule
Le festin|Camille|Ratatouille
All Star|Smash Mouth|Shrek
I Like to Move It|Reel 2 Real|Madagascar
Life Is a Highway|Rascal Flatts|Cars
Try Everything|Shakira|Zootopie
Dans un autre monde||La Reine des neiges 2|Dans un autre monde Reine des neiges 2
Pokémon, attrapez-les tous||Pokémon (générique)|Pokémon attrapez-les tous générique
Dragon Ball Z|Bernard Minet|Dragon Ball Z (générique)
Goldorak le grand|Noam|Goldorak (générique)
Capitaine Flam|Jean-Jacques Debout|Capitaine Flam (générique)
Les Mystérieuses Cités d'or||Les Mystérieuses Cités d'or (générique)|Mystérieuses Cités d'or générique
Bob l'éponge||Bob l'éponge (générique)|Bob l'éponge générique
La chanson des Schtroumpfs||Les Schtroumpfs|La chanson des Schtroumpfs
Albator||Albator (générique)|Albator générique
Candy||Candy (générique)|Candy générique Dorothée
Les Chevaliers du Zodiaque||Les Chevaliers du Zodiaque (générique)|Chevaliers du Zodiaque générique
Olive et Tom||Olive et Tom (générique)|Olive et Tom générique
Sailor Moon||Sailor Moon (générique)|Sailor Moon générique français
Inspecteur Gadget||Inspecteur Gadget (générique)|Inspecteur Gadget générique
Il était une fois… la vie||Il était une fois… la vie (générique)|Il était une fois la vie générique
Un monde sans danger||Code Lyoko (générique)|Un monde sans danger Code Lyoko
Totally Spies||Totally Spies (générique)|Totally Spies générique
Ulysse 31||Ulysse 31 (générique)|Ulysse 31 générique
The Simpsons Main Title Theme|Danny Elfman|Les Simpson
Scooby-Doo||Scooby-Doo (générique)|Scooby-Doo générique
La Pat' Patrouille||La Pat' Patrouille (générique)|Pat Patrouille générique
Miraculous||Miraculous (générique)|Miraculous Ladybug générique
Barbapapa||Barbapapa (générique)|Barbapapa générique
Princesse Sarah||Princesse Sarah (générique)|Princesse Sarah générique
One Piece||One Piece (générique)|One Piece générique français
Les Razmoket||Les Razmoket (générique)|Razmoket générique
Tom-Tom et Nana||Tom-Tom et Nana (générique)|Tom-Tom et Nana générique
Winnie l'ourson||Winnie l'ourson (générique)|Winnie l'ourson générique
Casimir||L'Île aux enfants|L'île aux enfants Casimir générique
Je voudrais déjà être roi||Le Roi lion|Je voudrais déjà être roi Le Roi lion
L'histoire de la vie||Le Roi lion|L'histoire de la vie Le Roi lion
Prince Ali||Aladdin|Prince Ali Aladdin
Partir là-bas||La Petite Sirène|Partir là-bas La Petite Sirène
Histoire éternelle||La Belle et la Bête|Histoire éternelle La Belle et la Bête
Être un homme comme vous||Le Livre de la jungle|Être un homme comme vous Livre de la jungle
Réflexion||Mulan|Réflexion Mulan
Où est la vraie vie ?||Raiponce|Où est la vraie vie Raiponce
J'ai un rêve||Raiponce|J'ai un rêve Raiponce
Un jour mon prince viendra||Blanche-Neige et les Sept Nains|Un jour mon prince viendra Blanche-Neige
Un morceau de sucre||Mary Poppins|Un morceau de sucre Mary Poppins
Chem Cheminée||Mary Poppins|Chem Cheminée Mary Poppins
La famille Madrigal||Encanto|La famille Madrigal Encanto
Sous pression||Encanto|Sous pression Encanto
Un poco loco||Coco|Un poco loco Coco
I'm a Believer|Smash Mouth|Shrek
Despicable Me|Pharrell Williams|Moi, moche et méchant
Real Gone|Sheryl Crow|Cars
Kung Fu Fighting|CeeLo Green|Kung Fu Panda
I'm Still Standing|Taron Egerton|Tous en scène
Tu t'envoles||Peter Pan|Tu t'envoles Peter Pan
Quand on prie la bonne étoile||Pinocchio|Quand on prie la bonne étoile Pinocchio
Cruella d'Enfer||Les 101 Dalmatiens|Cruella d'Enfer 101 Dalmatiens
Les cloches de Notre-Dame||Le Bossu de Notre-Dame|Les cloches de Notre-Dame Bossu
J'en ai rêvé||La Belle au bois dormant|J'en ai rêvé La Belle au bois dormant
Bouba||Bouba (générique)|Bouba le petit ourson générique
Les Bisounours||Les Bisounours (générique)|Bisounours générique
Jayce et les Conquérants de la Lumière||Jayce (générique)|Jayce et les conquérants de la lumière générique
Les Maîtres de l'univers||Les Maîtres de l'univers (générique)|Les Maîtres de l'univers générique
Les Tortues Ninja||Les Tortues Ninja (générique)|Tortues Ninja générique
Bioman||Bioman (générique)|Bioman générique
Lady Oscar||Lady Oscar (générique)|Lady Oscar générique
Clémentine||Clémentine (générique)|Clémentine générique dessin animé
Rémi sans famille||Rémi sans famille (générique)|Rémi sans famille générique
Heidi||Heidi (générique)|Heidi générique
Maya l'abeille||Maya l'abeille (générique)|Maya l'abeille générique
Tom Sawyer||Tom Sawyer (générique)|Tom Sawyer générique
Digimon||Digimon (générique)|Digimon générique français
Hamtaro||Hamtaro (générique)|Hamtaro générique
Bob le bricoleur||Bob le bricoleur (générique)|Bob le bricoleur générique
Oui-Oui||Oui-Oui (générique)|Oui-Oui générique
Babar||Babar (générique)|Babar générique
Les aventures de Tintin||Tintin (générique)|Les aventures de Tintin générique
Lucky Luke||Lucky Luke (générique)|Lucky Luke générique
Denver, le dernier dinosaure||Denver (générique)|Denver le dernier dinosaure générique
Dragon Ball||Dragon Ball (générique)|Dragon Ball générique français
Yakari||Yakari (générique)|Yakari générique
Kirikou||Kirikou et la Sorcière|Kirikou Youssou N'Dour
Belleville Rendez-vous||Les Triplettes de Belleville|Belleville Rendez-vous
`)}
];
})();
