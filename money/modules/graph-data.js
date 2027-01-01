// Concept graph for money/graph.html (read by shared/graph-engine.js).
// node: { id, label, vi (English term), cat, desc (html), topic? (component id in components.js), more?: [[component id, label]] }
// link: [source, target, label, type]  read as "source <label> target"; for money links the arrow is the direction the money moves.
// One link per pair: when money moves both ways use type 'flow' and name both directions in the label.
// Validate with: node shared/validate-graph.js money
const moneyGraphCategories = {
    core: { label: 'Chủ thể cốt lõi', color: '#f39c12' },
    financial: { label: 'Tài chính', color: '#58a6ff' },
    market: { label: 'Thị trường', color: '#3fb950' },
    services: { label: 'Dịch vụ', color: '#bc8cff' },
    modern: { label: 'Hiện đại', color: '#f05d5e' },
    concept: { label: 'Khái niệm', color: '#39c5bb' }
};

// out / in name the two directions in the side panel, from the point of view of the selected node
const moneyGraphLinkTypes = {
    flow: { label: 'Tiền chảy hai chiều', hint: 'A và B trả tiền cho nhau', color: '#e3b341', dash: '', width: 1.8, both: true },
    pay: { label: 'Thanh toán / chuyển tiền', hint: 'Tiền đi từ A sang B', color: '#d29922', dash: '6 4', width: 1.5, both: false, out: 'Trả tiền cho', in: 'Nhận tiền từ' },
    credit: { label: 'Cho vay', hint: 'A cấp tín dụng cho B', color: '#f0883e', dash: '', width: 1.8, both: false, out: 'Cho vay', in: 'Vay từ' },
    capital: { label: 'Đầu tư / góp vốn', hint: 'A bỏ vốn vào B để sinh lời', color: '#3fb950', dash: '', width: 1.6, both: false, out: 'Đưa vốn vào', in: 'Nhận vốn từ' },
    affects: { label: 'Tác động / điều tiết', hint: 'A làm B thay đổi', color: '#58a6ff', dash: '1.5 4', width: 1.9, both: false, out: 'Tác động đến', in: 'Chịu tác động từ' },
    risk: { label: 'Rủi ro', hint: 'A đánh giá, gánh hoặc tạo rủi ro cho B', color: '#f05d5e', dash: '3 3', width: 1.6, both: false, out: 'Rủi ro đối với', in: 'Rủi ro từ' },
    rel: { label: 'Gắn chặt với nhau', hint: 'A và B đi cùng hoặc phụ thuộc nhau', color: '#8b949e', dash: '', width: 1, both: true }
};

const moneyGraphStages = [
    { id: 'cycle', title: 'Vòng tuần hoàn tiền', nodes: ['central-bank', 'commercial-bank', 'business', 'individual', 'government', 'labor-market', 'tax', 'consumption', 'saving', 'gdp'] },
    { id: 'creation', title: 'Tiền được tạo ra thế nào', nodes: ['central-bank', 'commercial-bank', 'bond-market', 'money-supply', 'reserve', 'multiplier', 'qe', 'policy-rate', 'inflation'] },
    { id: 'policy', title: 'Lãi suất và lạm phát', nodes: ['central-bank', 'policy-rate', 'inflation', 'exchange-rate', 'consumption', 'gdp', 'unemployment', 'money-supply', 'real-estate', 'bond-market', 'gold', 'supply-chain'] },
    { id: 'invest', title: 'Tiết kiệm và đầu tư cá nhân', nodes: ['individual', 'saving', 'compound', 'diversification', 'stock-exchange', 'investment-fund', 'bond-market', 'real-estate', 'gold', 'crypto', 'pension-fund', 'dividend', 'inflation'] },
    { id: 'debt', title: 'Nợ và rủi ro', nodes: ['commercial-bank', 'consumer-finance', 'shadow-banking', 'credit-rating', 'bad-debt', 'bubble', 'public-debt', 'insurance', 'real-estate', 'individual', 'business', 'government', 'bond-market'] },
    { id: 'global', title: 'Tiền xuyên biên giới', nodes: ['foreign', 'forex', 'exchange-rate', 'commodity', 'gold', 'supply-chain', 'crypto', 'business', 'central-bank', 'commercial-bank'] },
    { id: 'modern', title: 'Thanh toán số và vốn mạo hiểm', nodes: ['fintech', 'crypto', 'startup', 'consumer-finance', 'investment-fund', 'stock-exchange', 'individual', 'business', 'commercial-bank'] }
];

