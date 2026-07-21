const app = document.getElementById("app");

app.innerHTML = `
<div style="
background:black;
min-height:100vh;
color:white;
padding:20px;
font-family:Arial;
">

<h1 style="
font-size:60px;
color:#E50914;
margin:0;
">
W
</h1>

<h2>Welcome to W</h2>

<p style="color:gray;">
Unlimited Movies & Series
</p>

<button onclick="showMovie()" style="
padding:15px;
border:none;
border-radius:10px;
background:#E50914;
color:white;
font-size:18px;
margin-top:20px;
">
اضغط هنا
</button>

<div id="movie"></div>

</div>
`;

function showMovie() {
    document.getElementById("movie").innerHTML = `
    <div style="
    margin-top:20px;
    background:#111;
    padding:15px;
    border-radius:15px;
    ">
        <img
        src="https://picsum.photos/350/180"
        style="
        width:100%;
        border-radius:10px;
        ">

        <h3>The First Movie</h3>

        <p>Coming Soon...</p>
    </div>
    `;
}
