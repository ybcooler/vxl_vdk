const names = ['Tất cả 6 chương', 'Kiến trúc & bộ nhớ', 'GPIO, ADC, PWM & Timer', 'UART, SPI & I²C', 'FSM & Software Timer', 'Scheduler O(N) & O(1)', 'Ứng dụng Scheduler'],
    sources = {
        '': 'Mọi nguồn',
        P: 'PDF cuối kỳ',
        D: 'Đề 01 ban đầu',
        C: 'Đề cương cuối kỳ',
        G: 'Đề giữa kỳ',
        F: 'Bài tập FSM',
        L: 'LED & nút nhấn',
        S: 'Bài tập Scheduler'
    },
    $ = id => document.getElementById(id),
    esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'),
    B = $('body'),
    key = 'co3009-v3';
let ans = {},
    pos = 0,
    mode = 0,
    topic = 1,
    pg = 1,
    list = bank.slice(),
    review = false;
try {
    ans = JSON.parse(localStorage.getItem(key) || '{}')
} catch {}

// Lưu câu trả lời trên trình duyệt.
function save() {
    try {
        localStorage.setItem(key, JSON.stringify(ans));
        $('save').textContent = 'Tiến độ được lưu trên trình duyệt này.'
    } catch {
        $('save').textContent = 'Trình duyệt đang chặn lưu tiến độ. Kết quả chỉ có trong phiên này.'
    }
}
save()
$('ch').innerHTML = names.map((n, i) => '<option value="' + i + '">' + (i ? i + '. ' : '') + n + '</option>').join('')
$('src').innerHTML = Object.entries(sources).map(([k, v]) => '<option value="' + k + '">' + v + ' (' + bank.filter(q => q.id.startsWith(k)).length + ')</option>').join('')

// Lọc theo chương, nguồn và từ khóa.
function selectSet() {
    let f = $('find').value.trim().toLowerCase()
    list = bank.filter(q => (!+$('ch').value || q.h == $('ch').value) && q.id.startsWith($('src').value) && (/^[pcgfls]\d+$/.test(f) ? q.id.toLowerCase() == f : q.q.toLowerCase().includes(f) || q.id.toLowerCase().includes(f)))
    review = false;
    pos = 0;
    mode = 0;
    draw()
}
$('ch').onchange = $('src').onchange = $('find').oninput = selectSet

function tab(i) {
    mode = i;
    draw();
    window.scrollTo(0, 0)
}

// Cập nhật giao diện và thống kê theo bộ đang chọn.
function draw() {
    $('nav').innerHTML = ['Luyện tập', 'Kiến thức cốt lõi', 'Kết quả', 'Tài liệu gốc'].map((s, i) => '<button class="' + (i === mode ? 'active' : '') + '" onclick="tab(' + i + ')">' + s + '</button>').join('')
    $('filters').className = mode === 0 ? 'row' : 'hide'
    if (mode === 1) return theory()
    if (mode === 3) return pdf()
    if (!list.length) {
        B.innerHTML = '<article class="space">Không có câu phù hợp. <button onclick="showAll()">Xem toàn bộ</button></article>';
        return
    }
    let n = list.filter(q => q.id in ans).length,
        g = list.filter(q => ans[q.id] === q.c).length,
        w = n - g,
        q = list[pos],
        a = ans[q.id],
        locked = a !== undefined
    let stats = '<div class="row spread"><b>' + n + '/' + list.length + ' đã làm</b><b>' + (10 * g / list.length).toFixed(1) + '/10</b></div><progress max="' + list.length + '" value="' + n + '"></progress><p class="muted">Đúng ' + g + '　·　Sai ' + w + '　·　Còn ' + (list.length - n) + '</p>'
    let controls = '<div class="row space">' + (w ? '<button class="primary" onclick="retry()">Làm lại ' + w + ' câu sai</button>' : '') + (n < list.length ? '<button onclick="jump(list.findIndex(q=>!(q.id in ans)))">Câu chưa làm</button>' : '') + '<button onclick="resetSet()">Làm lại bộ này</button>' + (review ? '<button onclick="selectSet()">Về bộ ban đầu</button>' : '') + '</div>'
    if (mode === 2) {
        B.innerHTML = '<article><h2>Kết quả bộ đang chọn</h2>' + stats + '<small>Điểm = 10 × số đúng / tổng số câu trong bộ.</small>' + controls + names.slice(1).map((name, i) => {
            let r = list.filter(q => q.h === i + 1);
            return r.length ? '<details open><summary>' + name + ' · ' + r.filter(q => ans[q.id] === q.c).length + '/' + r.length + ' đúng</summary>' + r.filter(q => q.id in ans && ans[q.id] !== q.c).map(q => '<p><button onclick="jump(' + list.indexOf(q) + ')">' + q.id + ' · Xem lại</button> ' + esc(q.q.slice(0, 100)) + '</p>').join('') + '</details>' : ''
        }).join('') + '</article>';
        return
    }
    B.innerHTML = '<div class="cols"><article><div class="row spread"><span class="chip">' + names[q.h] + '</span><small>' + (review ? 'Ôn câu sai · ' : '') + (pos + 1) + ' / ' + list.length + '</small></div><p class="muted">' + sources[q.id[0]] + ' · ' + q.id + (q.p ? ' · Trang ' + q.p : '') + '</p>' + (q.id[0] === 'S' ? '<small>Đơn vị tick. Giảm Delay trước, xét hạn sau. Sau k tick tính cả Dispatch. Cùng hạn dùng FIFO trừ khi đề nêu khác.</small>' : '') + '<h2>' + esc(q.q) + '</h2>' + (q.img ? '<img alt="Sơ đồ FSM" src="' + q.img + '">' : '') + q.a.map((v, i) => '<button ' + (locked ? 'disabled' : '') + ' class="choice ' + (locked ? (i === q.c ? 'good' : i === a ? 'bad' : '') : '') + '" onclick="pick(' + i + ')"><b>' + 'ABCD' [i] + '</b><span>' + esc(v) + (locked && i === q.c ? ' ✓' : locked && i === a ? ' ✗' : '') + '</span></button>').join('') + (locked ? '<div role="status" class="ex ' + (a === q.c ? 'good' : 'bad') + '"><b>' + (a === q.c ? 'Chính xác' : 'Chưa đúng') + ' · Đáp án ' + 'ABCD' [q.c] + '</b><p>' + esc(q.e) + '</p>' + (q.p ? '<button onclick="pg=' + q.p + ';tab(3)">Đối chiếu trang ' + q.p + '</button>' : '') + '</div>' : '') + '<div class="row spread space"><button ' + (!pos ? 'disabled' : '') + ' onclick="jump(pos-1)">← Trước</button><button onclick="topic=' + q.h + ';tab(1)">Ôn lý thuyết</button><button class="primary" onclick="pos+1<list.length?jump(pos+1):tab(2)">' + (pos + 1 < list.length ? 'Câu tiếp →' : 'Kết quả') + '</button></div></article><aside>' + stats + '<div class="grid">' + list.map((v, i) => '<button title="' + v.id + '" class="' + (i === pos ? 'here ' : '') + (v.id in ans ? (ans[v.id] === v.c ? 'good' : 'bad') : '') + '" onclick="jump(' + i + ')">' + v.id + '</button>').join('') + '</div>' + controls + '<p class="muted">Chọn mã câu để chuyển nhanh. Phím A–D chọn đáp án, ← → chuyển câu.</p></aside></div>'
    let el = document.querySelector('.here');
    el.parentNode.scrollTop = el.offsetTop - el.parentNode.offsetTop - 80
}

