(function() {
        const ckState = {
            essential: true,
            analytics: false,
            marketing: false
        };

        const checkCookies = () => {
            const stored = localStorage.getItem('ckPref2046');
            return stored !== null;
        };

        const saveCookies = (prefs) => {
            const val = `${prefs.essential ? '1' : '0'},${prefs.analytics ? '1' : '0'},${prefs.marketing ? '1' : '0'}`;
            localStorage.setItem('ckPref2046', val);
        };

        const showPopup = () => {
            const popup = document.getElementById('cookiePopup');
            if (popup) {
                popup.classList.add('show-v1');
            }
        };

        const hidePopup = () => {
            const popup = document.getElementById('cookiePopup');
            if (popup) {
                popup.classList.remove('show-v1');
                popup.classList.add('hide-v1');
                setTimeout(() => {
                    popup.style.display = 'none';
                }, 400);
            }
        };

        window.acceptCookies = () => {
            const analytics = document.getElementById('ckAnalytics');
            const marketing = document.getElementById('ckMarketing');
            ckState.analytics = analytics ? analytics.checked : false;
            ckState.marketing = marketing ? marketing.checked : false;
            saveCookies(ckState);
            hidePopup();
        };

        window.declineCookies = () => {
            ckState.analytics = false;
            ckState.marketing = false;
            saveCookies(ckState);
            hidePopup();
        };

        document.addEventListener('DOMContentLoaded', () => {
            if (!checkCookies()) {
                showPopup();
            }
        });
    })();