// Money page of the shared concept graph; the engine lives in ../shared/graph-engine.js.
const embedded = window.self !== window.top;   // shown inside money.html
document.documentElement.classList.toggle('embedded', embedded);

window.moneyGraph = KnowledgeGraph.init({
    cats: moneyGraphCategories,
    types: moneyGraphLinkTypes,
    stages: moneyGraphStages,
    nodes: moneyGraphData.nodes,
    links: moneyGraphData.links,
    groupNeighbors: true,
    depth: 1,   // the main actors are hubs, so two hops would already show almost everything
    settled: true,
    embedded,
    layout: { charge: -1000, distance: 120, linkStrength: 0.15, collide: 24 },
    topicUrl: id => `money.html?component=${encodeURIComponent(id)}`,
    text: {
        unit: 'nút',
        lesson: 'Đọc bài chi tiết →',
        helpItems: [
            'Rê chuột (hoặc chạm) vào một nút để làm nổi các nút liên quan; nhấn để xem mô tả và mở bài chi tiết.',
            'Mũi tên <em>A → B</em> đọc là “A [nhãn] B”. Với các dòng tiền, mũi tên là <b>hướng tiền đi</b>; mũi tên hai đầu nghĩa là hai bên trả tiền cho nhau. Bấm vào một loại ở bảng bên dưới để ẩn hoặc hiện.',
            'Chọn một <em>chủ đề</em> ở nút 🔍 để chỉ làm nổi phần đó. <em>Độ sâu</em> giới hạn số bước quanh nút đang chọn.',
            'Kéo để di chuyển, cuộn hoặc chụm hai ngón để phóng to; <em>Đặt lại</em> để về bố cục ban đầu.'
        ],
        stageTitle: 'Chủ đề',
        stageHint: 'Mỗi chủ đề làm nổi một phần của hệ thống. Chọn ở nút 🔍.',
        stageCols: ['Chủ đề', 'Gồm'],
        helpFooter: 'Đồ thị đơn giản hóa để dễ hiểu, không phải lời khuyên đầu tư.'
    }
});
