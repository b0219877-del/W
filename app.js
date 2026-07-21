showLogin();

function showLogin() {

document.getElementById("app").innerHTML = `
<h1>W</h1>

<p>Welcome to W</p>

<button onclick="showHome()">
دخول
</button>
`;

}

function showHome() {

document.getElementById("app").innerHTML = `
<h1>الصفحة الرئيسية</h1>

<p>أول تطبيق لك يعمل بنجاح!</p>

<button onclick="showLogin()">
رجوع
</button>
`;

}
