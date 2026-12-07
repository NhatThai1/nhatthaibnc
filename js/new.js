const newsArticles = [
  {id:1,title:"Bắt đầu với Guitar điện: Những điều người mới chơi cần biết",category:"gt",categoryName:"Guitar",date:"2026-11-20",dateText:"20/11/2026",read:6,image:"image/gt/gt1.jpg",excerpt:"Từ cách chọn cây đàn đầu tiên đến những phụ kiện cơ bản, cùng tìm hiểu các bước để bắt đầu hành trình guitar điện.",content:[["Chọn cây đàn phù hợp", "Khi mới làm quen với guitar điện, bạn nên ưu tiên một cây đàn có cảm giác cầm thoải mái, cần đàn dễ bấm và khả năng giữ dây ổn định. Không nhất thiết phải chọn mẫu đắt tiền ngay từ đầu; điều quan trọng là cây đàn phù hợp với bàn tay, ngân sách và thể loại nhạc bạn yêu thích."],["Những phụ kiện cần có", "Một bộ phụ kiện cơ bản thường gồm ampli luyện tập, dây đàn dự phòng, pick, dây đeo, máy lên dây và bao đàn. Nếu luyện tập tại nhà, hãy chọn ampli có công suất vừa phải và có cổng tai nghe để thuận tiện hơn."],["Tập luyện từ những bước nhỏ", "Hãy bắt đầu với tư thế cầm đàn, cách lên dây, các hợp âm cơ bản và bài tập ngón. Duy trì thời gian luyện tập đều đặn sẽ giúp bạn tiến bộ bền vững hơn."]]},
  {id:2,title:"Guitar Bass 4 dây và 5 dây: Nên chọn loại nào?",category:"gtbass",categoryName:"Guitar Bass",date:"2026-11-18",dateText:"18/11/2026",read:5,image:"image/gtbass/gtbass2.jpg",excerpt:"Tìm hiểu sự khác biệt về dải âm, cảm giác chơi và mục đích sử dụng giữa bass 4 dây và bass 5 dây.",content:[["Khác biệt về dải âm", "Bass 4 dây thường có các dây E–A–D–G, đáp ứng tốt phần lớn nhu cầu biểu diễn phổ thông. Bass 5 dây bổ sung dây B trầm, mở rộng quãng âm thấp và hữu ích với những bản phối cần âm vực sâu hơn."],["Cảm giác chơi", "Cần đàn bass 5 dây thường rộng hơn và khoảng cách dây có thể khác biệt tùy mẫu. Người mới nên thử trực tiếp để xem kích thước cần đàn có phù hợp với bàn tay hay không."],["Chọn theo nhu cầu", "Nếu bạn chơi pop, rock, funk hoặc mới học bass, đàn 4 dây là lựa chọn đơn giản và linh hoạt. Nếu thường xuyên chơi metal, gospel hoặc cần những nốt trầm sâu, bass 5 dây đáng để cân nhắc."]]},
  {id:3,title:"5 cách bảo quản đàn Guitar để sử dụng lâu bền",category:"gt",categoryName:"Guitar",date:"2026-11-16",dateText:"16/11/2026",read:4,image:"image/gt/gt3.jpg",excerpt:"Một vài thói quen đơn giản giúp bảo vệ lớp sơn, dây đàn và độ ổn định của nhạc cụ.",content:[["Lau đàn sau khi chơi", "Dùng khăn mềm, sạch để lau dây và bề mặt đàn sau mỗi lần sử dụng. Mồ hôi và bụi bẩn tích tụ lâu ngày có thể ảnh hưởng đến dây cũng như lớp hoàn thiện."],["Chú ý nhiệt độ và độ ẩm", "Tránh để đàn dưới ánh nắng trực tiếp, gần nguồn nhiệt hoặc nơi có độ ẩm thay đổi đột ngột. Khi không sử dụng, hãy cất đàn trong bao hoặc hộp phù hợp."],["Kiểm tra định kỳ", "Quan sát tình trạng dây, khóa đàn, jack cắm và các ốc vít. Nếu xuất hiện tiếng rè hoặc cần đàn có dấu hiệu bất thường, hãy nhờ kỹ thuật viên kiểm tra."]]},
  {id:4,title:"Làm quen với hệ thống pickup trên đàn Bass",category:"gtbass",categoryName:"Guitar Bass",date:"2026-11-14",dateText:"14/11/2026",read:5,image:"image/gtbass/gtbass4.jpg",excerpt:"Pickup ảnh hưởng thế nào đến màu sắc âm thanh? Cùng tìm hiểu những kiểu pickup phổ biến trên đàn bass.",content:[["Pickup là gì?", "Pickup là bộ phận thu dao động của dây đàn và chuyển chúng thành tín hiệu điện. Vị trí, cấu tạo và thiết kế pickup góp phần tạo nên đặc trưng âm thanh của nhạc cụ."],["Một số kiểu phổ biến", "Single-coil thường có chất âm rõ và giàu chi tiết. Humbucker có cấu trúc cuộn dây kép, thường cho tín hiệu mạnh và giảm nhiễu tốt hơn. Nhiều mẫu bass kết hợp nhiều pickup để mở rộng lựa chọn âm sắc."],["Thử âm thanh thực tế", "Khi chọn đàn, hãy thử từng vị trí pickup và các mức volume, tone khác nhau. Cảm nhận âm thanh trong ampli hoặc hệ thống bạn thường sử dụng sẽ hữu ích hơn chỉ dựa vào thông số."]]},
  {id:5,title:"Những điều cần biết trước khi mua bộ trống đầu tiên",category:"trong",categoryName:"Trống",date:"2026-11-12",dateText:"12/11/2026",read:6,image:"image/trong/trong1.jpg",excerpt:"Kích thước bộ trống, không gian luyện tập và phụ kiện là những yếu tố nên cân nhắc trước khi mua.",content:[["Xác định không gian", "Bộ trống acoustic cần không gian phù hợp và có âm lượng lớn. Nếu luyện tập trong căn hộ hoặc phòng nhỏ, bạn có thể cân nhắc trống điện để dễ kiểm soát âm lượng."],["Chọn cấu hình phù hợp", "Một bộ trống cơ bản thường có bass drum, snare, tom, floor tom và cymbal. Người mới nên chọn cấu hình dễ lắp đặt, dễ thay thế mặt trống và phụ kiện."],["Đừng quên phụ kiện", "Ghế trống, dùi, pedal, chân cymbal và tai nghe hoặc thiết bị giảm âm đều ảnh hưởng đến trải nghiệm luyện tập."]]},
  {id:6,title:"Piano điện 88 phím: Những tiêu chí nên quan tâm",category:"piano",categoryName:"Piano",date:"2026-11-10",dateText:"10/11/2026",read:5,image:"image/piano/piano1.jpg",excerpt:"Bàn phím, cảm giác phím, pedal và hệ thống loa là các yếu tố quan trọng khi chọn piano điện.",content:[["Cảm giác phím", "Nếu mục tiêu là học piano bài bản, hãy ưu tiên bàn phím 88 phím có cơ chế weighted hoặc hammer action. Cảm giác phím gần với piano cơ giúp quá trình luyện tập thuận lợi hơn."],["Âm thanh và loa", "Hãy thử âm thanh piano ở nhiều mức lực đánh khác nhau. Loa tích hợp phù hợp luyện tập cá nhân, trong khi cổng tai nghe giúp bạn chơi đàn yên tĩnh."],["Tính năng kết nối", "Một số mẫu có USB MIDI, Bluetooth hoặc ứng dụng hỗ trợ học tập. Chọn tính năng dựa trên cách bạn dự định sử dụng đàn, tránh trả thêm cho những tiện ích không cần thiết."]]},
  {id:7,title:"DJ Controller là gì? Thiết bị cơ bản cho người mới",category:"dj",categoryName:"DJ & Producer",date:"2026-11-08",dateText:"08/11/2026",read:5,image:"image/dj/dj1.jpg",excerpt:"Khám phá cách DJ controller hoạt động và những thành phần cơ bản trên một thiết bị điều khiển DJ.",content:[["DJ Controller hoạt động thế nào?", "DJ controller là thiết bị điều khiển phần mềm DJ, cho phép người chơi thao tác với deck, mixer, hiệu ứng và thư viện nhạc thông qua các nút, fader và jog wheel."],["Các bộ phận thường gặp", "Jog wheel hỗ trợ thao tác với bản nhạc; channel fader và crossfader điều chỉnh mức âm; EQ và filter giúp cân bằng hoặc tạo chuyển tiếp giữa các track."],["Bắt đầu học DJ", "Người mới nên làm quen với beatmatching, cue point, phrasing và cách chuyển bài mượt mà. Hãy luyện tập với một thư viện nhạc nhỏ trước khi thử các kỹ thuật phức tạp."]]},
  {id:8,title:"Cách chọn ampli Guitar phù hợp với nhu cầu luyện tập",category:"gt",categoryName:"Guitar",date:"2026-11-06",dateText:"06/11/2026",read:4,image:"image/gt/gt5.jpg",excerpt:"Công suất, kích thước loa và các hiệu ứng tích hợp sẽ quyết định ampli nào phù hợp với bạn.",content:[["Chọn công suất", "Ampli luyện tập tại nhà không nhất thiết phải có công suất lớn. Hãy quan tâm đến khả năng kiểm soát âm lượng ở mức nhỏ và chất lượng âm thanh khi chơi bằng tai nghe."],["Ampli modeling và ampli truyền thống", "Ampli modeling thường tích hợp nhiều mô phỏng ampli và hiệu ứng. Ampli truyền thống có thể đem lại trải nghiệm đơn giản, trực tiếp hơn tùy thiết kế."],["Thử trước khi mua", "Hãy mang theo cây đàn hoặc thử với loại pickup tương tự. Kiểm tra clean tone, mức gain và các nút điều chỉnh để hiểu rõ chất âm."]]},
  {id:9,title:"Cymbal trong bộ trống: Phân biệt Hi-hat, Crash và Ride",category:"trong",categoryName:"Trống",date:"2026-11-04",dateText:"04/11/2026",read:4,image:"image/trong/trong3.jpg",excerpt:"Ba loại cymbal quen thuộc có vai trò khác nhau trong nhịp điệu và cách tạo điểm nhấn.",content:[["Hi-hat", "Hi-hat gồm hai lá cymbal đặt đối diện và điều khiển bằng pedal. Người chơi dùng hi-hat để giữ nhịp, tạo các mẫu tiết tấu đóng hoặc mở."],["Crash", "Crash thường được dùng để tạo điểm nhấn ở đầu đoạn nhạc hoặc những khoảnh khắc chuyển đoạn. Âm thanh thường sáng và bùng nổ."],["Ride", "Ride tạo âm thanh rõ, ngân dài và thường đảm nhiệm việc giữ nhịp ổn định trong nhiều phong cách chơi trống."]]},
  {id:10,title:"5 thói quen giúp việc luyện Piano hiệu quả hơn",category:"piano",categoryName:"Piano",date:"2026-11-02",dateText:"02/11/2026",read:4,image:"image/piano/piano3.jpg",excerpt:"Lập mục tiêu nhỏ, luyện chậm và duy trì lịch tập đều đặn sẽ giúp bạn cải thiện kỹ năng.",content:[["Chia nhỏ mục tiêu", "Thay vì cố chơi hoàn chỉnh một bản nhạc ngay lập tức, hãy chia thành từng câu hoặc từng đoạn ngắn để luyện tập."],["Luyện chậm và chính xác", "Tốc độ chậm giúp bạn kiểm soát ngón tay, nhịp và sắc thái. Chỉ tăng tốc khi đoạn nhạc đã ổn định."],["Ghi lại quá trình", "Thỉnh thoảng ghi âm phần luyện tập để nhận ra lỗi nhịp, độ đều và những chỗ cần cải thiện."]]},
  {id:11,title:"Phòng thu tại nhà cần những thiết bị âm thanh nào?",category:"dj",categoryName:"DJ & Producer",date:"2026-10-30",dateText:"30/10/2026",read:6,image:"image/dj/dj3.jpg",excerpt:"Từ audio interface đến tai nghe kiểm âm, tìm hiểu bộ thiết bị cơ bản để bắt đầu thu âm tại nhà.",content:[["Audio interface", "Audio interface giúp kết nối micro, nhạc cụ và máy tính. Hãy chọn số lượng input phù hợp với nhu cầu thu âm hiện tại."],["Tai nghe và loa kiểm âm", "Tai nghe kiểm âm hữu ích khi thu và chỉnh sửa âm thanh. Loa kiểm âm giúp bạn đánh giá bản phối trong không gian phòng thu."],["Micro và phụ kiện", "Micro, chân micro, pop filter và dây kết nối là những thành phần cần thiết tùy vào việc bạn thu giọng hát hay nhạc cụ."]]},
  {id:12,title:"Cập nhật góc nhạc cụ: Chăm sóc và bảo dưỡng định kỳ",category:"news",categoryName:"Tin tức",date:"2026-10-28",dateText:"28/10/2026",read:3,image:"image/anhbia.jpg",excerpt:"Một góc nhạc cụ gọn gàng và được bảo dưỡng đúng cách giúp bạn sẵn sàng luyện tập mỗi ngày.",content:[["Giữ khu vực đặt đàn sạch sẽ", "Hạn chế bụi bẩn, đồ uống và vật nặng ở gần nhạc cụ. Sắp xếp dây cáp gọn gàng để tránh vướng hoặc kéo đổ thiết bị."],["Kiểm tra trước khi sử dụng", "Quan sát dây đàn, nguồn điện, jack kết nối và chân đỡ trước khi chơi. Với nhạc cụ điện tử, hãy sử dụng nguồn điện đúng thông số."],["Bảo dưỡng phù hợp", "Mỗi loại nhạc cụ có yêu cầu bảo quản khác nhau. Tham khảo hướng dẫn của nhà sản xuất hoặc nhờ kỹ thuật viên khi cần vệ sinh, căn chỉnh chuyên sâu."]]}
];