const moneyGraphData = {
    nodes: [
        // ---- Chủ thể cốt lõi
        { id: 'central-bank', label: 'Ngân hàng TW', vi: 'Central bank', cat: 'core', topic: 'central-bank', desc: 'Cơ quan phát hành tiền và điều hành chính sách tiền tệ. Ở Việt Nam là <b>Ngân hàng Nhà nước</b>, ở Mỹ là <b>Fed</b>. Chủ yếu làm việc với ngân hàng, không trực tiếp với người dân.' },
        { id: 'commercial-bank', label: 'NH thương mại', vi: 'Commercial bank', cat: 'core', topic: 'commercial-bank', desc: 'Nhận tiền gửi, cho vay và xử lý thanh toán. Khi cho vay, ngân hàng ghi có vào tài khoản người vay, nhờ đó <b>tạo thêm tiền gửi</b> trong nền kinh tế.' },
        { id: 'government', label: 'Chính phủ', vi: 'Government', cat: 'core', topic: 'government', desc: 'Thu thuế rồi chi cho hạ tầng, y tế, giáo dục và an sinh. Khi chi nhiều hơn thu thì vay bằng cách phát hành trái phiếu.' },
        { id: 'business', label: 'Doanh nghiệp', vi: 'Business', cat: 'core', topic: 'business', desc: 'Vay hoặc gọi vốn, thuê người, sản xuất và bán hàng. Doanh thu quay lại thành lương, thuế, tiền trả nợ và cổ tức.' },
        { id: 'individual', label: 'Người dân', vi: 'Households', cat: 'core', topic: 'individual', desc: 'Nhận lương, chi tiêu, tiết kiệm và đầu tư. Đây là nút có nhiều dòng tiền đi qua nhất: <b>thu nhập − chi tiêu = tiết kiệm</b>.' },
        { id: 'foreign', label: 'Quốc tế', vi: 'Rest of the world', cat: 'core', topic: 'foreign', desc: 'Tiền vào qua xuất khẩu, FDI, kiều hối, du lịch; tiền ra qua nhập khẩu, du học, du lịch nước ngoài.' },
        { id: 'labor-market', label: 'Thị trường lao động', vi: 'Labor market', cat: 'core', topic: 'labor-market', desc: 'Nơi người lao động bán sức lao động và doanh nghiệp mua. Giá ở đây là <b>tiền lương</b>.' },
        { id: 'supply-chain', label: 'Chuỗi cung ứng', vi: 'Supply chain', cat: 'core', topic: 'supply-chain', desc: 'Đường đi từ nguyên liệu thô tới tay người mua. Khi đứt gãy, hàng thiếu và giá tăng.' },

        // ---- Tài chính
        { id: 'stock-exchange', label: 'Sàn chứng khoán', vi: 'Stock exchange', cat: 'financial', topic: 'stock-exchange', desc: 'Nơi doanh nghiệp huy động vốn bằng cổ phiếu và nhà đầu tư mua bán lại với nhau. Doanh nghiệp chỉ nhận tiền khi <b>phát hành mới</b>, không nhận khi cổ phiếu đổi chủ.' },
        { id: 'investment-fund', label: 'Quỹ đầu tư', vi: 'Investment fund', cat: 'financial', topic: 'investment-fund', desc: 'Gom tiền nhiều người để đầu tư vào một danh mục. Ví dụ: quỹ cổ phiếu, quỹ trái phiếu, <b>ETF</b>.' },
        { id: 'consumer-finance', label: 'Tín dụng tiêu dùng', vi: 'Consumer finance', cat: 'financial', topic: 'consumer-finance', desc: 'Thẻ tín dụng, trả góp, vay tín chấp. Cửa hàng nhận tiền ngay, người mua trả sau; trả chậm thì lãi và phí tăng nhanh.' },
        { id: 'shadow-banking', label: 'Shadow banking', vi: 'Ngân hàng ngầm', cat: 'financial', topic: 'shadow-banking', desc: 'Cấp vốn ngoài hệ thống ngân hàng, ít bị quản lý hơn. Đáp ứng người khó vay ngân hàng nhưng lãi và rủi ro thường cao hơn.' },

        // ---- Thị trường
        { id: 'bond-market', label: 'Trái phiếu', vi: 'Bond market', cat: 'market', topic: 'bond-market', desc: 'Nơi chính phủ và doanh nghiệp vay tiền nhà đầu tư. Khi lãi suất thị trường <b>tăng</b>, giá trái phiếu đang lưu hành <b>giảm</b>.' },
        { id: 'real-estate', label: 'Bất động sản', vi: 'Real estate', cat: 'market', topic: 'real-estate', desc: 'Nhà ở, văn phòng, nhà xưởng, đất. Giá trị lớn nên phần nhiều giao dịch dựa vào vốn vay, vì vậy nhạy với lãi suất.' },
        { id: 'commodity', label: 'Hàng hóa', vi: 'Commodities', cat: 'market', topic: 'commodity', desc: 'Dầu, khí, kim loại, nông sản. Giá nguyên liệu là chi phí đầu vào nên lan sang giá của nhiều mặt hàng khác.' },
        { id: 'forex', label: 'Forex', vi: 'Foreign exchange market', cat: 'market', topic: 'forex', desc: 'Nơi các đồng tiền được đổi cho nhau và tỷ giá hình thành. Ví dụ: cặp <em>USD/VND</em>.' },
        { id: 'gold', label: 'Vàng', vi: 'Gold market', cat: 'market', topic: 'gold', desc: 'Tài sản trú ẩn, không tự sinh lãi. Vì vậy vàng thường hấp dẫn hơn khi <b>lãi suất thực thấp</b> hoặc khi nhà đầu tư lo sợ.' },

        // ---- Dịch vụ
        { id: 'insurance', label: 'Bảo hiểm', vi: 'Insurance', cat: 'services', topic: 'insurance', desc: 'Gom phí nhỏ của nhiều người để bồi thường cho số ít gặp rủi ro. Trong lúc chờ chi trả, quỹ dự phòng được đem đầu tư.' },
        { id: 'pension-fund', label: 'Quỹ hưu trí', vi: 'Pension fund', cat: 'services', topic: 'pension-fund', desc: 'Thu đóng góp khi còn đi làm và trả lương hưu khi về già. Ở Việt Nam, trụ cột chính là <b>BHXH</b>.' },
        { id: 'credit-rating', label: 'Xếp hạng tín nhiệm', vi: 'Credit rating', cat: 'services', topic: 'credit-rating', desc: 'Đánh giá khả năng trả nợ của quốc gia và doanh nghiệp. Hạng càng thấp, người đi vay càng phải trả lãi cao.' },

        // ---- Hiện đại
        { id: 'fintech', label: 'Fintech', vi: 'Financial technology', cat: 'modern', topic: 'fintech', desc: 'Ví điện tử, QR, ngân hàng số. Trải nghiệm nhanh hơn, nhưng phần lớn tiền vẫn nằm ở tài khoản ngân hàng phía sau.' },
        { id: 'crypto', label: 'Crypto', vi: 'Tiền mã hóa', cat: 'modern', topic: 'crypto', desc: 'Tài sản số chạy trên blockchain, không do nhà nước phát hành. Giá biến động rất mạnh; <b>stablecoin</b> cố neo giá theo USD.' },
        { id: 'startup', label: 'Startup / VC', vi: 'Startups & venture capital', cat: 'modern', topic: 'startup', desc: 'Công ty tăng trưởng nhanh, gọi vốn qua nhiều vòng. Nhà đầu tư chấp nhận phần lớn khoản thất bại để tìm vài khoản thắng lớn.' },

        // ---- Khái niệm
        { id: 'money-supply', label: 'Cung tiền', vi: 'Money supply (M2)', cat: 'concept', topic: 'central-bank', desc: 'Tổng lượng tiền trong nền kinh tế. M2 gồm tiền mặt và tiền gửi, trong đó <b>phần lớn là tiền gửi</b> ở ngân hàng chứ không phải tiền giấy.' },
        { id: 'policy-rate', label: 'Lãi suất', vi: 'Interest rate', cat: 'concept', topic: 'central-bank', more: [['bond-market', 'Trái phiếu']], desc: 'Giá của việc dùng tiền. Ngân hàng TW đặt lãi suất điều hành, từ đó ảnh hưởng tới lãi vay, lãi gửi và giá tài sản.' },
        { id: 'inflation', label: 'Lạm phát', vi: 'Inflation', cat: 'concept', topic: 'central-bank', desc: 'Mặt bằng giá tăng, nên cùng một số tiền mua được ít hơn. Nguồn gốc có thể là <b>cầu kéo</b>, <b>chi phí đẩy</b> hoặc kỳ vọng.' },
        { id: 'reserve', label: 'Dự trữ bắt buộc', vi: 'Reserve requirement', cat: 'concept', topic: 'commercial-bank', desc: 'Phần tiền gửi ngân hàng phải giữ lại theo quy định. Ví dụ: tỷ lệ 10% nghĩa là giữ 10 trên mỗi 100 đồng tiền gửi.' },
        { id: 'multiplier', label: 'Hệ số nhân tiền', vi: 'Money multiplier', cat: 'concept', topic: 'commercial-bank', desc: 'Mô hình cho biết một khoản gửi có thể tạo ra tối đa bao nhiêu tiền gửi: <b>1 / tỷ lệ dự trữ</b>. Đây là mức trần lý thuyết; thực tế còn tùy vốn của ngân hàng và nhu cầu vay.' },
        { id: 'qe', label: 'Nới lỏng định lượng', vi: 'Quantitative easing (QE)', cat: 'concept', topic: 'central-bank', desc: 'Ngân hàng TW tạo tiền mới để mua tài sản quy mô lớn, chủ yếu là trái phiếu, nhằm kéo lãi suất dài hạn xuống.' },
        { id: 'exchange-rate', label: 'Tỷ giá', vi: 'Exchange rate', cat: 'concept', topic: 'forex', desc: 'Giá của một đồng tiền tính bằng đồng tiền khác. Nội tệ yếu đi thì hàng nhập đắt hơn, còn hàng xuất khẩu dễ cạnh tranh hơn.' },
        { id: 'tax', label: 'Thuế', vi: 'Tax', cat: 'concept', topic: 'government', desc: 'Nguồn thu chính của nhà nước. Ví dụ: thuế thu nhập cá nhân, thuế thu nhập doanh nghiệp, VAT.' },
        { id: 'public-debt', label: 'Nợ công', vi: 'Public debt', cat: 'concept', topic: 'government', desc: 'Tổng số nhà nước đang nợ, tích lại từ các năm <b>bội chi</b>. Thường được so với GDP để biết gánh nặng lớn hay nhỏ.' },
        { id: 'gdp', label: 'GDP', vi: 'Gross domestic product', cat: 'concept', topic: 'business', desc: 'Giá trị hàng hóa và dịch vụ cuối cùng làm ra trong một kỳ: <b>tiêu dùng + đầu tư + chi tiêu công + xuất khẩu ròng</b>.' },
        { id: 'unemployment', label: 'Thất nghiệp', vi: 'Unemployment', cat: 'concept', topic: 'labor-market', desc: 'Người muốn làm, đang tìm việc mà chưa có việc. Thất nghiệp tăng làm thu nhập và chi tiêu giảm.' },
        { id: 'consumption', label: 'Tiêu dùng', vi: 'Consumption', cat: 'concept', topic: 'individual', desc: 'Tiền hộ gia đình chi cho hàng hóa và dịch vụ. Chi tiêu của người này là thu nhập của người khác.' },
        { id: 'saving', label: 'Tiết kiệm', vi: 'Saving', cat: 'concept', topic: 'individual', desc: 'Phần thu nhập chưa tiêu. Gửi ngân hàng hoặc đem đầu tư thì trở thành vốn cho người khác dùng.' },
        { id: 'compound', label: 'Lãi kép', vi: 'Compound interest', cat: 'concept', topic: 'individual', desc: 'Lãi sinh ra trên cả gốc lẫn lãi cũ. Ví dụ: 100 triệu ở mức 7%/năm thành khoảng <b>197 triệu</b> sau 10 năm. Với nợ, nó chạy ngược lại bạn.' },
        { id: 'diversification', label: 'Đa dạng hóa', vi: 'Diversification', cat: 'concept', topic: 'investment-fund', desc: 'Chia tiền vào nhiều tài sản để một khoản thua không kéo sập tất cả. Giảm rủi ro riêng lẻ, không xóa được rủi ro chung của thị trường.' },
        { id: 'dividend', label: 'Cổ tức', vi: 'Dividend', cat: 'concept', topic: 'stock-exchange', desc: 'Phần lợi nhuận doanh nghiệp chia cho cổ đông. Không bắt buộc: công ty có thể giữ lại để tái đầu tư.' },
        { id: 'bad-debt', label: 'Nợ xấu', vi: 'Non-performing loan (NPL)', cat: 'concept', topic: 'commercial-bank', more: [['consumer-finance', 'Tín dụng tiêu dùng']], desc: 'Khoản vay quá hạn lâu hoặc khó thu hồi, thường tính từ quá hạn trên 90 ngày. Nợ xấu cao thì ngân hàng siết cho vay.' },
        { id: 'bubble', label: 'Bong bóng tài sản', vi: 'Asset bubble', cat: 'concept', topic: 'real-estate', desc: 'Giá vượt xa giá trị vì ai cũng tin sẽ bán được giá cao hơn. Khi vỡ, người dùng <b>vốn vay</b> thiệt hại nặng nhất.' }
    ],
    links: [
        // ---- Ngân hàng TW và tạo tiền
        ['central-bank', 'commercial-bank', 'cấp thanh khoản cho', 'credit'],
        ['central-bank', 'bond-market', 'mua giấy tờ có giá (OMO)', 'pay'],
        ['central-bank', 'forex', 'can thiệp để ổn định', 'affects'],
        ['central-bank', 'gold', 'dự trữ', 'capital'],
        ['central-bank', 'government', 'phối hợp chính sách', 'rel'],
        ['central-bank', 'policy-rate', 'đặt mức điều hành', 'affects'],
        ['central-bank', 'reserve', 'quy định tỷ lệ', 'affects'],
        ['central-bank', 'qe', 'thực hiện', 'affects'],
        ['qe', 'bond-market', 'bơm tiền mua', 'pay'],
        ['qe', 'money-supply', 'làm tăng', 'affects'],
        ['reserve', 'multiplier', 'giới hạn', 'affects'],
        ['multiplier', 'money-supply', 'khuếch đại', 'affects'],
        ['commercial-bank', 'multiplier', 'cho vay tạo ra', 'affects'],
        ['money-supply', 'inflation', 'tăng quá nhanh gây', 'affects'],

        // ---- Ngân hàng thương mại
        ['commercial-bank', 'business', 'cho vay sản xuất', 'credit'],
        ['commercial-bank', 'individual', 'cho vay ↔ gửi tiết kiệm, trả nợ', 'flow'],
        ['commercial-bank', 'real-estate', 'cho vay thế chấp', 'credit'],
        ['commercial-bank', 'consumer-finance', 'cấp vốn cho', 'credit'],
        ['commercial-bank', 'forex', 'mua bán ngoại tệ', 'flow'],
        ['commercial-bank', 'stock-exchange', 'niêm yết, tăng vốn trên', 'rel'],
        ['commercial-bank', 'bad-debt', 'chịu lỗ vì', 'rel'],

        // ---- Chính phủ
        ['government', 'individual', 'lương, trợ cấp ↔ thuế, phí', 'flow'],
        ['government', 'business', 'mua sắm, đầu tư công ↔ thuế, phí', 'flow'],
        ['government', 'labor-market', 'quy định, hỗ trợ', 'affects'],
        ['government', 'pension-fund', 'bảo trợ, hỗ trợ', 'pay'],
        ['government', 'tax', 'thu', 'rel'],
        ['government', 'public-debt', 'bội chi làm tăng', 'affects'],
        ['public-debt', 'bond-market', 'được huy động qua', 'rel'],
        ['public-debt', 'credit-rating', 'quá cao làm giảm', 'affects'],
        ['tax', 'consumption', 'tăng thì làm giảm', 'affects'],

        // ---- Doanh nghiệp, lao động, chuỗi cung ứng
        ['business', 'individual', 'lương, cổ tức ↔ mua hàng', 'flow'],
        ['business', 'foreign', 'nhập khẩu ↔ xuất khẩu', 'flow'],
        ['business', 'labor-market', 'tuyển dụng, trả lương', 'pay'],
        ['business', 'supply-chain', 'trả tiền nguyên liệu, vận chuyển', 'pay'],
        ['business', 'pension-fund', 'đóng BHXH cho nhân viên', 'pay'],
        ['business', 'insurance', 'đóng phí ↔ bồi thường', 'flow'],
        ['business', 'real-estate', 'thuê, mua mặt bằng', 'pay'],
        ['business', 'forex', 'đổi tiền, phòng ngừa tỷ giá', 'flow'],
        ['business', 'commodity', 'mua nguyên liệu', 'pay'],
        ['business', 'dividend', 'chia lợi nhuận thành', 'pay'],
        ['business', 'gdp', 'sản xuất tạo ra', 'affects'],
        ['dividend', 'individual', 'trả cho cổ đông', 'pay'],
        ['labor-market', 'individual', 'mang lại thu nhập', 'pay'],
        ['labor-market', 'pension-fund', 'trích lương đóng vào', 'pay'],
        ['labor-market', 'unemployment', 'thiếu việc làm gây', 'affects'],
        ['labor-market', 'inflation', 'lương tăng nhanh đẩy', 'affects'],
        ['supply-chain', 'labor-market', 'cần nhân lực từ', 'rel'],
        ['supply-chain', 'foreign', 'nhập linh kiện ↔ xuất thành phẩm', 'flow'],
        ['supply-chain', 'commodity', 'mua nguyên liệu thô', 'pay'],
        ['supply-chain', 'inflation', 'đứt gãy làm tăng', 'affects'],
        ['unemployment', 'consumption', 'tăng thì làm giảm', 'affects'],

        // ---- Người dân
        ['individual', 'stock-exchange', 'mua cổ phiếu', 'capital'],
        ['individual', 'investment-fund', 'góp vốn', 'capital'],
        ['individual', 'real-estate', 'mua nhà, đất', 'capital'],
        ['individual', 'gold', 'tích trữ', 'capital'],
        ['individual', 'crypto', 'đầu cơ, nắm giữ', 'capital'],
        ['individual', 'startup', 'góp vốn sớm (angel)', 'capital'],
        ['individual', 'insurance', 'đóng phí ↔ bồi thường', 'flow'],
        ['individual', 'pension-fund', 'đóng góp ↔ lương hưu', 'flow'],
        ['individual', 'commodity', 'mua xăng, nhu yếu phẩm', 'pay'],
        ['individual', 'fintech', 'thanh toán qua', 'pay'],
        ['individual', 'consumption', 'chi tiền cho', 'pay'],
        ['individual', 'saving', 'để dành', 'pay'],
        ['consumption', 'gdp', 'đóng góp vào', 'affects'],
        ['consumption', 'inflation', 'vượt cung thì kéo', 'affects'],
        ['saving', 'commercial-bank', 'gửi vào', 'pay'],
        ['saving', 'compound', 'lớn dần nhờ', 'rel'],
        ['saving', 'consumption', 'đánh đổi với', 'rel'],

        // ---- Tín dụng ngoài ngân hàng, nợ và rủi ro
        ['consumer-finance', 'individual', 'cho vay ↔ trả gốc, lãi, phí', 'flow'],
        ['consumer-finance', 'business', 'trả tiền hàng thay người mua', 'pay'],
        ['consumer-finance', 'bad-debt', 'vay quá sức dẫn tới', 'risk'],
        ['consumer-finance', 'compound', 'trả chậm thì nợ tăng theo', 'rel'],
        ['shadow-banking', 'business', 'cho vay ngoài ngân hàng', 'credit'],
        ['shadow-banking', 'individual', 'cho vay lãi cao', 'credit'],
        ['shadow-banking', 'real-estate', 'cấp vốn đòn bẩy', 'credit'],
        ['shadow-banking', 'bad-debt', 'ít kiểm soát, dễ sinh', 'risk'],
        ['credit-rating', 'business', 'đánh giá khả năng trả nợ', 'risk'],
        ['credit-rating', 'government', 'đánh giá khả năng trả nợ', 'risk'],
        ['credit-rating', 'commercial-bank', 'đánh giá sức khỏe', 'risk'],
        ['credit-rating', 'bond-market', 'quyết định mức lãi trên', 'affects'],
        ['bubble', 'real-estate', 'thường xuất hiện ở', 'risk'],
        ['bubble', 'stock-exchange', 'có thể xuất hiện ở', 'risk'],
        ['bubble', 'bad-debt', 'vỡ thì sinh ra', 'risk'],

        // ---- Thị trường vốn
        ['stock-exchange', 'business', 'huy động vốn cổ phần cho', 'capital'],
        ['stock-exchange', 'startup', 'IPO, thoái vốn', 'capital'],
        ['bond-market', 'government', 'cho vay dài hạn', 'credit'],
        ['bond-market', 'business', 'cho vay dài hạn', 'credit'],
        ['commercial-bank', 'bond-market', 'nắm giữ, bảo lãnh phát hành', 'capital'],
        ['investment-fund', 'stock-exchange', 'giải ngân vào', 'capital'],
        ['investment-fund', 'bond-market', 'giải ngân vào', 'capital'],
        ['investment-fund', 'real-estate', 'đầu tư (REIT, quỹ BĐS)', 'capital'],
        ['investment-fund', 'startup', 'rót vốn PE/VC', 'capital'],
        ['investment-fund', 'diversification', 'giúp dễ', 'rel'],
        ['insurance', 'bond-market', 'đầu tư dự phòng vào', 'capital'],
        ['insurance', 'investment-fund', 'ủy thác một phần vốn', 'capital'],
        ['pension-fund', 'bond-market', 'đầu tư dài hạn vào', 'capital'],
        ['pension-fund', 'stock-exchange', 'đầu tư một phần vào', 'capital'],
        ['diversification', 'gold', 'thường thêm một phần', 'rel'],

        // ---- Lãi suất, lạm phát, tỷ giá
        ['policy-rate', 'commercial-bank', 'quyết định lãi vay, lãi gửi', 'affects'],
        ['policy-rate', 'bond-market', 'tăng thì giá giảm', 'affects'],
        ['policy-rate', 'real-estate', 'tăng thì vay mua khó hơn', 'affects'],
        ['policy-rate', 'stock-exchange', 'tăng thì gây áp lực giảm giá', 'affects'],
        ['policy-rate', 'inflation', 'tăng để kìm', 'affects'],
        ['policy-rate', 'exchange-rate', 'chênh lệch làm thay đổi', 'affects'],
        ['policy-rate', 'gold', 'lãi suất thực thấp thì hỗ trợ', 'affects'],
        ['policy-rate', 'bubble', 'quá thấp quá lâu dễ tạo', 'risk'],
        ['inflation', 'saving', 'bào mòn sức mua của', 'risk'],
        ['commodity', 'inflation', 'giá đầu vào tăng đẩy', 'affects'],
        ['exchange-rate', 'inflation', 'nội tệ yếu làm hàng nhập đắt', 'affects'],
        ['forex', 'exchange-rate', 'hình thành', 'affects'],

        // ---- Quốc tế, vàng, hiện đại
        ['foreign', 'commercial-bank', 'FDI, kiều hối đi qua', 'pay'],
        ['foreign', 'forex', 'đổi tiền qua', 'flow'],
        ['foreign', 'central-bank', 'dòng vốn làm thay đổi dự trữ', 'affects'],
        ['foreign', 'commodity', 'cung cầu toàn cầu chi phối', 'affects'],
        ['foreign', 'gold', 'NHTW các nước mua', 'capital'],
        ['foreign', 'crypto', 'dòng vốn số, stablecoin', 'pay'],
        ['foreign', 'gdp', 'xuất khẩu ròng cộng vào', 'affects'],
        ['gold', 'commodity', 'là một kim loại quý trong', 'rel'],
        ['gold', 'forex', 'thường ngược chiều USD', 'rel'],
        ['commercial-bank', 'gold', 'kinh doanh, lưu ký', 'rel'],
        ['fintech', 'commercial-bank', 'dựa trên tài khoản của', 'rel'],
        ['fintech', 'business', 'chuyển tiền bán hàng cho', 'pay'],
        ['fintech', 'consumer-finance', 'mở rộng (BNPL, vay online)', 'rel'],
        ['fintech', 'crypto', 'cùng nền tảng số', 'rel'],
        ['startup', 'business', 'lớn lên thành', 'rel']
    ]
};
