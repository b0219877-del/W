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

<button onclick="showMovies()">
الأفلام
</button>

<br><br>

<button onclick="showLogin()">
رجوع
</button>
`;

}

function showMovies() {

document.getElementById("app").innerHTML = `
<h1>صفحة الأفلام</h1>

<p>1- The First Movie</p>

<p>2- Coming Soon</p>

<br>

<button onclick="showHome()">
العودة للرئيسية
</button>
`;

}
