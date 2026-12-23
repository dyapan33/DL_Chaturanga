// Loads shared Navbar.html and Footer.html fragments and syncs saved Dark/Light theme on standalone pages.
(function InitValexSiteChrome() {
    const Zero = 0;
    const One = 1;
    const HashScrollDelayMs = 55;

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
        let CurrentKey = 'home';
        if (PathName.indexOf('play') >= Zero) {
            CurrentKey = 'play';
        } else if (PathName.indexOf('legal') >= Zero || PathName.indexOf('privacy') >= Zero || PathName.indexOf('terms') >= Zero) {
            CurrentKey = 'legal';
        }
        const Links = NavbarHost.querySelectorAll('[data-nav-page]');
        for (let Idx = Zero; Idx < Links.length; Idx += One) {
            const Link = Links[Idx];
            const RawTarget = String(Link.getAttribute('data-nav-page') || '').toLowerCase();
            let TargetKey = 'home';
            if (RawTarget.indexOf('play') >= Zero) {
                TargetKey = 'play';
            } else if (RawTarget.indexOf('legal') >= Zero) {
                TargetKey = 'legal';
            }
            if (TargetKey === CurrentKey) {
                Link.classList.add('ActiveSiteNav');
                Link.setAttribute('aria-current', 'page');
            }
        }

        // Wires the mobile hamburger toggle button for Navbar.html.
        const ToggleBtn = NavbarHost.querySelector('#SiteNavMenuToggle');
        const NavMenu = NavbarHost.querySelector('#SiteNavLinks');
        if (ToggleBtn && NavMenu) {
            ToggleBtn.addEventListener('click', () => {
                const IsOpen = NavMenu.classList.toggle('SiteNavOpen');
                ToggleBtn.setAttribute('aria-expanded', IsOpen ? 'true' : 'false');
            });
            for (let Idx = Zero; Idx < Links.length; Idx += One) {
                Links[Idx].addEventListener('click', () => {
                    NavMenu.classList.remove('SiteNavOpen');
                    ToggleBtn.setAttribute('aria-expanded', 'false');
                });
            }
        }
    }

    // Generates a GitHub-style lowercase anchor slug from heading text.
    function SlugifyHeading(Text) {
        return String(Text || '')
            .trim()
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-');
    }

    // Renders Markdown into TargetEl, attaches heading IDs, wires TOC links, and scrolls to any URL hash.
    window.ValexRenderMarkdownWithAnchors = function ValexRenderMarkdownWithAnchors(TargetEl, MdText) {
        if (!TargetEl) {
            return;
        }
        if (typeof window.markdownit === 'function') {
            const Md = window.markdownit({ html: true, linkify: true, breaks: true });
            TargetEl.innerHTML = Md.render(MdText);
        } else {
            TargetEl.textContent = MdText;
            return;
        }

        const Headings = TargetEl.querySelectorAll('h1, h2, h3, h4, h5, h6');
        const HeadingMap = {};
        for (let Idx = Zero; Idx < Headings.length; Idx += One) {
            const Heading = Headings[Idx];
            const Slug = SlugifyHeading(Heading.textContent);
            if (Slug) {
                Heading.id = Slug;
                HeadingMap[Slug] = Heading;
            }
        }

        const ScrollToAnchor = (RawHash) => {
            const Clean = decodeURIComponent(String(RawHash || '').replace(/^#/, '')).trim().toLowerCase();
            if (!Clean) {
                return false;
            }
            const Direct = HeadingMap[Clean] || TargetEl.querySelector(`[id="${Clean}"]`);
            if (Direct && typeof Direct.scrollIntoView === 'function') {
                Direct.scrollIntoView({ behavior: 'smooth', block: 'start' });
                return true;
            }
            const Normalized = SlugifyHeading(Clean.replace(/-/g, ' '));
            const Fallback = HeadingMap[Normalized];
            if (Fallback && typeof Fallback.scrollIntoView === 'function') {
                Fallback.scrollIntoView({ behavior: 'smooth', block: 'start' });
                return true;
            }
            return false;
        };

        const TocLinks = TargetEl.querySelectorAll('a[href^="#"]');
        for (let Idx = Zero; Idx < TocLinks.length; Idx += One) {
            const Link = TocLinks[Idx];
            Link.addEventListener('click', (Event) => {
                const Href = Link.getAttribute('href') || '';
                if (ScrollToAnchor(Href)) {
                    Event.preventDefault();
                }
            });
        }

        if (window.location && window.location.hash) {
            setTimeout(() => {
                ScrollToAnchor(window.location.hash);
            }, HashScrollDelayMs);
        }
    };

    window.addEventListener('DOMContentLoaded', () => {
        LoadFragment('SiteNavbar', 'Navbar.html', HighlightActiveNav);
        LoadFragment('SiteFooter', 'Footer.html');
    });
})();
