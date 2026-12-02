// Thứ tự học trong từng nhóm chủ điểm.
// Lưới chủ điểm sắp theo CEFR trước (A1 → C2); trong cùng một cấp, bài đứng trước trong
// danh sách này hiển thị trước. Bài tiên quyết (nền tảng mà bài sau cần đến) luôn đặt trước.
// Chủ điểm mới chưa có tên ở đây vẫn hiển thị, xếp sau các bài cùng cấp đã có trong danh sách.
const grammarTopicOrder = [
    // 🧱 Nền tảng
    'parts-of-speech', 'sentence-order', 'sentence-patterns-complements', 'auxiliary-system',
    'pronouns-possessives', 'articles-determiners', 'existential-there',
    'verbs-overview', 'nouns-plurals', 'countable-uncountable', 'adjectives-adverbs',
    'quantifiers-deep', 'demonstratives-deep', 'dummy-it', 'sentence-types', 'spelling-rules', 'numbers-dates',
    'verb-types-transitivity', 'subject-verb-agreement', 'phrases-vs-clauses', 'preposition-system',
    'prepositional-phrases', 'phrasal-prepositions', 'time-prepositions-deep', 'indefinite-pronouns',
    'reflexive-reciprocal', 'compound-nouns-possessives', 'participle-adjectives', 'word-formation', 'collocations-pairs',
    'adjective-order', 'distributives',
    'anaphoric-reference', 'apposition', 'gender-neutral-grammar',
    'determiner-system', 'advanced-article-system', 'noun-phrase-architecture', 'advanced-agreement', 'semantic-prosody',

    // ⏰ 12 thì
    'present-simple', 'have-got',
    'present-continuous', 'past-simple', 'future-simple', 'near-future', 'will-vs-going-to',
    'stative-verbs', 'past-continuous', 'used-to', 'present-perfect', 'present-perfect-continuous',
    'past-perfect', 'past-perfect-continuous', 'future-continuous', 'future-perfect', 'future-perfect-continuous',
    'sequence-of-tenses', 'narrative-present',

    // 🧩 Mẫu câu & liên kết ý
    'yes-no-questions', 'wh-questions',
    'negatives', 'question-forms', 'imperatives-requests', 'adverbial-time-clauses', 'infinitive-purposes',
    'conjunctions', 'comparisons', 'adverb-types-position', 'tag-questions', 'exclamatory-sentences',
    'relative-pronouns-adverbs', 'result-structures', 'concession-contrast', 'discourse-markers',
    'relative-clauses', 'embedded-questions', 'reported-speech', 'negation-patterns', 'comparative-correlatives',
    'parallel-structure', 'substitution-ellipsis', 'information-flow', 'hedges-boosters', 'politeness-indirectness',
    'adverb-placement-focus', 'advanced-adverbial-clauses', 'verb-complementation', 'spoken-grammar',

    // 🏗️ Cấu trúc nâng cao
    'modal-verbs', 'verb-patterns', 'phrasal-verbs', 'direct-indirect-objects',
    'subject-complement-object-complement', 'adjective-complements',
    'semi-modals', 'conditionals', 'passive-voice', 'causatives', 'noun-clauses', 'do-emphasis',
    'modal-perfect', 'mixed-conditionals', 'wish-if-only', 'participle-clauses', 'reduced-relatives',
    'reducing-adverbial-clauses', 'inversion', 'inversion-negative', 'cleft-sentences', 'subjunctive', 'academic-style-grammar',
    'advanced-relative-clauses', 'noun-complement-clauses', 'clause-system', 'fronting', 'complex-inversion',
    'grammar-registers', 'archaisms-modern-grammar',

    // ⚠️ Lỗi phổ biến
    'pronoun-reference', 'prepositions', 'quantifiers', 'punctuation-capitalization', 'apostrophe-rules',
    'gerunds-infinitives', 'fragments-runons', 'modifier-errors',

    // 🗣️ IPA & phát âm
    'ipa-overview', 'ipa-vowels', 'ipa-consonants', 'word-stress',
    'sentence-stress', 'intonation-patterns', 'stress-schwa', 'connected-speech'
];
