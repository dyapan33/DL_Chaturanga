// Loads shared Navbar.html and Footer.html fragments and syncs saved Dark/Light theme on standalone pages.
(function InitValexSiteChrome() {
    // Applies saved light mode immediately to prevent theme flash.
    try {
        const Raw = localStorage.getItem('ValexChessSettings_v1');
        const Parsed = Raw ? JSON.parse(Raw) : null;
        if (Parsed && Parsed.ThemeMode === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
        }
    } catch (Error) {
        // Keeps default dark theme when storage is unavailable.
    }

    // Loads an HTML partial into a target container and refreshes Lucide icons.
    async function LoadFragment(TargetId, FilePath, AfterLoad) {
        const Host = document.getElementById(TargetId);
        if (!Host) {
            return;
        }
        try {
            const Res = await fetch(FilePath);
            if (!Res.ok) {
                return;
            }
            Host.innerHTML = await Res.text();
            if (typeof AfterLoad === 'function') {
                AfterLoad(Host);
            }
            if (typeof window !== 'undefined' && window.lucide && typeof window.lucide.createIcons === 'function') {
                window.lucide.createIcons();
            }
        } catch (Error) {
            // Leaves container empty cleanly when offline or blocked.
        }
    }

    // Highlights the current page link inside Navbar.html.
    function HighlightActiveNav(NavbarHost) {
        const PathName = (window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '';
        let CurrentFile = 'index.html';
        if (PathName.indexOf('play') >= 0) {
            CurrentFile = 'play.html';
        } else if (PathName.indexOf('legal') >= 0 || PathName.indexOf('privacy') >= 0 || PathName.indexOf('terms') >= 0) {
            CurrentFile = 'legal.html';
        }
        const Links = NavbarHost.querySelectorAll('[data-nav-page]');
        for (let Idx = 0; Idx < Links.length; Idx += 1) {
            const Link = Links[Idx];
            const Target = String(Link.getAttribute('data-nav-page') || '').toLowerCase();
            if (Target === CurrentFile && Target !== 'play.html') {
                Link.classList.add('ActiveSiteNav');
            }
        }
    }

    window.addEventListener('DOMContentLoaded', () => {
        LoadFragment('SiteNavbar', 'Navbar.html', HighlightActiveNav);
        LoadFragment('SiteFooter', 'Footer.html');
    });
})();
