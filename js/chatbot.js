// Chatbot tu van cho Shop Nhac Cu Nhat Thai
// Chen vao trang bang: <script src="products.js"></script> roi <script src="chatbot.js"></script>
// Bot tra loi dua tren du lieu trong products.js, khong can server hay API key

(function () {
    // ===== CSS =====
    var css = `
    #cb-btn {
        position: fixed; right: 20px; bottom: 20px; z-index: 9999;
        width: 60px; height: 60px; border-radius: 50%; border: none;
        background-color: #0b8a4f; color: white; font-size: 28px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3); cursor: pointer; transition: 0.3s;
    }
    #cb-btn:hover { background-color: #08683b; transform: scale(1.08); }

    #cb-box {
        position: fixed; right: 20px; bottom: 90px; z-index: 9999;
        width: 340px; max-width: calc(100vw - 40px); height: 480px; max-height: 70vh;
        background: white; border-radius: 14px; overflow: hidden;
        box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        display: none; flex-direction: column;
    }
    #cb-box.open { display: flex; }

    #cb-head {
        background-color: #0b8a4f; color: white; padding: 12px 14px;
        display: flex; align-items: center; justify-content: space-between;
        border-bottom: 4px solid #f7c948;
    }
    #cb-head b { font-size: 15px; }
    #cb-head small { display: block; font-size: 12px; opacity: 0.85; }
    #cb-close { background: none; border: none; color: white; font-size: 22px; cursor: pointer; }

    #cb-msgs { flex: 1; overflow-y: auto; padding: 12px; background-color: #f4f7f5; }
    .cb-row { margin-bottom: 10px; display: flex; }
    .cb-row.user { justify-content: flex-end; }
    .cb-msg {
        max-width: 85%; padding: 8px 12px; border-radius: 12px;
        font-size: 14px; line-height: 1.4; word-wrap: break-word;
    }
    .cb-row.bot .cb-msg { background-color: white; border: 1px solid #ddd; }
    .cb-row.user .cb-msg { background-color: #0b8a4f; color: white; }

    .cb-sp {
        display: flex; gap: 8px; align-items: center; background: white;
        border: 1px solid #ddd; border-radius: 10px; padding: 6px; margin-top: 6px;
        text-decoration: none; color: #222; transition: 0.3s;
    }
    .cb-sp:hover { border-color: #0b8a4f; transform: translateY(-2px); color: #222; }
    .cb-sp img { width: 48px; height: 48px; object-fit: contain; background: #eef7f2; border-radius: 6px; }
    .cb-sp b { display: block; font-size: 13px; }
    .cb-sp span { font-size: 13px; color: #0b8a4f; font-weight: bold; }

    #cb-quick { padding: 6px 10px; display: flex; gap: 6px; flex-wrap: wrap; background: #f4f7f5; }
    #cb-quick button {
        border: 1px solid #0b8a4f; background: white; color: #08683b;
        border-radius: 16px; padding: 3px 10px; font-size: 12px; cursor: pointer; transition: 0.3s;
    }
    #cb-quick button:hover { background-color: #f7c948; border-color: #e5b52e; color: #222; }

    #cb-form { display: flex; border-top: 1px solid #ddd; }
    #cb-input { flex: 1; border: none; padding: 12px; font-size: 14px; outline: none; }
    #cb-send {
        border: none; background-color: #f7c948; padding: 0 16px;
        font-weight: bold; cursor: pointer; transition: 0.3s;
    }
    #cb-send:hover { background-color: #e5b52e; }
    `;
    var style = document.createElement("style");
    style.innerHTML = css;
    document.head.appendChild(style);

    // ===== HTML =====
    var wrap = document.createElement("div");
    wrap.innerHTML = `
        <button id="cb-btn" title="Chat với shop"><i class="bi bi-chat-dots-fill"></i></button>
        <div id="cb-box">
            <div id="cb-head">
                <div><b>Trợ lý Nhất Thái</b><small>Tư vấn nhạc cụ 24/7</small></div>
                <button id="cb-close">&times;</button>
            </div>
            <div id="cb-msgs"></div>
            <div id="cb-quick"></div>
            <form id="cb-form">
                <input id="cb-input" type="text" placeholder="Nhập câu hỏi..." autocomplete="off">
                <button id="cb-send" type="submit">Gửi</button>
            </form>
        </div>
    `;
    document.body.appendChild(wrap);

    var btn = document.getElementById("cb-btn");
    var box = document.getElementById("cb-box");
    var msgs = document.getElementById("cb-msgs");
    var input = document.getElementById("cb-input");
    var quick = document.getElementById("cb-quick");

    // ===== ham phu =====
    // bo dau tieng viet de nguoi dung go khong dau van hieu
    function boDau(str) {
        return String(str).toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d");
    }

    function tien(n) {
        return Number(n).toLocaleString("vi-VN") + "₫";
    }

    function themTin(text, who) {
        var row = document.createElement("div");
        row.className = "cb-row " + who;
        var m = document.createElement("div");
        m.className = "cb-msg";
        m.innerHTML = text;
        row.appendChild(m);
        msgs.appendChild(row);
        msgs.scrollTop = msgs.scrollHeight;
        return m;
    }

    // tao the san pham nho trong khung chat
    function theSP(list) {
        var kq = "";
        for (var i = 0; i < list.length; i++) {
            var p = list[i];
            kq += '<a class="cb-sp" href="detail.html?id=' + p.id + '">' +
                '<img src="image/' + p.img + '" alt="">' +
                '<div><b>' + p.name + '</b><span>' + tien(p.price) + '</span></div></a>';
        }
        return kq;
    }

    // ===== tim san pham =====
    var loai = [
        { key: "gtbass", ten: "Guitar Bass", tu: ["bass"] },
        { key: "piano", ten: "Piano điện", tu: ["piano", "keyboard", "organ"] },
        { key: "trong", ten: "Trống", tu: ["trong", "drum"] },
        { key: "dj", ten: "DJ Producer", tu: ["dj", "controller", "mixer", "producer"] },
        { key: "gt", ten: "Guitar điện", tu: ["guitar", "ghita", "dan ghi ta", "acoustic"] }
    ];

    function timLoai(q) {
        // "trong" cung la tu thuong (trong tam gia...) nen bo may cum nay truoc
        q = q.replace(/trong (tam|khoang|so|shop|cua|vong|luc|nhung|do|kho)/g, "");
        for (var i = 0; i < loai.length; i++) {
            for (var j = 0; j < loai[i].tu.length; j++) {
                if (q.indexOf(loai[i].tu[j]) != -1) return loai[i];
            }
        }
        return null;
    }

    // lay so tien tu cau hoi, vd "duoi 10 trieu" -> 10000000
    function timGia(q) {
        var m = q.match(/(\d+(?:[.,]\d+)?)\s*(tr|trieu|m|k|nghin)?/);
        if (!m) return null;
        var so = parseFloat(m[1].replace(",", "."));
        var dv = m[2];
        if (dv == "tr" || dv == "trieu" || dv == "m") return so * 1000000;
        if (dv == "k" || dv == "nghin") return so * 1000;
        if (so < 1000) return so * 1000000; // go "duoi 10" thi hieu la 10 trieu
        return so;
    }

    // cac tu hay gap, bo ra khi tim ten san pham
    var tuThua = ["guitar", "bass", "piano", "dien", "trong", "gia", "bao", "nhieu", "shop",
        "san", "pham", "muon", "mua", "cho", "toi", "ban", "khong", "nao", "nhung", "nhac",
        "cu", "tu", "van", "duoi", "tren", "trieu", "con", "hang", "cua", "the", "nao", "nay"];

    function timTheoTen(q, ds) {
        var tu = q.split(/[^a-z0-9]+/);
        var kq = [];
        for (var i = 0; i < ds.length; i++) {
            var ten = boDau(ds[i].name);
            var tenTu = ten.split(/[^a-z0-9]+/);
            var diem = 0;
            for (var j = 0; j < tu.length; j++) {
                if (tuThua.indexOf(tu[j]) != -1) continue;
                // khop nguyen tu, hoac tu tu 4 ky tu tro len nam trong ten
                if (tenTu.indexOf(tu[j]) != -1 || (tu[j].length >= 4 && ten.indexOf(tu[j]) != -1)) diem++;
            }
            if (diem > 0) kq.push({ sp: ds[i], diem: diem });
        }
        kq.sort(function (a, b) { return b.diem - a.diem; });
        return kq.map(function (x) { return x.sp; });
    }

    function lay(ds, n) {
        return ds.slice(0, n);
    }

    // ===== tra loi =====
    function traLoi(cauHoi) {
        var q = boDau(cauHoi).trim();

        if (/^(hi|hello|alo|xin chao|chao|hey)/.test(q)) {
            return "Chào bạn! Mình có thể giúp bạn chọn guitar, bass, piano, trống hay thiết bị DJ. Bạn đang quan tâm loại nào?";
        }
        if (q.indexOf("cam on") != -1 || q.indexOf("thanks") != -1) {
            return "Không có gì ạ! Cần thêm gì bạn cứ hỏi mình nhé.";
        }

        // thong tin shop
        if (/(dia chi|o dau|showroom|cua hang)/.test(q)) {
            return "Showroom ở Số 123 Đường ABC, Quận 1, TP. Hồ Chí Minh. Bạn ghé thử đàn trực tiếp được nhé.";
        }
        if (/(gio mo|mo cua|may gio|dong cua)/.test(q)) {
            return "Shop mở cửa từ Thứ 2 đến Chủ nhật, 08:30 – 21:00.";
        }
        if (/(lien he|hotline|sdt|so dien thoai|zalo|email|goi dien)/.test(q)) {
            return "Hotline: 0123 456 789<br>Zalo: 0987 654 321<br>Email: cskh@nhaccunhatthai.vn<br>" +
                '<a href="contact.html">Xem trang Liên hệ</a>';
        }
        if (/(bao hanh|doi tra|hoan tien|giao hang|ship|van chuyen|thanh toan|tra gop)/.test(q)) {
            return 'Về bảo hành, đổi trả, giao hàng và thanh toán, bạn xem mục <a href="new.html">Tin tức</a> của shop hoặc gọi hotline 0123 456 789 để được báo chính xác nhé. Email bảo hành: baohanh@nhaccunhatthai.vn.';
        }
        if (/(gio hang|dat hang|cach mua|mua nhu the nao)/.test(q)) {
            return 'Bạn bấm nút "Mua ngay" ở sản phẩm, rồi vào <a href="cart.html">Giỏ hàng</a> để chỉnh số lượng và đặt hàng nhé.';
        }

        // khuyen mai, ban chay, hot
        if (/(khuyen mai|giam gia|sale)/.test(q)) {
            var ds = products.filter(function (p) { return p.special == "sell"; });
            return "Một vài sản phẩm đang khuyến mãi:" + theSP(lay(ds, 4)) +
                '<div class="mt-2"><a href="index.html#sell">Xem tất cả khuyến mãi</a></div>';
        }
        if (/(ban chay|nhieu nguoi mua)/.test(q)) {
            var ds2 = products.filter(function (p) { return p.special == "best-selling"; });
            return "Các sản phẩm bán chạy:" + theSP(lay(ds2, 4));
        }
        if (/(\bhot\b|noi bat)/.test(q)) {
            var ds3 = products.filter(function (p) { return p.special == "product-hot"; });
            return "Các sản phẩm đang hot:" + theSP(lay(ds3, 4));
        }

        // tim san pham theo loai / gia / ten
        var l = timLoai(q);
        var ds4 = products.slice();
        if (l) {
            ds4 = products.filter(function (p) { return p.category == l.key; });
        }

        var theoTen = timTheoTen(q, ds4);
        if (theoTen.length > 0 && theoTen.length < ds4.length) {
            return "Mình tìm được:" + theSP(lay(theoTen, 3));
        }

        var gia = /\d/.test(q) ? timGia(q) : null;
        if (gia) {
            var tren = q.indexOf("tren") != -1 || q.indexOf("tu ") != -1;
            var loc = ds4.filter(function (p) { return tren ? p.price >= gia : p.price <= gia; });
            loc.sort(function (a, b) { return tren ? a.price - b.price : b.price - a.price; });
            if (loc.length == 0) {
                return "Mình chưa thấy sản phẩm nào " + (tren ? "từ " : "dưới ") + tien(gia) + (l ? " trong mục " + l.ten : "") + ". Bạn thử mức giá khác nhé.";
            }
            return (tren ? "Sản phẩm từ " : "Sản phẩm trong tầm ") + tien(gia) + (l ? " (" + l.ten + ")" : "") + ":" + theSP(lay(loc, 4));
        }

        if (/(re nhat|gia re|tiet kiem|moi hoc|nguoi moi|bat dau)/.test(q)) {
            var re = ds4.slice().sort(function (a, b) { return a.price - b.price; });
            return "Gợi ý các món giá mềm" + (l ? " trong mục " + l.ten : "") + ", hợp cho người mới:" + theSP(lay(re, 3));
        }
        if (/(dat nhat|cao cap|chuyen nghiep)/.test(q)) {
            var dat = ds4.slice().sort(function (a, b) { return b.price - a.price; });
            return "Các dòng cao cấp" + (l ? " trong mục " + l.ten : "") + ":" + theSP(lay(dat, 3));
        }

        if (l) {
            return l.ten + " bên mình có " + ds4.length + " sản phẩm, ví dụ:" + theSP(lay(ds4, 3)) +
                '<div class="mt-2">Bạn cho mình biết ngân sách (vd "dưới 20 triệu") để mình lọc giúp nhé.</div>';
        }

        return "Mình chưa hiểu câu này lắm 😅 Bạn thử hỏi về loại đàn (guitar, bass, piano, trống, DJ), mức giá, khuyến mãi, hoặc địa chỉ shop nhé. Cần gấp thì gọi hotline 0123 456 789.";
    }

    // ===== gui tin =====
    function guiTin(text) {
        if (text.trim() == "") return;
        themTin(text.replace(/</g, "&lt;"), "user");
        input.value = "";

        // doi chut cho giong dang go
        var dang = themTin("...", "bot");
        setTimeout(function () {
            dang.innerHTML = traLoi(text);
            msgs.scrollTop = msgs.scrollHeight;
        }, 500);
    }

    document.getElementById("cb-form").addEventListener("submit", function (e) {
        e.preventDefault();
        guiTin(input.value);
    });

    // cac nut goi y nhanh
    var goiY = ["Khuyến mãi", "Bán chạy", "Guitar điện", "Piano dưới 15 triệu", "Địa chỉ shop"];
    for (var i = 0; i < goiY.length; i++) {
        var b = document.createElement("button");
        b.type = "button";
        b.innerText = goiY[i];
        b.onclick = function () { guiTin(this.innerText); };
        quick.appendChild(b);
    }

    // mo / dong
    var daChao = false;
    btn.onclick = function () {
        box.classList.toggle("open");
        if (box.classList.contains("open") && daChao == false) {
            themTin("Xin chào! Mình là trợ lý của Shop Nhạc Cụ Nhất Thái. Bạn cần tìm đàn gì ạ?", "bot");
            daChao = true;
        }
        if (box.classList.contains("open")) input.focus();
    };
    document.getElementById("cb-close").onclick = function () {
        box.classList.remove("open");
    };
})();
