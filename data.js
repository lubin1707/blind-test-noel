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
`)},
{id:"repliques", name:"Répliques de films (VF)", kind:"quote", items:L(`
Non, je suis ton père.|Star Wars : L'Empire contre-attaque (1980)|vf
Houston, nous avons un problème.|Apollo 13 (1995)|vf
Vous ne passerez pas !|Le Seigneur des anneaux : La Communauté de l'anneau (2001)|vf
Je vais lui faire une offre qu'il ne pourra pas refuser.|Le Parrain (1972)|vf
Je reviendrai.|Terminator (1984)|vf
Je m'appelle Bond. James Bond.|James Bond 007 contre Dr. No (1962)|vf
Atmosphère, atmosphère… Est-ce que j'ai une gueule d'atmosphère ?|Hôtel du Nord (1938)
Les cons, ça ose tout. C'est même à ça qu'on les reconnaît.|Les Tontons flingueurs (1963)
Faut reconnaître, c'est du brutal !|Les Tontons flingueurs (1963)
C'est à moi que tu parles ?|Taxi Driver (1976)|vf
Il s'appelle Juste Leblanc.|Le Dîner de cons (1998)
Okayyyy !|Les Visiteurs (1993)
Merci la gueuse. Tu es un laideron mais tu es bien bonne.|Les Visiteurs (1993)
Barrez-vous, cons de mimes !|La Cité de la peur (1994)
Comment est votre blanquette ?|OSS 117 : Le Caire, nid d'espions (2006)
J'aime me beurrer la biscotte.|OSS 117 : Le Caire, nid d'espions (2006)
Vous savez, moi je ne crois pas qu'il y ait de bonne ou de mauvaise situation.|Astérix & Obélix : Mission Cléopâtre (2002)
C'est c'la, oui…|Le père Noël est une ordure (1982)
C'est fin, c'est très fin, ça se mange sans faim.|Le père Noël est une ordure (1982)
Maman disait toujours : la vie, c'est comme une boîte de chocolats, on ne sait jamais sur quoi on va tomber.|Forrest Gump (1994)|vf
Je suis le roi du monde !|Titanic (1997)|vf
E.T. téléphone maison.|E.T. l'extra-terrestre (1982)|vf
Nom de Zeus !|Retour vers le futur (1985)|vf
Sur un malentendu, ça peut marcher.|Les Bronzés font du ski (1979)
Jusqu'ici tout va bien…|La Haine (1995)
Il n'y a pas de cuillère.|Matrix (1999)|vf
Vers l'infini et au-delà !|Toy Story (1995)|vf
Ah ben maintenant elle va marcher beaucoup moins bien, forcément !|Le Corniaud (1965)
Il n'y a pas d'hélice, hélas ! — C'est là qu'est l'os.|La Grande Vadrouille (1966)
T'as d'beaux yeux, tu sais.|Le Quai des brumes (1938)
Bizarre, vous avez dit bizarre ? Comme c'est bizarre.|Drôle de drame (1937)
Qu'est-ce que j'peux faire ? J'sais pas quoi faire…|Pierrot le Fou (1965)
Il est l'or, monseignor ! L'or de se réveiller.|La Folie des grandeurs (1971)
Salomon, vous êtes juif ?!|Les Aventures de Rabbi Jacob (1973)
Oublie que t'as aucune chance, vas-y, fonce ! On sait jamais !|Les Bronzés (1978)
Pas de bras, pas de chocolat.|Intouchables (2011)
Un étranger qui vient vivre dans le Nord, il brait deux fois : quand il arrive et quand il repart.|Bienvenue chez les Ch'tis (2008)
Cassé !|Brice de Nice (2005)
Je suis pas venu ici pour souffrir, OK ?|Camping (2006)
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
`)}
];
})();
