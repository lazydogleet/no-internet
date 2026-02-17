const popup = document.getElementById('noInternetPopup');

async function checkInternet() {
    try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 3000);

        await Promise.any([
            fetch('https://www.gstatic.com/generate_204', {
                mode: 'no-cors',
                cache: 'no-store',
                signal: controller.signal
            }),
            fetch('https://www.cloudflare.com/cdn-cgi/trace', {
                mode: 'no-cors',
                cache: 'no-store',
                signal: controller.signal
            })
        ]);

        clearTimeout(timeout);
        return true;
    } catch {
        return false;
    }
}

async function updatePopup() {
    const hasInternet = await checkInternet();
    popup.classList.toggle('show', !hasInternet);
}

setInterval(updatePopup, 5000);

window.addEventListener('online', updatePopup);
window.addEventListener('offline', updatePopup);

updatePopup();
