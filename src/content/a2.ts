import type { Unit } from './types';

export const a2: Unit[] = [
  {
    id: 'a2-01', level: 'A2', title: 'Of, from, none', goal: 'Use the genitive for amounts, origin and "there is no"',
    note: `# The genitive case
- Masculine and neuter: add -a: {hleb → hleba}, {more → mora}
- Feminine: -a → -e: {kafa → kafe}, {Srbija → Srbije}
# When to use it
- Amounts: {šolja kafe} (a cup of coffee), {malo vode}, {mnogo ljudi}
- "There is no": {nema hleba}
- After {iz, od, do, kod, bez, posle, pre, blizu}: {iz Srbije}, {kod Marka} (at Marko's), {posle posla} (after work)
{od… do…} = from… to…: {od devet do pet}.`,
    words: [
      ['od', 'from, than'], ['do', 'to, until'], ['kod', 'at (someone\'s place)'], ['pre', 'before'], ['posle', 'after'],
      ['malo', 'a little'], ['mnogo', 'a lot, many'], ['flaša', 'bottle'], ['parče', 'piece, slice'], ['kutija', 'box'],
      ['nešto', 'something'], ['ništa', 'nothing'], ['niko', 'nobody'], ['torta', 'cake'], ['ručak', 'lunch'],
      ['doručak', 'breakfast'], ['večera', 'dinner'], ['hoćeš', 'do you want'],
    ],
    sentences: [
      ['Šolja kafe, molim.', 'A cup of coffee, please.'], ['Idem kod Marka.', 'I am going to Marko\'s.'], ['Nema hleba.', 'There is no bread.'],
      ['Radim od devet do pet.', 'I work from nine to five.'], ['Posle posla idem kući.', 'After work I go home.'], ['Pijem mnogo vode.', 'I drink a lot of water.'],
      ['Ništa ne razumem.', 'I don\'t understand anything.'],
    ],
    gaps: [
      ['Šolja ___, molim.', 'kafe', 'A cup of coffee, please. (kafa)'], ['Nema ___.', 'hleba', 'There is no bread. (hleb)'],
      ['Ja sam iz ___.', 'Srbije', 'I am from Serbia. (Srbija)'], ['Idem kod ___.', 'Ane', 'I am going to Ana\'s.'],
      ['Posle ___ idem kući.', 'posla', 'After work I go home. (posao)'], ['Pijem mnogo ___.', 'vode', 'I drink a lot of water. (voda)'],
    ],
    dialogue: [
      ['Ana', 'Imaš li mleka?', 'Do you have any milk?'], ['Marko', 'Nema mleka, ali ima soka.', 'There is no milk, but there is juice.'],
      ['Ana', 'Može čaša soka.', 'A glass of juice, then.'], ['Marko', 'Hoćeš i parče torte?', 'Do you want a piece of cake too?'],
      ['Ana', 'Može malo. Hvala!', 'A little. Thanks!'], ['Marko', 'Posle ručka idemo kod Jelene.', 'After lunch we are going to Jelena\'s.'],
      ['Ana', 'Dobro, ali ne pre pet.', 'OK, but not before five.'],
    ],
  },
  {
    id: 'a2-02', level: 'A2', title: 'Yesterday', goal: 'Talk about the past',
    note: `# Past tense
Short "to be" + a past form of the verb. The past form ends in -o (man), -la (woman), -li (group):
- {raditi → radio / radila / radili}
- {gledati → gledao / gledala}
- {biti → bio / bila} (was)
Some are irregular: {ići → išao / išla}, {jesti → jeo / jela}, {reći → rekao / rekla}.
{Ja sam radio} = I worked (man). {Ona je bila kod kuće} = She was at home.
Word order: {sam} goes second: {Juče sam radio.}
Not: {Nisam radio} = I didn't work.`,
    words: [
      ['bio / bila', 'was (m / f)'], ['išao / išla', 'went (m / f)'], ['radio / radila', 'worked (m / f)'], ['video / videla', 'saw (m / f)'],
      ['jeo / jela', 'ate (m / f)'], ['pio / pila', 'drank (m / f)'], ['rekao / rekla', 'said (m / f)'], ['kupio / kupila', 'bought (m / f)'],
      ['sinoć', 'last night'], ['prošle nedelje', 'last week'], ['prošle godine', 'last year'], ['pre dve godine', 'two years ago'],
      ['odmor', 'vacation, rest'], ['putovanje', 'trip'], ['šetati', 'to walk around (šetam)'], ['divno', 'wonderful'], ['ceo', 'whole'],
    ],
    sentences: [
      ['Juče sam bio kod kuće.', 'Yesterday I was at home.'], ['Ona je kupila novi telefon.', 'She bought a new phone.'],
      ['Šta ste radili za vikend?', 'What did you do at the weekend?'], ['Bili smo na moru.', 'We were at the seaside.'],
      ['Sinoć sam gledao film.', 'Last night I watched a film.'], ['Nisam video Marka.', 'I didn\'t see Marko.'], ['Gde si bila?', 'Where were you? (to a woman)'],
    ],
    gaps: [
      ['Juče ___ radio.', 'sam', 'Yesterday I worked.'], ['Ana je ___ u školi.', 'bila', 'Ana was at school. (biti)'],
      ['Mi smo ___ film.', 'gledali', 'We watched a film. (gledati)'], ['Oni su ___ u Grčku.', 'išli', 'They went to Greece. (ići)'],
      ['Sinoć sam ___ picu.', 'jeo', 'Last night I ate pizza. (man, jesti)'], ['___ sam video Marka.', 'Nisam', 'I didn\'t see Marko.'],
    ],
    dialogue: [
      ['Marko', 'Gde si bila za vikend?', 'Where were you at the weekend?'], ['Ana', 'Bila sam u Novom Sadu.', 'I was in Novi Sad.'],
      ['Marko', 'Lepo! Šta ste radili?', 'Nice! What did you do?'], ['Ana', 'Šetali smo pored Dunava i jeli ribu.', 'We walked by the Danube and ate fish.'],
      ['Marko', 'Jeste li bili na tvrđavi?', 'Were you at the fortress?'], ['Ana', 'Jesmo! Bilo je divno.', 'We were! It was wonderful.'],
      ['Marko', 'Ja sam ceo vikend radio.', 'I worked the whole weekend.'],
    ],
  },
  {
    id: 'a2-03', level: 'A2', title: 'Tomorrow', goal: 'Talk about the future and your plans',
    note: `# Future tense
Short "will" + the verb's base form: {ću, ćeš, će, ćemo, ćete, će}.
- {Ja ću raditi.} I will work.
- At the start of a sentence they join: {Radiću.} {Gledaćemo film.} (drop -ti, add ću)
- Verbs ending in -ći stay apart: {Ići ću.}
Won't: {neću, nećeš, neće…}: {Neću ići.}
Questions: {Hoćeš li doći?} = Will you come?
{biće} = it will be: {Biće lepo.}`,
    words: [
      ['ću', 'I will'], ['neću', 'I won\'t'], ['sledeće nedelje', 'next week'], ['sledeće godine', 'next year'], ['kasnije', 'later'],
      ['uskoro', 'soon'], ['možda', 'maybe'], ['sigurno', 'surely, for sure'], ['planirati', 'to plan (planiram)'], ['posetiti', 'to visit (posetim)'],
      ['leto', 'summer'], ['preseliti se', 'to move house (preselim se)'], ['naći', 'to find (nađem)'], ['doći', 'to come (dođem)'],
      ['stvarno', 'really'], ['biće', 'it will be'],
    ],
    sentences: [
      ['Sutra ću učiti srpski.', 'Tomorrow I will study Serbian.'], ['Videćemo se kasnije.', 'We will see each other later.'],
      ['Preseliću se u Beograd.', 'I will move to Belgrade.'], ['Neću piti kafu.', 'I won\'t drink coffee.'],
      ['Hoćeš li doći u subotu?', 'Will you come on Saturday?'], ['Možda ću ići na more.', 'Maybe I will go to the seaside.'], ['Biće lepo vreme.', 'The weather will be nice.'],
    ],
    gaps: [
      ['Sutra ___ raditi.', 'ću', 'Tomorrow I will work.'], ['Ona ___ doći kasnije.', 'će', 'She will come later.'],
      ['Mi ___ putovati u junu.', 'ćemo', 'We will travel in June.'], ['Ja ___ ići.', 'neću', 'I won\'t go.'],
      ['Šta ___ raditi sutra?', 'ćeš', 'What will you do tomorrow?'], ['___ li doći?', 'Hoćeš', 'Will you come?'],
    ],
    dialogue: [
      ['Ana', 'Šta ćeš raditi ovog leta?', 'What will you do this summer?'], ['Marko', 'Ići ću na more u Crnu Goru.', 'I will go to the seaside in Montenegro.'],
      ['Ana', 'Super! Kada?', 'Great! When?'], ['Marko', 'U julu. A ti?', 'In July. And you?'],
      ['Ana', 'Ja ću se preseliti u Beograd!', 'I will move to Belgrade!'], ['Marko', 'Stvarno? To je odlično!', 'Really? That is great!'],
      ['Ana', 'Da, naći ću stan i posao.', 'Yes, I will find a flat and a job.'],
    ],
  },
  {
    id: 'a2-04', level: 'A2', title: 'Giving and telling', goal: 'Use the dative: to whom, for whom',
    note: `# The dative case: to someone
- Masculine and neuter: add -u: {Marko → Marku}, {brat → bratu}
- Feminine: -a → -i: {Ana → Ani}, {mama → mami}, {sestra → sestri}
# Short pronouns (to me, to you…)
{mi} me · {ti} you · {mu} him · {joj} her · {nam} us · {vam} you (many) · {im} them
These go second in the sentence: {Kupiću joj poklon.} {Daj mi vodu.}
Verbs that use it: {dati} (give), {poslati} (send), {reći} (tell), {pokazati} (show), {pomoći} (help), {pisati} (write to).`,
    words: [
      ['dati', 'to give (dam)'], ['poslati', 'to send (pošaljem)'], ['reći', 'to say, tell (kažem)'], ['pokazati', 'to show (pokažem)'],
      ['pomoći', 'to help (pomognem)'], ['objasniti', 'to explain (objasnim)'], ['poklon', 'gift'], ['poruka', 'message'],
      ['pismo', 'letter'], ['rođendan', 'birthday'], ['mi', 'to me'], ['ti', 'to you'], ['mu', 'to him'], ['joj', 'to her'],
      ['nam', 'to us'], ['im', 'to them'], ['istina', 'truth'], ['ideja', 'idea'],
    ],
    sentences: [
      ['Daj mi vodu, molim te.', 'Give me the water, please.'], ['Pišem pismo baki.', 'I am writing a letter to grandma.'], ['Kupiću joj poklon.', 'I will buy her a gift.'],
      ['Možeš li mi pomoći?', 'Can you help me?'], ['Pokaži mi slike.', 'Show me the pictures.'], ['Rekao sam mu istinu.', 'I told him the truth.'], ['Srećan rođendan!', 'Happy birthday!'],
    ],
    gaps: [
      ['Dajem poklon ___.', 'Ani', 'I am giving a gift to Ana.'], ['Pošalji ___ poruku.', 'mi', 'Send me a message.'],
      ['Kupio sam ___ cveće.', 'mami', 'I bought flowers for mom. (mama)'], ['Reći ću ___ sutra.', 'mu', 'I will tell him tomorrow.'],
      ['Pokazaću ___ grad.', 'vam', 'I will show you (all) the city.'], ['Dao sam knjigu ___.', 'bratu', 'I gave the book to my brother.'],
    ],
    dialogue: [
      ['Marko', 'Sutra je Anin rođendan.', 'Tomorrow is Ana\'s birthday.'], ['Jelena', 'Stvarno? Šta ćeš joj kupiti?', 'Really? What will you buy her?'],
      ['Marko', 'Ne znam. Možeš li mi pomoći?', 'I don\'t know. Can you help me?'], ['Jelena', 'Kupi joj knjigu. Ona voli da čita.', 'Buy her a book. She loves to read.'],
      ['Marko', 'Dobra ideja!', 'Good idea!'], ['Jelena', 'I pošalji mi sliku poklona!', 'And send me a picture of the gift!'],
    ],
  },
  {
    id: 'a2-05', level: 'A2', title: 'Likes and feelings', goal: 'Say what you like and how you feel',
    note: `# "It pleases me"
Serbian often says "it pleases me" instead of "I like it":
- {Sviđa mi se Beograd.} I like Belgrade.
- More than one thing: {Sviđaju mi se ove pesme.}
- Someone else: {Ani se sviđa muzika.} Ana likes the music.
{volim} is stronger and more general: {Volim kafu.}
# Feelings with "to me"
{Hladno mi je} (I'm cold), {toplo mi je} (I'm warm), {dosadno mi je} (I'm bored), {žao mi je} (I'm sorry), {muka mi je} (I feel sick), {svejedno mi je} (I don't mind).
{Treba mi…} = I need…: {Treba mi pomoć.}`,
    words: [
      ['sviđa mi se', 'I like it'], ['ne sviđa mi se', 'I don\'t like it'], ['hladno mi je', 'I am cold'], ['toplo mi je', 'I am warm'],
      ['žao mi je', 'I am sorry'], ['dosadno mi je', 'I am bored'], ['muka mi je', 'I feel sick'], ['svejedno mi je', 'I don\'t mind'],
      ['treba mi', 'I need'], ['muzika', 'music'], ['pesma', 'song'], ['hrana', 'food'], ['omiljen', 'favorite'],
      ['mrzeti', 'to hate (mrzim)'], ['obožavati', 'to adore (obožavam)'], ['previše', 'too much'], ['pomoć', 'help'],
    ],
    sentences: [
      ['Sviđa mi se Beograd.', 'I like Belgrade.'], ['Ne sviđa mi se ova hrana.', 'I don\'t like this food.'], ['Žao mi je.', 'I am sorry.'],
      ['Treba mi pomoć.', 'I need help.'], ['Koja ti je omiljena pesma?', 'What is your favorite song?'], ['Dosadno mi je kod kuće.', 'I am bored at home.'],
      ['Svejedno mi je.', 'I don\'t mind.'],
    ],
    gaps: [
      ['Sviđa ___ se ovaj grad.', 'mi', 'I like this city.'], ['Da li ___ se sviđa?', 'ti', 'Do you like it?'], ['Hladno mi ___.', 'je', 'I am cold.'],
      ['___ mi je, ne mogu.', 'Žao', 'I am sorry, I can\'t.'], ['Ani se ___ muzika.', 'sviđa', 'Ana likes the music.'], ['___ mi pomoć.', 'Treba', 'I need help.'],
    ],
    dialogue: [
      ['Marko', 'Kako ti se sviđa Beograd?', 'How do you like Belgrade?'], ['Ana', 'Jako mi se sviđa! Ljudi su divni.', 'I like it a lot! The people are wonderful.'],
      ['Marko', 'A hrana?', 'And the food?'], ['Ana', 'Obožavam ćevape i ajvar!', 'I adore ćevapi and ajvar!'],
      ['Marko', 'A šta ti se ne sviđa?', 'And what don\'t you like?'], ['Ana', 'Zimi mi je previše hladno.', 'In winter I am too cold.'], ['Marko', 'Ha, i meni!', 'Ha, me too!'],
    ],
  },
  {
    id: 'a2-06', level: 'A2', title: 'With and by', goal: 'Use the instrumental: with whom, by what',
    note: `# The instrumental case
- Masculine and neuter: add -om (or -em after č, ć, š, ž, j, lj, nj): {autobus → autobusom}, {prijatelj → prijateljem}
- Feminine: -a → -om: {Jelena → Jelenom}, {kašika → kašikom}
# When to use it
- With someone: {sa} + instrumental: {sa Markom}, {sa sestrom}
- With a tool or by transport, no {sa}: {jedem kašikom} (with a spoon), {putujem vozom}
- {pod stolom} (under the table), {za stolom} (at the table)
- {Bavim se sportom} = I do sport. {Čime se baviš?} = What do you do?
Pronouns: {sa mnom} (with me), {sa tobom}, {s njim} (with him), {s njom} (with her).`,
    words: [
      ['sa', 'with'], ['sa mnom', 'with me'], ['sa tobom', 'with you'], ['s njim', 'with him'], ['s njom', 'with her'],
      ['pod', 'under'], ['za stolom', 'at the table'], ['nož', 'knife'], ['viljuška', 'fork'], ['kašika', 'spoon'],
      ['kola', 'car'], ['baviti se', 'to do (as hobby or job)'], ['sport', 'sport'], ['razgovarati', 'to talk (razgovaram)'],
      ['koncert', 'concert'], ['svirati', 'to play music (sviram)'], ['naravno', 'of course'], ['šef', 'boss'],
    ],
    sentences: [
      ['Idem u bioskop sa prijateljem.', 'I am going to the cinema with a friend.'], ['Putujem autobusom.', 'I travel by bus.'], ['Bavim se sportom.', 'I do sport.'],
      ['Pođi sa mnom!', 'Come with me!'], ['Razgovarao sam sa šefom.', 'I talked with the boss.'], ['Jedemo za stolom.', 'We eat at the table.'],
      ['Mačka spava pod stolom.', 'The cat sleeps under the table.'],
    ],
    gaps: [
      ['Idem u bioskop sa ___.', 'Markom', 'I am going to the cinema with Marko.'], ['Jedem supu ___.', 'kašikom', 'I eat soup with a spoon. (kašika)'],
      ['Putujem ___.', 'vozom', 'I travel by train. (voz)'], ['Pođi sa ___.', 'mnom', 'Come with me.'],
      ['Razgovaram sa ___.', 'sestrom', 'I am talking with my sister. (sestra)'], ['Mačka je pod ___.', 'stolom', 'The cat is under the table. (sto)'],
    ],
    dialogue: [
      ['Ana', 'Sa kim ideš na koncert?', 'Who are you going to the concert with?'], ['Marko', 'Sa Jelenom i njenim bratom.', 'With Jelena and her brother.'],
      ['Ana', 'Mogu li i ja sa vama?', 'Can I come with you too?'], ['Marko', 'Naravno! Idemo autobusom u osam.', 'Of course! We are taking the bus at eight.'],
      ['Ana', 'Odlično. Čime se bavi njen brat?', 'Great. What does her brother do?'], ['Marko', 'On je muzičar. Svira gitaru.', 'He is a musician. He plays guitar.'],
    ],
  },
  {
    id: 'a2-07', level: 'A2', title: 'Him, her, them', goal: 'Use short pronouns and Serbian word order',
    note: `# Short pronouns for the person you see, call, love…
{me} me · {te} you · {ga} him / it · {je} her / it · {nas} us · {vas} you (many) · {ih} them
- {Vidim ga.} I see him.
- {Volim te.} I love you.
- {Marko me zove.} Marko is calling me.
# The "second place" rule
Short words ({sam, si, je, ću, ćeš, mi, ti, me, te, ga, se, li}) go in second place in the sentence:
- {Video sam ga juče.} I saw him yesterday.
- {Juče sam ga video.} Same meaning.
When there are several, the order is: {li}, then "to be"/"will", then to-whom, then whom, then {se}, and {je} last.`,
    words: [
      ['me', 'me'], ['te', 'you'], ['ga', 'him, it'], ['je', 'her, it'], ['nas', 'us'], ['vas', 'you (many)'], ['ih', 'them'],
      ['zvati', 'to call (zovem)'], ['sresti', 'to meet (sretnem)'], ['čuti', 'to hear (čujem)'], ['razumeti', 'to understand (razumem)'],
      ['pozvati', 'to invite (pozovem)'], ['sećati se', 'to remember (sećam se)'], ['zaboraviti', 'to forget (zaboravim)'],
      ['ostaviti', 'to leave something (ostavim)'], ['novčanik', 'wallet'], ['halo', 'hello (on the phone)'], ['slabo', 'badly, weakly'],
    ],
    sentences: [
      ['Volim te.', 'I love you.'], ['Ne razumem te.', 'I don\'t understand you.'], ['Video sam ga juče.', 'I saw him yesterday.'],
      ['Zovi me sutra.', 'Call me tomorrow.'], ['Ne sećam se.', 'I don\'t remember.'], ['Zaboravio sam ga kod kuće.', 'I forgot it at home.'], ['Čuješ li me?', 'Can you hear me?'],
    ],
    gaps: [
      ['Vidim ___.', 'ga', 'I see him.'], ['Volim ___.', 'te', 'I love you.'], ['Marko ___ zove.', 'me', 'Marko is calling me.'],
      ['Gde su ključevi? Ne vidim ___.', 'ih', 'Where are the keys? I don\'t see them.'], ['Razumeš li ___?', 'me', 'Do you understand me?'],
      ['Pozvaću ___ na večeru.', 'vas', 'I will invite you (all) to dinner.'],
    ],
    dialogue: [
      ['Marko', 'Halo, Ana? Čuješ li me?', 'Hello, Ana? Can you hear me?'], ['Ana', 'Slabo te čujem.', 'I can barely hear you.'],
      ['Marko', 'Jesi li videla moj novčanik?', 'Have you seen my wallet?'], ['Ana', 'Jesam, ostavio si ga kod mene.', 'Yes, you left it at my place.'],
      ['Marko', 'Hvala bogu! Doći ću po njega.', 'Thank God! I will come and get it.'], ['Ana', 'Dobro, čekam te.', 'OK, I am waiting for you.'],
    ],
  },
  {
    id: 'a2-08', level: 'A2', title: 'Renting a flat', goal: 'Give orders and requests, and talk about a home',
    note: `# Telling people what to do
To a friend, take the "they" form and change the end:
- {gledaju → gledaj!} (watch!) · {rade → radi!} (do!) · {pišu → piši!} (write!)
- Common irregular ones: {idi!} (go!), {dođi!} (come!), {uzmi!} (take!), {daj!} (give!)
Polite or to many people: add -te: {gledajte, radite, dođite, uđite} (come in).
Don't: {nemoj} + {da} + present: {Nemoj da kasniš!} Don't be late! Polite: {Nemojte da brinete.}`,
    words: [
      ['soba', 'room'], ['kuhinja', 'kitchen'], ['kupatilo', 'bathroom'], ['spavaća soba', 'bedroom'], ['dnevna soba', 'living room'],
      ['sprat', 'floor (level)'], ['lift', 'elevator'], ['kirija', 'rent'], ['depozit', 'deposit'], ['namešten', 'furnished'],
      ['gazda', 'landlord'], ['struja', 'electricity'], ['grejanje', 'heating'], ['iznajmiti', 'to rent (iznajmim)'], ['terasa', 'balcony'],
      ['uđite', 'come in (polite)'], ['nemoj', 'don\'t'], ['brinuti', 'to worry (brinem)'], ['prozor', 'window'], ['mesečno', 'monthly'],
    ],
    sentences: [
      ['Koliko je kirija?', 'How much is the rent?'], ['Stan je namešten.', 'The flat is furnished.'], ['Da li je grejanje uračunato?', 'Is heating included?'],
      ['Uđite, slobodno.', 'Come in, please.'], ['Pogledajte kuhinju.', 'Take a look at the kitchen.'], ['Imam dve sobe i terasu.', 'I have two rooms and a balcony.'],
      ['Nemoj da brineš.', 'Don\'t worry.'],
    ],
    gaps: [
      ['___ unutra!', 'Uđite', 'Come in! (polite)'], ['___ mi ključ.', 'Daj', 'Give me the key.'], ['___ da kasniš!', 'Nemoj', 'Don\'t be late!'],
      ['___ prozor, hladno je.', 'Zatvori', 'Close the window, it\'s cold.'], ['Stan je na trećem ___.', 'spratu', 'The flat is on the third floor. (sprat)'],
      ['Koliko je ___?', 'kirija', 'How much is the rent?'],
    ],
    dialogue: [
      ['Gazda', 'Dobar dan, uđite. Ovo je stan.', 'Good day, come in. This is the flat.'], ['Ana', 'Lep je! Koliko ima soba?', 'It is nice! How many rooms are there?'],
      ['Gazda', 'Dve sobe, kuhinja i kupatilo.', 'Two rooms, a kitchen and a bathroom.'], ['Ana', 'Koliko je kirija?', 'How much is the rent?'],
      ['Gazda', 'Četiristo evra mesečno, plus struja.', 'Four hundred euros a month, plus electricity.'], ['Ana', 'A depozit?', 'And the deposit?'],
      ['Gazda', 'Jedna kirija. Pogledajte terasu!', 'One month\'s rent. Take a look at the balcony!'], ['Ana', 'Divno. Uzimam ga!', 'Wonderful. I\'ll take it!'],
    ],
  },
  {
    id: 'a2-09', level: 'A2', title: 'At the doctor', goal: 'Say what hurts and use must, can and may',
    note: `# What hurts
{Boli me glava.} = My head hurts (word for word: "the head hurts me"). More than one thing: {Bole me leđa.}
# Must, can, may, need
- {moram} I must · {mogu} I can · {smem} I am allowed · {treba} it is needed
- They are followed by {da} + present: {Moram da idem.} {Ne mogu da dođem.} {Ne smete da pijete.}
- {Treba da se odmaraš.} You should rest.
{Kako se osećate?} = How do you feel?`,
    words: [
      ['glava', 'head'], ['stomak', 'stomach'], ['grlo', 'throat'], ['zub', 'tooth'], ['leđa', 'back'], ['uvo', 'ear'],
      ['temperatura', 'fever, temperature'], ['kašalj', 'cough'], ['prehlada', 'a cold'], ['lek', 'medicine'], ['recept', 'prescription'],
      ['boli me', 'it hurts (me)'], ['bolestan', 'sick'], ['morati', 'must (moram)'], ['moći', 'can (mogu)'], ['smeti', 'to be allowed (smem)'],
      ['odmarati se', 'to rest (odmaram se)'], ['osećati se', 'to feel (osećam se)'], ['ostati', 'to stay (ostanem)'],
    ],
    sentences: [
      ['Boli me grlo.', 'My throat hurts.'], ['Imam temperaturu i kašalj.', 'I have a fever and a cough.'], ['Moram da idem u apoteku.', 'I must go to the pharmacy.'],
      ['Ne smete da pijete alkohol.', 'You must not drink alcohol.'], ['Kako se osećate?', 'How do you feel?'], ['Bolestan sam.', 'I am sick.'],
      ['Treba mi lek za glavu.', 'I need medicine for a headache.'],
    ],
    gaps: [
      ['Boli ___ glava.', 'me', 'I have a headache.'], ['___ da idem kod doktora.', 'Moram', 'I must go to the doctor.'],
      ['Ne ___ da dođem.', 'mogu', 'I can\'t come.'], ['Imam ___.', 'temperaturu', 'I have a fever. (temperatura)'],
      ['Uzmite ovaj ___.', 'lek', 'Take this medicine.'], ['Morate da se ___.', 'odmarate', 'You must rest.'],
    ],
    dialogue: [
      ['Doktor', 'Dobar dan. Šta vas boli?', 'Good day. What hurts?'], ['Ana', 'Boli me grlo i imam temperaturu.', 'My throat hurts and I have a fever.'],
      ['Doktor', 'Od kada?', 'Since when?'], ['Ana', 'Od juče. I imam kašalj.', 'Since yesterday. And I have a cough.'],
      ['Doktor', 'To je prehlada. Evo vam recept.', 'It is a cold. Here is your prescription.'], ['Ana', 'Moram li da ostanem kod kuće?', 'Do I have to stay at home?'],
      ['Doktor', 'Da, odmarajte se tri dana i pijte mnogo čaja.', 'Yes, rest for three days and drink a lot of tea.'],
    ],
  },
  {
    id: 'a2-10', level: 'A2', title: 'Clothes and comparing', goal: 'Shop for clothes and compare things',
    note: `# Bigger, cheaper, better
Add -iji to the adjective: {jeftin → jeftiniji} (cheaper), {nov → noviji}.
Many are irregular, learn them as words: {dobar → bolji}, {loš → gori}, {veliki → veći}, {mali → manji}, {lep → lepši}, {skup → skuplji}, {dug → duži}, {kratak → kraći}.
"than" = {nego} or {od} + genitive: {Beograd je veći nego Novi Sad.} {Veći je od Novog Sada.}
# The best
Add {naj-}: {najbolji} (the best), {najveći} (the biggest), {najlepši}.`,
    words: [
      ['majica', 't-shirt'], ['košulja', 'shirt'], ['pantalone', 'trousers'], ['haljina', 'dress'], ['suknja', 'skirt'],
      ['jakna', 'jacket'], ['cipele', 'shoes'], ['patike', 'sneakers'], ['veličina', 'size'], ['probati', 'to try (probam)'],
      ['kabina', 'fitting room'], ['bolji', 'better'], ['gori', 'worse'], ['veći', 'bigger'], ['manji', 'smaller'],
      ['jeftiniji', 'cheaper'], ['skuplji', 'more expensive'], ['najbolji', 'the best'], ['nego', 'than'], ['popust', 'discount'],
    ],
    sentences: [
      ['Mogu li da probam ovo?', 'Can I try this on?'], ['Gde je kabina?', 'Where is the fitting room?'], ['Imate li manju veličinu?', 'Do you have a smaller size?'],
      ['Ova majica je lepša.', 'This t-shirt is nicer.'], ['Patike su skuplje nego cipele.', 'The sneakers are more expensive than the shoes.'],
      ['To je najbolji poklon!', 'That is the best gift!'], ['Uzeću ovu košulju.', 'I will take this shirt.'],
    ],
    gaps: [
      ['Ova jakna je ___ od one.', 'jeftinija', 'This jacket is cheaper than that one. (jeftin)'], ['Imate li ___ veličinu?', 'veću', 'Do you have a bigger size?'],
      ['Ovo je ___ restoran u gradu.', 'najbolji', 'This is the best restaurant in town.'], ['Beograd je veći ___ Novi Sad.', 'nego', 'Belgrade is bigger than Novi Sad.'],
      ['Mogu li da ___ ovu haljinu?', 'probam', 'Can I try on this dress?'], ['Danas je ___ dvadeset odsto.', 'popust', 'Today there is a twenty percent discount.'],
    ],
    dialogue: [
      ['Ana', 'Izvinite, imate li ovu haljinu u većoj veličini?', 'Excuse me, do you have this dress in a bigger size?'],
      ['Prodavačica', 'Imamo. Izvolite, probajte.', 'We do. Here you go, try it on.'], ['Ana', 'Hvala. Gde je kabina?', 'Thanks. Where is the fitting room?'],
      ['Prodavačica', 'Tamo desno.', 'Over there on the right.'], ['Ana', 'Ova je bolja, ali je skuplja.', 'This one is better, but it is more expensive.'],
      ['Prodavačica', 'Danas je popust dvadeset odsto.', 'Today there is a twenty percent discount.'], ['Ana', 'Super, uzimam je!', 'Great, I\'ll take it!'],
    ],
  },
  {
    id: 'a2-11', level: 'A2', title: 'Weather and seasons', goal: 'Talk about the weather, seasons and months',
    note: `# Weather
- {Pada kiša.} It is raining. {Pada sneg.} It is snowing.
- {Duva vetar.} It is windy.
- {Sunčano je. Oblačno je. Toplo je. Hladno je.}
- {Kakvo je vreme?} = What is the weather like? ({vreme} means both weather and time)
# Seasons and months
{proleće, leto, jesen, zima}. In winter = {zimi}, in summer = {leti}, in spring = {u proleće}, in autumn = {na jesen}.
Months look like English: {januar, februar, mart, april, maj, jun, jul, avgust, septembar, oktobar, novembar, decembar}. In June = {u junu}.`,
    words: [
      ['vreme', 'weather; time'], ['kiša', 'rain'], ['sneg', 'snow'], ['vetar', 'wind'], ['sunce', 'sun'], ['oblak', 'cloud'],
      ['sunčano', 'sunny'], ['oblačno', 'cloudy'], ['pada', 'it falls (rain, snow)'], ['prognoza', 'forecast'], ['stepen', 'degree'],
      ['proleće', 'spring'], ['jesen', 'autumn'], ['zimi', 'in winter'], ['leti', 'in summer'], ['vrućina', 'heat'], ['magla', 'fog'], ['užasno', 'terrible'],
    ],
    sentences: [
      ['Kakvo je vreme?', 'What is the weather like?'], ['Pada kiša, uzmi kišobran.', 'It is raining, take an umbrella.'], ['Sutra će biti sunčano.', 'Tomorrow will be sunny.'],
      ['Leti je jako toplo.', 'In summer it is very warm.'], ['Napolju je minus pet.', 'It is minus five outside.'], ['Volim proleće.', 'I love spring.'],
      ['Kakva je prognoza za vikend?', 'What is the forecast for the weekend?'],
    ],
    gaps: [
      ['Danas pada ___.', 'kiša', 'Today it is raining.'], ['Kakvo je ___ danas?', 'vreme', 'What is the weather like today?'],
      ['Napolju je dvadeset ___.', 'stepeni', 'It is twenty degrees outside.'], ['___ je hladno.', 'Zimi', 'In winter it is cold.'],
      ['Sutra će biti ___.', 'sunčano', 'Tomorrow will be sunny.'], ['Duva ___.', 'vetar', 'It is windy.'],
    ],
    dialogue: [
      ['Marko', 'Kakvo je vreme napolju?', 'What is the weather like outside?'], ['Ana', 'Užasno. Pada kiša i duva vetar.', 'Terrible. It is raining and windy.'],
      ['Marko', 'A kakva je prognoza za sutra?', 'And what is the forecast for tomorrow?'], ['Ana', 'Sutra će biti sunčano i toplije.', 'Tomorrow will be sunny and warmer.'],
      ['Marko', 'Super, onda idemo na Adu!', 'Great, then we are going to Ada!'], ['Ana', 'Može, ako ne bude kiše.', 'Sure, if there is no rain.'],
    ],
  },
  {
    id: 'a2-12', level: 'A2', title: 'Plans with friends', goal: 'Use "se" verbs and "da" + verb',
    note: `# Verbs with se
Many verbs come with {se}. It often means "oneself" or "each other":
- {zvati se} (to be called), {buditi se} (to wake up), {osećati se} (to feel), {nadati se} (to hope), {bojati se} (to be afraid)
- {Vidimo se!} See you! (see each other)
- {se} goes in second place: {Budim se u sedam.} {Ja se budim u sedam.}
# I want to go
Serbian likes {da} + present tense where English uses "to": {Hoću da idem.} (I want to go), {Pokušavam da govorim srpski.} (I try to speak Serbian).
{naći se} = to meet up: {Hoćeš da se nađemo?} Do you want to meet up?`,
    words: [
      ['buditi se', 'to wake up (budim se)'], ['oblačiti se', 'to get dressed (oblačim se)'], ['tuširati se', 'to shower (tuširam se)'],
      ['vratiti se', 'to come back (vratim se)'], ['nadati se', 'to hope (nadam se)'], ['bojati se', 'to be afraid (bojim se)'],
      ['smejati se', 'to laugh (smejem se)'], ['naći se', 'to meet up (nađem se)'], ['odlučiti', 'to decide (odlučim)'],
      ['pokušati', 'to try (pokušam)'], ['uživati', 'to enjoy (uživam)'], ['žuriti', 'to hurry (žurim)'], ['zakasniti', 'to be late (zakasnim)'],
      ['ništa posebno', 'nothing special'], ['u podne', 'at noon'],
    ],
    sentences: [
      ['Budim se rano.', 'I wake up early.'], ['Kako se osećaš?', 'How do you feel?'], ['Hoću da učim srpski.', 'I want to learn Serbian.'],
      ['Vidimo se sutra.', 'See you tomorrow.'], ['Nadam se da si dobro.', 'I hope you are well.'], ['Bojim se pasa.', 'I am afraid of dogs.'], ['Moram da žurim.', 'I must hurry.'],
    ],
    gaps: [
      ['Budim ___ u sedam.', 'se', 'I wake up at seven.'], ['Hoću ___ idem kući.', 'da', 'I want to go home.'], ['Kako se ___?', 'osećaš', 'How do you feel?'],
      ['Vratiću se ___.', 'sutra', 'I will come back tomorrow.'], ['Nadam ___ da ćeš doći.', 'se', 'I hope you will come.'],
      ['Pokušavam da ___ srpski.', 'govorim', 'I am trying to speak Serbian.'],
    ],
    dialogue: [
      ['Ana', 'Šta radiš u subotu?', 'What are you doing on Saturday?'], ['Marko', 'Ništa posebno. Hoćeš da se nađemo?', 'Nothing special. Do you want to meet up?'],
      ['Ana', 'Može! Želim da vidim Kalemegdan.', 'Sure! I want to see Kalemegdan.'], ['Marko', 'Odlično, naći ćemo se kod spomenika u podne.', 'Great, we will meet at the monument at noon.'],
      ['Ana', 'Ne smem da zakasnim!', 'I must not be late!'], ['Marko', 'Ne brini, čekaću te.', 'Don\'t worry, I will wait for you.'],
    ],
  },
  {
    id: 'a2-13', level: 'A2', title: 'Eating out', goal: 'Book a table, order food and know Serbian dishes',
    note: `# At the restaurant
- {Sto za dvoje, molim.} A table for two, please.
- {Šta preporučujete?} What do you recommend?
- {Ja ću…} = I will have…: {Ja ću ćevape.}
- {Možemo li da platimo karticom?} Can we pay by card?
- {Prijatno!} = Enjoy your meal! (also a polite goodbye)
# Serbian classics
{ćevapi} (grilled minced meat), {pljeskavica} (big grilled patty), {sarma} (cabbage rolls), {ajvar} (red pepper spread), {šopska salata} (tomato, cucumber, cheese), {gibanica} (cheese pie), {kajmak} (creamy dairy spread).`,
    words: [
      ['jelovnik', 'menu'], ['predjelo', 'starter'], ['glavno jelo', 'main course'], ['dezert', 'dessert'], ['supa', 'soup'],
      ['salata', 'salad'], ['ćevapi', 'ćevapi (grilled meat)'], ['pljeskavica', 'pljeskavica (grilled patty)'], ['sarma', 'cabbage rolls'],
      ['ajvar', 'red pepper spread'], ['rezervacija', 'reservation'], ['preporučiti', 'to recommend (preporučim)'], ['napojnica', 'tip'],
      ['gladan', 'hungry'], ['žedan', 'thirsty'], ['prijatno', 'enjoy your meal'], ['platiti', 'to pay (platim)'], ['kartica', 'card'],
    ],
    sentences: [
      ['Sto za dvoje, molim.', 'A table for two, please.'], ['Šta preporučujete?', 'What do you recommend?'], ['Ja ću pljeskavicu sa salatom.', 'I will have a pljeskavica with salad.'],
      ['Ovo je jako ukusno.', 'This is very tasty.'], ['Možemo li da platimo karticom?', 'Can we pay by card?'], ['Prijatno!', 'Enjoy your meal!'], ['Gladan sam kao vuk.', 'I am hungry as a wolf.'],
    ],
    gaps: [
      ['Imate li ___ za dvoje?', 'sto', 'Do you have a table for two?'], ['Šta nam ___?', 'preporučujete', 'What do you recommend to us?'],
      ['Gladan ___.', 'sam', 'I am hungry.'], ['Donesite nam ___, molim vas.', 'jelovnik', 'Bring us the menu, please.'],
      ['Za glavno ___ hoću sarmu.', 'jelo', 'For the main course I want sarma.'], ['Možemo li da platimo ___?', 'karticom', 'Can we pay by card? (kartica)'],
    ],
    dialogue: [
      ['Konobar', 'Dobro veče. Imate li rezervaciju?', 'Good evening. Do you have a reservation?'], ['Marko', 'Nemamo. Imate li sto za dvoje?', 'No. Do you have a table for two?'],
      ['Konobar', 'Imamo, izvolite. Evo jelovnik.', 'We do, this way. Here is the menu.'], ['Ana', 'Šta preporučujete?', 'What do you recommend?'],
      ['Konobar', 'Naša sarma je najbolja u gradu.', 'Our sarma is the best in town.'], ['Ana', 'Onda sarmu i šopsku salatu.', 'Then sarma and a šopska salad.'],
      ['Marko', 'A ja ću ćevape.', 'And I will have ćevapi.'], ['Konobar', 'Odlično. Prijatno!', 'Excellent. Enjoy!'],
    ],
  },
];
