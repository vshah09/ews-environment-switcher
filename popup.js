const KEY_ENV = {
    '1': 'us',
    '2': 'ca',
    '3': 'mx',
    '4': 'central',
    '5': 'usa.com18',
    '6': 'canada.com18',
    '7': 'mexico.com18',
    '8': 'central.com18'
};

document.addEventListener('keydown', (e) => {
    const env = KEY_ENV[e.key];
    if (!env) return;
    document.querySelector(`button[data-env="${env}"]`)?.click();
});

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

        // # com 18 use .edataplus.io instead of .ewsionline.com with condition

        let baseDomain = "ewsionline.com";

        // If current URL contains com18, use edataplus.io
        if (env.includes("com18")) {
            baseDomain = "edataplus.io";
        }

        const newUrl =
            `https://${env}.${baseDomain}${path}${search}${hash}`;

        

        chrome.tabs.create({
            url: newUrl
        });
    });
});