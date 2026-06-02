document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", async () => {

        const env = btn.dataset.env;

        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        const url = new URL(tab.url);

        const path = url.pathname;
        const search = url.search;
        const hash = url.hash;

        const newUrl =
            `https://${env}.ewsionline.com${path}${search}${hash}`;

        chrome.tabs.create({
            url: newUrl
        });
    });
});