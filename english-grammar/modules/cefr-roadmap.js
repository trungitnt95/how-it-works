// Lộ trình ngữ pháp CEFR (A1–C2) và ánh xạ sang các chủ điểm lý thuyết của trang này.
// Nội dung lộ trình (id, cấp, tên, checklist) lấy từ G_GRAMMAR trong artifact "Workspace" (build r30);
// khi sửa ở đó thì cập nhật lại file này.
//   coverage: full    – bài của trang dạy điểm này
//             partial – bài khác chỉ nhắc tới một phần checklist
//             none    – trang chưa có nội dung
//   lessons: id chủ điểm; dạng 'id#đoạn chữ' sẽ cuộn tới đúng đoạn chứa chữ đó trong bài.
(function (global) {
    'use strict';

    const point = (id, level, title, coverage, lessons, checklist) => ({
        id, level, title, coverage, checklist,
        lessons: lessons.map(ref => {
            const cut = ref.indexOf('#');
            return cut < 0 ? { id: ref, anchor: '' } : { id: ref.slice(0, cut), anchor: ref.slice(cut + 1) };
        })
    });

    global.englishGrammarRoadmap = [
        // ---------- A1 ----------
        point('to-be', 'A1', 'to be: am / is / are', 'partial', ['auxiliary-system', 'sentence-patterns-complements'], [
            'full and contracted forms with every subject (I\'m, you\'re, he\'s…)',
            'negative forms: am not, isn\'t, aren\'t',
            'yes/no questions by inversion and short answers (Yes, I am / No, she isn\'t)',
            'uses: name, age, job, nationality, place, feelings, descriptions',
            'be + adjective needs no other verb (✗ I am agree → I agree; ✗ She very tall → She is very tall)'
        ]),
        point('sentence-order', 'A1', 'Sentence order', 'full', ['sentence-order'], [
            'English needs a subject in every sentence (It is raining; There is…)',
            'basic order Subject + Verb + Object',
            'place before time at the end (I met her at school yesterday)',
            'adjective before the noun (a red car), not after',
            'statement order vs question order (You are… / Are you…?)'
        ]),
        point('parts-of-speech', 'A1', 'Parts of speech', 'full', ['parts-of-speech'], [
            'nouns and verbs: what they name/do and where they go',
            'adjectives vs adverbs: describing nouns vs verbs/adjectives',
            'pronouns, determiners and prepositions',
            'conjunctions and interjections',
            'one word, several classes (work/a work, fast adj/adv) recognised by position'
        ]),
        point('pronouns-possessives', 'A1', 'Pronouns & possessive adjectives', 'full', ['pronouns-possessives'], [
            'subject pronouns I/you/he/she/it/we/they',
            'object pronouns me/you/him/her/it/us/them after verbs and prepositions',
            'possessive adjectives my/your/his/her/its/our/their + noun',
            'possessive pronouns mine/yours/his/hers/ours/theirs without a noun',
            'it/they for things; he vs she agreement errors; its vs it\'s'
        ]),
        point('articles-determiners', 'A1', 'Articles a / an / the (basics)', 'full', ['articles-determiners'], [
            'a vs an depends on the first SOUND (an hour, a university)',
            'a/an for one countable thing mentioned for the first time / jobs (She is a nurse)',
            'the for something already mentioned or known to both speakers',
            'the for unique things (the sun, the internet)',
            'no article for plural/uncountable things in general (I like cats; Water is…)',
            'no article with my/your/this etc. (✗ the my car)'
        ]),
        point('plurals-demonstratives', 'A1', 'Plurals; this / that / these / those', 'full', ['nouns-plurals', 'demonstratives-deep'], [
            'regular plurals -s, -es (boxes), consonant+y → -ies, -f → -ves',
            'irregular plurals (men, women, children, feet, teeth, mice, people)',
            'nouns with no plural form / always plural (information; trousers, glasses)',
            'this/these = near, that/those = far; singular vs plural agreement',
            'this/that as pronouns (What\'s this? That\'s my bag) and on the phone (This is Anna)'
        ]),
        point('have-got', 'A1', 'have / have got', 'full', ['have-got'], [
            'have vs has with subjects',
            'have got / has got (BrE) for possession, family, appearance, illness',
            'negatives and questions: don\'t have / haven\'t got; Do you have…? / Have you got…?',
            'have for actions has no "got" (have breakfast, have a shower, have fun)',
            'past is had (no "had got" for possession in AmE)'
        ]),
        point('present-simple', 'A1', 'Present simple', 'full', ['present-simple'], [
            'affirmative form; he/she/it + -s',
            'spelling of -s: -es after s/sh/ch/x/o, consonant+y → -ies',
            'pronunciation of -s: /s/, /z/, /ɪz/',
            'negatives with don\'t/doesn\'t + base verb (no -s after doesn\'t)',
            'questions with do/does + subject + base verb; short answers',
            'uses: habits & routines, facts & general truths, permanent states, timetables',
            'time expressions: every day, on Mondays, at the weekend, usually'
        ]),
        point('adverbs-frequency', 'A1', 'Adverbs of frequency', 'partial', ['adverb-types-position#tần suất'], [
            'scale: always, usually, often, sometimes, rarely/seldom, never',
            'position: before the main verb (I often walk)',
            'position: after be (She is always late)',
            'position: between auxiliary and main verb (I have never seen)',
            'How often…? and end-position expressions (once a week, every day, twice a month)',
            'sometimes/usually may start a sentence; never is not used with not'
        ]),
        point('present-continuous', 'A1', 'Present continuous', 'full', ['present-continuous'], [
            'form am/is/are + -ing in all three sentence types',
            '-ing spelling: drop -e, double final consonant, -ie → -ying',
            'use: action happening now',
            'use: temporary situations and changing trends (these days, more and more)',
            'use: annoying habits with always',
            'time expressions: now, right now, at the moment, today, currently'
        ]),
        point('yes-no-questions', 'A1', 'Yes/No questions', 'full', ['yes-no-questions'], [
            'with be: invert subject and be (Is he…?)',
            'with do/does/did + base verb',
            'with modals and auxiliaries (Can you…? Have you…? Will she…?)',
            'short answers repeat the auxiliary (Yes, I do / No, she can\'t)',
            'rising intonation; negative questions for surprise (Don\'t you like it?)'
        ]),
        point('wh-questions', 'A1', 'Wh- questions', 'full', ['wh-questions'], [
            'question words: what, where, when, who, why, how, which, whose',
            'how + adjective/adverb: how old/many/much/often/long/far',
            'word order: wh-word + auxiliary + subject + verb',
            'subject questions without do (Who called you? What happened?)',
            'prepositions at the end (Where are you from? Who are you talking to?)',
            'what vs which (open choice vs limited choice)'
        ]),
        point('auxiliary-system', 'A1', 'Auxiliary verbs', 'full', ['auxiliary-system', 'negatives', 'verbs-overview'], [
            'be, do, have as auxiliaries vs as main verbs',
            'modals as auxiliaries (can, will, should…)',
            'auxiliaries make negatives, questions and short answers',
            'only the first auxiliary carries tense/person (She doesn\'t like ✗ doesn\'t likes)',
            'contracted forms (isn\'t, don\'t, haven\'t, won\'t, can\'t) and their full forms'
        ]),
        point('existential-there', 'A1', 'There is / there are', 'full', ['existential-there'], [
            'there is + singular/uncountable, there are + plural',
            'negatives and questions with any (There aren\'t any…; Is there any…?)',
            'there was / there were',
            'there (introduces something new) vs it (refers to something known)',
            '"có" in Vietnamese ≠ have: There is a bank near here (✗ Have a bank)'
        ]),
        point('sentence-patterns', 'A1', 'Basic sentence patterns', 'full', ['sentence-patterns-complements'], [
            'S + V (She smiled)',
            'S + V + O (I like tea)',
            'S + V + C with be/seem/look/become (He is a doctor; She looks tired)',
            'S + V + O + O (He gave me a book)',
            'S + V + O + C (They made me happy)',
            'S + V + Adverbial (He lives in Hanoi)'
        ]),
        point('prepositions-place', 'A1', 'Prepositions of place', 'partial', ['prepositions#Nơi chốn', 'preposition-system#Nơi chốn'], [
            'in (inside an area/space), on (surface), at (point/place for an activity)',
            'under, next to, between, behind, in front of, opposite, near, above/below',
            'fixed phrases: at home, at work, at school, in bed, in hospital, on the left',
            'transport: on the bus/train/plane, in a car/taxi',
            'in/at with cities and buildings (in Hanoi, at the station)'
        ]),
        point('prepositions-time', 'A1', 'Prepositions of time', 'partial', ['prepositions#Thời gian', 'preposition-system#Thời gian'], [
            'at + clock times, night, noon, the weekend (BrE), Christmas',
            'on + days and dates (on Monday, on 5 May, on my birthday)',
            'in + months, years, seasons, centuries, the morning/afternoon/evening',
            'no preposition before this/next/last/every/today/tomorrow',
            'in + period for the future (in two days)'
        ]),
        point('can-ability', 'A1', 'can / can\'t', 'partial', ['modal-verbs#Khả năng (ability)'], [
            'can + base verb for ability (no "to", no -s)',
            'can for permission and requests (Can I…? Can you…?)',
            'negative can\'t/cannot; questions and short answers',
            'could for general past ability',
            'pronunciation: weak /kən/ vs strong /kæn/ and can\'t /kɑːnt/'
        ]),
        point('imperatives', 'A1', 'Imperatives & let\'s', 'full', ['imperatives-requests'], [
            'base verb for instructions (Open the door)',
            'negative imperative with don\'t',
            'let\'s / let\'s not for suggestions',
            'softening with please, just, could you…',
            'always/never + imperative (Never touch…); imperative + and/or (Hurry or you\'ll be late)'
        ]),
        point('countable-uncountable', 'A1', 'Countable / uncountable; some / any', 'full', ['countable-uncountable', 'quantifiers-deep'], [
            'countable vs uncountable nouns; uncountables take no a/an and no plural',
            'common uncountables: advice, information, news, furniture, luggage, money, work, homework',
            'some in positive sentences, offers and requests (Would you like some…?)',
            'any in negatives and questions',
            'units to count uncountables: a piece of, a bottle of, a cup of, a slice of',
            'some nouns are both (a coffee / coffee; a chicken / chicken)'
        ]),
        point('was-were', 'A1', 'was / were', 'none', [], [
            'was for I/he/she/it, were for you/we/they',
            'negatives wasn\'t / weren\'t; questions and short answers',
            'there was / there were',
            'I was born in…',
            'past time expressions: yesterday, last week, ago, in 2010'
        ]),

        // ---------- A2 ----------
        point('simple-vs-continuous', 'A2', 'Present simple vs continuous', 'full', ['present-continuous#Present continuous vs present simple', 'stative-verbs'], [
            'routine/permanent (simple) vs now/temporary (continuous)',
            'state verbs normally not continuous (know, like, want, need, believe, belong, own)',
            'verbs with state & action meanings (think, have, see, taste, be)',
            'choosing the tense from time expressions',
            'common errors (✗ I am knowing; ✗ She is liking)'
        ]),
        point('past-simple', 'A2', 'Past simple', 'full', ['past-simple'], [
            'regular -ed and spelling rules (stopped, studied, planned)',
            'pronunciation of -ed: /t/, /d/, /ɪd/',
            'the 60 most common irregular verbs (went, saw, took, made…)',
            'negatives didn\'t + base verb; questions did + subject + base',
            'uses: finished actions at a finished time; sequence of past events',
            'time expressions: yesterday, last…, … ago, in 2019, when I was…'
        ]),
        point('past-continuous', 'A2', 'Past continuous', 'full', ['past-continuous'], [
            'form was/were + -ing in all sentence types',
            'background action interrupted by a past simple event (when)',
            'two simultaneous long actions (while)',
            'scene-setting in stories',
            'not with state verbs; polite past (I was wondering if…)'
        ]),
        point('future-will', 'A2', 'will / won\'t / shall', 'full', ['future-simple', 'will-vs-going-to'], [
            'will + base verb; won\'t; questions',
            'predictions based on opinion (I think it will…; probably/definitely position)',
            'instant decisions (I\'ll answer it)',
            'offers, promises, refusals (I\'ll help; I won\'t tell anyone)',
            'requests with Will you…? and offers/suggestions with Shall I/we…?'
        ]),
        point('going-to', 'A2', 'be going to', 'full', ['will-vs-going-to', 'near-future#be going to'], [
            'form am/is/are going to + base verb in all sentence types',
            'plans and intentions decided before speaking',
            'predictions from present evidence (Look at the clouds, it\'s going to rain)',
            'pronunciation gonna in speech (not in writing)',
            'going to go → often just going to'
        ]),
        point('future-arrangements', 'A2', 'Present tenses for the future', 'full', ['near-future#present continuous'], [
            'present continuous for fixed arrangements with people/time (I\'m meeting Tom at 6)',
            'present simple for timetables and schedules (The train leaves at 8)',
            'choosing between will, going to and present continuous',
            'future time words: tonight, tomorrow, next…, in two days',
            '✗ will in time clauses: When I arrive, I\'ll call (not When I will arrive)'
        ]),
        point('zero-first-conditional', 'A2', 'Zero & first conditional', 'full', ['conditionals#If water freezes'], [
            'zero conditional: if/when + present, present (facts, rules)',
            'first conditional: if + present, will + base (real future possibility)',
            'comma rule: comma when the if-clause comes first',
            'unless = if… not; as soon as, when, before, until + present for the future',
            'imperative or modal in the result (If you see him, tell him; …you can/might…)'
        ]),
        point('comparatives', 'A2', 'Comparatives', 'full', ['comparisons'], [
            'one syllable + -er; spelling (bigger, nicer, happier)',
            'long adjectives with more/less',
            'irregular: good/better, bad/worse, far/further-farther',
            'than + object pronoun or clause (taller than me / than I am)',
            'modifiers: much, far, a lot, a bit, slightly, even + comparative',
            '✗ more better; ✗ more taller'
        ]),
        point('superlatives', 'A2', 'Superlatives', 'full', ['comparisons#Nhất – ngắn'], [
            'the + -est / the most / the least',
            'irregular: the best, the worst, the furthest',
            'in + place/group, of + period/number (the best in the class, the best of the year)',
            'one of the + superlative + plural noun',
            'superlative + present perfect ever (the best film I\'ve ever seen)'
        ]),
        point('as-as-too-enough', 'A2', '(not) as … as; too / enough', 'full', ['comparisons#as tall as', 'result-structures#enough'], [
            'as + adjective/adverb + as (equality); not as/so … as',
            'the same as, different from, similar to, like',
            'too + adjective (+ for someone) (+ to-infinitive)',
            'adjective/adverb + enough (+ to-infinitive)',
            'enough + noun (enough time); too much/too many + noun'
        ]),
        point('quantifiers-basic', 'A2', 'much / many / a lot of / a few / a little', 'full', ['quantifiers', 'quantifiers-deep'], [
            'many + plural countable, much + uncountable (mostly in negatives/questions)',
            'a lot of / lots of in positive sentences',
            'a few (some) vs few (not many); a little vs little',
            'How much…? / How many…?',
            'plenty of, no + noun, none (of)'
        ]),
        point('possessives', 'A2', 'Possessive \'s, of and whose', 'full', ['compound-nouns-possessives', 'apostrophe-rules'], [
            '\'s with singular nouns and irregular plurals (the children\'s room)',
            's\' with regular plurals (my parents\' house)',
            'of for things and parts (the end of the film, the top of the page)',
            'whose for questions about possession',
            'double possessive (a friend of mine) and \'s for places (at the doctor\'s)'
        ]),
        point('apostrophe-punctuation', 'A2', 'Apostrophes, capitals & punctuation', 'full', ['apostrophe-rules', 'punctuation-capitalization'], [
            'apostrophe for contractions vs possession; it\'s vs its; who\'s vs whose',
            'capital letters: I, names, days, months, nationalities, languages, titles',
            'full stop, question mark, exclamation mark',
            'commas in lists and after introductory phrases',
            'no apostrophe for simple plurals (✗ apple\'s for sale)'
        ]),
        point('numbers-dates', 'A2', 'Numbers, dates & times', 'full', ['numbers-dates'], [
            'cardinal vs ordinal numbers and spelling (first, second, twelfth)',
            'saying dates in BrE and AmE (the 3rd of May / May 3rd) and years (twenty twenty-six, nineteen ninety)',
            'hundred/thousand/million without -s after a number; "and" in BrE (two hundred and five)',
            'decimals, fractions, percentages, prices',
            'telling the time (quarter past, half past, ten to)'
        ]),
        point('obligation', 'A2', 'have to / must / mustn\'t / don\'t have to', 'partial', ['modal-verbs#Bắt buộc (obligation)'], [
            'have to: external obligation; all tenses (had to, will have to)',
            'must: speaker\'s own strong obligation / written rules',
            'mustn\'t = prohibition vs don\'t have to = no obligation',
            'need to / don\'t need to / needn\'t',
            'questions: Do I have to…? (more common than Must I…?)'
        ]),
        point('should-advice', 'A2', 'should / ought to', 'partial', ['modal-verbs#Lời khuyên'], [
            'should/shouldn\'t + base for advice and opinion',
            'Should I…? to ask for advice',
            'I think you should… / I don\'t think you should… (not I think you shouldn\'t)',
            'ought to as a slightly more formal alternative',
            'should for expectation (They should be here soon)'
        ]),
        point('pp-experience', 'A2', 'Present perfect: experiences', 'full', ['present-perfect#Kinh nghiệm, không nêu mốc'], [
            'form have/has + past participle in all sentence types',
            'life experience with ever / never',
            'been (went and came back) vs gone (still there)',
            'Have you ever…? followed by past simple for details',
            '✗ with finished time words (✗ I have seen it yesterday)'
        ]),
        point('pp-recent', 'A2', 'Present perfect: just / already / yet / still', 'partial', ['present-perfect#Việc vừa xảy ra'], [
            'just = a short time ago (position before the participle)',
            'already in positive sentences (sooner than expected)',
            'yet in negatives and questions, at the end',
            'still in negatives (I still haven\'t finished)',
            'recent news with present perfect, details with past simple'
        ]),
        point('adjectives-adverbs', 'A2', 'Adjectives vs adverbs', 'full', ['adjectives-adverbs'], [
            'adjectives describe nouns; adverbs of manner describe verbs',
            '-ly formation and spelling (happily, gently, carefully)',
            'irregular adverbs: good → well, fast, hard, late, early',
            'linking verbs take adjectives (look, feel, sound, smell, taste, seem)',
            'hardly/lately/nearly change meaning',
            'adjectives ending in -ly (friendly, lovely) have no adverb form'
        ]),
        point('verb-ing-to-basic', 'A2', 'Verb + -ing / verb + to (basic)', 'full', ['gerunds-infinitives', 'verb-patterns'], [
            'like/love/hate/enjoy/finish/mind + -ing',
            'want/need/decide/hope/plan/would like + to-infinitive',
            'prepositions are followed by -ing (good at swimming, interested in learning)',
            'like + -ing (enjoyment) vs would like + to (wish)',
            'go + -ing for activities (go shopping)'
        ]),
        point('infinitive-purpose', 'A2', 'Infinitive of purpose', 'full', ['infinitive-purposes'], [
            'to + base verb for purpose (I went out to buy milk)',
            'in order to / so as to (more formal); negatives in order not to / so as not to',
            'for + noun vs to + verb (for some milk / to buy milk)',
            '✗ for to + verb',
            'answering Why…? with To… or Because…'
        ]),
        point('linking-time-clauses', 'A2', 'Linking words & time clauses', 'full', ['adverbial-time-clauses', 'conjunctions'], [
            'and, but, or, so, because and their meaning',
            'when, before, after, while, until, as soon as + clause',
            'present tense in future time clauses (When I get home, I\'ll…)',
            'comma when the time clause comes first',
            'then vs after (✗ After I went home)'
        ]),
        point('dummy-it', 'A2', 'Dummy "it"', 'full', ['dummy-it'], [
            'it for weather, time, distance, dates (It\'s raining; It\'s 5 km)',
            'it + be + adjective + to-infinitive (It\'s easy to learn)',
            'it takes (someone) + time + to-infinitive',
            'it\'s + adjective + that-clause; it seems/looks like',
            'it vs there (It is a cat / There is a cat)'
        ]),
        point('sentence-types', 'A2', 'Sentence types & exclamations', 'full', ['sentence-types', 'exclamatory-sentences'], [
            'statements, questions, imperatives, exclamations',
            'exclamations: What a/an + adjective + noun!; What + adjective + plural/uncountable!',
            'exclamations: How + adjective/adverb!',
            'simple, compound and complex sentences',
            'punctuating each type'
        ]),
        point('prepositions-movement', 'A2', 'Prepositions of movement & transport', 'partial', ['prepositions#Chuyển động', 'preposition-system#Hướng, đường đi'], [
            'into, out of, onto, off, through, across, along, past',
            'up, down, towards, around, over, under',
            'by + transport (by car, by bus) vs on foot',
            'arrive in (city/country) / arrive at (building) / get to; go home (no to)',
            'get in/out of a car, get on/off a bus/train'
        ]),
        point('question-forms', 'A2', 'Question forms (subject, object, indirect)', 'full', ['question-forms'], [
            'object questions with auxiliary (Who did you call?)',
            'subject questions without auxiliary (Who called you?)',
            'questions with a preposition at the end (What are you looking at?)',
            'polite indirect questions: Can you tell me where … is? (statement order)',
            'question words as subjects with singular verbs (Who lives here?)'
        ]),

        // ---------- B1 ----------
        point('used-to', 'B1', 'used to / would', 'full', ['used-to'], [
            'used to + base for past habits and states',
            'negatives and questions: didn\'t use to / Did you use to…?',
            'would for repeated past actions only (not states)',
            'past simple vs used to (single event vs habit)',
            '✗ I use to; ✗ I am used to go (contrast with be used to)'
        ]),
        point('past-perfect', 'B1', 'Past perfect', 'full', ['past-perfect'], [
            'form had + past participle in all sentence types',
            'the earlier of two past actions',
            'by the time, before, after, already, just, never … before',
            'past perfect not needed when sequence is clear (after/before)',
            'past perfect in reported speech and with wish/if (preview)'
        ]),
        point('pp-vs-past', 'B1', 'Present perfect vs past simple', 'full', ['present-perfect#Present perfect vs past simple', 'past-simple'], [
            'unfinished time / connection to now vs finished time',
            'time words with each tense (ever, yet, since, so far / yesterday, ago, in 2010, last…)',
            'news in present perfect, then details in past simple',
            'this morning/today: depends whether the period is finished',
            'American vs British usage with just/already/yet'
        ]),
        point('for-since-ppc', 'B1', 'for / since; present perfect continuous', 'full', ['present-perfect-continuous', 'time-prepositions-deep'], [
            'for + period vs since + point in time',
            'How long…? with present perfect',
            'present perfect continuous form have/has been + -ing',
            'continuous for activity/duration vs simple for result/number (I\'ve been reading / I\'ve read 3 books)',
            'state verbs stay in present perfect simple (I\'ve known her for years)',
            'present perfect continuous for recent activity with visible results (You\'re wet. Have you been running?)'
        ]),
        point('stative-verbs', 'B1', 'Stative vs dynamic verbs', 'full', ['stative-verbs'], [
            'categories: mental (know, believe), emotion (love, hate), possession (own, belong), senses (see, hear), being (seem, consist)',
            'stative verbs not used in continuous forms',
            'verbs with two meanings (think, have, see, taste, smell, be)',
            'be being + adjective for temporary behaviour (He\'s being rude)',
            'informal exceptions (I\'m loving it) and their register'
        ]),
        point('modals-overview', 'B1', 'Modal verbs overview', 'full', ['modal-verbs'], [
            'grammar of modals: no -s, no to, no do in questions/negatives',
            'ability: can / could / be able to (managed to for single past success)',
            'permission: can / could / may',
            'requests and offers: could you, would you, can I, shall I, would you like',
            'possibility: may / might / could',
            'choosing modals by politeness and certainty'
        ]),
        point('second-conditional', 'B1', 'Second conditional', 'full', ['conditionals#If I had more time'], [
            'if + past simple, would + base (unreal present/unlikely future)',
            'were for all persons (If I were you…)',
            'could/might in the result clause',
            'first vs second conditional: likelihood',
            '✗ would in the if-clause'
        ]),
        point('comparisons-advanced', 'B1', 'Comparisons (extended)', 'full', ['comparisons'], [
            'modifiers: far, much, a lot, slightly, a bit, no + comparative',
            'repeated comparatives (more and more, better and better)',
            'as … as possible; twice/three times as … as',
            'less / the least / fewer',
            'comparing actions with adverbs (He drives more carefully than I do)'
        ]),
        point('conjunctions', 'B1', 'Conjunctions', 'full', ['conjunctions'], [
            'coordinating conjunctions (and, but, or, so, yet, for, nor) and commas',
            'subordinating conjunctions (because, although, if, when, since, as, unless)',
            'correlatives: both … and, either … or, neither … nor, not only … but also',
            'since/as meaning "because"',
            '✗ Although … but (only one conjunction)'
        ]),
        point('concession-contrast', 'B1', 'Concession & contrast', 'full', ['concession-contrast'], [
            'but / although / though / even though',
            'despite / in spite of + noun or -ing (✗ despite of)',
            'however / nevertheless with punctuation',
            'whereas / while for direct contrast',
            'though at the end of a sentence (informal)'
        ]),
        point('discourse-markers', 'B1', 'Linking words & discourse markers', 'full', ['discourse-markers'], [
            'sequencing: first(ly), then, after that, finally',
            'adding: also, in addition, moreover, furthermore, as well as',
            'result: so, therefore, as a result, consequently',
            'examples and clarifying: for example, such as, in other words',
            'summarising: in conclusion, overall, to sum up',
            'spoken markers: actually, anyway, by the way, well'
        ]),
        point('tag-questions', 'B1', 'Question tags', 'full', ['tag-questions'], [
            'form: auxiliary + pronoun, positive ↔ negative',
            'tags with every tense and modal',
            'special cases: I am → aren\'t I; let\'s → shall we; imperatives → will/would you',
            'negative words (nobody, never, hardly) take positive tags; nobody → they',
            'rising (real question) vs falling (checking) intonation',
            'reply questions (Oh, did you?)'
        ]),
        point('so-neither', 'B1', 'So do I / Neither do I', 'full', ['substitution-ellipsis#Đồng tình ngắn'], [
            'So + auxiliary + subject for agreeing with positives',
            'Neither/Nor + auxiliary + subject for agreeing with negatives',
            'matching auxiliary and tense (So can I / Neither did she)',
            'disagreeing: I do / I don\'t',
            'I do too / I don\'t either; I think so / I hope not / I\'m afraid so'
        ]),
        point('reflexive-reciprocal', 'B1', 'Reflexive & reciprocal pronouns', 'full', ['reflexive-reciprocal'], [
            'forms myself … themselves, yourself vs yourselves',
            'same subject and object (She hurt herself)',
            'emphasis (I did it myself) and by myself = alone',
            'verbs not reflexive in English (relax, feel, meet, concentrate, wash/dress often)',
            'each other / one another vs themselves'
        ]),
        point('indefinite-pronouns', 'B1', 'Indefinite pronouns', 'full', ['indefinite-pronouns'], [
            'some-/any-/no-/every- + one/body/thing/where',
            'singular verb (Everyone is…)',
            'they/their referring to someone/everyone',
            'else (someone else, nothing else)',
            'no double negatives (✗ I didn\'t see nobody)',
            'something + adjective (something interesting)'
        ]),
        point('direct-indirect-objects', 'B1', 'Direct & indirect objects', 'full', ['direct-indirect-objects'], [
            'give someone something / give something to someone',
            'to vs for (send to, buy for, make for)',
            'verbs with no double object (explain, describe, suggest, say + to)',
            'pronoun objects: give it to me (✗ give me it is avoided)',
            'passives with two objects (I was given a book)'
        ]),
        point('verb-types', 'B1', 'Verb types & transitivity', 'full', ['verb-types-transitivity'], [
            'transitive verbs need an object; intransitive verbs do not',
            'verbs that are both (He opened the door / The door opened)',
            'linking verbs followed by complements',
            'intransitive verbs cannot be passive (✗ It was happened)',
            'common errors: discuss about, enter into, arrive the station'
        ]),
        point('complements', 'B1', 'Subject, object & adjective complements', 'full', ['subject-complement-object-complement', 'adjective-complements'], [
            'subject complement after linking verbs (She became a teacher / looks tired)',
            'object complement (They elected him leader / made me angry)',
            'adjective + preposition complement (afraid of, interested in)',
            'adjective + to-infinitive (happy to help, easy to use)',
            'adjective + that-clause (sure that, sorry that)'
        ]),
        point('adverb-position', 'B1', 'Adverb types & position', 'full', ['adverb-types-position'], [
            'types: manner, place, time, frequency, degree, sentence adverbs',
            'front, mid and end positions',
            'order at the end: manner – place – time',
            'degree adverbs: very, quite, rather, pretty, extremely, too, enough',
            'sentence adverbs: fortunately, apparently, honestly',
            'adverb not between verb and object (✗ I like very much coffee)'
        ]),
        point('participle-adjectives', 'B1', '-ing vs -ed adjectives', 'full', ['participle-adjectives'], [
            '-ed describes feelings (I\'m bored)',
            '-ing describes the cause (The film is boring)',
            'common pairs: interested/interesting, tired/tiring, confused/confusing, surprised/surprising, embarrassed/embarrassing',
            'modifiers: very interested, really exciting',
            'errors: ✗ I am boring (meaning bored)'
        ]),
        point('prepositions-system', 'B1', 'Dependent & phrasal prepositions', 'full', ['preposition-system', 'phrasal-prepositions', 'prepositional-phrases'], [
            'adjective + preposition (good at, afraid of, interested in, responsible for)',
            'verb + preposition (depend on, listen to, wait for, belong to)',
            'noun + preposition (reason for, increase in, solution to)',
            'phrasal prepositions (because of, in front of, instead of, according to, due to)',
            'prepositions followed by -ing'
        ]),
        point('time-prepositions', 'B1', 'for / since / during / while / by / until', 'full', ['time-prepositions-deep'], [
            'for vs since vs during',
            'during + noun vs while + clause',
            'by (no later than) vs until (continuing up to)',
            'in time vs on time',
            'at the end vs in the end; at first vs first'
        ]),
        point('subject-verb-agreement', 'B1', 'Subject–verb agreement', 'full', ['subject-verb-agreement'], [
            'singular verbs with each/every/everyone/nobody',
            'the head noun decides (The list of items is…)',
            'there is/are agrees with the following noun',
            'uncountable and -s nouns (news is, mathematics is, people are)',
            'either/neither … or/nor: verb agrees with the nearer subject',
            'amounts as singular (Ten dollars is enough); collective nouns BrE vs AmE'
        ]),
        point('compound-nouns', 'B1', 'Compound nouns', 'full', ['compound-nouns-possessives'], [
            'noun + noun (bus stop, coffee cup): the first noun works like an adjective',
            'plural on the head noun (bus stops, sisters-in-law)',
            'a cup of coffee vs a coffee cup',
            '\'s vs noun + noun vs of (the car door, the cat\'s toy, the end of the road)',
            'compound adjectives with numbers have no -s (a ten-year-old boy)'
        ]),
        point('word-formation', 'B1', 'Word formation', 'full', ['word-formation'], [
            'negative prefixes: un-, in-/im-/il-/ir-, dis-, non-',
            'other prefixes: re-, over-, under-, mis-, pre-, co-',
            'noun suffixes: -tion, -ment, -ness, -ity, -er/-or, -ance/-ence',
            'adjective suffixes: -ful, -less, -ous, -able/-ible, -al, -ive',
            'verb suffixes -ize/-ise, -en, -ify; adverb -ly',
            'using the right word form in a sentence (word families)'
        ]),
        point('phrasal-verbs', 'B1', 'Phrasal verbs', 'full', ['phrasal-verbs'], [
            'particle meanings: up (complete/increase), out, off, on, down, back',
            'separable phrasal verbs and pronoun position (turn it off ✗ turn off it)',
            'inseparable phrasal verbs (look after, get over)',
            'three-part phrasal verbs (look forward to, get on with, run out of)',
            'intransitive phrasal verbs (break down, take off)',
            'register: phrasal verbs (informal) vs single verbs (formal)'
        ]),
        point('articles-general', 'B1', 'Articles: general vs specific', 'partial', ['articles-determiners', 'advanced-article-system'], [
            'generic plural/uncountable without the (Dogs are loyal; Life is short)',
            'the for specific things or with of-phrases (the life of Mozart)',
            'institutions: go to school/hospital/prison vs the school (as a building)',
            'geography: the + rivers, seas, oceans, mountain ranges, plural countries, the UK/USA',
            'no article for meals, sports, languages, most countries and cities',
            'the + musical instruments, the + superlatives/ordinals/only'
        ]),
        point('future-forms-review', 'B1', 'Future forms review', 'full', ['near-future', 'will-vs-going-to'], [
            'will vs going to vs present continuous vs present simple',
            'be about to for the immediate future',
            'future time clauses with present or present perfect (after I\'ve finished)',
            'will for spontaneous vs going to for planned',
            'choosing forms from context'
        ]),
        point('passive-basic', 'B1', 'Passive: present & past simple', 'full', ['passive-voice#Present simple'], [
            'form am/is/are + past participle (present simple passive)',
            'form was/were + past participle (past simple passive)',
            'negatives and questions (It isn\'t made…; Was it built…?)',
            'when to use: unknown/unimportant agent, focus on the thing or result',
            'by + agent: when to include or omit',
            'typical uses: processes, products, history, news (is made in…, was invented by…)'
        ]),
        point('reported-statements', 'B1', 'Reported speech: statements', 'full', ['reported-speech#Câu trần thuật'], [
            'say vs tell (tell someone)',
            'backshift table: present → past, past → past perfect, will → would, can → could, must → had to',
            'no backshift when still true or with present reporting verbs',
            'pronoun, time and place changes (tomorrow → the next day, here → there)',
            'that is optional after say/tell'
        ]),
        point('reported-questions', 'B1', 'Reported questions & commands', 'full', ['reported-speech#Câu hỏi Yes/No'], [
            'yes/no questions: asked if/whether',
            'wh-questions: statement word order, no do',
            'commands: told/asked someone (not) to + base',
            'requests and advice (asked me to, advised me not to)',
            '✗ He asked me where did I live'
        ]),
        point('defining-relatives', 'B1', 'Defining relative clauses', 'full', ['relative-clauses', 'relative-pronouns-adverbs'], [
            'who/that for people, which/that for things',
            'whose for possession; where and when',
            'omitting the object pronoun (the book I read)',
            'preposition at the end (the man I spoke to)',
            'no extra pronoun (✗ the book which I read it); no comma'
        ]),
        point('verb-patterns', 'B1', 'Verb patterns', 'full', ['verb-patterns'], [
            'verb + -ing: enjoy, avoid, mind, suggest, consider, keep, finish, practise',
            'verb + to-infinitive: decide, promise, refuse, afford, agree, manage, offer',
            'verb + object + to-infinitive: want, ask, tell, expect, allow, advise someone to',
            'make / let + object + base verb; help (to)',
            '-ing as subject (Swimming is good for you)',
            'verbs + either form with little change (begin, start, continue)'
        ]),
        point('so-such-purpose', 'B1', 'so / such; so that; in order to', 'full', ['result-structures', 'infinitive-purposes'], [
            'so + adjective/adverb; such (a/an) + adjective + noun',
            'so/such … that for result',
            'so many/much/few/little',
            'so that + can/could/will/would for purpose',
            'in order to vs so that (same vs different subject)'
        ]),

        // ---------- B2 ----------
        point('past-perfect-continuous', 'B2', 'Past perfect continuous', 'full', ['past-perfect-continuous'], [
            'form had been + -ing',
            'duration up to a past moment (I had been waiting for an hour when…)',
            'cause of a past situation (She was tired because she had been working)',
            'vs past perfect simple (activity vs completed result)',
            'state verbs stay simple'
        ]),
        point('future-continuous', 'B2', 'Future continuous', 'full', ['future-continuous'], [
            'form will be + -ing',
            'actions in progress at a future time (This time tomorrow I\'ll be flying)',
            'events that will happen as a matter of course',
            'polite questions about plans (Will you be using the car?)',
            'vs will and going to'
        ]),
        point('future-perfect', 'B2', 'Future perfect (simple & continuous)', 'full', ['future-perfect', 'future-perfect-continuous'], [
            'form will have + past participle',
            'completed by a future time (By 2030 I\'ll have finished)',
            'by / by the time + present tense',
            'future perfect continuous (will have been working for…)',
            'choosing between future perfect and future continuous'
        ]),
        point('passive-voice', 'B2', 'Passive: other tenses & modals', 'full', ['passive-voice#Present continuous'], [
            'continuous passive (is being done, was being done)',
            'perfect passive (has been done, had been done)',
            'future and modal passive (will be done, should be done, must have been done)',
            'choosing active vs passive: focus, flow and formal style',
            'passive with two objects (I was given…; A book was given to me)',
            'get-passive (got stolen, got married)'
        ]),
        point('passive-advanced', 'B2', 'Passive infinitives & gerunds', 'partial', ['passive-voice#Passive infinitive', 'verb-patterns#need doing'], [
            'passive infinitive (want to be told, expect to be invited)',
            'passive gerund (enjoy being praised, hate being interrupted)',
            'need + -ing / need to be done (The car needs washing)',
            'perfect passive forms (to have been done, having been done)',
            'verbs not used in the passive (have = own, fit, suit, resemble)'
        ]),
        point('causatives', 'B2', 'Causatives', 'full', ['causatives'], [
            'have something done (services)',
            'get something done (informal / effort)',
            'have someone do / get someone to do',
            'make / let someone do (force / permit)',
            'have something done for bad experiences (I had my phone stolen)'
        ]),
        point('reporting-verbs', 'B2', 'Reporting verbs', 'partial', ['reported-speech#Đề nghị, hứa', 'verb-patterns'], [
            'verb + to-infinitive (agree, offer, promise, refuse, threaten)',
            'verb + object + to-infinitive (advise, persuade, remind, warn, encourage)',
            'verb + -ing (admit, deny, suggest, recommend)',
            'verb + preposition + -ing (apologise for, insist on, accuse someone of, blame someone for)',
            'verb + that-clause (explain, claim, complain, point out)',
            'suggest patterns (suggest doing / suggest that he do / ✗ suggest him to)'
        ]),
        point('noun-clauses', 'B2', 'Noun clauses', 'full', ['noun-clauses'], [
            'that-clauses as objects (I think that…) and after adjectives (It\'s true that…)',
            'wh-clauses as subjects/objects (What he said was…; I know where she lives)',
            'whether/if clauses (I don\'t know whether…)',
            'the fact that … as subject',
            'statement word order inside noun clauses'
        ]),
        point('embedded-questions', 'B2', 'Embedded (indirect) questions', 'full', ['embedded-questions'], [
            'Could you tell me where … is? / Do you know what time …?',
            'I wonder if/whether …',
            'no do/does/did and statement word order',
            'punctuation: question mark only if the whole sentence is a question',
            'whether or not; whether + to-infinitive'
        ]),
        point('non-defining-relatives', 'B2', 'Non-defining relative clauses', 'full', ['relative-clauses#không xác định'], [
            'commas around extra information',
            'which for a whole clause (He was late, which annoyed me)',
            'no that and no omitted pronoun',
            'whose, whom; preposition + whom/which (formal)',
            'quantifiers: some of whom, most of which, all of whom'
        ]),
        point('third-conditional', 'B2', 'Third conditional', 'full', ['conditionals#If I had known'], [
            'if + past perfect, would have + past participle',
            'could have / might have in the result',
            'contracted forms (If I\'d known, I\'d have…)',
            'real past vs unreal past',
            '✗ If I would have known'
        ]),
        point('conditionals-review', 'B2', 'Conditionals: alternatives to if', 'full', ['mixed-conditionals#provided / providing', 'conditionals#provided (that)'], [
            'choosing zero/first/second/third conditional',
            'provided/providing (that), as long as, on condition that',
            'in case vs if',
            'even if, otherwise, suppose/supposing',
            'if + should/happen to for less likely events'
        ]),
        point('wish-if-only', 'B2', 'wish / if only', 'full', ['wish-if-only'], [
            'wish + past simple for present situations',
            'wish + past perfect for past regrets',
            'wish + would for annoyance / wanting change (not for yourself)',
            'wish + could for abilities',
            'if only (stronger); I\'d rather someone did; it\'s high time someone did'
        ]),
        point('deduction-present', 'B2', 'Modals of deduction: present', 'partial', ['modal-verbs#Suy đoán hiện tại'], [
            'must be (almost certain yes)',
            'can\'t / couldn\'t be (almost certain no)',
            'may / might / could be (possible)',
            'must be + -ing for actions in progress',
            '✗ mustn\'t for deduction; certainty scale'
        ]),
        point('deduction-past', 'B2', 'Modals of deduction: past', 'full', ['modal-perfect'], [
            'must have + past participle',
            'can\'t / couldn\'t have + past participle',
            'may / might / could have + past participle',
            'might have/could have for unrealised possibility (You could have been hurt!)',
            'continuous forms (must have been sleeping)'
        ]),
        point('gerund-infinitive-meaning', 'B2', '-ing vs to-infinitive with a change in meaning', 'full', ['verb-patterns#stop to do', 'gerunds-infinitives'], [
            'remember / forget + -ing (past memory) vs + to (duty)',
            'stop + -ing (quit) vs stop + to (in order to)',
            'try + -ing (experiment) vs try + to (attempt)',
            'regret + -ing vs regret to inform',
            'go on + -ing vs go on + to; mean + -ing vs mean + to',
            'like + -ing vs like + to (habitual choice); perfect forms having done / to have done'
        ]),
        point('be-get-used-to', 'B2', 'be used to / get used to', 'full', ['used-to#get used to'], [
            'be used to + -ing/noun (accustomed)',
            'get used to (become accustomed) in any tense',
            'contrast with used to + base',
            '✗ I\'m used to get up early',
            'common contexts (new job, climate, driving on the left)'
        ]),
        point('negation-patterns', 'B2', 'Negation patterns', 'full', ['negation-patterns', 'negatives'], [
            'no + noun vs not + verb vs none (of)',
            'negative transfer (I don\'t think he\'s right)',
            'not … any = no; no double negatives',
            'hardly/scarcely/barely as negatives (+ any, + ever)',
            'neither/nor and not … either',
            'negative prefixes vs not (unhappy / not happy)'
        ]),
        point('distributives', 'B2', 'all / both / each / every / either / neither / none', 'full', ['distributives'], [
            'all vs every vs each (meaning and verb agreement)',
            'both / either / neither for two things',
            '+ of + the/pronoun (both of them, each of us)',
            'position: They both… / both of them / all of us',
            'none of + plural (singular or plural verb)',
            'whole vs all (the whole day / all day)'
        ]),
        point('adjective-order', 'B2', 'Adjective order', 'full', ['adjective-order'], [
            'opinion – size – age – shape – colour – origin – material – purpose',
            'commas between coordinate adjectives (a long, boring film)',
            'no commas for cumulative adjectives',
            'compound adjectives with hyphens before nouns (a well-known writer)',
            'adjectives after nouns (something useful, the people involved)'
        ]),
        point('semi-modals', 'B2', 'Semi-modals', 'partial', ['semi-modals'], [
            'be able to in every tense (will be able to, have been able to)',
            'be supposed to (expectation / rule)',
            'be allowed to (permission)',
            'had better (not) for strong advice',
            'need to / needn\'t / don\'t need to',
            'be bound to, be likely to, be sure to'
        ]),
        point('would-rather', 'B2', 'would rather / prefer / had better / it\'s time', 'partial', ['semi-modals#would rather + V'], [
            'would rather + base (than + base)',
            'would rather + someone + past simple',
            'prefer -ing to -ing; prefer to … rather than …',
            'had better (not) + base',
            'it\'s time to do / it\'s (high) time someone did'
        ]),
        point('future-in-past', 'B2', 'Future in the past', 'partial', ['sequence-of-tenses#Tương lai nhìn từ quá khứ'], [
            'was/were going to (plans that changed)',
            'would as future in the past (He said he would come)',
            'was about to',
            'was to / was to have done (formal)',
            'in reported speech and narratives'
        ]),
        point('comparative-correlatives', 'B2', 'The more …, the more …', 'full', ['comparative-correlatives'], [
            'the + comparative …, the + comparative …',
            'with nouns (the more money, the more problems)',
            'with clauses of different subjects',
            'short fixed forms (the sooner the better)',
            'word order errors (✗ The more you practise, you get better)'
        ]),
        point('emphasis-do', 'B2', 'Emphatic do & emphasis', 'full', ['do-emphasis'], [
            'emphatic do/does/did (I did tell you!)',
            'do in polite imperatives (Do sit down)',
            'so / such for emphasis',
            'really, absolutely, at all, whatever for emphasis',
            'stress in speech on the emphatic word'
        ]),
        point('fragments-runons', 'B2', 'Fragments, run-ons & comma splices', 'full', ['fragments-runons'], [
            'a complete sentence needs a subject and a finite verb',
            'fragments (Because I was late.) and how to fix them',
            'run-on sentences',
            'comma splices and four fixes (full stop, semicolon, conjunction, subordinate clause)',
            'however/therefore between clauses need a semicolon or full stop'
        ]),
        point('noun-phrases', 'B2', 'Noun phrases', 'full', ['noun-phrase-architecture'], [
            'determiners first; order of determiners (all the three → all three)',
            'premodification: adjectives, nouns, compound adjectives (a two-hour meeting)',
            'postmodification: prepositional phrases (the man in the car)',
            'postmodification: participles and to-infinitives (the people working here, a place to stay)',
            'heavy noun phrases in formal writing'
        ]),
        point('linkers-cause-result', 'B2', 'Linkers of cause, result & purpose', 'full', ['phrasal-prepositions#because of', 'result-structures', 'discourse-markers'], [
            'because + clause vs because of / due to / owing to + noun',
            'therefore / consequently / thus / as a result (punctuation)',
            'so as (not) to / in order (not) to',
            'for + clause (formal "because")',
            'so that vs so'
        ]),

        // ---------- C1 ----------
        point('mixed-conditionals', 'C1', 'Mixed conditionals', 'full', ['mixed-conditionals'], [
            'past condition → present result (If I had studied, I would be…)',
            'present condition → past result (If I were braver, I would have…)',
            'mixed with could/might',
            'spotting the time reference of each clause',
            '✗ mixing incompatible tenses'
        ]),
        point('inverted-conditionals', 'C1', 'Inverted conditionals', 'full', ['mixed-conditionals#Đảo ngữ loại 1', 'conditionals#Đảo ngữ bỏ if'], [
            'Had + subject + past participle (Had I known…)',
            'Should + subject + base (Should you need help…)',
            'Were + subject + to-infinitive / Were it not for',
            'But for / Without + noun',
            'negative inversion: Had I not…, Were it not…'
        ]),
        point('inversion-negative', 'C1', 'Inversion after negative adverbials', 'full', ['inversion-negative', 'inversion'], [
            'Never / Rarely / Seldom + auxiliary + subject',
            'Not only … but (also)',
            'Hardly/Scarcely … when; No sooner … than',
            'Only when/after/then/if + clause + inversion in the main clause',
            'Under no circumstances / On no account / In no way',
            'Little did I know; Not until … did…'
        ]),
        point('cleft-sentences', 'C1', 'Cleft & pseudo-cleft sentences', 'full', ['cleft-sentences'], [
            'It is/was … that/who … (It was John who called)',
            'What … is/was … (What I need is a break)',
            'All … is/was … (All I did was ask)',
            'The thing/reason/place/person … is …',
            'wh-cleft with do (What she did was resign)',
            'choosing clefts for contrast and focus'
        ]),
        point('participle-clauses', 'C1', 'Participle clauses', 'full', ['participle-clauses'], [
            'present participle for time, reason, result (Feeling tired, I went to bed)',
            'past participle with passive meaning (Built in 1900, the house…)',
            'perfect participle (Having finished, she left)',
            'with conjunctions: while walking, after finishing, when asked',
            'dangling participles (✗ Walking home, the rain started)'
        ]),
        point('reduced-relatives', 'C1', 'Reduced relative clauses', 'full', ['reduced-relatives'], [
            '-ing for active meaning (the man standing there)',
            'past participle for passive meaning (the car stolen yesterday)',
            'to-infinitive after first/last/only/superlatives (the first to arrive)',
            'adjective phrases (a house full of books)',
            'when reduction is not possible (different subjects)'
        ]),
        point('reducing-adverbial-clauses', 'C1', 'Reducing adverbial clauses', 'full', ['reducing-adverbial-clauses'], [
            'when/while/after/before/since + -ing',
            'although/if/unless/once + adjective or past participle (if necessary, when asked, once finished)',
            'same-subject requirement',
            'because-clauses become participle phrases (Being tired, …)',
            'formal register'
        ]),
        point('subjunctive', 'C1', 'Subjunctive & formal structures', 'full', ['subjunctive'], [
            'suggest/recommend/insist/demand/request that + base verb',
            'It is essential/vital/important that + base verb',
            'negative subjunctive (that he not be…)',
            'were-subjunctive (If I were; as if it were)',
            'BrE should-alternative; fixed expressions (be that as it may, so be it)'
        ]),
        point('impersonal-passive', 'C1', 'Impersonal passive', 'none', [], [
            'It is said/believed/thought/reported that …',
            'Subject + is said to + base / to be -ing',
            'Subject + is said to have + past participle',
            'There is said to be …',
            'choosing the structure in news and academic writing'
        ]),
        point('modal-perfect', 'C1', 'Modal perfects', 'full', ['modal-perfect'], [
            'should/ought to have (criticism, regret)',
            'needn\'t have vs didn\'t need to',
            'could have (unused possibility / criticism)',
            'would have (unreal past) and will have (assumption about now)',
            'must/might/can\'t have (deduction recap)'
        ]),
        point('advanced-modals', 'C1', 'Advanced modal meanings', 'partial', ['semi-modals#dare (modal)'], [
            'will/would for characteristic behaviour and habits (He will keep interrupting)',
            'will for assumptions (That\'ll be the postman)',
            'would for refusal (The car wouldn\'t start)',
            'may/might concessive (He may be rich, but…)',
            'shall in formal rules and offers',
            'dare and need as modals'
        ]),
        point('be-to-future', 'C1', 'be to / be about to / be due to', 'partial', ['near-future#be to + V'], [
            'be to for formal arrangements and orders (The President is to visit…)',
            'be about to / be on the point of',
            'be due to (schedule)',
            'be set to (news style)',
            'was to / was to have done'
        ]),
        point('substitution-ellipsis', 'C1', 'Substitution & ellipsis', 'full', ['substitution-ellipsis'], [
            'so / not after think, hope, expect, suppose, afraid',
            'do so / did too / does',
            'one / ones for nouns',
            'ellipsis after auxiliaries (I can if you can) and to (I\'d like to)',
            'ellipsis in coordinated clauses and replies'
        ]),
        point('hedges-boosters', 'C1', 'Hedges & boosters', 'full', ['hedges-boosters'], [
            'hedging verbs: seem, appear, tend, suggest, indicate',
            'modals for tentativeness: may, might, could',
            'adverbs: possibly, arguably, apparently, relatively',
            'it-structures (It would appear that…; It is likely that…)',
            'boosters: clearly, undoubtedly, certainly, it is evident that',
            'balancing claims in academic writing'
        ]),
        point('politeness-indirectness', 'C1', 'Politeness & indirectness', 'full', ['politeness-indirectness'], [
            'past tense for distance (I was wondering if…; I wanted to ask)',
            'would/could/might as softeners',
            'negative questions and tags for softening (Wouldn\'t it be better…?)',
            'downtoners: just, a bit, slightly, perhaps',
            'indirect requests, refusals and disagreement (I\'m not sure that\'s quite right)'
        ]),
        point('academic-nominalisation', 'C1', 'Nominalisation & academic style', 'full', ['academic-style-grammar'], [
            'verb/adjective → noun (decide → decision; important → importance)',
            'dense noun phrases replacing clauses',
            'gerund subjects',
            'impersonal it/there and the passive',
            'avoiding contractions and personal pronouns'
        ]),
        point('information-flow', 'C1', 'Information flow & end-weight', 'full', ['information-flow'], [
            'given → new information order',
            'end-weight: long phrases at the end',
            'extraposition (It is important to…; It surprised me that…)',
            'end-focus and choosing the passive to manage focus',
            'there-constructions to introduce new information'
        ]),
        point('parallel-structure', 'C1', 'Parallel structure', 'full', ['parallel-structure'], [
            'same grammatical form in lists',
            'parallel correlative pairs (not only to … but also to …)',
            'parallel comparisons',
            'repeating prepositions/articles/to for clarity',
            'faulty parallelism errors'
        ]),
        point('sequence-of-tenses', 'C1', 'Sequence of tenses', 'full', ['sequence-of-tenses'], [
            'tense agreement in subordinate clauses',
            'time reference shifts in reported and complex sentences',
            'general truths keep present tense',
            'future in the past in subordinate clauses',
            'consistency of tense in narratives'
        ]),
        point('narrative-present', 'C1', 'Narrative & headline tenses', 'full', ['narrative-present'], [
            'historical present in jokes and stories',
            'present tenses in commentaries',
            'headline grammar: present simple for past events',
            'to-infinitive for future, past participle for passive in headlines',
            'dropped articles and auxiliaries in headlines'
        ]),
        point('reference-apposition', 'C1', 'Reference & apposition', 'full', ['anaphoric-reference', 'pronoun-reference', 'apposition'], [
            'clear pronoun reference (avoid ambiguous it/they/this)',
            'this/that/these/such to refer back to ideas',
            'the former / the latter',
            'apposition with commas (Hanoi, the capital, …)',
            'restrictive vs non-restrictive apposition (my brother John vs John, my brother,)',
            'namely, that is (i.e.), such as'
        ]),
        point('misplaced-modifiers', 'C1', 'Misplaced & dangling modifiers', 'full', ['modifier-errors'], [
            'position of only, just, even, almost changes meaning',
            'misplaced modifiers (✗ I saw a dog running in my pyjamas)',
            'dangling modifiers and how to fix them',
            'squinting modifiers',
            'limiting modifiers in formal writing'
        ]),
        point('gender-neutral', 'C1', 'Gender-neutral grammar', 'full', ['gender-neutral-grammar'], [
            'singular they / their / themselves',
            'avoiding he/she and he or she',
            'neutral job titles (chairperson, firefighter, flight attendant)',
            'generic you and one',
            'pluralising to avoid gendered pronouns'
        ]),
        point('dependent-prepositions-adv', 'C1', 'Advanced dependent prepositions', 'partial', ['adjective-complements', 'prepositions#Collocation cố định'], [
            'adjective + preposition (capable of, aware of, prone to, keen on)',
            'verb + preposition (contribute to, object to, consist of, account for)',
            'noun + preposition (in favour of, approach to, demand for)',
            'to as a preposition + -ing (look forward to, be committed to, object to)',
            'prepositions that change meaning (good at/for/to)'
        ]),
        point('whatever-however', 'C1', 'whatever / however / no matter', 'partial', ['concession-contrast#no matter'], [
            'whatever / whoever / wherever / whenever / whichever',
            'however + adjective/adverb (However hard you try…)',
            'no matter what/how/who/where',
            'as subject/object (Whatever you decide is fine)',
            'vs what ever / how ever (surprise)'
        ]),
        point('discourse-markers-adv', 'C1', 'Advanced discourse markers', 'partial', ['discourse-markers'], [
            'that said, having said that, mind you',
            'as such, in turn, by extension',
            'by contrast, on the contrary vs on the other hand',
            'admittedly, granted, needless to say',
            'in spoken vs written English'
        ]),

        // ---------- C2 ----------
        point('determiner-system', 'C2', 'Determiner system', 'full', ['determiner-system'], [
            'pre-, central and post-determiners and their order (all the many…)',
            'quantifier + of + determiner (many of the, few of my)',
            'such/what/quite/rather + a',
            'many a + singular noun',
            'half / twice / double + the; both the / all the'
        ]),
        point('advanced-articles', 'C2', 'Advanced article use', 'full', ['advanced-article-system'], [
            'generic the / a / zero (The tiger is… / A tiger is… / Tigers are…)',
            'articles with proper nouns (the Smiths, a Mr Smith, a Picasso)',
            'abstract nouns specified vs general (the patience of a saint)',
            'article omission in headlines, notes, fixed phrases (by car, at dawn, in hospital)',
            'articles in titles and set expressions'
        ]),
        point('noun-phrase-architecture', 'C2', 'Noun phrase architecture', 'full', ['noun-phrase-architecture'], [
            'multiple premodifiers and their order',
            'stacked postmodifiers',
            'nominal compounds in technical English',
            'apposition inside noun phrases',
            'reading and producing dense noun phrases'
        ]),
        point('adverb-focus', 'C2', 'Adverb placement & focus', 'full', ['adverb-placement-focus'], [
            'focusing adverbs (only, even, also, just) and scope',
            'sentence adverbs vs manner adverbs (Clearly, he spoke / He spoke clearly)',
            'position changes meaning',
            'viewpoint adverbs (economically, politically)',
            'adverbs in passive and perfect forms'
        ]),
        point('advanced-adverbial-clauses', 'C2', 'Advanced adverbial clauses', 'full', ['advanced-adverbial-clauses'], [
            'concessive: much as, albeit, while, whereas',
            'adjective/adverb + as/though + clause (Tired as he was, …)',
            'conditional: supposing, provided that, lest',
            'purpose: lest, for fear that',
            'manner: as if / as though + present/past'
        ]),
        point('noun-complement-clauses', 'C2', 'Noun complement clauses', 'full', ['noun-complement-clauses'], [
            'the fact/idea/belief/claim/news that …',
            'the question (of) whether …',
            'noun + to-infinitive (the decision to leave)',
            'noun complement vs relative clause with that',
            'prepositional complements (the possibility of …)'
        ]),
        point('advanced-relatives', 'C2', 'Advanced relative clauses', 'full', ['advanced-relative-clauses'], [
            'whereby, wherein, whereupon',
            'preposition + which/whom (in which, to whom)',
            'sentential relatives',
            'nominal relative what (What surprised me was…)',
            'quantifier + of which/whom; relative clauses with infinitives (a person on whom to rely)'
        ]),
        point('verb-complementation', 'C2', 'Verb complementation', 'full', ['verb-complementation'], [
            'verb + that / whether / wh- / to / -ing / object + bare infinitive',
            'perception verbs: see someone do vs doing',
            'control vs raising (seem to, appear to vs persuade someone to)',
            'it as preparatory object (I find it hard to…)',
            'verbs with several patterns and meanings'
        ]),
        point('clause-system', 'C2', 'Clause system', 'full', ['clause-system'], [
            'finite vs non-finite clauses',
            'independent vs dependent clauses',
            'small clauses (consider him a friend)',
            'clause combining strategies',
            'analysing complex sentences'
        ]),
        point('advanced-agreement', 'C2', 'Advanced agreement & concord', 'full', ['advanced-agreement'], [
            'notional vs grammatical concord',
            'proximity agreement (either … or; there\'s + plural in speech)',
            'collective nouns in BrE vs AmE',
            'fractions/percentages + of + noun',
            'a number of vs the number of; titles and amounts as singular'
        ]),
        point('spoken-grammar', 'C2', 'Spoken grammar', 'full', ['spoken-grammar'], [
            'heads and tails (That man, he\'s…; It\'s nice, that coffee)',
            'situational ellipsis (Sounds good; Want some?)',
            'vague language (sort of, kind of, and stuff)',
            'discourse fillers (well, you know, I mean)',
            'response tokens and backchannelling'
        ]),
        point('semantic-prosody', 'C2', 'Semantic prosody & collocation', 'full', ['semantic-prosody'], [
            'words with negative prosody (cause, set in, utterly)',
            'words with positive prosody (bring about, provide)',
            'collocational meaning and register',
            'choosing near-synonyms by prosody',
            'detecting attitude in texts'
        ]),
        point('complex-inversion', 'C2', 'Complex inversion', 'full', ['complex-inversion'], [
            'so/such + inversion (So great was the demand that…)',
            'inversion after place adverbials (On the hill stood a castle; Here comes…)',
            'comparative inversion (as did his father; than does…)',
            'combinations with conditionals and negatives',
            'register effects of inversion'
        ]),
        point('archaisms-literary', 'C2', 'Literary & archaic grammar', 'full', ['archaisms-modern-grammar'], [
            'lest, whom, shall in formal/literary use',
            'subjunctive relics (be it…, come what may, far be it from me)',
            'literary inversion',
            'recognising old forms (thou, -eth)',
            'modern use for effect'
        ]),
        point('grammar-registers', 'C2', 'Grammar & register (BrE/AmE, formal/informal)', 'full', ['grammar-registers'], [
            'BrE vs AmE (have got / have, collective nouns, present perfect use, at/on the weekend)',
            'formal vs informal structures (passive, nominalisation, contractions)',
            'phrasal verbs vs Latinate verbs',
            'who vs whom; preposition placement',
            'choosing register for the context'
        ]),
        point('fronting', 'C2', 'Fronting', 'full', ['fronting'], [
            'object/complement fronting (That I don\'t know)',
            'fronted adverbials (Down came the rain)',
            'fronting for contrast and cohesion',
            'inversion with fronted adverbials',
            'register and stylistic effect'
        ])
    ];
})(window);