const pageSize = 6;
let selectedCategory = "all";
let currentPage = 1;
let searchTerm = "";
let sortMode = "newest";
const newsGrid = document.getElementById("newsGrid");
const newsPagination = document.getElementById("newsPagination");
const newsEmpty = document.getElementById("newsEmpty");

function formatCategory(category) {
  return ({gt:"GUITAR",gtbass:"GUITAR BASS",trong:"TRỐNG",piano:"PIANO",dj:"DJ & PRODUCER",news:"TIN TỨC"})[category] || "TIN TỨC";
}
function getFilteredArticles() {
  let result = newsArticles.filter(article => {
    const matchCategory = selectedCategory === "all" || article.category === selectedCategory;
    const haystack = `${article.title} ${article.excerpt} ${article.categoryName}`.toLocaleLowerCase("vi");
    return matchCategory && haystack.includes(searchTerm.toLocaleLowerCase("vi"));
  });
  result.sort((a,b) => {
    if(sortMode === "oldest") return a.date.localeCompare(b.date);
    if(sortMode === "az") return a.title.localeCompare(b.title,"vi");
    return b.date.localeCompare(a.date);
  });
  return result;
}
function renderCards() {
  const filtered = getFilteredArticles();
  const totalPages = Math.ceil(filtered.length / pageSize);
  if(currentPage > totalPages) currentPage = Math.max(1,totalPages);
  const start = (currentPage - 1) * pageSize;
  const pageItems = filtered.slice(start,start + pageSize);
  document.getElementById("resultCount").textContent = `${filtered.length} bài viết`;
  newsGrid.innerHTML = pageItems.map(article => `
    <article class="news-card" tabindex="0" role="button" data-article-id="${article.id}" aria-label="Đọc bài: ${article.title}">
      <div class="news-card-image">
        <img src="${article.image}" alt="${article.title}" loading="lazy" onerror="this.src='image/anhbia.jpg'">
        <span class="news-tag">${formatCategory(article.category)}</span>
      </div>
      <div class="news-card-body">
        <div class="news-card-meta"><span>${article.dateText}</span><span>·</span><span>${article.read} phút đọc</span></div>
        <h3>${article.title}</h3>
        <p>${article.excerpt}</p>
        <div class="news-card-footer"><span>Đọc tiếp</span><span><i class="bi bi-arrow-up-right"></i></span></div>
      </div>
    </article>`).join("");
  newsEmpty.classList.toggle("d-none",filtered.length !== 0);
  newsGrid.classList.toggle("d-none",filtered.length === 0);
  renderPagination(totalPages);
}
function renderPagination(totalPages) {
  if(totalPages <= 1) { newsPagination.innerHTML = ""; return; }
  let buttons = `<button class="news-page-btn" data-page="${currentPage-1}" aria-label="Trang trước" ${currentPage===1?"disabled":""}><i class="bi bi-chevron-left"></i></button>`;
  for(let i=1;i<=totalPages;i++) buttons += `<button class="news-page-btn ${i===currentPage?"active":""}" data-page="${i}" aria-label="Trang ${i}" ${i===currentPage?'aria-current="page"':""}>${i}</button>`;
  buttons += `<button class="news-page-btn" data-page="${currentPage+1}" aria-label="Trang sau" ${currentPage===totalPages?"disabled":""}><i class="bi bi-chevron-right"></i></button>`;
  newsPagination.innerHTML = buttons;
}
function openArticle(id) {
  const article = newsArticles.find(item => item.id === Number(id));
  if(!article) return;
  document.getElementById("modalImage").src = article.image;
  document.getElementById("modalImage").alt = article.title;
  document.getElementById("modalCategory").textContent = formatCategory(article.category);
  document.getElementById("modalMeta").textContent = `${article.categoryName} · ${article.dateText} · ${article.read} phút đọc`;
  document.getElementById("modalTitle").textContent = article.title;
  document.getElementById("modalExcerpt").textContent = article.excerpt;
  document.getElementById("modalContent").innerHTML = article.content.map(([heading,paragraph]) => `<h3>${heading}</h3><p>${paragraph}</p>`).join("");
  const modal = document.getElementById("articleModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
  document.querySelector(".news-modal-close").focus();
}
function closeArticle() {
  const modal = document.getElementById("articleModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
}
document.getElementById("categoryFilters").addEventListener("click",event => {
  const button = event.target.closest("[data-category]");
  if(!button) return;
  selectedCategory = button.dataset.category;
  currentPage = 1;
  document.querySelectorAll(".news-filter").forEach(item => item.classList.toggle("active",item === button));
  renderCards();
});
document.getElementById("newsSearch").addEventListener("input",event => {
  searchTerm = event.target.value.trim();
  currentPage = 1;
  renderCards();
});
document.getElementById("newsSort").addEventListener("change",event => {
  sortMode = event.target.value;
  currentPage = 1;
  renderCards();
});
newsGrid.addEventListener("click",event => {
  const card = event.target.closest("[data-article-id]");
  if(card) openArticle(card.dataset.articleId);
});
newsGrid.addEventListener("keydown",event => {
  if((event.key === "Enter" || event.key === " ") && event.target.matches("[data-article-id]")) {
    event.preventDefault();
    openArticle(event.target.dataset.articleId);
  }
});
newsPagination.addEventListener("click",event => {
  const button = event.target.closest("[data-page]");
  if(!button || button.disabled) return;
  currentPage = Number(button.dataset.page);
  renderCards();
  document.getElementById("all-news").scrollIntoView({behavior:"smooth",block:"start"});
});
document.getElementById("featuredRead").addEventListener("click",() => openArticle(1));
document.querySelectorAll("[data-close-modal]").forEach(button => button.addEventListener("click",closeArticle));
document.addEventListener("keydown",event => { if(event.key === "Escape") closeArticle(); });
document.getElementById("menuToggle").addEventListener("click",() => {
  const nav = document.querySelector(".news-main-nav");
  const isOpen = nav.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded",String(isOpen));
});
const featured = newsArticles[0];
document.getElementById("featuredImage").src = featured.image;
document.getElementById("featuredCategory").textContent = formatCategory(featured.category);
document.getElementById("featuredDate").textContent = `${featured.categoryName} · ${featured.dateText}`;
document.getElementById("featuredTitle").textContent = featured.title;
document.getElementById("featuredExcerpt").textContent = featured.excerpt;
renderCards();
