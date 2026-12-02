// Kỹ Năng Sinh Tồn - Main App (dựa trên khung trang Sức Khỏe)
(function () {
    'use strict';

    const SECTIONS = window.SURV_SECTIONS || [];
    const TOPICS = (window.SURV_TOPICS || []).slice();
    const IMAGES = window.SURV_IMAGES || {};
    TOPICS.sort((a, b) => (a.order || 0) - (b.order || 0));

    const $ = (id) => document.getElementById(id);
    const main = $('main');
    const sidebar = $('sidebar');
    const backdrop = $('backdrop');

    const DISCLAIMER = 'Nội dung mang tính giáo dục phổ thông, tổng hợp từ khuyến cáo của WHO, Hội Chữ thập đỏ, Bộ Y tế, Cục Cảnh sát PCCC & CNCH và các tổ chức cứu hộ uy tín. ' +
        'Không thay thế huấn luyện sơ cấp cứu thực hành. Trong tình huống khẩn cấp: gọi 112 / 113 / 114 / 115 ngay.';

    const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const stripHtml = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

    // ---------- Content rendering ----------
    function figureHtml(key, caption, usedKeys) {
        const im = IMAGES[key];
        if (!im) return '';
        usedKeys.add(key);
        const credit = `Ảnh: ${esc(im.author)} · ${esc(im.license)} · <a href="${esc(im.page)}" target="_blank" rel="noopener">Wikimedia Commons</a>`;
        return `<figure class="fig"><div class="imgwrap" data-full="${esc(im.url)}" data-cap="${esc(caption)}"><img src="${esc(im.url)}" alt="${esc(caption)}" loading="lazy" referrerpolicy="no-referrer"></div>` +
            `<figcaption>${esc(caption)}<span class="credit">${credit}</span></figcaption></figure>`;
    }

    function videoHtml(id, caption) {
        return `<figure class="video"><div class="yt" data-yt="${esc(id)}"><img src="https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg" alt="${esc(caption)}" loading="lazy"></div>` +
            `<figcaption>🎬 ${esc(caption)} · <a href="https://www.youtube.com/watch?v=${esc(id)}" target="_blank" rel="noopener">Mở trên YouTube</a></figcaption></figure>`;
    }

    function renderContent(html, usedKeys) {
        return html
            .replace(/\[\[img:([a-z0-9-]+)\|([^\]]*)\]\]/g, (_, key, cap) => figureHtml(key, cap, usedKeys))
            .replace(/\[\[yt:([\w-]{11})\|([^\]]*)\]\]/g, (_, id, cap) => videoHtml(id, cap));
    }

    function checklistHtml(t) {
        if (!t.checklist || !t.checklist.length) return '';
        const saved = JSON.parse(localStorage.getItem('surv-check-' + t.id) || '[]');
        return `<h2>✅ Danh sách kiểm tra</h2><div class="checklist" data-id="${t.id}"><div class="bar"><i></i></div><p class="cl-text"></p>` +
            t.checklist.map((c, i) => `<label><input type="checkbox" data-i="${i}"${saved.includes(i) ? ' checked' : ''}><span>${esc(c)}</span></label>`).join('') + '</div>';
    }

    function updateChecklist(box) {
        const all = box.querySelectorAll('input'), on = [...all].filter(x => x.checked).map(x => +x.dataset.i);
        localStorage.setItem('surv-check-' + box.dataset.id, JSON.stringify(on));
        box.querySelector('.bar i').style.width = (on.length / all.length * 100) + '%';
        box.querySelector('.cl-text').textContent = `Đã sẵn sàng ${on.length}/${all.length}` + (on.length === all.length ? ' 🎉 Tuyệt vời!' : '');
    }

    function quizHtml(t) {
        if (!t.quiz || !t.quiz.length) return '';
        return `<div class="quiz"><h2>🧠 Kiểm tra nhanh</h2>` + t.quiz.map((q, i) =>
            `<div class="q" data-a="${q.a}"><b>${i + 1}. ${esc(q.q)}</b>${q.o.map((o, j) => `<button data-j="${j}">${esc(o)}</button>`).join('')}<p class="exp">💡 ${esc(q.e || '')}</p></div>`
        ).join('') + `<p class="score"></p></div>`;
    }

    function buildToc(container) {
        const hs = container.querySelectorAll('h2');
        if (hs.length < 3) return '';
        let li = '';
        hs.forEach((h, i) => { h.id = 'sec-' + (i + 1); li += `<li><a href="#" data-jump="sec-${i + 1}">${h.textContent}</a></li>`; });
        return `<div class="toc"><b>Nội dung bài</b><ol>${li}</ol></div>`;
    }

    // ---------- Views ----------
    function sectionOf(t) { return SECTIONS.find(s => s.id === t.section) || { title: '' }; }

    function renderNav(activeId) {
        let h = '';
        SECTIONS.forEach(s => {
            const items = TOPICS.filter(t => t.section === s.id);
            if (!items.length) return;
            h += `<div class="nav-section"><h4>${s.icon} ${esc(s.title)}</h4>`;
            items.forEach(t => {
                h += `<a class="nav-link${t.id === activeId ? ' active' : ''}" href="#/${t.id}"><span class="n">${t.order}</span><span>${esc(t.title)}</span></a>`;
            });
            h += '</div>';
        });
        sidebar.innerHTML = h;
    }

    function renderHome() {
        document.title = 'Kỹ Năng Sinh Tồn - How It Works';
        renderNav(null);
        const vids = TOPICS.reduce((n, t) => n + (t.html.match(/\[\[yt:/g) || []).length, 0);
        let h = `<div class="hero"><h1>🧭 Kỹ Năng Sinh Tồn</h1>
            <p>Biết trước 5 phút — sống sót cả đời. Sơ cứu, thiên tai, cháy nổ, đô thị, hoang dã, an toàn cá nhân và lừa đảo công nghệ cao — viết ngắn gọn, dễ làm theo, có hình ảnh và video hướng dẫn.
            ${TOPICS.length} chủ đề · ${Object.keys(IMAGES).length} hình minh họa · ${vids} video.</p></div>
            <div class="emergency">
                <a class="em" href="tel:112"><b>112</b><span>Tìm kiếm, cứu nạn</span></a>
                <a class="em" href="tel:113"><b>113</b><span>Công an</span></a>
                <a class="em" href="tel:114"><b>114</b><span>Cứu hỏa, cứu nạn cứu hộ</span></a>
                <a class="em" href="tel:115"><b>115</b><span>Cấp cứu y tế</span></a>
            </div>
            <div class="box tip"><b>3 việc cần nhớ trong mọi tình huống</b><p><strong>BÌNH TĨNH → AN TOÀN → GỌI GIÚP.</strong> Dừng lại thở sâu, đảm bảo bản thân không gặp nguy rồi mới cứu người, gọi số khẩn cấp và nói rõ <strong>địa chỉ</strong> trước tiên.</p></div>`;
        SECTIONS.forEach(s => {
            const items = TOPICS.filter(t => t.section === s.id);
            if (!items.length) return;
            h += `<section class="home-section"><h2>${s.icon} ${esc(s.title)}</h2><div class="cards">`;
            items.forEach(t => {
                h += `<a class="card" href="#/${t.id}"><div class="ic">${t.icon}</div><h3>${t.order}. ${esc(t.title)}${t.hot ? '<span class="badge">mới</span>' : ''}</h3><p>${esc(t.summary)}</p></a>`;
            });
            h += '</div></section>';
        });
        h += `<div class="notice"><strong>Lưu ý:</strong> ${DISCLAIMER}</div>`;
        main.innerHTML = h;
    }

    // ---------- Thẻ tình huống (ngắn gọn, lướt là nhớ) ----------
    const CARDS = window.SURV_CARDS || [];
    function cardHtml(c) {
        const im = c.img && IMAGES[c.img];
        const media = c.yt
            ? `<div class="sc-media yt" data-yt="${esc(c.yt)}"><img src="${im ? esc(im.url) : `https://i.ytimg.com/vi/${esc(c.yt)}/hqdefault.jpg`}" alt="" loading="lazy" referrerpolicy="no-referrer"><span class="play">▶</span></div>`
            : im ? `<div class="sc-media imgwrap" data-full="${esc(im.url)}" data-cap="${esc(c.t)}"><img src="${esc(im.url)}" alt="" loading="lazy" referrerpolicy="no-referrer"></div>`
            : `<div class="sc-media sc-emoji">${c.i}</div>`;
        return `<div class="sc">${media}<div class="sc-body"><h3>${c.i} ${esc(c.t)}</h3>
            <ol>${c.d.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
            ${c.n ? `<p class="sc-no">❌ ${esc(c.n)}</p>` : ''}
            <div class="sc-foot">${c.c ? `<a class="sc-call" href="tel:${c.c}">📞 ${c.c}</a>` : ''}${c.m ? `<a class="sc-more" href="#/${c.m}">📖 Chi tiết</a>` : ''}</div></div></div>`;
    }
    function renderCards(filter) {
        document.title = 'Kỹ Năng Sinh Tồn - How It Works';
        renderNav(null);
        const chips = `<div class="chips"><a href="#/" class="${!filter ? 'on' : ''}">Tất cả (${CARDS.length})</a>` +
            SECTIONS.map(s => `<a href="#/s/${s.id}" class="${filter === s.id ? 'on' : ''}">${s.icon} ${esc(s.title)}</a>`).join('') + '</div>';
        let h = `<div class="hero slim"><h1>🧭 Kỹ Năng Sinh Tồn</h1><p>${CARDS.length} tình huống · mỗi thẻ 3 bước · lướt là nhớ</p></div>
            <div class="emergency">
                <a class="em" href="tel:112"><b>112</b><span>Cứu nạn</span></a>
                <a class="em" href="tel:113"><b>113</b><span>Công an</span></a>
                <a class="em" href="tel:114"><b>114</b><span>Cứu hỏa</span></a>
                <a class="em" href="tel:115"><b>115</b><span>Cấp cứu</span></a>
            </div>
            <p class="golden">BÌNH TĨNH → AN TOÀN → GỌI GIÚP</p>${chips}`;
        SECTIONS.filter(s => !filter || s.id === filter).forEach(s => {
            const items = CARDS.filter(c => c.s === s.id);
            if (!items.length) return;
            h += `<section class="home-section"><h2>${s.icon} ${esc(s.title)}</h2><div class="sc-grid">${items.map(cardHtml).join('')}</div></section>`;
        });
        main.innerHTML = h + `<div class="notice"><strong>Lưu ý:</strong> ${DISCLAIMER}</div>`;
    }

    function renderTopic(t) {
        document.title = t.title + ' - Kỹ Năng Sinh Tồn';
        renderNav(t.id);
        const used = new Set();
        const body = renderContent(t.html, used) + checklistHtml(t);
        const idx = TOPICS.indexOf(t);
        const prev = TOPICS[idx - 1], next = TOPICS[idx + 1];
        const sec = sectionOf(t);

        const tmp = document.createElement('div');
        tmp.innerHTML = body;
        const toc = buildToc(tmp);

        let credits = '';
        if (used.size) {
            credits = '<div class="credits"><h3>Nguồn ảnh (Wikimedia Commons)</h3><ul>' +
                [...used].map(k => { const im = IMAGES[k]; return `<li><a href="${esc(im.page)}" target="_blank" rel="noopener">${esc(im.title)}</a> — ${esc(im.author)}, ${esc(im.license)}</li>`; }).join('') +
                '</ul></div>';
        }
        const sources = (t.sources && t.sources.length)
            ? `<div class="sources"><h3>Nguồn tham khảo</h3><ul>${t.sources.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>` : '';

        main.innerHTML = `<article>
            <div class="crumb"><a href="#/">Trang chủ</a> › ${sec.icon || ''} ${esc(sec.title)}</div>
            <h1>${t.icon} ${t.order}. ${esc(t.title)}</h1>
            <p class="lead">${esc(t.summary)}</p>
            <div class="meta">Cập nhật: ${esc(t.updated || '11/2026')}</div>
            ${toc}
            <div class="content">${tmp.innerHTML}</div>
            ${quizHtml(t)}
            <div class="notice"><strong>Lưu ý:</strong> ${DISCLAIMER}</div>
            ${sources}${credits}
            <div class="pager">
                ${prev ? `<a href="#/${prev.id}"><small>← Bài trước</small>${esc(prev.title)}</a>` : '<span></span>'}
                ${next ? `<a class="next" href="#/${next.id}"><small>Bài tiếp →</small>${esc(next.title)}</a>` : ''}
            </div></article>`;
        main.querySelectorAll('.checklist').forEach(updateChecklist);
    }

    const searchIndex = () => TOPICS.map(t => ({ t, text: norm([t.title, t.summary, (t.keywords || ''), stripHtml(t.html)].join(' ')) }));
    let cachedIndex = null;

    function renderSearch(q) {
        if (!cachedIndex) cachedIndex = searchIndex();
        const terms = norm(q).split(/\s+/).filter(Boolean);
        const hits = cachedIndex.filter(e => terms.every(w => e.text.includes(w)));
        const cHits = CARDS.filter(c => { const s = norm([c.t, ...c.d, c.n || ''].join(' ')); return terms.every(w => s.includes(w)); });
        let h = cHits.length ? `<div class="sc-grid">${cHits.map(cardHtml).join('')}</div>` : '';
        h += `<div class="results"><h2>Bài chi tiết cho “${esc(q)}” (${hits.length})</h2>`;
        if (!hits.length) h += '<p>Không tìm thấy. Thử: đuối nước, hóc, lũ, cháy, rắn cắn, lừa đảo, động đất.</p>';
        hits.forEach(({ t }) => { h += `<a class="result" href="#/${t.id}"><b>${t.icon} ${t.order}. ${esc(t.title)}</b><small>${esc(t.summary)}</small></a>`; });
        main.innerHTML = h + '</div>';
    }

    // ---------- Routing ----------
    function route() {
        closeMenu();
        const id = (location.hash.replace(/^#\/?/, '') || '').trim();
        const t = TOPICS.find(x => x.id === id);
        $('searchInput').value = '';
        const sm = id.match(/^s\/([\w-]+)$/);
        if (t) renderTopic(t); else renderCards(sm ? sm[1] : null);
        window.scrollTo(0, 0);
        const active = sidebar.querySelector('.active');
        if (active) active.scrollIntoView({ block: 'center' });
    }

    function closeMenu() { sidebar.classList.remove('open'); backdrop.classList.remove('open'); }

    // ---------- Events ----------
    window.addEventListener('hashchange', route);
    $('menuBtn').addEventListener('click', () => { sidebar.classList.toggle('open'); backdrop.classList.toggle('open'); });
    backdrop.addEventListener('click', closeMenu);
    let timer;
    $('searchInput').addEventListener('input', (e) => {
        clearTimeout(timer);
        const v = e.target.value.trim();
        timer = setTimeout(() => { if (v.length >= 2) renderSearch(v); else if (!v) route(); }, 200);
    });

    main.addEventListener('change', (e) => { const box = e.target.closest('.checklist'); if (box) updateChecklist(box); });
    main.addEventListener('click', (e) => {
        const jump = e.target.closest('[data-jump]');
        if (jump) { e.preventDefault(); const el = document.getElementById(jump.dataset.jump); if (el) el.scrollIntoView(); return; }
        const yt = e.target.closest('.yt');
        if (yt && !yt.classList.contains('playing')) {
            yt.classList.add('playing');
            yt.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${yt.dataset.yt}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
            return;
        }
        const btn = e.target.closest('.quiz .q button');
        if (btn) {
            const q = btn.closest('.q');
            if (q.dataset.done) return;
            q.dataset.done = 1;
            const a = +q.dataset.a, bs = q.querySelectorAll('button');
            bs[a].classList.add('ok');
            if (+btn.dataset.j !== a) btn.classList.add('no'); else q.dataset.right = 1;
            q.querySelector('.exp').style.display = 'block';
            const quiz = q.closest('.quiz'), qs = quiz.querySelectorAll('.q'), done = quiz.querySelectorAll('.q[data-done]').length;
            if (done === qs.length) {
                const r = quiz.querySelectorAll('.q[data-right]').length;
                quiz.querySelector('.score').textContent = `Kết quả: ${r}/${qs.length} ${r === qs.length ? '🏆 Xuất sắc!' : r >= qs.length / 2 ? '👍 Khá tốt!' : '📚 Đọc lại bài nhé!'}`;
            }
            return;
        }
        const wrap = e.target.closest('.imgwrap');
        if (wrap) {
            $('lightboxImg').src = wrap.dataset.full;
            $('lightboxImg').alt = wrap.dataset.cap;
            $('lightboxCaption').textContent = wrap.dataset.cap;
            $('lightbox').classList.add('open');
        }
    });
    const lb = $('lightbox');
    lb.addEventListener('click', () => lb.classList.remove('open'));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lb.classList.remove('open'); });

    route();
})();
