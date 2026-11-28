import type { Unit } from './types';

export const a1: Unit[] = [
  {
    id: 'a1-01', level: 'A1', title: 'Hello!', goal: 'Greet people, say your name, ask how they are',
    note: `# "To be": I am, you are
- {ja sam} = I am
- {ti si} = you are (to one friend)
- {on je} / {ona je} = he is / she is
You can drop {ja} and {ti}: {Ja sam Ana} and {Ana sam} both mean "I am Ana". The word {sam} then goes second.
# Friendly or polite?
Use {ti} with friends, family and kids. Use {Vi} with strangers, older people and in shops: {Kako si?} (friend) vs {Kako ste?} (polite).
{Zovem se Marko} = "My name is Marko" (word for word: "I call myself Marko").`,
    words: [
      ['zdravo', 'hello'], ['ćao', 'hi / bye'], ['dobar dan', 'good day (hello)'], ['dobro jutro', 'good morning'],
      ['dobro veče', 'good evening'], ['laku noć', 'good night'], ['doviđenja', 'goodbye'], ['molim', 'please / you\'re welcome'],
      ['hvala', 'thank you'], ['izvini', 'sorry (to a friend)'], ['izvinite', 'excuse me (polite)'], ['kako si', 'how are you (friend)'],
      ['kako ste', 'how are you (polite)'], ['dobro sam', 'I am fine'], ['zovem se', 'my name is'], ['drago mi je', 'nice to meet you'],
      ['vidimo se', 'see you'], ['i', 'and'], ['a', 'and / but (contrast)'], ['super', 'great'],
    ],
    sentences: [
      ['Zdravo, ja sam Ana.', 'Hello, I am Ana.'], ['Kako si?', 'How are you?'], ['Dobro sam, hvala.', 'I am fine, thanks.'],
      ['Zovem se Marko.', 'My name is Marko.'], ['Drago mi je.', 'Nice to meet you.'], ['Dobar dan, kako ste?', 'Good day, how are you?'],
      ['Ona je Jelena.', 'She is Jelena.'], ['Laku noć, mama.', 'Good night, mom.'],
    ],
    gaps: [
      ['Ja ___ Ana.', 'sam', 'I am Ana.'], ['Ti ___ Marko.', 'si', 'You are Marko.'], ['On ___ Petar.', 'je', 'He is Petar.'],
      ['Zovem ___ Ana.', 'se', 'My name is Ana.'], ['Drago ___ je.', 'mi', 'Nice to meet you.'], ['Kako ___?', 'ste', 'How are you? (polite)'],
    ],
    dialogue: [
      ['Ana', 'Zdravo! Ja sam Ana.', 'Hello! I am Ana.'], ['Marko', 'Ćao, Ana! Zovem se Marko.', 'Hi, Ana! My name is Marko.'],
      ['Ana', 'Drago mi je, Marko. Kako si?', 'Nice to meet you, Marko. How are you?'], ['Marko', 'Dobro sam, hvala. A ti?', 'I am fine, thanks. And you?'],
      ['Ana', 'I ja sam dobro.', 'I am fine too.'], ['Marko', 'Super! Vidimo se.', 'Great! See you.'], ['Ana', 'Ćao!', 'Bye!'],
    ],
  },
  {
    id: 'a1-02', level: 'A1', title: 'Who are you?', goal: 'Say where you are from and what you do',
    note: `# "To be", all of it
- {ja sam} I am · {mi smo} we are
- {ti si} you are · {vi ste} you are (many / polite)
- {on je, ona je, ono je} he/she/it is · {oni su} they are
# Not
Put {ni} in front: {nisam, nisi, nije, nismo, niste, nisu}. {Nisam lekar} = I am not a doctor.
# Questions
Add {li} or start with {da li}: {Da li si student?} = Are you a student?
# He or she words
Serbian nouns are masculine, feminine or neuter. Usually: ending in a consonant = masculine ({student}), ending in -a = feminine ({studentkinja}), ending in -o or -e = neuter ({selo}, {more}). Jobs and nationalities have a man's and a woman's form.
{Odakle si?} = Where are you from? {Ja sam iz Amerike} = I am from America.`,
    words: [
      ['on', 'he'], ['ona', 'she'], ['ono', 'it'], ['mi', 'we'], ['vi', 'you (many / polite)'], ['oni', 'they'],
      ['student', 'student (man)'], ['studentkinja', 'student (woman)'], ['lekar', 'doctor'], ['učitelj', 'teacher (man)'],
      ['učiteljica', 'teacher (woman)'], ['konobar', 'waiter'], ['Srbin', 'Serbian man'], ['Srpkinja', 'Serbian woman'],
      ['Amerikanac', 'American man'], ['Amerikanka', 'American woman'], ['odakle', 'where from'], ['iz', 'from, out of'],
      ['ko', 'who'], ['šta', 'what'], ['gde', 'where'], ['nisam', 'I am not'],
    ],
    sentences: [
      ['Ja sam iz Amerike.', 'I am from America.'], ['Ona je studentkinja.', 'She is a student.'], ['Mi smo prijatelji.', 'We are friends.'],
      ['Oni su iz Srbije.', 'They are from Serbia.'], ['Ja nisam lekar.', 'I am not a doctor.'], ['Odakle si ti?', 'Where are you from?'],
      ['Ko je on?', 'Who is he?'], ['Da li ste vi konobar?', 'Are you the waiter?'],
    ],
    gaps: [
      ['Mi ___ studenti.', 'smo', 'We are students.'], ['Oni ___ iz Beograda.', 'su', 'They are from Belgrade.'],
      ['Vi ___ lekar?', 'ste', 'Are you a doctor? (polite)'], ['Ja ___ Srbin.', 'nisam', 'I am not a Serb.'],
      ['Ona ___ učiteljica.', 'je', 'She is a teacher.'], ['Da li ___ ti student?', 'si', 'Are you a student?'],
    ],
    dialogue: [
      ['Marko', 'Odakle si, Ana?', 'Where are you from, Ana?'], ['Ana', 'Ja sam iz Amerike. A ti?', 'I am from America. And you?'],
      ['Marko', 'Ja sam iz Beograda.', 'I am from Belgrade.'], ['Ana', 'Šta radiš?', 'What do you do?'],
      ['Marko', 'Ja sam programer. A ti?', 'I am a programmer. And you?'], ['Ana', 'Ja sam studentkinja.', 'I am a student.'],
      ['Marko', 'Super!', 'Great!'],
    ],
  },
  {
    id: 'a1-03', level: 'A1', title: 'Numbers and prices', goal: 'Count to 100 and ask how much something costs',
    note: `# Numbers
1–10: {jedan, dva, tri, četiri, pet, šest, sedam, osam, devet, deset}
11–19 add -naest: {jedanaest, dvanaest, trinaest}… (careful: {četrnaest}, {šesnaest})
Tens: {dvadeset, trideset, četrdeset, pedeset, šezdeset, sedamdeset, osamdeset, devedeset}, then {sto} (100).
21 = {dvadeset jedan}, 35 = {trideset pet}. Just put them side by side.
# One and two change with gender
{jedan hleb} (m), {jedna kafa} (f), {jedno pivo} (n). {dva} for m/n, {dve} for f: {dve kafe}.
After numbers the noun changes its ending: {sto dinara}, {pet sati}. Copy these for now; you will learn the rule in B1.
{Koliko košta?} = How much does it cost? {Imam dvadeset godina} = I am 20 years old.`,
    words: [
      ['nula', 'zero'], ['jedan', 'one'], ['dva', 'two'], ['tri', 'three'], ['četiri', 'four'], ['pet', 'five'],
      ['šest', 'six'], ['sedam', 'seven'], ['osam', 'eight'], ['devet', 'nine'], ['deset', 'ten'], ['jedanaest', 'eleven'],
      ['dvanaest', 'twelve'], ['petnaest', 'fifteen'], ['dvadeset', 'twenty'], ['trideset', 'thirty'], ['pedeset', 'fifty'],
      ['sto', 'one hundred'], ['hiljada', 'thousand'], ['dinar', 'dinar (Serbian money)'], ['koliko', 'how much, how many'],
      ['košta', 'it costs'], ['godina', 'year'], ['broj', 'number'],
    ],
    sentences: [
      ['Koliko košta kafa?', 'How much is the coffee?'], ['To košta sto dinara.', 'That costs a hundred dinars.'],
      ['Imam dvadeset pet godina.', 'I am twenty-five years old.'], ['Koliko imaš godina?', 'How old are you?'],
      ['Jedan čaj, molim.', 'One tea, please.'], ['Dve kafe, molim.', 'Two coffees, please.'], ['Moj broj je pet šest sedam.', 'My number is five six seven.'],
    ],
    gaps: [
      ['Pet plus pet je ___.', 'deset', 'Five plus five is ten.'], ['Dva plus jedan je ___.', 'tri', 'Two plus one is three.'],
      ['Koliko ___ kafa?', 'košta', 'How much is the coffee?'], ['Imam dvadeset ___.', 'godina', 'I am twenty (years old).'],
      ['Šest plus šest je ___.', 'dvanaest', 'Six plus six is twelve.'], ['Deset puta deset je ___.', 'sto', 'Ten times ten is a hundred.'],
    ],
    dialogue: [
      ['Ana', 'Dobar dan. Koliko košta hleb?', 'Good day. How much is the bread?'], ['Prodavac', 'Sedamdeset dinara.', 'Seventy dinars.'],
      ['Ana', 'A koliko košta mleko?', 'And how much is the milk?'], ['Prodavac', 'Sto dvadeset dinara.', 'A hundred and twenty dinars.'],
      ['Ana', 'Dobro. Jedan hleb i jedno mleko, molim.', 'OK. One bread and one milk, please.'],
      ['Prodavac', 'To je sto devedeset dinara.', 'That is a hundred and ninety dinars.'], ['Ana', 'Izvolite.', 'Here you go.'],
      ['Prodavac', 'Hvala, doviđenja!', 'Thanks, goodbye!'],
    ],
  },
  {
    id: 'a1-04', level: 'A1', title: 'My family', goal: 'Talk about your family and what you have',
    note: `# To have: imati
{imam, imaš, ima, imamo, imate, imaju} = I have, you have, he/she has, we have, you have, they have.
Not having: {nemam, nemaš, nema, nemamo, nemate, nemaju}.
# My, your
They match the thing you have:
- {moj brat} (m), {moja sestra} (f), {moje dete} (n)
- {tvoj otac}, {tvoja majka}, {tvoje dete}
After {imam}, feminine words change -a to -u: {imam sestru}. Masculine people get -a: {imam brata}. (This is the accusative case, coming in unit 7.)`,
    words: [
      ['porodica', 'family'], ['majka', 'mother'], ['otac', 'father'], ['brat', 'brother'], ['sestra', 'sister'],
      ['sin', 'son'], ['ćerka', 'daughter'], ['baka', 'grandma'], ['deka', 'grandpa'], ['muž', 'husband'],
      ['žena', 'wife, woman'], ['dete', 'child'], ['deca', 'children'], ['roditelji', 'parents'], ['rođak', 'cousin (man)'],
      ['tetka', 'aunt'], ['imati', 'to have'], ['nemam', 'I don\'t have'], ['moj', 'my'], ['tvoj', 'your'], ['slika', 'picture, photo'], ['lep', 'beautiful, nice'],
    ],
    sentences: [
      ['Imam brata i sestru.', 'I have a brother and a sister.'], ['Moja majka je lekar.', 'My mother is a doctor.'],
      ['Moj otac se zove Petar.', 'My father\'s name is Petar.'], ['Ovo je moja porodica.', 'This is my family.'],
      ['Da li imaš decu?', 'Do you have children?'], ['Nemam sestru.', 'I don\'t have a sister.'], ['Moja baka živi u Beogradu.', 'My grandma lives in Belgrade.'],
    ],
    gaps: [
      ['Ovo je ___ sestra.', 'moja', 'This is my sister.'], ['Ovo je ___ brat.', 'moj', 'This is my brother.'],
      ['Ovo je ___ dete.', 'moje', 'This is my child.'], ['Mi ___ veliku porodicu.', 'imamo', 'We have a big family.'],
      ['Ja ___ sestru.', 'nemam', 'I don\'t have a sister.'], ['Oni ___ dvoje dece.', 'imaju', 'They have two children.'],
    ],
    dialogue: [
      ['Ana', 'Ko je ovo na slici?', 'Who is this in the picture?'], ['Marko', 'To je moja porodica.', 'That is my family.'],
      ['Ana', 'A ko je ovo?', 'And who is this?'], ['Marko', 'To je moja sestra Jelena. Ona je učiteljica.', 'That is my sister Jelena. She is a teacher.'],
      ['Ana', 'A ovo je tvoj brat?', 'And this is your brother?'], ['Marko', 'Ne, to je moj rođak. Nemam brata.', 'No, that is my cousin. I don\'t have a brother.'],
      ['Ana', 'Imaš lepu porodicu!', 'You have a lovely family!'], ['Marko', 'Hvala!', 'Thanks!'],
    ],
  },
  {
    id: 'a1-05', level: 'A1', title: 'At the café', goal: 'Order drinks and pay the bill',
    note: `# Ordering
When you order or want something, feminine words change -a to -u:
- {kafa} → {Jednu kafu, molim.}
- {voda} → {Želim vodu.}
Masculine and neuter things do not change: {jedan čaj}, {jedno pivo}.
# Polite words
- {izvolite} = here you go / what would you like?
- {molim vas} = please (polite)
- {Može…?} = Can I have…? {Može jedna kafa?}
- {bez} = without, {sa} = with: {kafa bez šećera}, {čaj sa mlekom}
{Domaća kafa} is strong Serbian (Turkish-style) coffee.`,
    words: [
      ['kafa', 'coffee'], ['čaj', 'tea'], ['voda', 'water'], ['kisela voda', 'sparkling water'], ['sok', 'juice'],
      ['pivo', 'beer'], ['vino', 'wine'], ['mleko', 'milk'], ['šećer', 'sugar'], ['kafić', 'café'], ['račun', 'bill'],
      ['izvolite', 'here you go'], ['želim', 'I want, I would like'], ['hoću', 'I want'], ['molim vas', 'please (polite)'],
      ['još', 'more, still'], ['bez', 'without'], ['sa', 'with'], ['čaša', 'glass'], ['šolja', 'cup'], ['odmah', 'right away'], ['domaća kafa', 'Serbian coffee'],
    ],
    sentences: [
      ['Jednu kafu, molim.', 'One coffee, please.'], ['Želim čaj sa mlekom.', 'I want tea with milk.'], ['Račun, molim vas.', 'The bill, please.'],
      ['Može još jedna kafa?', 'Can I have another coffee?'], ['Ja hoću pivo.', 'I want a beer.'], ['Kafa bez šećera, molim.', 'Coffee without sugar, please.'],
      ['Izvolite, vaša kafa.', 'Here you go, your coffee.'],
    ],
    gaps: [
      ['Želim jednu ___.', 'kafu', 'I want one coffee (kafa).'], ['Jedan ___, molim.', 'čaj', 'One tea, please.'],
      ['Račun, ___ vas.', 'molim', 'The bill, please.'], ['Kafu ___ šećera, molim.', 'bez', 'Coffee without sugar, please.'],
      ['Može ___ jedno pivo?', 'još', 'Can I have one more beer?'], ['Želim ___, molim.', 'vodu', 'I want water (voda), please.'],
    ],
    dialogue: [
      ['Konobar', 'Dobar dan, izvolite.', 'Good day, what would you like?'], ['Ana', 'Dobar dan. Jednu domaću kafu, molim.', 'Good day. One Serbian coffee, please.'],
      ['Konobar', 'Sa šećerom?', 'With sugar?'], ['Ana', 'Ne, bez šećera. I jednu kiselu vodu.', 'No, without sugar. And one sparkling water.'],
      ['Konobar', 'Odmah.', 'Right away.'], ['Ana', 'Račun, molim vas.', 'The bill, please.'],
      ['Konobar', 'Dvesta pedeset dinara.', 'Two hundred and fifty dinars.'], ['Ana', 'Izvolite. Hvala!', 'Here you go. Thanks!'],
    ],
  },
  {
    id: 'a1-06', level: 'A1', title: 'My day', goal: 'Use everyday verbs in the present tense',
    note: `# Present tense
Most verbs follow one of three patterns. Take the "I" form and change the ending:
- -am: {gledam, gledaš, gleda, gledamo, gledate, gledaju} (to watch)
- -im: {govorim, govoriš, govori, govorimo, govorite, govore} (to speak)
- -em: {pijem, piješ, pije, pijemo, pijete, piju} (to drink)
Learn each new verb with its "I" form: {raditi → radim}, {jesti → jedem}, {pisati → pišem}, {ići → idem}.
Questions: {Govoriš li engleski?} = Do you speak English?
{Volim da čitam} = I like to read ({da} + present tense, very common).`,
    words: [
      ['raditi', 'to work, to do (radim)'], ['govoriti', 'to speak (govorim)'], ['učiti', 'to learn, study (učim)'], ['živeti', 'to live (živim)'],
      ['voleti', 'to love, to like (volim)'], ['gledati', 'to watch (gledam)'], ['čitati', 'to read (čitam)'], ['slušati', 'to listen (slušam)'],
      ['piti', 'to drink (pijem)'], ['jesti', 'to eat (jedem)'], ['spavati', 'to sleep (spavam)'], ['pisati', 'to write (pišem)'],
      ['kuvati', 'to cook (kuvam)'], ['srpski', 'Serbian (language)'], ['engleski', 'English'], ['svaki dan', 'every day'],
      ['ujutru', 'in the morning'], ['uveče', 'in the evening'], ['često', 'often'], ['ponekad', 'sometimes'], ['uvek', 'always'], ['malo', 'a little'],
    ],
    sentences: [
      ['Učim srpski svaki dan.', 'I study Serbian every day.'], ['Govoriš li engleski?', 'Do you speak English?'], ['Ujutru pijem kafu.', 'In the morning I drink coffee.'],
      ['Uveče gledamo film.', 'In the evening we watch a film.'], ['Gde živiš?', 'Where do you live?'], ['Živim u Beogradu.', 'I live in Belgrade.'],
      ['Volim da čitam.', 'I like to read.'], ['Ona često kuva.', 'She often cooks.'],
    ],
    gaps: [
      ['Ja ___ srpski.', 'učim', 'I study Serbian. (učiti)'], ['Ti ___ engleski?', 'govoriš', 'Do you speak English? (govoriti)'],
      ['Mi ___ film.', 'gledamo', 'We are watching a film. (gledati)'], ['Oni ___ u Beogradu.', 'žive', 'They live in Belgrade. (živeti)'],
      ['Ja ___ kafu ujutru.', 'pijem', 'I drink coffee in the morning. (piti)'], ['Ona ___ knjigu.', 'čita', 'She is reading a book. (čitati)'],
    ],
    dialogue: [
      ['Marko', 'Šta radiš ujutru?', 'What do you do in the morning?'], ['Ana', 'Ujutru pijem kafu i čitam.', 'In the morning I drink coffee and read.'],
      ['Marko', 'A uveče?', 'And in the evening?'], ['Ana', 'Uveče učim srpski.', 'In the evening I study Serbian.'],
      ['Marko', 'Bravo! Govoriš li srpski dobro?', 'Bravo! Do you speak Serbian well?'], ['Ana', 'Malo. Govorim polako.', 'A little. I speak slowly.'],
      ['Marko', 'Govoriš odlično!', 'You speak great!'],
    ],
  },
  {
    id: 'a1-07', level: 'A1', title: 'What do you see?', goal: 'Use the accusative: the thing you see, want, buy or look for',
    note: `# The accusative case
Serbian nouns change their ending depending on their job in the sentence. These endings are called cases. There are 7 and you will learn them all, one at a time.
The accusative is for the thing you see, want, buy, wait for…
- Feminine: -a → -u: {torba} → {Tražim torbu.}
- Masculine thing: no change: {Čekam autobus.}
- Masculine person or animal: add -a: {Marko} → {Vidim Marka.}
- Neuter: no change: {Volim more.}
Adjectives change with it: {Kupujem novu torbu.}`,
    words: [
      ['tražiti', 'to look for (tražim)'], ['kupiti', 'to buy (kupim)'], ['kupovati', 'to be buying (kupujem)'], ['čekati', 'to wait for (čekam)'],
      ['videti', 'to see (vidim)'], ['znati', 'to know (znam)'], ['poznavati', 'to know a person (poznajem)'], ['torba', 'bag'],
      ['ključ', 'key'], ['telefon', 'phone'], ['novac', 'money'], ['karta', 'ticket, map'], ['kišobran', 'umbrella'],
      ['autobus', 'bus'], ['stan', 'apartment, flat'], ['posao', 'job, work'], ['sto', 'table'], ['novi', 'new'],
    ],
    sentences: [
      ['Tražim telefon.', 'I am looking for my phone.'], ['Čekam autobus.', 'I am waiting for the bus.'], ['Vidim Marka.', 'I see Marko.'],
      ['Imaš li kartu?', 'Do you have a ticket?'], ['Kupujem novu torbu.', 'I am buying a new bag.'], ['Poznaješ li Anu?', 'Do you know Ana?'],
      ['Ne znam.', 'I don\'t know.'], ['Tražim stan u Beogradu.', 'I am looking for a flat in Belgrade.'],
    ],
    gaps: [
      ['Tražim ___.', 'ključ', 'I am looking for the key. (ključ)'], ['Imaš li ___?', 'kartu', 'Do you have a ticket? (karta)'],
      ['Čekam ___.', 'Marka', 'I am waiting for Marko.'], ['Kupujem ___.', 'torbu', 'I am buying a bag. (torba)'],
      ['Vidim ___.', 'sestru', 'I see my sister. (sestra)'], ['Volim ___.', 'Srbiju', 'I love Serbia. (Srbija)'],
    ],
    dialogue: [
      ['Ana', 'Šta radiš, Marko?', 'What are you doing, Marko?'], ['Marko', 'Tražim ključ.', 'I am looking for the key.'],
      ['Ana', 'Ključ? Vidim ključ na stolu.', 'The key? I see the key on the table.'], ['Marko', 'Super! A vidiš li moj telefon?', 'Great! And do you see my phone?'],
      ['Ana', 'Ne vidim telefon.', 'I don\'t see the phone.'], ['Marko', 'Čekaj… imam telefon u ruci!', 'Wait… I have the phone in my hand!'],
      ['Ana', 'Bravo, Marko!', 'Well done, Marko!'],
    ],
  },
  {
    id: 'a1-08', level: 'A1', title: 'Where is it?', goal: 'Say where things are and ask for directions',
    note: `# The locative case: where something is
After {u} (in) and {na} (on, at), words take the locative:
- Masculine and neuter: add -u: {Beograd} → {u Beogradu}, {grad} → {u gradu}, {more} → {na moru}
- Feminine: -a → -i: {škola} → {u školi}, {kuća} → {u kući}, {pošta} → {na pošti}
# u or na?
{u} = inside something (a city, a building, a room). {na} = on a surface, or at an event or open place: {na poslu} (at work), {na pijaci} (at the market), {na moru} (at the seaside).
Directions: {levo} left, {desno} right, {pravo} straight.`,
    words: [
      ['škola', 'school'], ['pijaca', 'market'], ['prodavnica', 'shop'], ['banka', 'bank'], ['pošta', 'post office'],
      ['apoteka', 'pharmacy'], ['bolnica', 'hospital'], ['park', 'park'], ['restoran', 'restaurant'], ['crkva', 'church'],
      ['trg', 'square'], ['stanica', 'station, stop'], ['centar', 'center'], ['levo', 'left'], ['desno', 'right'],
      ['pravo', 'straight'], ['blizu', 'near'], ['daleko', 'far'], ['nema na čemu', 'you\'re welcome'], ['u', 'in'], ['na', 'on, at'],
    ],
    sentences: [
      ['Gde je pošta?', 'Where is the post office?'], ['Pošta je levo.', 'The post office is on the left.'], ['Apoteka je blizu.', 'The pharmacy is near.'],
      ['Radim u banci.', 'I work at a bank.'], ['Banka je u centru.', 'The bank is in the center.'], ['Idite pravo pa desno.', 'Go straight, then right.'],
      ['Moja kuća je daleko.', 'My house is far.'], ['Marko je na poslu.', 'Marko is at work.'],
    ],
    gaps: [
      ['Ja sam u ___.', 'školi', 'I am at school. (škola)'], ['Ana živi u ___.', 'Beogradu', 'Ana lives in Belgrade.'],
      ['Marko je na ___.', 'poslu', 'Marko is at work. (posao)'], ['Kupujem hleb u ___.', 'prodavnici', 'I buy bread in the shop. (prodavnica)'],
      ['Mi smo na ___.', 'moru', 'We are at the seaside. (more)'], ['Knjiga je na ___.', 'stolu', 'The book is on the table. (sto)'],
    ],
    dialogue: [
      ['Ana', 'Izvinite, gde je apoteka?', 'Excuse me, where is the pharmacy?'], ['Čovek', 'Apoteka je u centru, blizu trga.', 'The pharmacy is in the center, near the square.'],
      ['Ana', 'Da li je daleko?', 'Is it far?'], ['Čovek', 'Ne, nije daleko. Idite pravo, pa levo.', 'No, it is not far. Go straight, then left.'],
      ['Ana', 'Hvala vam puno!', 'Thank you very much!'], ['Čovek', 'Nema na čemu.', 'You\'re welcome.'],
    ],
  },
  {
    id: 'a1-09', level: 'A1', title: 'Going places', goal: 'Say where you are going and how',
    note: `# Where to? Accusative again
For movement, {u} and {na} take the accusative (the ending from unit 7):
- {Idem u grad.} I am going to town.
- {Idem u školu.} I am going to school. (but {u školi} = at school)
- {Idem na posao.} I am going to work.
Going home is special: {Idem kući.}
# To go: ići
{idem, ideš, ide, idemo, idete, idu}
How you travel: {autobusom} (by bus), {vozom} (by train), {kolima} (by car), {peške} (on foot).`,
    words: [
      ['ići', 'to go (idem)'], ['dolaziti', 'to come (dolazim)'], ['putovati', 'to travel (putujem)'], ['voz', 'train'],
      ['avion', 'plane'], ['taksi', 'taxi'], ['tramvaj', 'tram'], ['bicikl', 'bicycle'], ['peške', 'on foot'],
      ['autobusom', 'by bus'], ['vozom', 'by train'], ['kolima', 'by car'], ['kući', 'home (going home)'], ['danas', 'today'],
      ['sutra', 'tomorrow'], ['sada', 'now'], ['kasniti', 'to be late (kasnim)'], ['rano', 'early'], ['kasno', 'late'], ['kuda', 'where to'],
    ],
    sentences: [
      ['Gde ideš?', 'Where are you going?'], ['Idem u grad.', 'I am going to town.'], ['Idem na posao autobusom.', 'I go to work by bus.'],
      ['Sutra putujem u Novi Sad.', 'Tomorrow I travel to Novi Sad.'], ['Idemo kući.', 'We are going home.'], ['Voz kasni.', 'The train is late.'],
      ['Dolazim sada!', 'I am coming now!'],
    ],
    gaps: [
      ['Idem u ___.', 'grad', 'I am going to town. (grad)'], ['Sutra idemo na ___.', 'more', 'Tomorrow we go to the seaside.'],
      ['Ana ide u ___.', 'školu', 'Ana goes to school. (škola)'], ['Idem ___.', 'kući', 'I am going home.'],
      ['Oni ___ u Novi Sad.', 'putuju', 'They are travelling to Novi Sad. (putovati)'], ['Idem na posao ___.', 'peške', 'I go to work on foot.'],
    ],
    dialogue: [
      ['Marko', 'Ćao Ana, gde ideš?', 'Hi Ana, where are you going?'], ['Ana', 'Idem na pijacu. A ti?', 'I am going to the market. And you?'],
      ['Marko', 'Ja idem kući.', 'I am going home.'], ['Ana', 'Ideš peške?', 'Are you walking?'],
      ['Marko', 'Ne, idem tramvajem. Daleko je.', 'No, I am taking the tram. It is far.'], ['Ana', 'Sutra idem u Novi Sad vozom.', 'Tomorrow I am going to Novi Sad by train.'],
      ['Marko', 'Lepo! Srećan put!', 'Nice! Have a good trip!'],
    ],
  },
  {
    id: 'a1-10', level: 'A1', title: 'Time and days', goal: 'Tell the time and make plans for the week',
    note: `# What time is it?
{Koliko je sati?} The word for hour changes after numbers: {jedan sat}, {dva sata}, {pet sati}.
Careful: {pola tri} = half past TWO (half way to three).
# Days of the week
{ponedeljak, utorak, sreda, četvrtak, petak, subota, nedelja}. They have no capital letter.
"On Monday" = {u} + accusative: {u ponedeljak}, {u sredu}, {u subotu}, {u nedelju}.
{nedelja} means both Sunday and week.`,
    words: [
      ['ponedeljak', 'Monday'], ['utorak', 'Tuesday'], ['sreda', 'Wednesday'], ['četvrtak', 'Thursday'], ['petak', 'Friday'],
      ['subota', 'Saturday'], ['nedelja', 'Sunday; week'], ['sat', 'hour, clock'], ['minut', 'minute'], ['pola', 'half'],
      ['jutro', 'morning'], ['popodne', 'afternoon'], ['veče', 'evening'], ['noć', 'night'], ['juče', 'yesterday'],
      ['mesec', 'month'], ['vikend', 'weekend'], ['kada', 'when'], ['počinjati', 'to begin (počinje)'], ['dogovoreno', 'deal, agreed'],
    ],
    sentences: [
      ['Koliko je sati?', 'What time is it?'], ['Sada je tri sata.', 'It is three o\'clock now.'], ['Vidimo se u petak.', 'See you on Friday.'],
      ['Ne radim vikendom.', 'I don\'t work on weekends.'], ['Kada počinje film?', 'When does the film start?'], ['Film počinje u osam.', 'The film starts at eight.'],
      ['Juče je bila nedelja.', 'Yesterday was Sunday.'],
    ],
    gaps: [
      ['Koliko je ___?', 'sati', 'What time is it?'], ['U ___ idem u bioskop.', 'subotu', 'On Saturday I go to the cinema. (subota)'],
      ['Sada je pet ___.', 'sati', 'It is five o\'clock.'], ['U ___ ne radim.', 'nedelju', 'On Sunday I don\'t work. (nedelja)'],
      ['Vidimo se ___!', 'sutra', 'See you tomorrow!'], ['Sastanak je u ___ tri.', 'pola', 'The meeting is at half past two.'],
    ],
    dialogue: [
      ['Ana', 'Marko, koliko je sati?', 'Marko, what time is it?'], ['Marko', 'Pola sedam.', 'Half past six.'],
      ['Ana', 'Joj, kasnim! Imam čas u sedam.', 'Oh no, I am late! I have a class at seven.'], ['Marko', 'Kad se vidimo?', 'When do we meet?'],
      ['Ana', 'U subotu?', 'On Saturday?'], ['Marko', 'Može. U subotu u pet.', 'Sure. Saturday at five.'], ['Ana', 'Dogovoreno!', 'Deal!'],
    ],
  },
  {
    id: 'a1-11', level: 'A1', title: 'Describing things', goal: 'Use adjectives and colors',
    note: `# Adjectives match the noun
- Masculine: {nov stan} or {novi stan}
- Feminine: {nova kuća}
- Neuter: {novo selo}
Like nouns: feminine ends in -a, neuter in -o (or -e after č, ć, š, ž, j).
Some drop or change a letter: {dobar → dobra, dobro}, {topao → topla, toplo}, {beo → bela, belo}.
{jako} or {veoma} = very: {jako lepo} = very nice.
{ovaj / ova / ovo} = this, {taj / ta / to} = that.`,
    words: [
      ['dobar', 'good'], ['loš', 'bad'], ['veliki', 'big'], ['mali', 'small'], ['lep', 'beautiful, nice'], ['ružan', 'ugly'],
      ['nov', 'new'], ['star', 'old'], ['skup', 'expensive'], ['jeftin', 'cheap'], ['topao', 'warm'], ['hladan', 'cold'],
      ['crven', 'red'], ['plav', 'blue'], ['zelen', 'green'], ['žut', 'yellow'], ['crn', 'black'], ['beo', 'white'],
      ['ukusan', 'tasty'], ['zanimljiv', 'interesting'], ['jako', 'very'], ['ovaj', 'this'],
    ],
    sentences: [
      ['Beograd je veliki grad.', 'Belgrade is a big city.'], ['Ova supa je jako ukusna.', 'This soup is very tasty.'], ['Taj stan je skup.', 'That flat is expensive.'],
      ['Imam novu knjigu.', 'I have a new book.'], ['Kafa je hladna.', 'The coffee is cold.'], ['Nebo je plavo.', 'The sky is blue.'],
      ['Ovo je zanimljiv film.', 'This is an interesting film.'],
    ],
    gaps: [
      ['Ovo je ___ kuća.', 'lepa', 'This is a beautiful house. (lep)'], ['Moj stan je ___.', 'mali', 'My flat is small.'],
      ['Kafa je ___.', 'topla', 'The coffee is warm. (topao)'], ['Ovo vino je ___.', 'dobro', 'This wine is good. (dobar)'],
      ['More je ___.', 'plavo', 'The sea is blue. (plav)'], ['Beograd je ___ grad.', 'veliki', 'Belgrade is a big city.'],
    ],
    dialogue: [
      ['Ana', 'Koliko košta ova torba?', 'How much is this bag?'], ['Prodavac', 'Ova crna? Tri hiljade dinara.', 'This black one? Three thousand dinars.'],
      ['Ana', 'To je skupo! Imate li jeftinu torbu?', 'That is expensive! Do you have a cheap bag?'], ['Prodavac', 'Ova crvena košta hiljadu dinara.', 'This red one costs a thousand dinars.'],
      ['Ana', 'Lepa je! Uzimam je.', 'It is beautiful! I\'ll take it.'], ['Prodavac', 'Odličan izbor!', 'Great choice!'],
    ],
  },
  {
    id: 'a1-12', level: 'A1', title: 'At the market', goal: 'Use plurals and buy food at the market',
    note: `# More than one
- Feminine: -a → -e: {jabuka → jabuke}
- Masculine: add -i: {paradajz → paradajzi}. Short words often add -ovi/-evi: {grad → gradovi}
- Neuter: -o/-e → -a: {jaje → jaja}
Some are irregular: {čovek → ljudi} (people), {dete → deca} (children).
# There is / there isn't
{ima} = there is, {nema} = there isn't. After them the noun often changes ({nema sira}). That is the genitive, the first unit of A2.`,
    words: [
      ['jabuka', 'apple'], ['kruška', 'pear'], ['pomorandža', 'orange'], ['grožđe', 'grapes'], ['paradajz', 'tomato'],
      ['krompir', 'potato'], ['luk', 'onion'], ['paprika', 'pepper'], ['krastavac', 'cucumber'], ['sir', 'cheese'],
      ['meso', 'meat'], ['kilo', 'kilo'], ['svež', 'fresh'], ['prodavac', 'seller'], ['kesa', 'bag (plastic)'],
      ['voće', 'fruit'], ['povrće', 'vegetables'], ['ima', 'there is'], ['nema', 'there isn\'t'], ['ljudi', 'people'], ['sve', 'everything, all'],
    ],
    sentences: [
      ['Kilo paradajza, molim.', 'A kilo of tomatoes, please.'], ['Jabuke su sveže.', 'The apples are fresh.'], ['Imate li krompir?', 'Do you have potatoes?'],
      ['Nema više sira.', 'There is no more cheese.'], ['Koliko košta kilo jabuka?', 'How much is a kilo of apples?'], ['Volim voće i povrće.', 'I love fruit and vegetables.'],
      ['To je sve.', 'That is all.'],
    ],
    gaps: [
      ['Dve ___, molim.', 'jabuke', 'Two apples, please. (jabuka)'], ['Ovde su ___.', 'jaja', 'The eggs are here. (jaje)'],
      ['Paprike su ___.', 'sveže', 'The peppers are fresh. (svež)'], ['Da li ___ sira?', 'ima', 'Is there any cheese?'],
      ['Danas ___ grožđa.', 'nema', 'There are no grapes today.'], ['Gde su ___?', 'banane', 'Where are the bananas? (banana)'],
    ],
    dialogue: [
      ['Prodavac', 'Izvolite, šta želite?', 'Here you are, what would you like?'], ['Ana', 'Kilo jabuka i pola kila grožđa.', 'A kilo of apples and half a kilo of grapes.'],
      ['Prodavac', 'Grožđa danas nema, ali kruške su sveže.', 'There are no grapes today, but the pears are fresh.'], ['Ana', 'Dobro, onda kilo krušaka.', 'OK, then a kilo of pears.'],
      ['Prodavac', 'Još nešto?', 'Anything else?'], ['Ana', 'Ne, to je sve. Koliko košta?', 'No, that is all. How much is it?'],
      ['Prodavac', 'Trista dinara.', 'Three hundred dinars.'], ['Ana', 'Izvolite. Hvala!', 'Here you go. Thanks!'],
    ],
  },
];
