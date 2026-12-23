(function(global) {
    'use strict';

    const CEFR_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const CEFR_META = {
        A1: { code: 'A1', className: 'a1', badgeClass: 'badge-a1', icon: '🌱', label: 'A1', name: 'Starter', description: 'Xây nền câu cơ bản, từ loại, thì và câu hỏi đơn.' },
        A2: { code: 'A2', className: 'a2', badgeClass: 'badge-a2', icon: '🌿', label: 'A2', name: 'Elementary', description: 'Mở rộng thời gian, so sánh, giới từ và các mẫu dùng hằng ngày.' },
        B1: { code: 'B1', className: 'b1', badgeClass: 'badge-b1', icon: '🧭', label: 'B1', name: 'Threshold', description: 'Dùng được trong giao tiếp quen thuộc, nối ý và kiểm soát lỗi phổ biến.' },
        B2: { code: 'B2', className: 'b2', badgeClass: 'badge-b2', icon: '🚀', label: 'B2', name: 'Upper-Intermediate', description: 'Làm chủ cấu trúc phức, câu bị động, reported speech và writing rõ ràng.' },
        C1: { code: 'C1', className: 'c1', badgeClass: 'badge-c1', icon: '🎯', label: 'C1', name: 'Advanced', description: 'Xử lý tốt câu phức, sắc thái ngữ dụng, văn học thuật và diễn đạt linh hoạt.' },
        C2: { code: 'C2', className: 'c2', badgeClass: 'badge-c2', icon: '👑', label: 'C2', name: 'Mastery', description: 'Các hệ thống ngữ pháp tinh, hiếm, giàu sắc thái và gần mức tham chiếu.' }
    };

    const LEGACY_TO_CEFR = {
        beginner: 'A2',
        intermediate: 'B1',
        advanced: 'C1',
        basic: 'A2',
        mid: 'B1',
        adv: 'C1',
        mem: 'B2'
    };

    // Cấp đặt tay, thắng cấp suy ra từ lộ trình ở lessonLevels(): bài không nằm trong lộ trình
    // và bài tổng quan có cấp được chọn chủ ý (verbs-overview, near-future).
    const COMPONENT_OVERRIDES = {
        'verbs-overview': 'A2',
        'near-future': 'A2',
        'ipa-overview': 'A1',
        'word-stress': 'B1',
        'countable-vs-uncountable': 'A2',
        'sentence-stress': 'B2',
        'intonation-patterns': 'B2',
        'connected-speech': 'C1'
    };

    const TITLE_OVERRIDES = {
        'loai 0': 'A2',
        'loai 1': 'A2',
        'loai 2': 'B1',
        'loai 3': 'B2',
        'uoc tuong lai': 'B1',
        'uoc hien tai': 'B2',
        'uoc qua khu': 'C1',
        'muc dich': 'A2',
        'ket qua': 'B1',
        'thoi gian': 'A2',
        'vi tri': 'A2'
    };

    const KEYWORD_RULES = [
        { pattern: /(spoken grammar|verb complementation|control vs raising|advanced article|noun phrase|determiner system|adverb placement|noun complement clause|advanced relative|clause system|small clause|finite non finite|semantic prosody|archaism|complex inversion|mastery)/, level: 'C2' },
        { pattern: /(subjunctive|cleft|pseudo[- ]?cleft|mixed|inversion|nominalization|academic|reduced relative|reducing adverbial|participle clause|connected speech|modal perfect|narrative|sequence of tenses|hedges|politeness|information flow|ellipsis|fronting|register)/, level: 'C1' },
        { pattern: /(reported speech|relative clause|passive|conditionals?|embedded|indirect question|semi-modal|stative|future perfect|past perfect|gerund|infinitive|tag question|adjective order|countable|uncountable|quantifier|direct and indirect objects|word stress|sentence stress|intonation)/, level: 'B2' },
        { pattern: /(present perfect|modal verbs?|comparisons?|conjunctions?|used to|phrasal verbs?|verb patterns?|subject[- ]verb agreement|prepositional phrase|demonstratives|indefinite pronouns?|compound nouns?|reflexive|reciprocal)/, level: 'B1' },
        { pattern: /(present continuous|past simple|future simple|question forms?|prepositions?|adjectives?|adverbs?|there is|there are|dummy it|spelling|numbers|dates|capitalization|apostrophe|will vs be going to)/, level: 'A2' },
        { pattern: /(sentence order|parts of speech|articles?|pronouns?|yes\/no questions?|wh-questions|have got|ipa overview|be verb|basic)/, level: 'A1' }
    ];

    // Cấp của mỗi bài suy ra từ cefr-roadmap.js (nạp cùng trang). Một bài có thể gắn với nhiều điểm:
    // ưu tiên điểm trùng id với bài, rồi tới điểm mà bài dạy trọn vẹn và là bài chính, rồi tới bài phụ, rồi tới điểm chỉ chiếm một đoạn
    // của bài, cuối cùng là điểm mới được nhắc một phần. Trong cùng mức ưu tiên lấy cấp thấp nhất.
    let lessonLevelCache = null;

    function lessonLevels() {
        if (lessonLevelCache) return lessonLevelCache;
        if (!global.englishGrammarRoadmap) return {};

        const best = {};
        global.englishGrammarRoadmap.forEach(point => point.lessons.forEach((lesson, index) => {
            const priority = lesson.id === point.id && !lesson.anchor ? 0
                : point.coverage === 'partial' ? 4 : lesson.anchor ? 3 : index > 0 ? 2 : 1;
            const score = priority * 10 + CEFR_ORDER.indexOf(point.level);
            if (!(lesson.id in best) || score < best[lesson.id]) best[lesson.id] = score;
        }));
        lessonLevelCache = Object.fromEntries(
            Object.entries(best).map(([id, score]) => [id, CEFR_ORDER[score % 10]]));
        return lessonLevelCache;
    }

    function knownLevel(id) {
        return COMPONENT_OVERRIDES[id] || lessonLevels()[id];
    }

    function normalizeText(text) {
        return String(text || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd')
            .replace(/Đ/g, 'D')
            .replace(/[^a-z0-9]+/g, ' ')
            .trim();
    }

    function getMeta(code) {
        return CEFR_META[code] || CEFR_META.B1;
    }

    function getRank(code) {
        return CEFR_ORDER.indexOf(code);
    }

    function fromLegacy(level) {
        return LEGACY_TO_CEFR[normalizeText(level)] || 'B1';
    }

    function normalizeLevel(level) {
        const normalized = String(level || '').toUpperCase();
        if (CEFR_META[normalized]) return normalized;
        return fromLegacy(level);
    }

    function resolveTitle(title, legacyLevel, fallbackId) {
        const normalizedTitle = normalizeText(title);
        const normalizedId = normalizeText(fallbackId).replace(/ /g, '-');

        if (normalizedId && knownLevel(normalizedId)) {
            return getMeta(knownLevel(normalizedId));
        }

        if (TITLE_OVERRIDES[normalizedTitle]) {
            return getMeta(TITLE_OVERRIDES[normalizedTitle]);
        }

        for (const rule of KEYWORD_RULES) {
            if (rule.pattern.test(normalizedTitle)) {
                return getMeta(rule.level);
            }
        }

        return getMeta(fromLegacy(legacyLevel));
    }

    function resolveComponent(id, component) {
        const normalizedId = normalizeText(id).replace(/ /g, '-');
        if (knownLevel(normalizedId)) {
            return getMeta(knownLevel(normalizedId));
        }

        if (component && component.cefr) {
            return getMeta(normalizeLevel(component.cefr));
        }

        return resolveTitle(component && component.title, component && component.level, normalizedId);
    }

    function resolveAccordion(title, legacyLevel, fallbackId) {
        return resolveTitle([title, fallbackId].filter(Boolean).join(' '), legacyLevel, fallbackId);
    }

    global.englishGrammarCefr = {
        order: CEFR_ORDER,
        meta: CEFR_META,
        normalizeText,
        getMeta,
        getRank,
        normalizeLevel,
        fromLegacy,
        resolveTitle,
        resolveComponent,
        resolveAccordion
    };
})(window);
