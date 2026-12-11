
document.addEventListener("DOMContentLoaded", () => {

    // ページ読み込み時の処理
    console.log("SLAIK PORTFOLIO");

    // ナビゲーションのスムーズスクロール
    const links = document.querySelectorAll('nav a');

    links.forEach(link => {
        link.addEventListener("click", event => {
            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

});
