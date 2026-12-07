
const loginForm = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const showPassword = document.getElementById("showPassword");

// 1. Hiển thị / ẩn mật khẩu
showPassword.addEventListener("change", function () {
    password.type = showPassword.checked ? "text" : "password";
});

// 2. Đăng nhập
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const user = username.value.trim();
    const pass = password.value;

    if (user === "" || pass === "") {
        alert("Vui lòng nhập đầy đủ tài khoản và mật khẩu!");
        return;
    }

    const account = "admin";
    const passwordCorrect = "123";

    if (user === account && pass === passwordCorrect) {

        localStorage.setItem("isLoggedIn", "true");

        alert("Đăng nhập thành công!");

        window.location.href = "index.html";

    } else {
        alert("Tên tài khoản hoặc mật khẩu không chính xác!");
    }
});
