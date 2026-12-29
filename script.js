const header = document.getElementById("custom-header");

if (header) {
    header.innerHTML = `
        <nav class="custom-nav">
            <a href="/">ホーム</a>
            <a href="/archive">記事一覧</a>
            <a href="/about">プロフィール</a>
        </nav>
    `;
}