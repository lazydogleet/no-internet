const popup = document.getElementById('noInternetPopup');
const body = document.body;

// Check real internet connection
async function checkInternet() {
    try {
        // Try to fetch a tiny resource from reliable sources
        const controllers = [
            new AbortController(),
            new AbortController()
        ];
        
		//Timeout for fetching data just to check for !nternet access
        const timeout1 = setTimeout(() => controllers[0].abort(), 3000);
        const timeout2 = setTimeout(() => controllers[1].abort(), 3000);
        
        // Try multiple sources for reliability
        const fetchPromise = Promise.any([
            fetch('https://www.google.com/favicon.ico', { 
                mode: 'no-cors', 
                cache: 'no-cache',
                signal: controllers[0].signal 
            }),
            fetch('https://www.cloudflare.com/favicon.ico', { 
                mode: 'no-cors', 
                cache: 'no-cache',
                signal: controllers[1].signal 
            })
        ]);
        console.log("fetched");
        await fetchPromise;
        
        clearTimeout(timeout1);
        clearTimeout(timeout2);
        return true;
    } catch {
        return false;
    }
}

// Update popup based on connection
async function updatePopup() {
    const hasInternet = await checkInternet();
    
    if (hasInternet) {
        popup.classList.remove('show');
    } else {
        popup.classList.add('show');
    }
}

// Check connection every 2 seconds
setInterval(updatePopup, 2000);

// Also check when browser detects network changes
window.addEventListener('online', updatePopup);
window.addEventListener('offline', updatePopup);

// Initial check
updatePopup();