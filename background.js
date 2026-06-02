const COMMAND_ENV = {
    "switch-ca": "ca",
    "switch-us": "us",
    "switch-mx": "mx",
    "switch-central": "central"
};

chrome.commands.onCommand.addListener(async (command) => {
    const env = COMMAND_ENV[command];
    if (!env) return;

    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });
    if (!tab || !tab.url) return;

    const url = new URL(tab.url);
    const newUrl =
        `https://${env}.ewsionline.com${url.pathname}${url.search}${url.hash}`;

    chrome.tabs.create({ url: newUrl });
});
