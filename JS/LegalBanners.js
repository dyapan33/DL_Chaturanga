// Shared Cookie Consent Banner and Privacy Policy / Terms & Conditions Acceptance Banner with change-date detection.
(function InitValexLegalBanners() {
    const MatchGroupIndex = 1;
    const DefaultPolicyDates = Object.freeze({
        CookiePolicy: '23rd December, 2026',
        PrivacyPolicy: '23rd December, 2026',
        TermsAndConditions: '23rd December, 2026'
    });

    // Extracts a clean change-date string from markdown policy text using a regex pattern.
    function ExtractDateFromMarkdown(MdText, Pattern, FallbackDate) {
        const Match = String(MdText || '').match(Pattern);
        if (Match && Match[MatchGroupIndex]) {
            return Match[MatchGroupIndex].replace(/\*/g, '').trim();
        }
        return FallbackDate;
    }

    // Fetches live change dates from Legal/PrivacyPolicy.md and Legal/TermsAndConditions.md.
    async function FetchLivePolicyDates() {
        const Dates = {
            CookiePolicy: DefaultPolicyDates.CookiePolicy,
            PrivacyPolicy: DefaultPolicyDates.PrivacyPolicy,
            TermsAndConditions: DefaultPolicyDates.TermsAndConditions
        };
        if (typeof fetch !== 'function') {
            return Dates;
        }
        try {
            const [PrivacyRes, TermsRes] = await Promise.all([
                fetch('Legal/PrivacyPolicy.md', { cache: 'no-store' }).catch(() => null),
                fetch('Legal/TermsAndConditions.md', { cache: 'no-store' }).catch(() => null)
            ]);
            if (PrivacyRes && PrivacyRes.ok) {
                const PrivacyMd = await PrivacyRes.text();
                Dates.PrivacyPolicy = ExtractDateFromMarkdown(
                    PrivacyMd,
                    /\*{0,3}Last updated\s+([^*\r\n]+)\*{0,3}/i,
                    Dates.PrivacyPolicy
                );
                Dates.CookiePolicy = ExtractDateFromMarkdown(
                    PrivacyMd,
                    /\*{0,3}Cookie Policy Last Updated:\s*([^*\r\n]+)\*{0,3}/i,
                    Dates.CookiePolicy
                );
            }
            if (TermsRes && TermsRes.ok) {
                const TermsMd = await TermsRes.text();
                Dates.TermsAndConditions = ExtractDateFromMarkdown(
                    TermsMd,
                    /\*{0,3}Last updated\s+([^*\r\n]+)\*{0,3}/i,
                    Dates.TermsAndConditions
                );
            }
        } catch (Error) {
            // Falls back cleanly to DefaultPolicyDates when offline.
        }
        return Dates;
    }

    // Locks or unlocks page scrolling while a blocking legal banner is active.
    function SetBannerOpen(BannerEl, IsOpen) {
        if (!BannerEl) {
            return;
        }
        if (IsOpen) {
            BannerEl.classList.remove('Hidden');
            BannerEl.setAttribute('aria-modal', 'true');
            if (document.body) {
                document.body.style.overflow = 'hidden';
            }
        } else {
            BannerEl.classList.add('Hidden');
            BannerEl.removeAttribute('aria-modal');
            if (document.body) {
                document.body.style.overflow = '';
            }
            if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
                window.dispatchEvent(new CustomEvent('ValexBannersCleared'));
            }
        }
    }

    // Renders the Privacy Policy & Terms/AUP acceptance banner after the Cookie banner is resolved.
    function RenderPolicyAcceptanceBanner(BannerEl, LiveDates, AcceptedDates) {
        const PrivacyChanged = Boolean(AcceptedDates.PrivacyPolicy) && AcceptedDates.PrivacyPolicy !== LiveDates.PrivacyPolicy;
        const TermsChanged = Boolean(AcceptedDates.TermsAndConditions) && AcceptedDates.TermsAndConditions !== LiveDates.TermsAndConditions;
        const NeedsPrivacy = AcceptedDates.PrivacyPolicy !== LiveDates.PrivacyPolicy;
        const NeedsTerms = AcceptedDates.TermsAndConditions !== LiveDates.TermsAndConditions;

        if (!NeedsPrivacy && !NeedsTerms) {
            SetBannerOpen(BannerEl, false);
            return;
        }

        BannerEl.innerHTML = '';
        const Card = document.createElement('div');
        Card.className = 'ConsentModalCard';

        const Title = document.createElement('div');
        Title.className = 'ConsentBannerTitle';
        if (PrivacyChanged && TermsChanged) {
            Title.textContent = 'New Privacy Policy and Terms & Conditions / AUP Policy, please accept.';
        } else if (PrivacyChanged) {
            Title.textContent = 'New Privacy Policy, please accept.';
        } else if (TermsChanged) {
            Title.textContent = 'New Terms & Conditions / AUP Policy, please accept.';
        } else {
            Title.textContent = 'Accept Privacy Policy & Terms and Conditions';
        }

        const Text = document.createElement('div');
        Text.className = 'ConsentBannerText';
        Text.textContent = `Please review and accept our Privacy Policy (Updated: ${LiveDates.PrivacyPolicy}) and Terms & Conditions / Acceptable Use & Fair Play Policy (Updated: ${LiveDates.TermsAndConditions}) before continuing to Valex Chess.`;

        const Actions = document.createElement('div');
        Actions.className = 'ConsentBannerActions';

        const AcceptBtn = document.createElement('button');
        AcceptBtn.type = 'button';
        AcceptBtn.className = 'PrimaryButton';
        AcceptBtn.textContent = 'Accept & Continue';
        AcceptBtn.addEventListener('click', () => {
            if (typeof ValexSetAcceptedLegalDates === 'function') {
                ValexSetAcceptedLegalDates({
                    PrivacyPolicy: LiveDates.PrivacyPolicy,
                    TermsAndConditions: LiveDates.TermsAndConditions
                });
            }
            if (typeof ValexSetTermsAccepted === 'function') {
                ValexSetTermsAccepted(true);
            }
            SetBannerOpen(BannerEl, false);
        });

        const PrivLink = document.createElement('a');
        PrivLink.className = 'SecondaryButton';
        PrivLink.href = 'Privacy.html';
        PrivLink.target = '_blank';
        PrivLink.rel = 'noopener noreferrer';
        PrivLink.textContent = 'Privacy Policy';

        const TermsLink = document.createElement('a');
        TermsLink.className = 'SecondaryButton';
        TermsLink.href = 'Terms.html';
        TermsLink.target = '_blank';
        TermsLink.rel = 'noopener noreferrer';
        TermsLink.textContent = 'Terms & Conditions';

        const DrawerLink = document.createElement('a');
        DrawerLink.className = 'SecondaryButton';
        DrawerLink.href = 'Legal.html';
        DrawerLink.target = '_blank';
        DrawerLink.rel = 'noopener noreferrer';
        DrawerLink.textContent = 'Legal Drawer';

        Actions.appendChild(AcceptBtn);
        Actions.appendChild(PrivLink);
        Actions.appendChild(TermsLink);
        Actions.appendChild(DrawerLink);

        Card.appendChild(Title);
        Card.appendChild(Text);
        Card.appendChild(Actions);
        BannerEl.appendChild(Card);
        SetBannerOpen(BannerEl, true);
    }

    // Renders the blocking Cookie / Storage banner, then chains directly into the Policy Acceptance banner.
    function RenderCookieBanner(BannerEl, LiveDates, AcceptedDates) {
        const Choice = typeof ValexGetStorageConsent === 'function' ? ValexGetStorageConsent() : '';
        const HasChoice = Choice === 'accepted' || Choice === 'essential' || Choice === 'rejected';
        const CookieDateChanged = Boolean(AcceptedDates.CookiePolicy) && AcceptedDates.CookiePolicy !== LiveDates.CookiePolicy;
        const NeedsCookieBanner = !HasChoice || CookieDateChanged || AcceptedDates.CookiePolicy !== LiveDates.CookiePolicy;

        if (!NeedsCookieBanner) {
            RenderPolicyAcceptanceBanner(BannerEl, LiveDates, AcceptedDates);
            return;
        }

        BannerEl.innerHTML = '';
        const Card = document.createElement('div');
        Card.className = 'ConsentModalCard';

        const Title = document.createElement('div');
        Title.className = 'ConsentBannerTitle';
        Title.textContent = CookieDateChanged
            ? 'New Cookie Policy, please accept.'
            : 'Choose Your Storage Preferences';

        const Text = document.createElement('div');
        Text.className = 'ConsentBannerText';
        Text.textContent = CookieDateChanged
            ? `Our Cookie and Local Storage Policy was updated (${LiveDates.CookiePolicy}). Please confirm how browser storage may be used on this device.`
            : `Before using Valex Chess, please choose how browser storage is used on this device (Cookie Policy Updated: ${LiveDates.CookiePolicy}). We use localStorage & IndexedDB solely to save your games, Elo, streaks, trophies, lessons, and themes — zero ads and zero tracking cookies.`;

        const WarnNote = document.createElement('div');
        WarnNote.className = 'PrivacyWarningNote';
        WarnNote.textContent = 'Warning: If you choose "Reject All", nothing will be saved when you close or refresh Valex Chess. You can change your choice anytime in Settings.';

        const CompleteCookieStep = (SelectedChoice) => {
            if (typeof ValexSetStorageConsent === 'function') {
                ValexSetStorageConsent(SelectedChoice);
            }
            const UpdatedDates = typeof ValexSetAcceptedLegalDates === 'function'
                ? ValexSetAcceptedLegalDates({ CookiePolicy: LiveDates.CookiePolicy })
                : AcceptedDates;
            RenderPolicyAcceptanceBanner(BannerEl, LiveDates, UpdatedDates);
        };

        const Actions = document.createElement('div');
        Actions.className = 'ConsentBannerActions';

        const AcceptBtn = document.createElement('button');
        AcceptBtn.type = 'button';
        AcceptBtn.className = 'PrimaryButton';
        AcceptBtn.textContent = 'Accept All';
        AcceptBtn.addEventListener('click', () => {
            CompleteCookieStep('accepted');
        });

        const EssentialBtn = document.createElement('button');
        EssentialBtn.type = 'button';
        EssentialBtn.className = 'SecondaryButton';
        EssentialBtn.textContent = 'Essential Only';
        EssentialBtn.addEventListener('click', () => {
            CompleteCookieStep('essential');
        });

        let RejectArmed = false;
        const RejectBtn = document.createElement('button');
        RejectBtn.type = 'button';
        RejectBtn.className = 'DangerButton';
        RejectBtn.textContent = 'Reject All';
        RejectBtn.addEventListener('click', () => {
            if (!RejectArmed) {
                RejectArmed = true;
                WarnNote.textContent = 'Are you sure? Nothing will save — all games, Elo, streaks, trophies, lessons, and themes will be lost when you close or refresh this tab. Click "Confirm Reject All" to continue.';
                RejectBtn.textContent = 'Confirm Reject All';
                return;
            }
            CompleteCookieStep('rejected');
        });

        const PrivLink = document.createElement('a');
        PrivLink.className = 'SecondaryButton';
        PrivLink.href = 'Privacy.html';
        PrivLink.target = '_blank';
        PrivLink.rel = 'noopener noreferrer';
        PrivLink.textContent = 'Read Cookie & Privacy Policy';

        Actions.appendChild(AcceptBtn);
        Actions.appendChild(EssentialBtn);
        Actions.appendChild(RejectBtn);
        Actions.appendChild(PrivLink);

        Card.appendChild(Title);
        Card.appendChild(Text);
        Card.appendChild(WarnNote);
        Card.appendChild(Actions);
        BannerEl.appendChild(Card);
        SetBannerOpen(BannerEl, true);
    }

    // Runs the full Cookie -> Privacy/Terms banner sequence using live change dates.
    async function ValexRunLegalBanners(OverrideLiveDates) {
        const BannerEl = document.getElementById('ConsentBanner');
        if (!BannerEl) {
            return;
        }
        const LiveDates = OverrideLiveDates || await FetchLivePolicyDates();
        const AcceptedDates = typeof ValexGetAcceptedLegalDates === 'function'
            ? ValexGetAcceptedLegalDates()
            : { CookiePolicy: '', PrivacyPolicy: '', TermsAndConditions: '' };
        RenderCookieBanner(BannerEl, LiveDates, AcceptedDates);
    }

    // Exposes main runner and console test helpers for verifying every update banner state.
    if (typeof window !== 'undefined') {
        window.ValexRunLegalBanners = ValexRunLegalBanners;
        window.TestCookieBannerUpdate = () => {
            if (typeof ValexSetAcceptedLegalDates === 'function') {
                ValexSetAcceptedLegalDates({ CookiePolicy: '1st January, 2025' });
            }
            ValexRunLegalBanners();
        };
        window.TestPrivacyBannerUpdate = () => {
            if (typeof ValexSetAcceptedLegalDates === 'function') {
                ValexSetAcceptedLegalDates({ PrivacyPolicy: '1st January, 2025' });
            }
            ValexRunLegalBanners();
        };
        window.TestTermsBannerUpdate = () => {
            if (typeof ValexSetAcceptedLegalDates === 'function') {
                ValexSetAcceptedLegalDates({ TermsAndConditions: '1st January, 2025' });
            }
            ValexRunLegalBanners();
        };
        window.TestAllBannersReset = () => {
            try {
                localStorage.removeItem(ValexStorageKeys.StorageConsent);
                localStorage.removeItem(ValexStorageKeys.LegalAcceptedDates);
                localStorage.removeItem(ValexStorageKeys.TermsAccepted);
            } catch (Error) {
                // Ignores storage access errors cleanly.
            }
            ValexRunLegalBanners();
        };
    }
})();
