import type { Unit } from './types';

export const b1: Unit[] = [
  {
    id: 'b1-01', level: 'B1', title: 'Verb aspect', goal: 'Choose between "doing" and "done" verbs',
    note: `# Two verbs for one action
Most Serbian verbs come in pairs:
- Imperfective = the process, or something repeated: {pisati} (to be writing), {čitati}, {kupovati}
- Perfective = one complete action with a result: {napisati} (to write it, finished), {pročitati}, {kupiti}
Often the perfective just adds a prefix: {piti → popiti}, {jesti → pojesti}, {gledati → pogledati}, {raditi → uraditi}, {učiti → naučiti}. Sometimes the shape changes: {kupovati → kupiti}, {davati → dati}, {plaćati → platiti}.
# How to choose
- {Svaki dan kupujem hleb.} (repeated → imperfective)
- {Moram da kupim hleb.} (one time, done → perfective)
- {Čitao sam dva sata.} (process) vs {Pročitao sam knjigu.} (finished it)
The perfective present is not used for "right now". It comes after {da}, {ako}, {kad}: {Kad završim, zovem te.}`,
    words: [
      ['pisati / napisati', 'to write (process / finished)'], ['čitati / pročitati', 'to read (process / finished)'],
      ['raditi / uraditi', 'to do (process / finished)'], ['piti / popiti', 'to drink (process / finished)'],
      ['jesti / pojesti', 'to eat (process / finished)'], ['kupovati / kupiti', 'to buy (repeated / once)'],
      ['učiti / naučiti', 'to study / to learn'], ['gledati / pogledati', 'to watch / to take a look'],
      ['davati / dati', 'to give (repeated / once)'], ['plaćati / platiti', 'to pay (repeated / once)'],
      ['otvarati / otvoriti', 'to open'], ['završavati / završiti', 'to finish'], ['počinjati / početi', 'to begin'],
      ['zaspati', 'to fall asleep'], ['obećati', 'to promise'], ['do kraja', 'to the end'],
    ],
    sentences: [
      ['Pišem pismo.', 'I am writing a letter.'], ['Napisao sam pismo.', 'I have written the letter.'], ['Svaki dan kupujem hleb.', 'I buy bread every day.'],
      ['Moram da kupim hleb.', 'I have to buy bread.'], ['Čitao sam dva sata.', 'I was reading for two hours.'], ['Pročitao sam celu knjigu.', 'I read the whole book.'],
      ['Hoću da popijem kafu.', 'I want to drink a coffee.'],
    ],
    gaps: [
      ['Svaki dan ___ novine.', 'čitam', 'I read the newspaper every day. (čitati / pročitati)'],
      ['Juče sam ___ celu knjigu.', 'pročitao', 'Yesterday I read the whole book. (man, čitati / pročitati)'],
      ['Moram da ___ račun.', 'platim', 'I have to pay the bill. (plaćati / platiti)'], ['Ona često ___ kafu.', 'pije', 'She often drinks coffee. (piti / popiti)'],
      ['Hoću da ___ film do kraja.', 'pogledam', 'I want to watch the film to the end. (gledati / pogledati)'],
      ['Kad ___ posao, idem kući.', 'završim', 'When I finish work, I go home. (završavati / završiti)'],
    ],
    dialogue: [
      ['Jelena', 'Jesi li pročitao knjigu koju sam ti dala?', 'Did you read the book I gave you?'],
      ['Marko', 'Čitao sam je, ali je nisam pročitao.', 'I was reading it, but I haven\'t finished it.'], ['Jelena', 'Zašto?', 'Why?'],
      ['Marko', 'Svako veče počnem da čitam i zaspim!', 'Every evening I start reading and fall asleep!'],
      ['Jelena', 'Ha! Probaj da čitaš ujutru.', 'Ha! Try reading in the morning.'], ['Marko', 'Dobro. Pročitaću je do subote, obećavam.', 'OK. I will finish it by Saturday, I promise.'],
    ],
  },
  {
    id: 'b1-02', level: 'B1', title: 'Coming and going', goal: 'Use motion verbs with prefixes',
    note: `# ići + a prefix
Prefixes change the direction. Perfective / imperfective pairs:
- {doći / dolaziti} to come · {otići / odlaziti} to leave, go away
- {ući / ulaziti} to go in · {izaći / izlaziti} to go out, get off
- {preći / prelaziti} to cross · {proći / prolaziti} to pass
- {stići / stizati} to arrive · {poći / polaziti} to set off
Past forms: {došao, otišao, ušao, izašao, prešao, prošao, stigao} (woman: {došla, otišla, ušla…}).
{Izađite na sledećoj stanici.} = Get off at the next stop.`,
    words: [
      ['doći', 'to come (dođem)'], ['otići', 'to leave (odem)'], ['ući', 'to go in (uđem)'], ['izaći', 'to go out, get off (izađem)'],
      ['preći', 'to cross (pređem)'], ['proći', 'to pass (prođem)'], ['stići', 'to arrive (stignem)'], ['poći', 'to set off (pođem)'],
      ['došao / došla', 'came (m / f)'], ['otišao / otišla', 'left (m / f)'], ['ušao / ušla', 'went in (m / f)'], ['most', 'bridge'],
      ['raskrsnica', 'crossroads'], ['semafor', 'traffic lights'], ['sledeći', 'next'], ['vrata', 'door'], ['pored', 'past, next to'],
    ],
    sentences: [
      ['Došao sam juče.', 'I came yesterday.'], ['Kada stiže voz?', 'When does the train arrive?'], ['Izađite na sledećoj stanici.', 'Get off at the next stop.'],
      ['Pređite ulicu kod semafora.', 'Cross the street at the lights.'], ['Otišla je pre sat vremena.', 'She left an hour ago.'],
      ['Uđite, vrata su otvorena.', 'Come in, the door is open.'], ['Prošli smo pored crkve.', 'We went past the church.'],
    ],
    gaps: [
      ['Moram da ___ na sledećoj stanici.', 'izađem', 'I need to get off at the next stop.'], ['Kada je voz ___?', 'stigao', 'When did the train arrive?'],
      ['Marko je ___ kući.', 'otišao', 'Marko went home.'], ['___ ulicu kod semafora.', 'Pređite', 'Cross the street at the lights.'],
      ['Ana je ___ u sobu.', 'ušla', 'Ana came into the room.'], ['Kada ćeš ___?', 'doći', 'When will you come?'],
    ],
    dialogue: [
      ['Ana', 'Izvinite, kako da stignem do Skupštine?', 'Excuse me, how do I get to the Parliament?'], ['Žena', 'Izađite na sledećoj stanici.', 'Get off at the next stop.'],
      ['Ana', 'A onda?', 'And then?'], ['Žena', 'Pređite ulicu i idite pravo do parka.', 'Cross the street and go straight to the park.'],
      ['Ana', 'Da li je daleko?', 'Is it far?'], ['Žena', 'Ne, stići ćete za pet minuta.', 'No, you will get there in five minutes.'], ['Ana', 'Hvala vam!', 'Thank you!'],
    ],
  },
  {
    id: 'b1-03', level: 'B1', title: 'Calling people', goal: 'Use the vocative to address people',
    note: `# The vocative: talking TO someone
- Masculine: add -e: {Petar → Petre!}, {gospodin → gospodine!}, {brat → brate!}, {sin → sine!}
- After soft sounds (j, lj, nj, č, ć, š, ž) or -c: -u or -e: {prijatelj → prijatelju!}, {stric → striče!}
- Feminine -a → -o: {sestra → sestro!}, {gospođa → gospođo!}, {žena → ženo!}
- Words in -ica → -ice: {učiteljica → učiteljice!}
Many names don't change: {Ana!}, {Jelena!}, {Marko!}
Surnames in -ić: {gospodine Petroviću}.
{brate} (bro) and {ljudi} (guys!) are very common among friends.`,
    words: [
      ['gospodin', 'Mr, sir'], ['gospođa', 'Mrs, madam'], ['gospodine', 'sir! (calling)'], ['gospođo', 'madam! (calling)'],
      ['brate', 'bro! (calling)'], ['sine', 'son! (calling)'], ['sestro', 'sister! (calling)'], ['prijatelju', 'my friend! (calling)'],
      ['deco', 'kids! (calling)'], ['ljudi', 'guys! / people'], ['dragi', 'dear'], ['poštovani', 'respected (formal "dear")'],
      ['ovamo', 'over here (direction)'], ['domaći', 'homework'], ['opet', 'again'], ['doneti', 'to bring (donesem)'],
    ],
    sentences: [
      ['Dobar dan, gospodine Jovanoviću.', 'Good day, Mr Jovanović.'], ['Izvinite, gospođo.', 'Excuse me, madam.'], ['Brate, gde si?', 'Bro, where are you?'],
      ['Sine, dođi ovamo!', 'Son, come here!'], ['Deco, večera je gotova!', 'Kids, dinner is ready!'], ['Hvala ti, dragi prijatelju.', 'Thank you, dear friend.'], ['Ljudi, idemo!', 'Guys, let\'s go!'],
    ],
    gaps: [
      ['Dobar dan, ___!', 'gospodine', 'Good day, sir! (gospodin)'], ['Izvinite, ___.', 'gospođo', 'Excuse me, madam. (gospođa)'],
      ['___, dođi ovamo!', 'Sine', 'Son, come here! (sin)'], ['Hvala ti, ___!', 'prijatelju', 'Thanks, my friend! (prijatelj)'],
      ['___, gde si?', 'Brate', 'Bro, where are you? (brat)'], ['Dobro jutro, ___!', 'Petre', 'Good morning, Petar!'],
    ],
    dialogue: [
      ['Učiteljica', 'Dobro jutro, deco!', 'Good morning, kids!'], ['Deca', 'Dobro jutro, učiteljice!', 'Good morning, teacher!'],
      ['Učiteljica', 'Petre, gde ti je domaći?', 'Petar, where is your homework?'], ['Petar', 'Izvinite, zaboravio sam ga kod kuće.', 'Sorry, I forgot it at home.'],
      ['Učiteljica', 'Opet, Petre? Sutra ga donesi.', 'Again, Petar? Bring it tomorrow.'], ['Petar', 'Hoću, obećavam!', 'I will, I promise!'],
    ],
  },
  {
    id: 'b1-04', level: 'B1', title: 'Would and could', goal: 'Use the conditional for wishes, polite requests and "if"',
    note: `# Would
{bih, bi, bi, bismo, biste, bi} + the past form (-o / -la / -li):
- {Voleo bih kafu.} (man) / {Volela bih kafu.} (woman) = I would like a coffee.
- {Šta bi ti uradio?} What would you do?
# Polite requests
{Da li biste mogli da mi pomognete?} = Could you help me?
{Trebalo bi da…} = You should…: {Trebalo bi da odeš kod doktora.}
# If (not real)
{Da} + present or past, then the conditional:
- {Da imam novca, putovao bih.} If I had money, I would travel.
- {Kad bih imao vremena, učio bih više.} Same idea.`,
    words: [
      ['bih', 'I would'], ['voleo bih', 'I would like (man)'], ['volela bih', 'I would like (woman)'], ['da li biste mogli', 'could you (polite)'],
      ['trebalo bi', 'one should'], ['kad bih', 'if I (would)'], ['bogat', 'rich'], ['sreća', 'luck, happiness'], ['san', 'dream, sleep'],
      ['sanjati', 'to dream (sanjam)'], ['želja', 'wish'], ['svet', 'world'], ['dobiti na lotu', 'to win the lottery'],
      ['dati otkaz', 'to quit a job'], ['otvoriti', 'to open (otvorim)'], ['gost / gošća', 'guest (m / f)'],
    ],
    sentences: [
      ['Voleo bih da putujem.', 'I would like to travel.'], ['Da li biste mogli da mi pomognete?', 'Could you help me?'], ['Šta bi ti uradio?', 'What would you do?'],
      ['Kad bih imao vremena, učio bih više.', 'If I had time, I would study more.'], ['Trebalo bi da ideš kod doktora.', 'You should go to the doctor.'],
      ['Volela bih čašu vina.', 'I would like a glass of wine.'], ['Da sam bogat, kupio bih kuću na moru.', 'If I were rich, I would buy a house by the sea.'],
    ],
    gaps: [
      ['Voleo ___ kafu.', 'bih', 'I would like a coffee.'], ['Da li ___ mogli da mi pomognete?', 'biste', 'Could you help me?'],
      ['Šta ___ ti uradio?', 'bi', 'What would you do?'], ['Mi ___ išli, ali pada kiša.', 'bismo', 'We would go, but it is raining.'],
      ['___ bi da odeš kod doktora.', 'Trebalo', 'You should go to the doctor.'], ['Da ___ bogat, putovao bih.', 'sam', 'If I were rich, I would travel.'],
    ],
    dialogue: [
      ['Marko', 'Šta bi uradila da dobiješ na lotu?', 'What would you do if you won the lottery?'], ['Ana', 'Prvo bih kupila stan u Beogradu.', 'First I would buy a flat in Belgrade.'],
      ['Marko', 'A onda?', 'And then?'], ['Ana', 'Putovala bih po celom svetu. A ti?', 'I would travel all over the world. And you?'],
      ['Marko', 'Ja bih dao otkaz i otvorio kafić.', 'I would quit my job and open a café.'], ['Ana', 'Kafić? Onda bih ja bila tvoja prva gošća!', 'A café? Then I would be your first guest!'],
    ],
  },
  {
    id: 'b1-05', level: 'B1', title: 'Counting things right', goal: 'Get noun endings right after numbers',
    note: `# Numbers change the noun
- 1 (and 21, 31…): normal form: {jedan stan}, {jedna kafa}, {dvadeset jedan dan}
- 2, 3, 4 (and 22, 23, 24…): genitive singular: {dva stana}, {tri kafe}, {dvadeset dve godine}
- 5 and up, and {mnogo, malo, koliko, nekoliko}: genitive plural: {pet stanova}, {deset kafa}, {mnogo ljudi}
Genitive plural is usually -a: {kafa}, {žena}, {minuta}, {dana}. Short masculine words add -ova: {stanova}, {gradova}.
# Groups of people
For mixed groups and children: {dvoje} (2), {troje} (3), {četvoro} (4), {petoro} (5): {Imamo dvoje dece.} {Nas je troje.}`,
    words: [
      ['dvoje', 'two (mixed group, kids)'], ['troje', 'three (mixed group)'], ['par', 'a couple, a pair'], ['nekoliko', 'several'],
      ['desetak', 'about ten'], ['stotine', 'hundreds'], ['milion', 'million'], ['odsto', 'percent'], ['polovina', 'half'],
      ['četvrtina', 'quarter'], ['prvi', 'first'], ['drugi', 'second, other'], ['treći', 'third'], ['poslednji', 'last'],
      ['osoba', 'person'], ['odrastao', 'adult'], ['već', 'already'],
    ],
    sentences: [
      ['Imam dva brata.', 'I have two brothers.'], ['Kupio sam pet jabuka.', 'I bought five apples.'], ['Bilo je mnogo ljudi.', 'There were a lot of people.'],
      ['Imamo dvoje dece.', 'We have two children.'], ['Tri kafe, molim.', 'Three coffees, please.'], ['Čekam već deset minuta.', 'I have been waiting for ten minutes already.'],
      ['Imam dvadeset dve godine.', 'I am twenty-two.'],
    ],
    gaps: [
      ['Imam dva ___.', 'brata', 'I have two brothers. (brat)'], ['Pet ___, molim.', 'kafa', 'Five coffees, please. (kafa)'],
      ['Imam dvadeset dve ___.', 'godine', 'I am twenty-two. (godina)'], ['U parku je bilo mnogo ___.', 'ljudi', 'There were a lot of people in the park.'],
      ['Čekam već deset ___.', 'minuta', 'I have been waiting ten minutes. (minut)'], ['Imaju ___ dece.', 'dvoje', 'They have two children.'],
    ],
    dialogue: [
      ['Konobar', 'Koliko vas je?', 'How many of you are there?'], ['Marko', 'Nas je petoro.', 'There are five of us.'],
      ['Konobar', 'Imam jedan sto za šest osoba.', 'I have a table for six people.'], ['Marko', 'Odlično. Možemo li dobiti dve flaše vode?', 'Great. Can we get two bottles of water?'],
      ['Konobar', 'Naravno. Još nešto?', 'Of course. Anything else?'], ['Marko', 'Tri piva i dva soka.', 'Three beers and two juices.'], ['Konobar', 'Stiže odmah.', 'Coming right up.'],
    ],
  },
  {
    id: 'b1-06', level: 'B1', title: 'Telling a story', goal: 'Link events in the past with time words',
    note: `# Linking words for stories
- {prvo} first · {zatim / onda} then · {posle toga} after that · {na kraju} in the end
- {kad} when · {dok} while · {pre nego što} before · {pošto} after, since
- {odjednom} suddenly · {jer} because · {zato} that's why · {iako} although · {međutim} however
Use imperfective for the background and perfective for what happened:
{Dok smo pili kafu (background), voz je otišao (event).}`,
    words: [
      ['prvo', 'first'], ['zatim', 'then'], ['posle toga', 'after that'], ['na kraju', 'in the end'], ['kad', 'when'],
      ['dok', 'while'], ['pre nego što', 'before'], ['pošto', 'after, since'], ['odjednom', 'suddenly'], ['jer', 'because'],
      ['zato', 'that\'s why'], ['iako', 'although'], ['međutim', 'however'], ['izgubiti', 'to lose, miss (izgubim)'],
      ['desiti se', 'to happen (desi se)'], ['neverovatno', 'unbelievable'], ['ludo', 'crazy'],
    ],
    sentences: [
      ['Kad sam stigao, svi su spavali.', 'When I arrived, everyone was asleep.'], ['Dok sam kuvala, on je gledao televiziju.', 'While I was cooking, he was watching TV.'],
      ['Prvo smo jeli, a zatim smo šetali.', 'First we ate, and then we went for a walk.'], ['Odjednom je počela kiša.', 'Suddenly it started to rain.'],
      ['Zakasnio sam jer je autobus kasnio.', 'I was late because the bus was late.'], ['Na kraju je sve bilo dobro.', 'In the end everything was fine.'],
      ['Pre nego što izađeš, zatvori prozor.', 'Before you go out, close the window.'],
    ],
    gaps: [
      ['___ sam stigao, Ana je spavala.', 'Kad', 'When I arrived, Ana was asleep.'], ['Zakasnio sam ___ je pala kiša.', 'jer', 'I was late because it rained.'],
      ['___ je počela kiša.', 'Odjednom', 'Suddenly it started to rain.'], ['Prvo smo jeli, a ___ smo šetali.', 'zatim', 'First we ate, then we walked.'],
      ['___ sam kuvala, on je čitao.', 'Dok', 'While I was cooking, he was reading.'], ['Na ___ je sve bilo dobro.', 'kraju', 'In the end everything was fine.'],
    ],
    dialogue: [
      ['Ana', 'Kako je bilo na putovanju?', 'How was the trip?'], ['Marko', 'Ludo! Prvo smo izgubili voz.', 'Crazy! First we missed the train.'],
      ['Ana', 'Šta? Kako?', 'What? How?'], ['Marko', 'Dok smo pili kafu, voz je otišao.', 'While we were drinking coffee, the train left.'],
      ['Ana', 'I šta ste onda uradili?', 'And what did you do then?'], ['Marko', 'Uzeli smo taksi i na kraju stigli pre voza!', 'We took a taxi and in the end arrived before the train!'],
      ['Ana', 'Neverovatno!', 'Unbelievable!'],
    ],
  },
  {
    id: 'b1-07', level: 'B1', title: 'Opinions', goal: 'Give your opinion, agree and disagree',
    note: `# Saying what you think
- {Mislim da…} I think that… · {Smatram da…} I believe that…
- {Po mom mišljenju…} In my opinion…
- {Čini mi se da…} It seems to me that…
# Agreeing and disagreeing
- {Slažem se.} I agree. · {Ne slažem se.} I disagree.
- {U pravu si.} You're right. · {Nisi u pravu.} You're wrong.
- {Zavisi.} It depends. {Zavisi od cene.} It depends on the price.
- {S jedne strane… s druge strane…} On one hand… on the other hand…`,
    words: [
      ['mislim da', 'I think that'], ['smatram da', 'I believe that'], ['po mom mišljenju', 'in my opinion'], ['slažem se', 'I agree'],
      ['ne slažem se', 'I disagree'], ['u pravu si', 'you are right'], ['zavisi', 'it depends'], ['verovatno', 'probably'],
      ['sumnjam', 'I doubt it'], ['čini mi se', 'it seems to me'], ['s druge strane', 'on the other hand'], ['mišljenje', 'opinion'],
      ['razlog', 'reason'], ['rešenje', 'solution'], ['važno', 'important'], ['tačno', 'exactly, true'], ['miran', 'calm, quiet'], ['teško', 'hard, difficult'],
    ],
    sentences: [
      ['Mislim da je to dobra ideja.', 'I think that is a good idea.'], ['Ne slažem se sa tobom.', 'I don\'t agree with you.'], ['U pravu si.', 'You are right.'],
      ['Po mom mišljenju, Beograd je najlepši grad.', 'In my opinion, Belgrade is the most beautiful city.'], ['Zavisi od cene.', 'It depends on the price.'],
      ['Čini mi se da će padati kiša.', 'It seems to me it will rain.'], ['Sumnjam da će doći.', 'I doubt he will come.'],
    ],
    gaps: [
      ['___ da je to dobra ideja.', 'Mislim', 'I think that is a good idea.'], ['Potpuno se ___.', 'slažem', 'I completely agree.'],
      ['U ___ si.', 'pravu', 'You are right.'], ['Po mom ___, to nije tačno.', 'mišljenju', 'In my opinion, that is not true.'],
      ['___ od vremena.', 'Zavisi', 'It depends on the weather.'], ['Čini ___ se da kasni.', 'mi', 'It seems to me he is late.'],
    ],
    dialogue: [
      ['Marko', 'Šta misliš, da li je bolje živeti u Beogradu ili u Novom Sadu?', 'What do you think, is it better to live in Belgrade or Novi Sad?'],
      ['Ana', 'Po mom mišljenju, Novi Sad je mirniji.', 'In my opinion, Novi Sad is calmer.'], ['Marko', 'Slažem se, ali u Beogradu ima više posla.', 'I agree, but there is more work in Belgrade.'],
      ['Ana', 'To je tačno. S druge strane, stanovi su skuplji.', 'That is true. On the other hand, flats are more expensive.'],
      ['Marko', 'Zavisi od dela grada.', 'It depends on the part of the city.'], ['Ana', 'Dobro, u pravu si. Teško je odlučiti!', 'OK, you are right. It is hard to decide!'],
    ],
  },
  {
    id: 'b1-08', level: 'B1', title: 'Who and which', goal: 'Join sentences with koji, koja, koje',
    note: `# koji = who, which, that
It matches the noun it describes (man / woman / thing) and takes the case of its own part of the sentence:
- {Čovek koji živi ovde…} The man who lives here… (koji is the subject)
- {Žena koju vidiš…} The woman (whom) you see… (accusative)
- {Grad u kojem živim…} The city I live in… (locative)
- {Knjiga o kojoj pričam…} The book I am talking about…
{što} is used after {sve, nešto, ono}: {Sve što znam…} Everything I know…
{čiji} = whose: {komšija čiji pas laje} (the neighbor whose dog barks).`,
    words: [
      ['koji', 'who, which (m)'], ['koja', 'who, which (f)'], ['koje', 'which (n)'], ['čiji', 'whose'], ['što', 'that, what'],
      ['sve što', 'everything that'], ['onaj koji', 'the one who'], ['o', 'about'], ['pričati', 'to talk, tell (pričam)'],
      ['komšija', 'neighbor'], ['kolega', 'colleague'], ['prijateljica', 'friend (woman)'], ['mesto', 'place'], ['deo', 'part'],
      ['lajati', 'to bark (laje)'], ['stajati', 'to stand (stojim)'], ['zgrada', 'building'], ['važi', 'OK, deal'],
    ],
    sentences: [
      ['Čovek koji živi pored mene je lekar.', 'The man who lives next to me is a doctor.'], ['Ovo je knjiga o kojoj sam ti pričao.', 'This is the book I told you about.'],
      ['Grad u kojem živim je mali.', 'The town I live in is small.'], ['Devojka koju si upoznao je moja sestra.', 'The girl you met is my sister.'],
      ['Sve što znam naučio sam ovde.', 'Everything I know I learned here.'], ['Gde je restoran koji si preporučio?', 'Where is the restaurant you recommended?'],
      ['To je komšija čiji pas laje celu noć.', 'That is the neighbor whose dog barks all night.'],
    ],
    gaps: [
      ['Čovek ___ radi ovde je moj ujak.', 'koji', 'The man who works here is my uncle.'], ['Žena ___ vidiš je moja majka.', 'koju', 'The woman you see is my mother.'],
      ['Grad u ___ živim je lep.', 'kojem', 'The city I live in is beautiful.'], ['Sve ___ imam je tvoje.', 'što', 'Everything I have is yours.'],
      ['Ovo je kolega ___ auto je ispred zgrade.', 'čiji', 'This is the colleague whose car is in front of the building.'],
      ['Knjiga o ___ pričam je odlična.', 'kojoj', 'The book I am talking about is excellent.'],
    ],
    dialogue: [
      ['Ana', 'Ko je onaj čovek koji stoji pored vrata?', 'Who is that man standing by the door?'],
      ['Marko', 'To je moj kolega Petar, o kojem sam ti pričao.', 'That is my colleague Petar, who I told you about.'],
      ['Ana', 'Onaj koji svira gitaru?', 'The one who plays guitar?'], ['Marko', 'Da! A devojka koja je sa njim je njegova žena.', 'Yes! And the girl with him is his wife.'],
      ['Ana', 'Hajde da ih upoznam.', 'Let me meet them.'], ['Marko', 'Važi, dođi.', 'OK, come.'],
    ],
  },
  {
    id: 'b1-09', level: 'B1', title: 'Work', goal: 'Talk about your job and handle an interview',
    note: `# Talking about work
- {Radim kao programer.} I work as a programmer.
- {Radim u firmi koja…} I work in a company that…
- {Imam pet godina iskustva.} I have five years of experience.
- {Tražim posao.} I am looking for a job. {Zaposlio sam se.} I got a job.
# Formal talk
In interviews use {Vi} and the polite forms: {Recite mi…} (Tell me…), {Da li ste…?}
{Javićemo vam se.} = We will get back to you.`,
    words: [
      ['intervju', 'interview'], ['iskustvo', 'experience'], ['plata', 'salary'], ['radno vreme', 'working hours'], ['firma', 'company'],
      ['zaposliti se', 'to get a job'], ['sastanak', 'meeting'], ['rok', 'deadline'], ['biografija', 'CV'], ['prijava', 'application'],
      ['ugovor', 'contract'], ['prekovremeno', 'overtime'], ['otkaz', 'notice, dismissal'], ['odgovoran', 'responsible'],
      ['projekat', 'project'], ['javiti se', 'to get in touch (javim se)'], ['direktor', 'director, manager'],
    ],
    sentences: [
      ['Tražim posao u IT firmi.', 'I am looking for a job in an IT company.'], ['Imam pet godina iskustva.', 'I have five years of experience.'],
      ['Kolika je plata?', 'What is the salary?'], ['Radno vreme je od devet do pet.', 'Working hours are nine to five.'],
      ['Poslao sam biografiju.', 'I sent my CV.'], ['Imam sastanak u deset.', 'I have a meeting at ten.'], ['Moram da završim ovo do petka.', 'I must finish this by Friday.'],
    ],
    gaps: [
      ['Imam tri godine ___.', 'iskustva', 'I have three years of experience. (iskustvo)'], ['Kolika je ___?', 'plata', 'What is the salary?'],
      ['Poslao sam ___.', 'biografiju', 'I sent my CV. (biografija)'], ['Radno ___ je od osam do četiri.', 'vreme', 'Working hours are eight to four.'],
      ['Imamo ___ u podne.', 'sastanak', 'We have a meeting at noon.'], ['Potpisao sam ___.', 'ugovor', 'I signed the contract.'],
    ],
    dialogue: [
      ['Direktorka', 'Recite mi nešto o sebi.', 'Tell me something about yourself.'], ['Ana', 'Ja sam programerka. Imam četiri godine iskustva.', 'I am a programmer. I have four years of experience.'],
      ['Direktorka', 'Zašto želite da radite kod nas?', 'Why do you want to work with us?'], ['Ana', 'Vaša firma radi zanimljive projekte.', 'Your company does interesting projects.'],
      ['Direktorka', 'Da li govorite srpski na poslu?', 'Do you speak Serbian at work?'], ['Ana', 'Učim ga svaki dan i govorim sve bolje.', 'I study it every day and speak better and better.'],
      ['Direktorka', 'Odlično. Javićemo vam se do petka.', 'Excellent. We will get back to you by Friday.'],
    ],
  },
  {
    id: 'b1-10', level: 'B1', title: 'Problems and complaints', goal: 'Report problems and make complaints',
    note: `# Something is wrong
- {Ne radi.} It doesn't work. {Pokvario se frižider.} The fridge broke down.
- {Slavina curi.} The tap is leaking.
- {Imam problem sa…} I have a problem with…
- {Ovo nije u redu.} This is not OK.
# Asking for a fix
- {Da li možete da pošaljete majstora?} Can you send a repairman?
- {Želim da vratim ovo.} I want to return this. {Možete li da mi vratite novac?} Can you refund me?
- {Hitno je.} It's urgent.
{reklamacija} = an official complaint about a product (bring the receipt, {račun}).`,
    words: [
      ['pokvaren', 'broken'], ['pokvariti se', 'to break down'], ['popraviti', 'to repair (popravim)'], ['majstor', 'repairman'],
      ['curi', 'it is leaking'], ['slavina', 'tap'], ['ne radi', 'it doesn\'t work'], ['reklamacija', 'product complaint'],
      ['garancija', 'warranty'], ['zameniti', 'to replace (zamenim)'], ['vratiti novac', 'to refund'], ['žaliti se', 'to complain'],
      ['nije u redu', 'it is not OK'], ['hitno', 'urgent'], ['kvar', 'fault, breakdown'], ['buka', 'noise'], ['bojler', 'water heater'], ['frižider', 'fridge'],
    ],
    sentences: [
      ['Veš mašina ne radi.', 'The washing machine doesn\'t work.'], ['Slavina curi.', 'The tap is leaking.'], ['Kada može da dođe majstor?', 'When can the repairman come?'],
      ['Želim da vratim ovaj telefon.', 'I want to return this phone.'], ['Imam garanciju.', 'I have a warranty.'], ['Ovo nije u redu.', 'This is not OK.'],
      ['Komšije prave veliku buku.', 'The neighbors are making a lot of noise.'],
    ],
    gaps: [
      ['Frižider je ___.', 'pokvaren', 'The fridge is broken.'], ['Slavina ___.', 'curi', 'The tap is leaking.'],
      ['Kada može da dođe ___?', 'majstor', 'When can the repairman come?'], ['Možete li da mi ___ novac?', 'vratite', 'Can you give me my money back?'],
      ['Telefon ima ___ dve godine.', 'garanciju', 'The phone has a two-year warranty. (garancija)'], ['Molim vas, ___ je!', 'hitno', 'Please, it\'s urgent!'],
    ],
    dialogue: [
      ['Ana', 'Dobar dan, gospodine Petroviću. Imam problem.', 'Good day, Mr Petrović. I have a problem.'], ['Gazda', 'Šta se desilo?', 'What happened?'],
      ['Ana', 'Bojler se pokvario, nemam tople vode.', 'The water heater broke, I have no hot water.'],
      ['Gazda', 'Joj. Poslaću majstora sutra ujutru.', 'Oh dear. I will send a repairman tomorrow morning.'], ['Ana', 'Može li danas? Hitno je.', 'Could it be today? It\'s urgent.'],
      ['Gazda', 'Dobro, pokušaću da ga nađem danas.', 'OK, I will try to find him today.'], ['Ana', 'Hvala vam puno!', 'Thank you very much!'],
    ],
  },
  {
    id: 'b1-11', level: 'B1', title: 'Customs and holidays', goal: 'Understand slava, holidays and toasts',
    note: `# Slava
Most Serbian families have a {slava}: the day of their family's patron saint, passed from father to son. Guests come all day, there is {žito} (sweet wheat), a special bread and a candle. Greet the hosts with {Srećna slava!}
# Holidays
- {Božić} (Christmas) is on 7 January. Greeting: {Hristos se rodi!} Answer: {Vaistinu se rodi!}
- {Uskrs} (Easter): {Hristos vaskrse!} Answer: {Vaistinu vaskrse!}
- New Year: {Srećna Nova godina!}
# At the table
{Živeli!} = Cheers! Look people in the eye when you toast. {kum} = godfather or best man, a very important person in Serbian families.`,
    words: [
      ['slava', 'family saint\'s day'], ['Božić', 'Christmas'], ['Uskrs', 'Easter'], ['svadba', 'wedding party'], ['venčanje', 'wedding ceremony'],
      ['kum', 'godfather, best man'], ['domaćin', 'host'], ['gost', 'guest'], ['živeli', 'cheers'], ['praznik', 'holiday'],
      ['običaj', 'custom'], ['slaviti', 'to celebrate (slavim)'], ['čestitati', 'to congratulate (čestitam)'], ['kafana', 'traditional tavern'],
      ['rakija', 'fruit brandy'], ['sveća', 'candle'], ['okupiti se', 'to gather'], ['svetac', 'saint'],
    ],
    sentences: [
      ['Živeli!', 'Cheers!'], ['Srećna slava!', 'Happy Slava!'], ['Božić slavimo sedmog januara.', 'We celebrate Christmas on the seventh of January.'],
      ['Ko ti je kum?', 'Who is your godfather / best man?'], ['Dođi kod nas na slavu.', 'Come to our place for the slava.'], ['U kafani svira muzika.', 'Music is playing in the tavern.'],
      ['Srećna Nova godina!', 'Happy New Year!'],
    ],
    gaps: [
      ['Podignimo čaše. ___!', 'Živeli', 'Let\'s raise our glasses. Cheers!'], ['Srećna ___!', 'slava', 'Happy Slava!'],
      ['Božić slavimo ___ januara.', 'sedmog', 'We celebrate Christmas on the seventh of January.'], ['On je moj ___ na venčanju.', 'kum', 'He is my best man at the wedding.'],
      ['Gosti su došli kod ___.', 'domaćina', 'The guests came to the host\'s. (domaćin)'], ['Hristos se ___!', 'rodi', 'Christ is born!'],
    ],
    dialogue: [
      ['Marko', 'Ana, u subotu je naša slava. Dođi!', 'Ana, our slava is on Saturday. Come!'], ['Ana', 'Hvala! Šta je slava tačno?', 'Thanks! What is a slava exactly?'],
      ['Marko', 'To je dan našeg sveca. Cela porodica se okupi.', 'It is the day of our saint. The whole family gets together.'],
      ['Ana', 'Šta treba da donesem?', 'What should I bring?'], ['Marko', 'Ništa, samo dođi gladna! Možda cveće za mamu.', 'Nothing, just come hungry! Maybe flowers for mom.'],
      ['Ana', 'Šta da kažem kad dođem?', 'What do I say when I arrive?'], ['Marko', 'Kaži "Srećna slava!" i to je to.', 'Say "Happy Slava!" and that\'s it.'],
    ],
  },
  {
    id: 'b1-12', level: 'B1', title: 'Feelings and relationships', goal: 'Talk about emotions and relationships',
    note: `# I miss you
{Nedostaješ mi.} = I miss you (word for word: "you are missing to me"). {Nedostaje mi porodica.} I miss my family.
# Feelings
{srećan} happy · {tužan} sad · {ljut} angry · {umoran} tired · {nervozan} nervous · {ponosan} proud · {iznenađen} surprised
Woman's form: {srećna, tužna, ljuta, umorna, ponosna}.
{Ponosan sam na tebe.} I'm proud of you. {Ljut sam na njega.} I'm angry with him. ({na} + accusative)
# Love
{zaljubiti se} (fall in love), {venčati se} (get married), {raskinuti} (break up), {pomiriti se} (make up).`,
    words: [
      ['nedostaješ mi', 'I miss you'], ['srećan', 'happy'], ['tužan', 'sad'], ['ljut', 'angry'], ['umoran', 'tired'],
      ['nervozan', 'nervous'], ['ponosan', 'proud'], ['iznenađen', 'surprised'], ['ljubomoran', 'jealous'], ['zaljubiti se', 'to fall in love'],
      ['venčati se', 'to get married'], ['raskinuti', 'to break up'], ['pomiriti se', 'to make up'], ['svađati se', 'to argue'],
      ['veza', 'relationship'], ['devojka', 'girl, girlfriend'], ['momak', 'young man, boyfriend'], ['poljubac', 'kiss'], ['zajedno', 'together'],
    ],
    sentences: [
      ['Nedostaješ mi.', 'I miss you.'], ['Zaljubio sam se.', 'I have fallen in love.'], ['Ponosna sam na tebe.', 'I am proud of you. (woman speaking)'],
      ['Zašto si ljut?', 'Why are you angry?'], ['Raskinuli su prošle godine.', 'They broke up last year.'], ['Venčali smo se u maju.', 'We got married in May.'],
      ['Umorna sam, idem da spavam.', 'I am tired, I am going to sleep.'],
    ],
    gaps: [
      ['___ mi.', 'Nedostaješ', 'I miss you.'], ['Ponosan sam ___ tebe.', 'na', 'I am proud of you.'], ['Zašto si ___?', 'tužna', 'Why are you sad? (to a woman)'],
      ['Oni su se ___ u junu.', 'venčali', 'They got married in June.'], ['Zaljubila ___ se.', 'sam', 'I have fallen in love. (woman)'],
      ['Ona ima ___.', 'momka', 'She has a boyfriend. (momak)'],
    ],
    dialogue: [
      ['Jelena', 'Ana, zašto si tužna?', 'Ana, why are you sad?'], ['Ana', 'Nedostaje mi porodica.', 'I miss my family.'],
      ['Jelena', 'Razumem te. Kad si ih poslednji put videla?', 'I understand. When did you last see them?'], ['Ana', 'Pre šest meseci.', 'Six months ago.'],
      ['Jelena', 'Pozovi ih večeras. A u subotu izlazimo zajedno!', 'Call them tonight. And on Saturday we are going out together!'],
      ['Ana', 'Hvala ti, Jelena. Ti si prava prijateljica.', 'Thank you, Jelena. You are a true friend.'],
    ],
  },
];
