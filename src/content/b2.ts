import type { Unit } from './types';

export const b2: Unit[] = [
  {
    id: 'b2-01', level: 'B2', title: 'The news', goal: 'Understand news language and the passive',
    note: `# Passive: "was built", "was elected"
{biti} + a passive form ending in -n, -en or -t:
- {graditi → izgrađen} (built): {Most je izgrađen pre sto godina.}
- {usvojiti → usvojen} (adopted), {održati → održan} (held), {objaviti → objavljen} (published), {povrediti → povređen} (injured), {izabrati → izabran} (elected)
It matches the noun: {Most je izgrađen. Kuća je izgrađena. Mostovi su izgrađeni.}
# Passive with se
Very common in speech: {Ovde se gradi bolnica.} A hospital is being built here. {Kaže se…} It is said…
# News phrases
{prema rečima…} (according to…), {stupiti na snagu} (to come into force), {saopštenje} (statement).`,
    words: [
      ['vesti', 'the news'], ['vlada', 'government'], ['izbori', 'elections'], ['predsednik', 'president'], ['ministar', 'minister'],
      ['zakon', 'law'], ['privreda', 'economy'], ['cena', 'price'], ['rast', 'growth'], ['pad', 'fall, drop'], ['policija', 'police'],
      ['nesreća', 'accident; misfortune'], ['saopštenje', 'official statement'], ['prema rečima', 'according to'], ['izgrađen', 'built'],
      ['usvojen', 'adopted, passed'], ['održan', 'held (event)'], ['povređen', 'injured'], ['uzrok', 'cause'], ['stupiti na snagu', 'to come into force'],
    ],
    sentences: [
      ['Most je izgrađen pre sto godina.', 'The bridge was built a hundred years ago.'], ['Novi zakon je usvojen juče.', 'The new law was passed yesterday.'],
      ['U nesreći su povređene dve osobe.', 'Two people were injured in the accident.'], ['Cene su porasle za pet odsto.', 'Prices went up by five percent.'],
      ['Izbori će biti održani u aprilu.', 'The elections will be held in April.'], ['Prema rečima ministra, situacija je stabilna.', 'According to the minister, the situation is stable.'],
      ['Ovde se gradi nova bolnica.', 'A new hospital is being built here.'],
    ],
    gaps: [
      ['Most je ___ pre sto godina.', 'izgrađen', 'The bridge was built a hundred years ago.'], ['Zakon je ___ juče.', 'usvojen', 'The law was passed yesterday.'],
      ['Izbori će biti ___ u aprilu.', 'održani', 'The elections will be held in April.'], ['Ovde se ___ nova škola.', 'gradi', 'A new school is being built here.'],
      ['___ rečima policije, niko nije povređen.', 'Prema', 'According to the police, nobody was injured.'], ['Cene su ___ za deset odsto.', 'porasle', 'Prices rose by ten percent.'],
    ],
    dialogue: [
      ['Voditelj', 'Dobro veče, ovo su vesti.', 'Good evening, this is the news.'], ['Voditelj', 'Vlada je danas usvojila novi zakon o radu.', 'Today the government passed a new labor law.'],
      ['Reporterka', 'Prema rečima ministra, zakon stupa na snagu u januaru.', 'According to the minister, the law comes into force in January.'],
      ['Voditelj', 'U nesreći na autoputu povređene su tri osobe.', 'Three people were injured in an accident on the highway.'],
      ['Reporterka', 'Policija kaže da je uzrok bila brzina.', 'The police say the cause was speed.'], ['Voditelj', 'A sada, vremenska prognoza.', 'And now, the weather forecast.'],
    ],
  },
  {
    id: 'b2-02', level: 'B2', title: 'While doing, having done', goal: 'Use verbal adverbs (-ći and -vši)',
    note: `# -ći: while doing
Take the "they" form of an imperfective verb and add -ći:
- {gledaju → gledajući} (while watching), {idu → idući} (while going), {rade → radeći}, {govore → govoreći}
{Idući kući, sreo sam Marka.} On my way home, I met Marko.
# -vši: having done (formal, mostly written)
From perfective verbs: {videti → videvši} (having seen), {završiti → završivši}, {doći → došavši}
{Videvši policiju, lopov je pobegao.} Having seen the police, the thief ran away.
In speech people usually say {kad je video…} instead.
{Govoreći iskreno…} = Honestly speaking…`,
    words: [
      ['gledajući', 'while watching'], ['idući', 'while going'], ['radeći', 'while working'], ['govoreći', 'while speaking'],
      ['slušajući', 'while listening'], ['čekajući', 'while waiting'], ['znajući', 'knowing'], ['videvši', 'having seen'],
      ['završivši', 'having finished'], ['došavši', 'having come'], ['usput', 'on the way'], ['istovremeno', 'at the same time'],
      ['lopov', 'thief'], ['pobeći', 'to run away (pobegnem)'], ['iskreno', 'honestly'], ['napredovati', 'to make progress (napredujem)'],
      ['truditi se', 'to make an effort (trudim se)'], ['izraz', 'expression, phrase'],
    ],
    sentences: [
      ['Idući kući, sreo sam Marka.', 'On my way home, I met Marko.'], ['Učim slušajući muziku.', 'I study while listening to music.'],
      ['Govoreći iskreno, nije mi se svidelo.', 'Honestly speaking, I didn\'t like it.'], ['Videvši policiju, lopov je pobegao.', 'Having seen the police, the thief ran away.'],
      ['Završivši posao, otišao je kući.', 'Having finished work, he went home.'], ['Čekajući autobus, čitala je knjigu.', 'While waiting for the bus, she read a book.'],
      ['Usput ću kupiti hleb.', 'I will buy bread on the way.'],
    ],
    gaps: [
      ['___ kući, sreo sam Marka.', 'Idući', 'On my way home, I met Marko.'], ['Učim ___ muziku.', 'slušajući', 'I study while listening to music.'],
      ['___ iskreno, ne znam.', 'Govoreći', 'Honestly speaking, I don\'t know.'], ['___ policiju, lopov je pobegao.', 'Videvši', 'Having seen the police, the thief ran away.'],
      ['___ autobus, čitala je.', 'Čekajući', 'While waiting for the bus, she was reading.'], ['Kupiću hleb ___.', 'usput', 'I will buy bread on the way.'],
    ],
    dialogue: [
      ['Ana', 'Kako učiš toliko reči?', 'How do you learn so many words?'], ['Marko', 'Slušam podkaste idući na posao.', 'I listen to podcasts on my way to work.'],
      ['Ana', 'Pametno! Ja ponavljam reči čekajući autobus.', 'Smart! I repeat words while waiting for the bus.'], ['Marko', 'A uveče?', 'And in the evening?'],
      ['Ana', 'Gledam serije, zapisujući nove izraze.', 'I watch series, writing down new phrases.'], ['Marko', 'Govoreći iskreno, mnogo si napredovala!', 'Honestly, you have made a lot of progress!'],
      ['Ana', 'Hvala, trudim se.', 'Thanks, I am trying.'],
    ],
  },
  {
    id: 'b2-03', level: 'B2', title: 'Making an argument', goal: 'Use linking words to argue and debate',
    note: `# Linking ideas
- {međutim} however · {ipak} still, nevertheless · {dakle} so, therefore
- {osim toga} besides · {štaviše} moreover · {pre svega} above all · {na primer} for example
- {s obzirom na to da} given that · {bez obzira na} regardless of
# Prepositions with a case
- {zbog} + genitive: because of: {zbog gužve} (because of the traffic)
- {uprkos} + dative: despite: {uprkos kiši}
- {zahvaljujući} + dative: thanks to: {zahvaljujući tebi}
{Ukratko…} = In short…`,
    words: [
      ['međutim', 'however'], ['ipak', 'still, nevertheless'], ['dakle', 'so, therefore'], ['osim toga', 'besides'], ['štaviše', 'moreover'],
      ['pre svega', 'above all'], ['na primer', 'for example'], ['s obzirom na to da', 'given that'], ['bez obzira na', 'regardless of'],
      ['zbog', 'because of'], ['uprkos', 'despite'], ['zahvaljujući', 'thanks to'], ['ukratko', 'in short'], ['gužva', 'crowd, traffic jam'],
      ['istraživanje', 'research, study'], ['usamljen', 'lonely'], ['štedeti', 'to save (štedim)'], ['odluka', 'decision'],
    ],
    sentences: [
      ['Uprkos kiši, otišli smo na izlet.', 'Despite the rain, we went on a trip.'], ['Zbog gužve smo zakasnili.', 'We were late because of the traffic.'],
      ['Zahvaljujući tebi, sve je uspelo.', 'Thanks to you, everything worked out.'], ['Osim toga, cena je previsoka.', 'Besides, the price is too high.'],
      ['S obzirom na to da je kasno, idem kući.', 'Given that it is late, I am going home.'], ['Ipak, mislim da nisi u pravu.', 'Still, I think you are wrong.'],
      ['Dakle, odluka je doneta.', 'So, the decision has been made.'],
    ],
    gaps: [
      ['___ kiši, otišli smo.', 'Uprkos', 'Despite the rain, we went.'], ['___ gužve smo zakasnili.', 'Zbog', 'We were late because of the traffic.'],
      ['___ tebi, uspeli smo.', 'Zahvaljujući', 'Thanks to you, we succeeded.'], ['___ toga, previše je skupo.', 'Osim', 'Besides, it is too expensive.'],
      ['Teško je. ___, pokušaću.', 'Ipak', 'It is hard. Still, I will try.'], ['S ___ na to da je kasno, idem.', 'obzirom', 'Given that it is late, I am going.'],
    ],
    dialogue: [
      ['Voditeljka', 'Da li je rad od kuće bolji?', 'Is working from home better?'],
      ['Jelena', 'Svakako. Pre svega, štedimo vreme. Osim toga, manje smo pod stresom.', 'Definitely. Above all, we save time. Besides, we are less stressed.'],
      ['Petar', 'Ne slažem se. Ljudi su sami i usamljeni.', 'I disagree. People are alone and lonely.'],
      ['Jelena', 'Ipak, istraživanja pokazuju da smo produktivniji.', 'Still, studies show we are more productive.'],
      ['Petar', 'Zavisi od posla. Zbog toga mislim da je kombinacija najbolja.', 'It depends on the job. That is why I think a mix is best.'],
      ['Voditeljka', 'Dakle, oboje ste za fleksibilnost.', 'So you are both for flexibility.'],
    ],
  },
  {
    id: 'b2-04', level: 'B2', title: 'Formal writing', goal: 'Write formal emails and talk to offices',
    note: `# Formal email
- Start: {Poštovani,} or {Poštovani gospodine Jovanoviću,} / {Poštovana gospođo Petrović,}
- {Obraćam Vam se u vezi sa…} I am writing to you regarding…
- {U prilogu Vam šaljem…} Please find attached…
- {Molim Vas da…} I kindly ask you to…
- {Bio bih Vam zahvalan / Bila bih Vam zahvalna…} I would be grateful…
- {Unapred hvala.} Thanks in advance.
- End: {S poštovanjem,} (formal) or {Srdačan pozdrav,} (friendly-formal)
In letters, {Vi, Vas, Vam} are written with a capital V to show respect.`,
    words: [
      ['poštovani', 'dear (formal)'], ['obraćam Vam se', 'I am writing to you'], ['u vezi sa', 'regarding'], ['u prilogu', 'attached'],
      ['unapred hvala', 'thanks in advance'], ['s poštovanjem', 'yours sincerely'], ['srdačan pozdrav', 'kind regards'], ['zahvalan', 'grateful'],
      ['zahtev', 'request, application'], ['odgovor', 'answer, reply'], ['potvrda', 'confirmation, certificate'], ['termin', 'appointment slot'],
      ['obavestiti', 'to inform (obavestim)'], ['dostaviti', 'to submit, deliver (dostavim)'], ['oglas', 'ad, listing'], ['u obradi', 'being processed'],
      ['takođe', 'also, likewise'], ['imejl', 'email'],
    ],
    sentences: [
      ['Poštovani, obraćam Vam se u vezi sa stanom.', 'Dear Sir or Madam, I am writing to you about the flat.'], ['U prilogu Vam šaljem biografiju.', 'Please find my CV attached.'],
      ['Unapred hvala na odgovoru.', 'Thank you in advance for your reply.'], ['Molim Vas da mi potvrdite termin.', 'Please confirm the appointment.'],
      ['Bila bih Vam zahvalna na pomoći.', 'I would be grateful for your help.'], ['Obavestićemo Vas na vreme.', 'We will inform you in good time.'], ['S poštovanjem, Ana.', 'Yours sincerely, Ana.'],
    ],
    gaps: [
      ['___ gospodine Jovanoviću,', 'Poštovani', 'Dear Mr Jovanović,'], ['U ___ Vam šaljem dokumenta.', 'prilogu', 'Please find the documents attached.'],
      ['Unapred ___ na odgovoru.', 'hvala', 'Thank you in advance for your reply.'], ['S ___, Ana.', 'poštovanjem', 'Yours sincerely, Ana.'],
      ['Pišem Vam u ___ sa oglasom.', 'vezi', 'I am writing to you regarding the ad.'], ['Molim Vas da mi ___ termin.', 'potvrdite', 'Please confirm my appointment.'],
    ],
    dialogue: [
      ['Službenica', 'Dobar dan, izvolite.', 'Good day, how can I help?'], ['Ana', 'Dobar dan. Zovem u vezi sa mojim zahtevom za vizu.', 'Good day. I am calling about my visa application.'],
      ['Službenica', 'Možete li mi reći broj zahteva?', 'Can you tell me the application number?'], ['Ana', 'Naravno, broj je četiri dva sedam.', 'Of course, the number is four two seven.'],
      ['Službenica', 'Vaš zahtev je u obradi. Obavestićemo Vas imejlom.', 'Your application is being processed. We will inform you by email.'],
      ['Ana', 'Hvala Vam. Prijatan dan!', 'Thank you. Have a nice day!'], ['Službenica', 'Takođe.', 'You too.'],
    ],
  },
  {
    id: 'b2-05', level: 'B2', title: 'Idioms and sayings', goal: 'Understand and use common Serbian idioms',
    note: `# Everyday idioms
- {Šta ima?} What's up? · {Nema veze.} Never mind. · {Svaka čast!} Respect! Well done!
- {Ideš mi na živce.} You're getting on my nerves.
- {Ruku na srce…} Hand on heart, honestly…
- {Ne pravi se Englez!} Don't play dumb! (lit. "don't pretend to be English")
- {Nije mi do toga.} I'm not in the mood for that.
- {kao grom iz vedra neba} out of the blue (like thunder from a clear sky)
- {Pala mi je sekira u med.} I got really lucky (an axe fell into honey).
- {Ko rano rani, dve sreće grabi.} The early bird catches the worm.
- {Bez dlake na jeziku} = saying things straight, no filter.`,
    words: [
      ['šta ima', 'what\'s up'], ['nema veze', 'never mind'], ['svaka čast', 'respect, well done'], ['ići na živce', 'to get on (someone\'s) nerves'],
      ['ruku na srce', 'honestly'], ['praviti se Englez', 'to play dumb'], ['nije mi do toga', 'I\'m not in the mood'], ['kao grom iz vedra neba', 'out of the blue'],
      ['pala mi je sekira u med', 'I got very lucky'], ['bez dlake na jeziku', 'blunt, straight-talking'], ['ko rano rani, dve sreće grabi', 'the early bird catches the worm'],
      ['bolje ikad nego nikad', 'better late than never'], ['strpljenje', 'patience'], ['svađa', 'argument, fight'], ['tih', 'quiet'],
    ],
    sentences: [
      ['Ideš mi na živce!', 'You are getting on my nerves!'], ['Svaka čast, odlično si to uradio.', 'Well done, you did that brilliantly.'], ['Nema veze, desi se.', 'Never mind, it happens.'],
      ['Ruku na srce, bio si u pravu.', 'Honestly, you were right.'], ['Ne pravi se Englez!', 'Don\'t play dumb!'], ['Nije mi do izlaska večeras.', 'I\'m not in the mood to go out tonight.'],
      ['Vest je stigla kao grom iz vedra neba.', 'The news came out of the blue.'],
    ],
    gaps: [
      ['Ideš mi na ___!', 'živce', 'You are getting on my nerves!'], ['Svaka ___!', 'čast', 'Well done!'], ['Nema ___.', 'veze', 'Never mind.'],
      ['Ruku na ___, nisi kriv.', 'srce', 'Honestly, it is not your fault.'], ['Ne pravi se ___!', 'Englez', 'Don\'t play dumb!'],
      ['Ko rano rani, dve sreće ___.', 'grabi', 'The early bird catches the worm.'],
    ],
    dialogue: [
      ['Marko', 'Šta ima?', 'What\'s up?'], ['Ana', 'Ništa posebno. Komšija mi ide na živce.', 'Nothing special. My neighbor is getting on my nerves.'],
      ['Marko', 'Opet buka?', 'Noise again?'], ['Ana', 'Da. A kad ga pitam, pravi se Englez.', 'Yes. And when I ask him, he plays dumb.'],
      ['Marko', 'Ruku na srce, ni ti nisi baš tiha!', 'Honestly, you are not exactly quiet either!'], ['Ana', 'Ha! Nema veze. Nije mi do svađe.', 'Ha! Never mind. I\'m not in the mood for a fight.'],
      ['Marko', 'Svaka čast na strpljenju.', 'Respect for your patience.'],
    ],
  },
  {
    id: 'b2-06', level: 'B2', title: 'Slang and fast speech', goal: 'Understand how young people really talk',
    note: `# Little words you hear all the time
- {bre} adds force: {Ajde bre!} Come on!
- {ajde} (from {hajde}) = come on / OK
- {e} = hey · {čuj} = listen · {baš} = really · {kao} / {ono} = like (filler)
- {jel} = {je li}: {Jel ideš?} Are you going? {Jel tako?} Right?
- {oćeš} = {hoćeš}
# Slang
{lova} (money), {klopa} (food), {gajba} (place, flat), {žurka} (party), {smor} (boring thing), {frka} (panic, fuss: {nema frke} = no worries), {lik} (guy), {kapiram} (I get it), {keva} and {ćale} (mom and dad, cheeky).
Use slang only with friends. With older people, stay polite.`,
    words: [
      ['bre', 'come on (adds force)'], ['ajde', 'come on, OK'], ['čuj', 'listen'], ['baš', 'really, exactly'], ['jel', 'is it?, right?'],
      ['lova', 'money (slang)'], ['klopa', 'food (slang)'], ['gajba', 'flat, place (slang)'], ['žurka', 'party'], ['smor', 'boring thing'],
      ['nema frke', 'no worries'], ['lik', 'guy, character'], ['kapiram', 'I get it'], ['keva', 'mom (slang)'], ['ćale', 'dad (slang)'],
      ['ekipa', 'crew, group of friends'], ['kul', 'cool'], ['izlazak', 'night out'],
    ],
    sentences: [
      ['Ajde bre, požuri!', 'Come on, hurry up!'], ['Jel ideš na žurku?', 'Are you going to the party?'], ['Ovo je takav smor.', 'This is so boring.'],
      ['Nemam love, brate.', 'I have no money, bro.'], ['Kapiram, nema frke.', 'I get it, no worries.'], ['Idemo kod mene u gajbu.', 'Let\'s go to my place.'],
      ['Baš je kul lik.', 'He is a really cool guy.'],
    ],
    gaps: [
      ['Ajde ___, požuri!', 'bre', 'Come on, hurry up!'], ['___ ideš sa nama?', 'Jel', 'Are you coming with us?'], ['Nema ___, sve je u redu.', 'frke', 'No worries, everything is fine.'],
      ['Nemam ___ za izlazak.', 'love', 'I have no money for a night out. (lova)'], ['Ovaj film je ___.', 'smor', 'This film is boring.'], ['___ je kul lik.', 'Baš', 'He is a really cool guy.'],
    ],
    dialogue: [
      ['Marko', 'E, čuj, jel ideš večeras na žurku?', 'Hey, listen, are you going to the party tonight?'], ['Ana', 'Ne znam, umorna sam.', 'I don\'t know, I am tired.'],
      ['Marko', 'Ajde bre, biće kul!', 'Come on, it will be cool!'], ['Ana', 'A ko sve dolazi?', 'And who is coming?'],
      ['Marko', 'Ono, cela ekipa. Jelena, Petar, neki likovi s posla.', 'Like, the whole crew. Jelena, Petar, some guys from work.'],
      ['Ana', 'Dobro, kapiram. Dolazim, ali ne ostajem dugo!', 'OK, I get it. I\'m coming, but I\'m not staying long!'], ['Marko', 'Nema frke!', 'No worries!'],
    ],
  },
  {
    id: 'b2-07', level: 'B2', title: 'Stories and old tenses', goal: 'Recognize the aorist in tales and everyday phrases',
    note: `# The aorist
An old past tense for something that just happened, or in stories. You mostly need to recognize it.
- {reći}: {rekoh} (I said), {reče} (you / he / she said), {rekosmo}, {rekoste}, {rekoše}
- {otići}: {odoh, ode…} · {doći}: {dođoh, dođe…} · {uzeti}: {uzeh, uze…}
# You will hear these every day
- {Šta reče?} What did you say?
- {Odoh ja.} I'm off (now).
- {Rekoh ja tebi!} I told you so!
- {Ode voz.} The train's gone (the chance is gone).
- {Pade mi na pamet…} It occurred to me…
Fairy tales start with {Bio jednom jedan…} = Once upon a time there was a…`,
    words: [
      ['reče', 'he / she said (aorist)'], ['rekoh', 'I said (aorist)'], ['ode', 'he / she left (aorist)'], ['odoh', 'I\'m off'],
      ['dođe', 'he / she came (aorist)'], ['uze', 'he / she took (aorist)'], ['pade mi na pamet', 'it occurred to me'], ['bio jednom jedan', 'once upon a time there was'],
      ['bajka', 'fairy tale'], ['priča', 'story'], ['ispričati', 'to tell a story (ispričam)'], ['car', 'emperor, tsar'], ['junak', 'hero'],
      ['mač', 'sword'], ['zlatan', 'golden'], ['najmlađi', 'the youngest'], ['unuka', 'granddaughter'],
    ],
    sentences: [
      ['Šta reče?', 'What did you say?'], ['Odoh ja, vidimo se.', 'I\'m off, see you.'], ['Rekoh ja tebi!', 'I told you so!'], ['Ode voz.', 'The train has gone.'],
      ['Pade mi na pamet jedna ideja.', 'An idea occurred to me.'], ['Bio jednom jedan car.', 'Once upon a time there was an emperor.'], ['Junak uze mač i ode u šumu.', 'The hero took his sword and went into the forest.'],
    ],
    gaps: [
      ['Šta ___?', 'reče', 'What did you say?'], ['___ ja, kasno je.', 'Odoh', 'I\'m off, it is late.'], ['___ ja tebi!', 'Rekoh', 'I told you so!'],
      ['Pade mi na ___ ideja.', 'pamet', 'An idea occurred to me.'], ['Bio ___ jedan car.', 'jednom', 'Once upon a time there was an emperor.'], ['Junak ___ mač.', 'uze', 'The hero took the sword.'],
    ],
    dialogue: [
      ['Deda', 'Bio jednom jedan car koji je imao tri sina.', 'Once upon a time there was an emperor who had three sons.'], ['Unuka', 'I šta se desilo?', 'And what happened?'],
      ['Deda', 'Jednog dana najmlađi sin uze konja i ode u svet.', 'One day the youngest son took a horse and went out into the world.'], ['Unuka', 'Zašto?', 'Why?'],
      ['Deda', 'Hteo je da nađe zlatnu jabuku. I nađe je!', 'He wanted to find the golden apple. And he found it!'], ['Unuka', 'Deda, još jednu priču!', 'Grandpa, one more story!'],
      ['Deda', 'Odoh ja da spavam. Sutra ću ti ispričati.', 'I\'m off to sleep. I will tell you tomorrow.'],
    ],
  },
  {
    id: 'b2-08', level: 'B2', title: 'Papers and offices', goal: 'Handle residence, documents and government offices',
    note: `# Moving to Serbia: the paperwork words
- {prijava boravka} = registering your address with the police ({MUP}). Foreigners must do this soon after arriving; a hotel does it for you.
- {privremeni boravak} = temporary residence · {radna dozvola} = work permit
- {overiti} = to certify a copy (at a {notar} or the municipality)
- {taksa} = fee, paid with an {uplatnica} (payment slip), often at the post office
- {šalter} = counter, {red} = queue: {Ko je poslednji u redu?} Who is last in the queue?
Always bring copies of everything. Rules change, so check the current list of papers before you go.`,
    words: [
      ['boravak', 'residence, stay'], ['privremeni boravak', 'temporary residence'], ['prijava boravka', 'address registration'], ['MUP', 'Ministry of Interior (police)'],
      ['pasoš', 'passport'], ['lična karta', 'ID card'], ['dozvola', 'permit'], ['radna dozvola', 'work permit'], ['overiti', 'to certify (overim)'],
      ['notar', 'notary'], ['šalter', 'counter, window'], ['red', 'queue; order'], ['taksa', 'fee'], ['uplatnica', 'payment slip'],
      ['formular', 'form'], ['rok važenja', 'expiry date'], ['produžiti', 'to extend (produžim)'], ['postupak', 'procedure'], ['predati', 'to hand in (predam)'],
    ],
    sentences: [
      ['Moram da prijavim boravak.', 'I have to register my address.'], ['Gde se predaje zahtev za boravak?', 'Where do you hand in the residence application?'],
      ['Treba mi overena kopija pasoša.', 'I need a certified copy of my passport.'], ['Popunite ovaj formular.', 'Fill in this form.'],
      ['Platite taksu u pošti.', 'Pay the fee at the post office.'], ['Koliko traje postupak?', 'How long does the procedure take?'], ['Moja dozvola ističe u maju.', 'My permit expires in May.'],
    ],
    gaps: [
      ['Moram da ___ boravak.', 'prijavim', 'I have to register my residence.'], ['Popunite ovaj ___.', 'formular', 'Fill in this form.'],
      ['Treba mi ___ kopija.', 'overena', 'I need a certified copy.'], ['Koji je ___ važenja?', 'rok', 'What is the expiry date?'],
      ['Čekala sam u ___ dva sata.', 'redu', 'I waited in the queue for two hours. (red)'], ['Moram da ___ vizu.', 'produžim', 'I have to extend my visa.'],
    ],
    dialogue: [
      ['Službenik', 'Sledeći! Izvolite.', 'Next! How can I help?'], ['Ana', 'Dobar dan. Došla sam da predam zahtev za privremeni boravak.', 'Good day. I came to hand in an application for temporary residence.'],
      ['Službenik', 'Da li imate pasoš, ugovor o radu i potvrdu o adresi?', 'Do you have your passport, work contract and proof of address?'],
      ['Ana', 'Imam. Evo, i kopije.', 'I do. Here, and the copies.'], ['Službenik', 'Niste platili taksu. Uplatnica je ovde, platite u pošti.', 'You haven\'t paid the fee. Here is the slip, pay at the post office.'],
      ['Ana', 'U redu. Da li moram ponovo da čekam u redu?', 'OK. Do I have to queue again?'], ['Službenik', 'Ne, samo se vratite na ovaj šalter.', 'No, just come back to this counter.'],
    ],
  },
  {
    id: 'b2-09', level: 'B2', title: 'Society and history', goal: 'Discuss history, society and current issues',
    note: `# Talking about bigger topics
Useful frames:
- {Mnogi smatraju da…} Many people believe that…
- {Jedan od najvećih problema je…} One of the biggest problems is…
- {i dalje} = still: {Nezaposlenost je i dalje problem.}
- {ulagati u} + accusative = to invest in: {ulagati u obrazovanje}
- {u inostranstvu} = abroad · {odlaziti u inostranstvo} = to go abroad
Serbia was part of Yugoslavia until it broke up in the 1990s. History is a sensitive topic for many people, so listen first and ask questions politely.`,
    words: [
      ['istorija', 'history'], ['rat', 'war'], ['mir', 'peace'], ['država', 'state, country'], ['narod', 'nation, people'],
      ['granica', 'border'], ['jezik', 'language'], ['vera', 'faith, religion'], ['tradicija', 'tradition'], ['raspad', 'breakup, collapse'],
      ['društvo', 'society'], ['nezaposlenost', 'unemployment'], ['obrazovanje', 'education'], ['zdravstvo', 'healthcare'],
      ['inostranstvo', 'abroad'], ['mladi', 'young people'], ['budućnost', 'future'], ['prilika', 'opportunity'], ['ulagati', 'to invest (ulažem)'],
    ],
    sentences: [
      ['Srbija je bila deo Jugoslavije.', 'Serbia was part of Yugoslavia.'], ['Mnogi mladi odlaze u inostranstvo.', 'Many young people go abroad.'],
      ['Obrazovanje je besplatno.', 'Education is free.'], ['Ovo je važan deo naše istorije.', 'This is an important part of our history.'],
      ['Nezaposlenost je i dalje problem.', 'Unemployment is still a problem.'], ['Ljudi ovde poštuju tradiciju.', 'People here respect tradition.'], ['Budućnost zavisi od nas.', 'The future depends on us.'],
    ],
    gaps: [
      ['Srbija je bila deo ___.', 'Jugoslavije', 'Serbia was part of Yugoslavia.'], ['Mnogi ___ odlaze u inostranstvo.', 'mladi', 'Many young people go abroad.'],
      ['Rat se završio i došao je ___.', 'mir', 'The war ended and peace came.'], ['Ovo je važan deo naše ___.', 'istorije', 'This is an important part of our history.'],
      ['___ je i dalje problem.', 'Nezaposlenost', 'Unemployment is still a problem.'], ['Budućnost ___ od nas.', 'zavisi', 'The future depends on us.'],
    ],
    dialogue: [
      ['Ana', 'Zašto toliko mladih odlazi iz Srbije?', 'Why do so many young people leave Serbia?'],
      ['Profesor', 'Uglavnom zbog boljih plata i prilika.', 'Mostly because of better salaries and opportunities.'], ['Ana', 'Da li se to menja?', 'Is that changing?'],
      ['Profesor', 'Polako. Neki se vraćaju i otvaraju firme.', 'Slowly. Some come back and start companies.'], ['Ana', 'To je dobar znak.', 'That is a good sign.'],
      ['Profesor', 'Jeste. Ali država mora više da ulaže u obrazovanje i zdravstvo.', 'It is. But the state must invest more in education and healthcare.'],
    ],
  },
  {
    id: 'b2-10', level: 'B2', title: 'One language, many accents', goal: 'Understand ijekavian and regional words, and finish the course',
    note: `# Ekavian and ijekavian
This course uses ekavian, the standard in Serbia. In Montenegro, Bosnia, Croatia and parts of western Serbia people use ijekavian. The old sound "ě" became e in one and ije / je in the other:
- {mleko → mlijeko}, {lepo → lijepo}, {reka → rijeka}, {vreme → vrijeme}
- {dete → dijete}, {devojka → djevojka}, {hteo → htio}
# Croatian words
Croatian has some different words: {hleb → kruh}, {voz → vlak}, {hiljada → tisuća}, {vazduh → zrak}. Everyone understands each other.
# You made it!
You have finished the whole course. Now keep going: watch Serbian TV and series, listen to podcasts, read the news, and above all, talk to people. Keep doing your flashcards every day.`,
    words: [
      ['mlijeko', 'milk (ijekavian)'], ['lijepo', 'nice (ijekavian)'], ['rijeka', 'river (ijekavian)'], ['vrijeme', 'weather, time (ijekavian)'],
      ['dijete', 'child (ijekavian)'], ['djevojka', 'girl (ijekavian)'], ['htio', 'wanted (ijekavian)'], ['reka', 'river'],
      ['kruh', 'bread (Croatian)'], ['vlak', 'train (Croatian)'], ['tisuća', 'thousand (Croatian)'], ['vazduh', 'air'], ['zrak', 'air (Croatian)'],
      ['izgovor', 'pronunciation'], ['ekavica', 'ekavian'], ['ijekavica', 'ijekavian'], ['drugačiji', 'different'],
    ],
    sentences: [
      ['U Crnoj Gori kažu mlijeko.', 'In Montenegro they say "mlijeko".'], ['Razumem i ekavicu i ijekavicu.', 'I understand both ekavian and ijekavian.'],
      ['U Hrvatskoj je hleb kruh.', 'In Croatia, "hleb" is "kruh".'], ['Lijepo je vrijeme.', 'The weather is nice. (ijekavian)'],
      ['Djevojka je iz Sarajeva.', 'The girl is from Sarajevo.'], ['Svi se razumemo bez problema.', 'We all understand each other without problems.'],
      ['To je samo drugi izgovor.', 'It is just a different pronunciation.'],
    ],
    gaps: [
      ['Mleko je na ijekavici ___.', 'mlijeko', 'Milk in ijekavian is "mlijeko".'], ['Lepo je na ijekavici ___.', 'lijepo', 'Nice in ijekavian is "lijepo".'],
      ['Hrvati kažu kruh, a Srbi ___.', 'hleb', 'Croats say "kruh" and Serbs say "hleb".'], ['Voz je na hrvatskom ___.', 'vlak', 'Train in Croatian is "vlak".'],
      ['Dete je na ijekavici ___.', 'dijete', 'Child in ijekavian is "dijete".'], ['Hiljada je na hrvatskom ___.', 'tisuća', 'Thousand in Croatian is "tisuća".'],
    ],
    dialogue: [
      ['Ana', 'Marko, zašto moj komšija kaže "lijepo", a ne "lepo"?', 'Marko, why does my neighbor say "lijepo" and not "lepo"?'],
      ['Marko', 'On je iz Bosne. Tamo se govori ijekavica.', 'He is from Bosnia. They speak ijekavian there.'], ['Ana', 'Da li je to drugi jezik?', 'Is that a different language?'],
      ['Marko', 'Ne, samo drugi izgovor. Svi se razumemo.', 'No, just a different pronunciation. We all understand each other.'], ['Ana', 'A u Hrvatskoj?', 'And in Croatia?'],
      ['Marko', 'Tamo su neke reči drugačije, kao kruh i vlak.', 'Some words are different there, like "kruh" and "vlak".'],
      ['Ana', 'Super, sad razumem još više ljudi!', 'Great, now I understand even more people!'],
    ],
  },
];
