// Popup "Lộ trình CEFR": bản đồ toàn bộ ngữ pháp A1–C2, mỗi điểm nối tới chủ điểm lý thuyết trên trang.
// Dữ liệu nằm ở cefr-roadmap.js; app.js khởi tạo và truyền vào các hàm cần dùng.
(function (global) {
    'use strict';

    const COVERAGE = {
        full: { label: 'Đã có bài' },
        partial: { label: 'Có một phần' },
        none: { label: 'Chưa có bài' }
    };

    // deps: { modal, points, components, cefr, escapeHtml, normalizeText, isLearned, getCurrentLevel, openLesson }
    global.createCefrRoadmapPopup = function createCefrRoadmapPopup(deps) {
        const { modal, components, cefr, escapeHtml: esc, normalizeText } = deps;
        const points = deps.points.map(point => ({
            ...point,
            lessons: point.lessons.filter(lesson => components[lesson.id])
        }));
        const find = selector => modal.querySelector(selector);
        const body = find('#roadmapBody');
        const search = find('#roadmapSearch');
        const filter = { level: 'all', coverage: 'all', query: '' };
        let returnFocus = null;

        const mapped = new Set(points.flatMap(point => point.lessons.map(lesson => lesson.id)));
        const extras = Object.keys(components).filter(id => !mapped.has(id));
        const searchText = new Map(points.map(point => [point.id, normalizeText([
            point.title,
            ...point.checklist,
            ...point.lessons.map(lesson => components[lesson.id].title)
        ].join(' '))]));

        // Điểm được tính là xong khi mọi bài gắn với nó đã được đánh dấu "Đã thuộc".
        const isDone = point => point.lessons.length > 0 && point.lessons.every(lesson => deps.isLearned(lesson.id));

        function lessonButton(lesson) {
            const learned = deps.isLearned(lesson.id);
            return `<button type="button" class="roadmap-lesson${learned ? ' learned' : ''}" data-lesson="${esc(lesson.id)}" data-anchor="${esc(lesson.anchor || '')}">
                <span>${esc(components[lesson.id].icon || '📘')} ${esc(components[lesson.id].title)}</span>
                <span class="roadmap-lesson-end">${learned ? '✅ ' : ''}→</span>
            </button>`;
        }

        function pointMarkup(point) {
            const coverage = COVERAGE[point.coverage];
            const done = isDone(point);
            const note = {
                full: '',
                partial: '<p class="roadmap-note">Trang mới nói tới một phần các ý trên, trong bài:</p>',
                none: '<p class="roadmap-note">Trang chưa có bài cho điểm này.</p>'
            }[point.coverage];
            return `<details class="roadmap-point" data-point="${esc(point.id)}">
                <summary>
                    <span class="roadmap-dot ${point.coverage}" title="${coverage.label}" aria-label="${coverage.label}" role="img"></span>
                    <span class="roadmap-point-title">${esc(point.title)}</span>
                    ${done ? '<span title="Đã thuộc" aria-label="Đã thuộc" role="img">✅</span>' : ''}
                </summary>
                <div class="roadmap-detail">
                    <h4>Cần nắm</h4>
                    <ul>${point.checklist.map(item => `<li>${esc(item)}</li>`).join('')}</ul>
                    ${note}
                    ${point.lessons.map(lessonButton).join('')}
                </div>
            </details>`;
        }

        function levelMarkup(code, visible) {
            const meta = cefr.getMeta(code);
            const all = points.filter(point => point.level === code);
            const learnable = all.filter(point => point.lessons.length);
            const done = learnable.filter(isDone).length;
            const percent = learnable.length ? Math.round(done / learnable.length * 100) : 0;
            return `<section class="roadmap-level ${meta.className}${deps.getCurrentLevel() === code ? ' current' : ''}">
                <header class="roadmap-level-head">
                    <h3>${meta.icon} ${code} · ${esc(meta.name)}</h3>
                    <span class="roadmap-level-count">${done}/${learnable.length} đã thuộc</span>
                </header>
                <div class="progress-bar"><div class="progress-fill" style="width:${percent}%"></div></div>
                ${code === 'C2' ? '<p class="roadmap-note">Nhóm tham khảo nâng cao, không phải mốc bắt buộc của CEFR.</p>' : ''}
                ${visible.map(pointMarkup).join('')}
            </section>`;
        }

        function render() {
            const open = new Set(Array.from(body.querySelectorAll('details[open]'), item => item.dataset.point));
            const visible = points.filter(point =>
                (filter.level === 'all' || point.level === filter.level) &&
                (filter.coverage === 'all' || point.coverage === filter.coverage) &&
                (!filter.query || searchText.get(point.id).includes(filter.query)));
            const visibleExtras = filter.coverage === 'all' && (filter.level === 'all' || filter.level === 'extra')
                ? extras.filter(id => !filter.query || normalizeText(components[id].title).includes(filter.query))
                : [];

            const sections = cefr.order
                .map(code => [code, visible.filter(point => point.level === code)])
                .filter(([, items]) => items.length)
                .map(([code, items]) => levelMarkup(code, items));
            if (visibleExtras.length) {
                sections.push(`<section class="roadmap-level">
                    <header class="roadmap-level-head"><h3>🧰 Bổ trợ</h3></header>
                    <p class="roadmap-note">Phát âm, chính tả và từ vựng: học song song ở mọi cấp.</p>
                    ${visibleExtras.map(id => lessonButton({ id })).join('')}
                </section>`);
            }

            body.innerHTML = sections.join('') || '<p class="empty-state">Không có điểm nào khớp bộ lọc.</p>';
            body.querySelectorAll('details').forEach(item => { item.open = open.has(item.dataset.point); });
            modal.querySelectorAll('[data-roadmap-level]').forEach(btn =>
                btn.setAttribute('aria-pressed', String(btn.dataset.roadmapLevel === filter.level)));
            modal.querySelectorAll('[data-roadmap-coverage]').forEach(btn =>
                btn.setAttribute('aria-pressed', String(btn.dataset.roadmapCoverage === filter.coverage)));
        }

        const chip = (name, value, label) =>
            `<button type="button" class="chip-btn roadmap-chip" data-roadmap-${name}="${value}">${label}</button>`;
        find('#roadmapLevels').innerHTML = chip('level', 'all', 'Tất cả')
            + cefr.order.map(code => chip('level', code, code)).join('')
            + chip('level', 'extra', '🧰 Bổ trợ');
        find('#roadmapCoverage').innerHTML = chip('coverage', 'all', `Tất cả ${points.length} điểm`)
            + Object.entries(COVERAGE).map(([key, item]) => chip('coverage', key,
                `<span class="roadmap-dot ${key}" aria-hidden="true"></span> ${item.label} (${points.filter(point => point.coverage === key).length})`)).join('');

        function isOpen() {
            return modal.style.display === 'flex';
        }

        function open() {
            returnFocus = document.activeElement;
            render();
            modal.style.display = 'flex';
            document.body.classList.add('roadmap-open');
            find('#closeRoadmap').focus();
        }

        function close() {
            modal.style.display = 'none';
            document.body.classList.remove('roadmap-open');
            if (returnFocus) returnFocus.focus({ preventScroll: true });
        }

        modal.addEventListener('click', event => {
            const target = event.target.closest('button');
            if (!target) return;
            if (target.id === 'closeRoadmap') close();
            else if (target.dataset.lesson) {
                close();
                deps.openLesson(target.dataset.lesson, target.dataset.anchor);
            } else if (target.dataset.roadmapLevel) {
                filter.level = target.dataset.roadmapLevel;
                render();
                body.scrollTop = 0;
            } else if (target.dataset.roadmapCoverage) {
                filter.coverage = target.dataset.roadmapCoverage;
                render();
                body.scrollTop = 0;
            }
        });

        search.addEventListener('input', () => {
            filter.query = normalizeText(search.value);
            render();
        });

        // Giữ Tab trong popup khi đang mở.
        modal.addEventListener('keydown', event => {
            if (event.key !== 'Tab') return;
            const items = Array.from(modal.querySelectorAll('button, input, summary')).filter(item => item.getClientRects().length);
            const edge = event.shiftKey ? items[0] : items[items.length - 1];
            if (document.activeElement !== edge) return;
            event.preventDefault();
            (event.shiftKey ? items[items.length - 1] : items[0]).focus();
        });

        return { open, close, isOpen };
    };
})(window);