function showAll() {
    $('ch').value = 0;
    $('src').value = $('find').value = '';
    selectSet()
}

function jump(i) {
    if (i < 0 || i >= list.length) return;
    pos = i;
    tab(0)
}

// Ghi nhận lựa chọn đầu tiên của câu hiện tại.
function pick(i) {
    let q = list[pos];
    if (!q || q.id in ans) return;
    ans[q.id] = i;
    save();
    draw()
}

function retry() {
    list = list.filter(q => q.id in ans && ans[q.id] !== q.c);
    review = true;
    clearSet()
}

function clearSet() {
    list.forEach(q => delete ans[q.id]);
    save();
    jump(0)
}

function resetSet() {
    if (confirm('Xóa kết quả của ' + list.length + ' câu đang chọn để làm lại?')) clearSet()
}

// Hiển thị nội dung từ data/theory.js.
function theory() {
    B.innerHTML = '<div class="tabs">' + names.slice(1).map((n, i) => '<button class="' + (topic === i + 1 ? 'primary' : '') + '" onclick="topic=' + (i + 1) + ';theory()">' + (i + 1) + '. ' + n + '</button>').join('') + '</div><article><div class="row spread"><h2>' + names[topic] + '</h2><div class="row"><button onclick="tab(0)">Về câu đang làm</button><button class="primary" onclick="practice()">Luyện chương này</button></div></div>' + notes[topic - 1].map(txt => {
        let [h, ...lines] = txt.split('\n');
        return '<details open><summary>' + esc(h) + '</summary>' + lines.map(l => {
            let t = l[0],
                v = esc(l.slice(1)).replaceAll('\\n', '<br>');
            return t === '#' ? '<h3>' + v + '</h3>' : t === ':' ? '<pre>' + v + '</pre>' : t === '=' ? '<p class="formula">' + v + '</p>' : '<p>' + esc(l) + '</p>'
        }).join('') + '</details>'
    }).join('') + '<button class="primary" onclick="practice()">Luyện chương này →</button></article>'
}

function practice() {
    $('ch').value = topic;
    $('src').value = $('find').value = '';
    selectSet();
    scrollTo(0, 0)
}

// Nạp từng trang ảnh theo yêu cầu.
function pdf() {
    B.innerHTML = '<article><div class="row"><button onclick="tab(0)">← Luyện tập</button><button ' + (pg === 1 ? 'disabled' : '') + ' onclick="pg--;pdf()">Trước</button><select aria-label="Trang tài liệu" onchange="pg=+this.value;pdf()">' + pics.map((_, i) => '<option ' + (pg === i + 1 ? 'selected' : '') + ' value="' + (i + 1) + '">Trang ' + (i + 1) + ' / 41</option>').join('') + '</select><button ' + (pg === 41 ? 'disabled' : '') + ' onclick="pg++;pdf()">Sau</button></div><img alt="Trang tài liệu gốc" src="' + pics[pg - 1] + '"></article>'
}
document.addEventListener('keydown', e => {
    if (mode || e.altKey || e.metaKey || e.ctrlKey || ['INPUT', 'SELECT'].includes(e.target.tagName)) return;
    let i = ['a', 'b', 'c', 'd'].indexOf(e.key.toLowerCase());
    if (i >= 0) pick(i);
    if (e.key === 'ArrowRight') jump(pos + 1);
    if (e.key === 'ArrowLeft') jump(pos - 1)
})
draw()
