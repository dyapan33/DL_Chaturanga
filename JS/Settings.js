// Defines storage keys, presets, and the complete Style.css colour variable registry.
const SettingsStorageKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.Settings : 'ValexChessSettings_v1';
const CustomPiecesStorageKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.CustomPieces : 'ValexChessCustomPieces_v1';
const MediaDbName = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.MediaDbName : 'ValexChessMediaDb_v1';
const MediaStoreName = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.MediaStoreName : 'BackgroundMedia';
const MediaActiveKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.MediaActiveKey : 'ActiveBackground';
const MediaDbVersion = One;
const DefaultFontSizePx = 13;
const MinFontSizePx = 11;
const MaxFontSizePx = 19;
const DefaultBorderRadiusPx = 13;
const MinBorderRadiusPx = Zero;
const MaxBorderRadiusPx = 29;
const DefaultGlassBlurPx = 17;
const MinGlassBlurPx = Five;
const MaxGlassBlurPx = 35;
const MaxInlineExportBytes = 5000000;
const PigmentHoverBoost = 35;
const PigmentLightHoverDrop = 29;
const PigmentMaxChannel = 255;
const PigmentHexPad = Two;
const PigmentHexBase = Ten + Six;
const PigmentAlphaActiveMove = 0.25;
const PigmentAlphaLightActiveMove = 0.17;
const PigmentAlphaDragHover = 0.45;
const PigmentAlphaHintSquare = 0.55;
const PigmentAlphaAccentGlow = 0.35;
const PigmentAlphaAmbient = 0.15;
const PigmentAlphaLightAmbient = 0.07;
const PrimaryPigmentPresets = [
    { Name: 'Valex Blue', Hex: '#059BFA' },
    { Name: 'Emerald', Hex: '#10B981' },
    { Name: 'Violet', Hex: '#8B5CF6' },
    { Name: 'Crimson', Hex: '#EF4444' },
    { Name: 'Amber', Hex: '#F59E0B' },
    { Name: 'Rose', Hex: '#EC4899' }
];
const BoardColorPresets = [
    { Name: 'Valex Blue', Light: '#E1EDF9', Dark: '#3773A5' },
    { Name: 'Classic Wood', Light: '#F0D9B5', Dark: '#B58863' },
    { Name: 'Tournament Green', Light: '#EEEED2', Dark: '#769656' },
    { Name: 'Midnight Slate', Light: '#CBD5E1', Dark: '#475569' },
    { Name: 'Royal Purple', Light: '#EDE9FE', Dark: '#6D28D9' }
];
const CustomPieceCatalog = [
    { Code: 'K', Name: 'White King', DefaultSrc: 'Assets/ChessFigures/ChessKingWhite.svg' },
    { Code: 'Q', Name: 'White Queen', DefaultSrc: 'Assets/ChessFigures/ChessQueenWhite.svg' },
    { Code: 'R', Name: 'White Rook', DefaultSrc: 'Assets/ChessFigures/ChessRookWhite.svg' },
    { Code: 'B', Name: 'White Bishop', DefaultSrc: 'Assets/ChessFigures/ChessBishopWhite.svg' },
    { Code: 'N', Name: 'White Knight', DefaultSrc: 'Assets/ChessFigures/ChessKnightWhite.svg' },
    { Code: 'P', Name: 'White Pawn', DefaultSrc: 'Assets/ChessFigures/ChessPawnWhite.svg' },
    { Code: 'k', Name: 'Black King', DefaultSrc: 'Assets/ChessFigures/ChessKingBlack.svg' },
    { Code: 'q', Name: 'Black Queen', DefaultSrc: 'Assets/ChessFigures/ChessQueenBlack.svg' },
    { Code: 'r', Name: 'Black Rook', DefaultSrc: 'Assets/ChessFigures/ChessRookBlack.svg' },
    { Code: 'b', Name: 'Black Bishop', DefaultSrc: 'Assets/ChessFigures/ChessBishopBlack.svg' },
    { Code: 'n', Name: 'Black Knight', DefaultSrc: 'Assets/ChessFigures/ChessKnightBlack.svg' },
    { Code: 'p', Name: 'Black Pawn', DefaultSrc: 'Assets/ChessFigures/ChessPawnBlack.svg' }
];
const StyleColorVariables = [
    { Var: '--CanvasBg', Label: 'Canvas Background', Group: 'Core UI', Alpha: One },
    { Var: '--PanelBack', Label: 'Panel Background', Group: 'Core UI', Alpha: One },
    { Var: '--SurfaceElevated', Label: 'Elevated Surface', Group: 'Core UI', Alpha: One },
    { Var: '--PanelBorder', Label: 'Panel Border', Group: 'Core UI', Alpha: One },
    { Var: '--PanelText', Label: 'Primary Text', Group: 'Core UI', Alpha: One },
    { Var: '--MutedText', Label: 'Muted Text', Group: 'Core UI', Alpha: One },
    { Var: '--PureWhite', Label: 'Pure White', Group: 'Core UI', Alpha: One },
    { Var: '--SecondaryAccent', Label: 'Secondary Button', Group: 'Core UI', Alpha: One },
    { Var: '--SecondaryHover', Label: 'Secondary Hover', Group: 'Core UI', Alpha: One },
    { Var: '--ShadowDark', Label: 'Drop Shadow', Group: 'Core UI', Alpha: 0.35 },
    { Var: '--ModalBackdropBg', Label: 'Modal Backdrop', Group: 'Core UI', Alpha: 0.65 },
    { Var: '--BoardLight', Label: 'Board Light Squares', Group: 'Board', Alpha: One },
    { Var: '--BoardDark', Label: 'Board Dark Squares', Group: 'Board', Alpha: One },
    { Var: '--SelectedColor', Label: 'Selected Square', Group: 'Board', Alpha: 0.55 },
    { Var: '--LastMoveColor', Label: 'Last Move Highlight', Group: 'Board', Alpha: 0.35 },
    { Var: '--PremoveColor', Label: 'Premove Highlight', Group: 'Board', Alpha: 0.45 },
    { Var: '--HintSquareColor', Label: 'Hint Square', Group: 'Board', Alpha: 0.55 },
    { Var: '--DragHoverColor', Label: 'Drag Hover Ring', Group: 'Board', Alpha: 0.45 },
    { Var: '--KingCheckBg', Label: 'King In Check', Group: 'Board', Alpha: One },
    { Var: '--DotColor', Label: 'Legal Move Dot', Group: 'Board', Alpha: 0.35 },
    { Var: '--CaptureColor', Label: 'Capture Ring', Group: 'Board', Alpha: 0.75 },
    { Var: '--ArrowStrokeColor', Label: 'User Arrow', Group: 'Board', Alpha: 0.85 },
    { Var: '--ReviewArrowColor', Label: 'Best Move Arrow', Group: 'Board', Alpha: 0.85 },
    { Var: '--FogSquareBg', Label: 'Fog of War Square', Group: 'Board', Alpha: One },
    { Var: '--Accent', Label: 'Primary Pigment', Group: 'Accents', Alpha: One },
    { Var: '--AccentHover', Label: 'Primary Hover', Group: 'Accents', Alpha: One },
    { Var: '--ActiveMoveBack', Label: 'Active Move Fill', Group: 'Accents', Alpha: 0.25 },
    { Var: '--DangerAccent', Label: 'Danger Button', Group: 'Accents', Alpha: One },
    { Var: '--DangerHover', Label: 'Danger Hover', Group: 'Accents', Alpha: One },
    { Var: '--CheckColor', Label: 'Check Alert Text', Group: 'Accents', Alpha: One },
    { Var: '--CheckPulseColor', Label: 'Check Pulse Border', Group: 'Accents', Alpha: One },
    { Var: '--OverColor', Label: 'Game Over Text', Group: 'Accents', Alpha: One },
    { Var: '--VictoryColor', Label: 'Victory Gold', Group: 'Accents', Alpha: One },
    { Var: '--AccentGlowColor', Label: 'Primary Glow', Group: 'Glows', Alpha: 0.35 },
    { Var: '--DangerGlowColor', Label: 'Danger Glow', Group: 'Glows', Alpha: 0.55 },
    { Var: '--VictoryGlowColor', Label: 'Victory Glow', Group: 'Glows', Alpha: 0.45 },
    { Var: '--UrgentGlowColor', Label: 'Urgent Clock Glow', Group: 'Glows', Alpha: 0.45 },
    { Var: '--AmbientBlueGlow', Label: 'Ambient Top Glow', Group: 'Glows', Alpha: 0.15 },
    { Var: '--AmbientCheckGlow', Label: 'Ambient Check Glow', Group: 'Glows', Alpha: 0.19 },
    { Var: '--AmbientVictoryGlow', Label: 'Ambient Victory Glow', Group: 'Glows', Alpha: 0.19 },
    { Var: '--AmbientUrgentGlow', Label: 'Ambient Urgent Glow', Group: 'Glows', Alpha: 0.17 },
    { Var: '--AmbientDrawGlow', Label: 'Ambient Draw Glow', Group: 'Glows', Alpha: 0.15 },
    { Var: '--EvalBarDarkBg', Label: 'Eval Bar Dark', Group: 'Review', Alpha: One },
    { Var: '--EvalBarLightBg', Label: 'Eval Bar Light', Group: 'Review', Alpha: One },
    { Var: '--ClassBrilliantColor', Label: 'Brilliant Move', Group: 'Review', Alpha: One },
    { Var: '--ClassGreatColor', Label: 'Great Move', Group: 'Review', Alpha: One },
    { Var: '--ClassBestColor', Label: 'Best Move', Group: 'Review', Alpha: One },
    { Var: '--ClassGoodColor', Label: 'Good Move', Group: 'Review', Alpha: One },
    { Var: '--ClassBookColor', Label: 'Book Move', Group: 'Review', Alpha: One },
    { Var: '--ClassInaccuracyColor', Label: 'Inaccuracy', Group: 'Review', Alpha: One },
    { Var: '--ClassMistakeColor', Label: 'Mistake', Group: 'Review', Alpha: One },
    { Var: '--ClassMissColor', Label: 'Missed Win', Group: 'Review', Alpha: One },
    { Var: '--ClassBlunderColor', Label: 'Blunder', Group: 'Review', Alpha: One }
];

// Manages Light/Dark mode, primary pigment, typography/radius variables, custom media glassmorphism, pieces, and theme export/import.
class SettingsManager {
    Initialize() {
        // Loads persisted theme settings, custom pieces, and custom background media.
        this.State = this.LoadSettings();
        this.CustomPieces = this.LoadCustomPieces();
        this.ActiveBgObjectUrl = '';
        this.ApplyToDocument();
        this.RestoreCustomBackground();
    }

    // Returns a clean default Settings state object.
    BuildDefaultState() {
        // Initializes Dark mode, Valex Blue pigment, typography/radius defaults, and empty overrides.
        return {
            ThemeMode: 'dark',
            PrimaryHex: '#059BFA',
            BoardLightHex: '#E1EDF9',
            BoardDarkHex: '#3773A5',
            FontSizePx: DefaultFontSizePx,
            BorderRadiusPx: DefaultBorderRadiusPx,
            GlassBlurPx: DefaultGlassBlurPx,
            HasCustomBg: false,
            CustomBgType: '',
            CustomBgName: '',
            RatingSystem: 'elo',
            EmotiveLevel: 'full',
            CustomPigments: {}
        };
    }

    // Loads theme & pigment settings from localStorage.
    LoadSettings() {
        // Safely parses JSON settings or falls back to BuildDefaultState.
        const Defaults = this.BuildDefaultState();
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return Defaults;
        }
        try {
            const Raw = localStorage.getItem(SettingsStorageKey);
            if (!Raw) {
                return Defaults;
            }
            const Parsed = JSON.parse(Raw);
            const Merged = Object.assign(Defaults, Parsed || {});
            if (!Merged.CustomPigments || typeof Merged.CustomPigments !== 'object') {
                Merged.CustomPigments = {};
            }
            if (Merged.RatingSystem !== 'elo' && Merged.RatingSystem !== 'glicko1' && Merged.RatingSystem !== 'glicko2') {
                Merged.RatingSystem = 'elo';
            }
            if (Merged.EmotiveLevel !== 'full' && Merged.EmotiveLevel !== 'subtle' && Merged.EmotiveLevel !== 'off') {
                Merged.EmotiveLevel = 'full';
            }
            return Merged;
        } catch (Error) {
            return Defaults;
        }
    }

    // Persists theme & pigment settings to localStorage.
    SaveSettings() {
        // Writes State JSON safely to localStorage.
        if (typeof localStorage === 'undefined' || typeof localStorage.setItem !== 'function') {
            return;
        }
        try {
            localStorage.setItem(SettingsStorageKey, JSON.stringify(this.State));
        } catch (Error) {
            // Ignores storage quota errors cleanly.
        }
    }

    // Loads uploaded custom chess piece Data URLs from localStorage.
    LoadCustomPieces() {
        // Safely parses the piece code -> Data URL map from localStorage.
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return {};
        }
        try {
            const Raw = localStorage.getItem(CustomPiecesStorageKey);
            if (!Raw) {
                return {};
            }
            const Parsed = JSON.parse(Raw);
            return (Parsed && typeof Parsed === 'object') ? Parsed : {};
        } catch (Error) {
            return {};
        }
    }

    // Persists uploaded custom chess piece Data URLs to localStorage.
    SaveCustomPieces() {
        // Writes CustomPieces JSON safely, returning false if storage quota is exceeded.
        if (typeof localStorage === 'undefined' || typeof localStorage.setItem !== 'function') {
            return false;
        }
        try {
            localStorage.setItem(CustomPiecesStorageKey, JSON.stringify(this.CustomPieces));
            return true;
        } catch (Error) {
            return false;
        }
    }

    // Opens the IndexedDB database used to persist uploaded background images and videos.
    OpenMediaDb() {
        // Returns a Promise resolving to the opened IDBDatabase instance or null when unavailable.
        return new Promise((Resolve) => {
            if (typeof indexedDB === 'undefined') {
                Resolve(null);
                return;
            }
            try {
                const Req = indexedDB.open(MediaDbName, MediaDbVersion);
                Req.onupgradeneeded = () => {
                    const Db = Req.result;
                    if (!Db.objectStoreNames.contains(MediaStoreName)) {
                        Db.createObjectStore(MediaStoreName);
                    }
                };
                Req.onsuccess = () => Resolve(Req.result);
                Req.onerror = () => Resolve(null);
            } catch (Error) {
                Resolve(null);
            }
        });
    }

    // Reads the persisted background media record from IndexedDB.
    async LoadBackgroundMediaRecord() {
        // Fetches { Blob, MimeType, Kind, Name } from BackgroundMedia store.
        const Db = await this.OpenMediaDb();
        if (!Db) {
            return null;
        }
        return new Promise((Resolve) => {
            try {
                const Tx = Db.transaction(MediaStoreName, 'readonly');
                const Store = Tx.objectStore(MediaStoreName);
                const Req = Store.get(MediaActiveKey);
                Req.onsuccess = () => Resolve(Req.result || null);
                Req.onerror = () => Resolve(null);
            } catch (Error) {
                Resolve(null);
            }
        });
    }

    // Saves a background media record into IndexedDB.
    async SaveBackgroundMediaRecord(Record) {
        // Persists { Blob, MimeType, Kind, Name } cleanly into IndexedDB.
        const Db = await this.OpenMediaDb();
        if (!Db) {
            return false;
        }
        return new Promise((Resolve) => {
            try {
                const Tx = Db.transaction(MediaStoreName, 'readwrite');
                const Store = Tx.objectStore(MediaStoreName);
                const Req = Store.put(Record, MediaActiveKey);
                Req.onsuccess = () => Resolve(true);
                Req.onerror = () => Resolve(false);
            } catch (Error) {
                Resolve(false);
            }
        });
    }

    // Removes the persisted background media record from IndexedDB.
    async DeleteBackgroundMediaRecord() {
        // Clears ActiveBackground from IndexedDB safely.
        const Db = await this.OpenMediaDb();
        if (!Db) {
            return;
        }
        return new Promise((Resolve) => {
            try {
                const Tx = Db.transaction(MediaStoreName, 'readwrite');
                const Store = Tx.objectStore(MediaStoreName);
                const Req = Store.delete(MediaActiveKey);
                Req.onsuccess = () => Resolve();
                Req.onerror = () => Resolve();
            } catch (Error) {
                Resolve();
            }
        });
    }

    // Restores any saved image or video background from IndexedDB on startup.
    async RestoreCustomBackground() {
        // Renders the persisted background layer and activates glassmorphism if present.
        if (!this.State.HasCustomBg) {
            this.RenderBackgroundLayer(null);
            return;
        }
        const Record = await this.LoadBackgroundMediaRecord();
        if (!Record || !Record.Blob) {
            this.State.HasCustomBg = false;
            this.State.CustomBgType = '';
            this.State.CustomBgName = '';
            this.SaveSettings();
            this.RenderBackgroundLayer(null);
            return;
        }
        this.RenderBackgroundLayer(Record);
    }

    // Renders an image or looping muted video into #ValexCustomBgLayer and toggles data-glass.
    RenderBackgroundLayer(Record) {
        // Mounts media element into the fixed background container and enables glassmorphism mode.
        if (typeof document === 'undefined' || !document.documentElement) {
            return;
        }
        const Root = document.documentElement;
        const Layer = document.getElementById('ValexCustomBgLayer');
        if (this.ActiveBgObjectUrl && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
            URL.revokeObjectURL(this.ActiveBgObjectUrl);
            this.ActiveBgObjectUrl = '';
        }
        if (!Record || !Record.Blob) {
            Root.removeAttribute('data-glass');
            if (Layer) {
                Layer.innerHTML = '';
                Layer.classList.add('Hidden');
            }
            return;
        }
        Root.setAttribute('data-glass', 'true');
        if (!Layer || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
            return;
        }
        Layer.innerHTML = '';
        const ObjUrl = URL.createObjectURL(Record.Blob);
        this.ActiveBgObjectUrl = ObjUrl;
        if (Record.Kind === 'video') {
            const Vid = document.createElement('video');
            Vid.className = 'CustomBgMedia';
            Vid.src = ObjUrl;
            Vid.autoplay = true;
            Vid.loop = true;
            Vid.muted = true;
            Vid.playsInline = true;
            Layer.appendChild(Vid);
            if (typeof Vid.play === 'function') {
                Vid.play().catch(() => {});
            }
        } else {
            const Img = document.createElement('img');
            Img.className = 'CustomBgMedia';
            Img.src = ObjUrl;
            Img.alt = '';
            Layer.appendChild(Img);
        }
        Layer.classList.remove('Hidden');
    }

    // Saves and activates an uploaded image or video file as the glassmorphism background.
    async SetCustomBackgroundFile(FileObj) {
        // Persists FileObj into IndexedDB, updates State, and activates glassmorphism immediately.
        if (!FileObj) {
            return false;
        }
        const Mime = String(FileObj.type || '');
        const Kind = Mime.startsWith('video/') ? 'video' : 'image';
        const Record = {
            Blob: FileObj,
            MimeType: Mime || (Kind === 'video' ? 'video/mp4' : 'image/png'),
            Kind: Kind,
            Name: String(FileObj.name || (Kind === 'video' ? 'Custom Video' : 'Custom Image'))
        };
        await this.SaveBackgroundMediaRecord(Record);
        this.State.HasCustomBg = true;
        this.State.CustomBgType = Kind;
        this.State.CustomBgName = Record.Name;
        this.SaveSettings();
        this.RenderBackgroundLayer(Record);
        return true;
    }

    // Removes the custom background image/video and turns off glassmorphism mode.
    async ClearCustomBackground() {
        // Clears IndexedDB media, updates State, and restores solid Dark/Light surfaces.
        await this.DeleteBackgroundMediaRecord();
        this.State.HasCustomBg = false;
        this.State.CustomBgType = '';
        this.State.CustomBgName = '';
        this.SaveSettings();
        this.RenderBackgroundLayer(null);
    }

    // Parses a #RRGGBB hex string into { R, G, B } channels.
    static HexToRgb(HexStr) {
        // Normalizes 6-digit hex codes and extracts integer RGB values.
        const Clean = String(HexStr || '').replace('#', '').trim();
        if (!/^[0-9a-fA-F]{6}$/.test(Clean)) {
            return { R: Five, G: 155, B: 250 };
        }
        return {
            R: parseInt(Clean.slice(Zero, Two), PigmentHexBase),
            G: parseInt(Clean.slice(Two, Four), PigmentHexBase),
            B: parseInt(Clean.slice(Four, Six), PigmentHexBase)
        };
    }

    // Converts an rgb(...) or rgba(...) CSS string into a #RRGGBB hex string for color inputs.
    static CssColorToHex(CssValue) {
        // Extracts numeric RGB channels from computed CSS color strings or returns existing hex.
        const Raw = String(CssValue || '').trim();
        if (/^#[0-9a-fA-F]{6}$/.test(Raw)) {
            return Raw.toUpperCase();
        }
        const Match = Raw.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
        if (!Match) {
            return '#059BFA';
        }
        const ToHex = (Val) => Math.max(Zero, Math.min(PigmentMaxChannel, Number(Val) || Zero))
            .toString(PigmentHexBase)
            .padStart(PigmentHexPad, '0')
            .toUpperCase();
        return `#${ToHex(Match[One])}${ToHex(Match[Two])}${ToHex(Match[Three])}`;
    }

    // Builds an rgb(...) or rgba(...) CSS string from HexColor and Alpha.
    static FormatHexWithAlpha(HexColor, Alpha) {
        // Returns solid rgb() when Alpha >= 1, otherwise rgba() with the configured alpha.
        const C = SettingsManager.HexToRgb(HexColor);
        if (Alpha === undefined || Alpha >= One) {
            return `rgb(${C.R}, ${C.G}, ${C.B})`;
        }
        return `rgba(${C.R}, ${C.G}, ${C.B}, ${Alpha})`;
    }

    // Applies ThemeMode, typography/radius variables, PrimaryHex, Board colors, and Advanced Pigments onto documentElement.
    ApplyToDocument() {
        // Updates data-theme, size/radius variables, and inline CSS custom properties cleanly.
        if (typeof document === 'undefined' || !document.documentElement) {
            return;
        }
        const Root = document.documentElement;
        const IsLight = this.State.ThemeMode === 'light';
        if (IsLight) {
            Root.setAttribute('data-theme', 'light');
        } else {
            Root.removeAttribute('data-theme');
        }

        // Applies Font Size (icons scale automatically via CSS calc), Border Radius, and Glass Blur variables.
        const FontPx = Math.max(MinFontSizePx, Math.min(MaxFontSizePx, Number(this.State.FontSizePx) || DefaultFontSizePx));
        const RadiusPx = Math.max(MinBorderRadiusPx, Math.min(MaxBorderRadiusPx, Number(this.State.BorderRadiusPx ?? DefaultBorderRadiusPx)));
        const BlurPx = Math.max(MinGlassBlurPx, Math.min(MaxGlassBlurPx, Number(this.State.GlassBlurPx) || DefaultGlassBlurPx));
        Root.style.setProperty('--BaseFontSize', `${FontPx}px`);
        Root.style.setProperty('--BaseRadius', `${RadiusPx}px`);
        Root.style.setProperty('--GlassBlur', `${BlurPx}px`);

        // Clears all managed colour overrides first so theme switches start clean.
        for (let Index = Zero; Index < StyleColorVariables.length; Index += One) {
            Root.style.removeProperty(StyleColorVariables[Index].Var);
        }

        // Applies derived Primary Pigment variables with Light/Dark contrast-aware hover shading.
        if (this.State.PrimaryHex) {
            const C = SettingsManager.HexToRgb(this.State.PrimaryHex);
            const Hr = IsLight ? Math.max(Zero, C.R - PigmentLightHoverDrop) : Math.min(PigmentMaxChannel, C.R + PigmentHoverBoost);
            const Hg = IsLight ? Math.max(Zero, C.G - PigmentLightHoverDrop) : Math.min(PigmentMaxChannel, C.G + PigmentHoverBoost);
            const Hb = IsLight ? Math.max(Zero, C.B - PigmentLightHoverDrop) : Math.min(PigmentMaxChannel, C.B + PigmentHoverBoost);
            const ActiveAlpha = IsLight ? PigmentAlphaLightActiveMove : PigmentAlphaActiveMove;
            const AmbientAlpha = IsLight ? PigmentAlphaLightAmbient : PigmentAlphaAmbient;
            Root.style.setProperty('--Accent', `rgb(${C.R}, ${C.G}, ${C.B})`);
            Root.style.setProperty('--AccentHover', `rgb(${Hr}, ${Hg}, ${Hb})`);
            Root.style.setProperty('--ActiveMoveBack', `rgba(${C.R}, ${C.G}, ${C.B}, ${ActiveAlpha})`);
            Root.style.setProperty('--DragHoverColor', `rgba(${C.R}, ${C.G}, ${C.B}, ${PigmentAlphaDragHover})`);
            Root.style.setProperty('--HintSquareColor', `rgba(${C.R}, ${C.G}, ${C.B}, ${PigmentAlphaHintSquare})`);
            Root.style.setProperty('--AccentGlowColor', `rgba(${C.R}, ${C.G}, ${C.B}, ${PigmentAlphaAccentGlow})`);
            Root.style.setProperty('--AmbientBlueGlow', `rgba(${C.R}, ${C.G}, ${C.B}, ${AmbientAlpha})`);
        }

        // Applies Board Light & Dark square colors.
        if (this.State.BoardLightHex) {
            Root.style.setProperty('--BoardLight', SettingsManager.FormatHexWithAlpha(this.State.BoardLightHex, One));
        }
        if (this.State.BoardDarkHex) {
            Root.style.setProperty('--BoardDark', SettingsManager.FormatHexWithAlpha(this.State.BoardDarkHex, One));
        }

        // Applies any per-variable Advanced Pigment overrides on top.
        const CustomMap = this.State.CustomPigments || {};
        const Keys = Object.keys(CustomMap);
        for (let Index = Zero; Index < Keys.length; Index += One) {
            const VarName = Keys[Index];
            if (CustomMap[VarName]) {
                Root.style.setProperty(VarName, CustomMap[VarName]);
            }
        }

        // Applies Emotive UI intensity level and synchronizes ValexEmotive when loaded.
        const EmotiveLevel = (this.State.EmotiveLevel === 'subtle' || this.State.EmotiveLevel === 'off') ? this.State.EmotiveLevel : 'full';
        if (typeof window !== 'undefined' && window.ValexEmotive && typeof window.ValexEmotive.SyncLevel === 'function') {
            window.ValexEmotive.SyncLevel(EmotiveLevel);
        } else {
            Root.setAttribute('data-emotive', EmotiveLevel);
        }
    }

    // Updates the Emotive UI intensity ('full', 'subtle', or 'off') and persists immediately.
    SetEmotiveLevel(Level) {
        // Validates Level, saves settings, and updates the live document attribute.
        this.State.EmotiveLevel = (Level === 'subtle' || Level === 'off') ? Level : 'full';
        this.SaveSettings();
        this.ApplyToDocument();
    }

    // Switches between Dark and Light modes and persists the choice.
    SetThemeMode(Mode) {
        // Sets ThemeMode ('dark' or 'light'), saves, and applies to document.
        this.State.ThemeMode = Mode === 'light' ? 'light' : 'dark';
        this.SaveSettings();
        this.ApplyToDocument();
    }

    // Updates the base font size variable (icons adapt proportionally) and persists.
    SetFontSize(SizePx) {
        // Clamps SizePx to [MinFontSizePx, MaxFontSizePx], saves, and applies.
        const Clamped = Math.max(MinFontSizePx, Math.min(MaxFontSizePx, Number(SizePx) || DefaultFontSizePx));
        this.State.FontSizePx = Clamped;
        this.SaveSettings();
        this.ApplyToDocument();
    }

    // Updates the base border radius variable across panels, controls, buttons, and board.
    SetBorderRadius(RadiusPx) {
        // Clamps RadiusPx to [MinBorderRadiusPx, MaxBorderRadiusPx], saves, and applies.
        const Parsed = Number(RadiusPx);
        const Clamped = Math.max(MinBorderRadiusPx, Math.min(MaxBorderRadiusPx, Number.isNaN(Parsed) ? DefaultBorderRadiusPx : Parsed));
        this.State.BorderRadiusPx = Clamped;
        this.SaveSettings();
        this.ApplyToDocument();
    }

    // Updates the glassmorphism backdrop blur intensity variable and persists.
    SetGlassBlur(BlurPx) {
        // Clamps BlurPx to [MinGlassBlurPx, MaxGlassBlurPx], saves, and applies.
        const Clamped = Math.max(MinGlassBlurPx, Math.min(MaxGlassBlurPx, Number(BlurPx) || DefaultGlassBlurPx));
        this.State.GlassBlurPx = Clamped;
        this.SaveSettings();
        this.ApplyToDocument();
    }

    // Updates the Primary Pigment color and removes conflicting manual accent overrides.
    SetPrimaryPigment(HexColor) {
        // Derives all primary accent variables from HexColor and applies immediately.
        this.State.PrimaryHex = String(HexColor || '#059BFA').toUpperCase();
        const DerivedKeys = ['--Accent', '--AccentHover', '--ActiveMoveBack', '--DragHoverColor', '--HintSquareColor', '--AccentGlowColor', '--AmbientBlueGlow'];
        for (let Index = Zero; Index < DerivedKeys.length; Index += One) {
            delete this.State.CustomPigments[DerivedKeys[Index]];
        }
        this.SaveSettings();
        this.ApplyToDocument();
    }

    // Updates the board light and/or dark square colors and applies immediately.
    SetBoardColors(LightHex, DarkHex) {
        // Persists BoardLightHex / BoardDarkHex and clears conflicting manual overrides.
        if (LightHex) {
            this.State.BoardLightHex = String(LightHex).toUpperCase();
            delete this.State.CustomPigments['--BoardLight'];
        }
        if (DarkHex) {
            this.State.BoardDarkHex = String(DarkHex).toUpperCase();
            delete this.State.CustomPigments['--BoardDark'];
        }
        this.SaveSettings();
        this.ApplyToDocument();
    }

    // Sets a single Advanced Pigment CSS variable override.
    SetAdvancedPigment(VarName, HexColor, Alpha) {
        // Formats HexColor with the variable's alpha and persists to CustomPigments.
        if (!VarName) {
            return;
        }
        this.State.CustomPigments[VarName] = SettingsManager.FormatHexWithAlpha(HexColor, Alpha);
        this.SaveSettings();
        this.ApplyToDocument();
    }

    // Resets a single Advanced Pigment CSS variable back to theme default.
    ResetAdvancedPigment(VarName) {
        // Removes VarName from CustomPigments and re-applies styles.
        delete this.State.CustomPigments[VarName];
        this.SaveSettings();
        this.ApplyToDocument();
    }

    // Resets all theme, typography, radius, glass background, and pigment overrides to defaults.
    ResetAllThemeSettings() {
        // Restores BuildDefaultState, clears custom background media, and re-applies cleanly.
        this.State = this.BuildDefaultState();
        this.SaveSettings();
        this.DeleteBackgroundMediaRecord();
        this.RenderBackgroundLayer(null);
        this.ApplyToDocument();
    }

    // Saves an uploaded custom image Data URL for PieceCode (e.g. 'K', 'q', 'P').
    SetCustomPiece(PieceCode, DataUrl) {
        // Stores the uploaded icon Data URL and returns whether localStorage save succeeded.
        if (!PieceCode || !DataUrl) {
            return false;
        }
        this.CustomPieces[PieceCode] = DataUrl;
        return this.SaveCustomPieces();
    }

    // Restores a single chess piece icon back to its default SVG.
    ResetCustomPiece(PieceCode) {
        // Removes PieceCode from CustomPieces and persists.
        delete this.CustomPieces[PieceCode];
        this.SaveCustomPieces();
    }

    // Restores all 12 chess piece icons back to their default SVGs.
    ResetAllCustomPieces() {
        // Clears CustomPieces map and persists.
        this.CustomPieces = {};
        this.SaveCustomPieces();
    }

    // Resolves the active image path (custom Data URL or default SVG) for PieceCode.
    GetPieceImageSrc(PieceCode) {
        // Returns custom upload when present, otherwise the default asset path.
        if (this.CustomPieces && this.CustomPieces[PieceCode]) {
            return this.CustomPieces[PieceCode];
        }
        const Entry = CustomPieceCatalog.find((Item) => Item.Code === PieceCode);
        return Entry ? Entry.DefaultSrc : '';
    }

    // Converts a Blob into a Base64 Data URL for portable theme export.
    static BlobToDataUrl(BlobObj) {
        // Wraps FileReader.readAsDataURL in a Promise with safe fallback.
        return new Promise((Resolve) => {
            if (!BlobObj || typeof FileReader === 'undefined') {
                Resolve('');
                return;
            }
            const Reader = new FileReader();
            Reader.onload = () => Resolve(typeof Reader.result === 'string' ? Reader.result : '');
            Reader.onerror = () => Resolve('');
            Reader.readAsDataURL(BlobObj);
        });
    }

    // Converts a Data URL string back into a Blob for importing bundled theme backgrounds.
    static DataUrlToBlob(DataUrl) {
        // Decodes Base64 Data URL into a binary Blob object.
        if (typeof DataUrl !== 'string' || !DataUrl.includes(',')) {
            return null;
        }
        try {
            const Parts = DataUrl.split(',');
            const MimeMatch = Parts[Zero].match(/:(.*?);/);
            const Mime = MimeMatch ? MimeMatch[One] : 'application/octet-stream';
            const BinStr = atob(Parts[One]);
            const Bytes = new Uint8Array(BinStr.length);
            for (let Index = Zero; Index < BinStr.length; Index += One) {
                Bytes[Index] = BinStr.charCodeAt(Index);
            }
            return new Blob([Bytes], { type: Mime });
        } catch (Error) {
            return null;
        }
    }

    // Builds a complete portable JSON bundle containing every theme, layout, pigment, piece, and background customisation.
    async ExportThemeBundle() {
        // Packages State, CustomPieces, and optional background media (when within inline size limit).
        const Bundle = {
            Format: 'ValexChessTheme',
            Version: One,
            ExportedAt: new Date().toISOString(),
            State: Object.assign({}, this.State, {
                CustomPigments: Object.assign({}, this.State.CustomPigments || {})
            }),
            CustomPieces: Object.assign({}, this.CustomPieces || {}),
            BackgroundMedia: null
        };
        if (this.State.HasCustomBg) {
            const Record = await this.LoadBackgroundMediaRecord();
            if (Record && Record.Blob && Record.Blob.size <= MaxInlineExportBytes) {
                const DataUrl = await SettingsManager.BlobToDataUrl(Record.Blob);
                if (DataUrl) {
                    Bundle.BackgroundMedia = {
                        Kind: Record.Kind,
                        MimeType: Record.MimeType,
                        Name: Record.Name,
                        DataUrl: DataUrl
                    };
                }
            }
        }
        return Bundle;
    }

    // Imports a previously exported Valex Chess theme JSON bundle and applies every setting immediately.
    async ImportThemeBundle(Bundle) {
        // Validates Bundle structure, merges State and CustomPieces, and restores bundled background media if included.
        if (!Bundle || typeof Bundle !== 'object' || Bundle.Format !== 'ValexChessTheme' || !Bundle.State) {
            return false;
        }
        const Defaults = this.BuildDefaultState();
        this.State = Object.assign(Defaults, Bundle.State);
        if (!this.State.CustomPigments || typeof this.State.CustomPigments !== 'object') {
            this.State.CustomPigments = {};
        }
        this.CustomPieces = (Bundle.CustomPieces && typeof Bundle.CustomPieces === 'object')
            ? Object.assign({}, Bundle.CustomPieces)
            : {};
        this.SaveCustomPieces();
        if (Bundle.BackgroundMedia && Bundle.BackgroundMedia.DataUrl) {
            const MediaBlob = SettingsManager.DataUrlToBlob(Bundle.BackgroundMedia.DataUrl);
            if (MediaBlob) {
                const MediaRecord = {
                    Blob: MediaBlob,
                    MimeType: Bundle.BackgroundMedia.MimeType || MediaBlob.type || 'image/png',
                    Kind: Bundle.BackgroundMedia.Kind === 'video' ? 'video' : 'image',
                    Name: String(Bundle.BackgroundMedia.Name || 'Imported Background')
                };
                await this.SaveBackgroundMediaRecord(MediaRecord);
                this.State.HasCustomBg = true;
                this.State.CustomBgType = MediaRecord.Kind;
                this.State.CustomBgName = MediaRecord.Name;
                this.SaveSettings();
                this.ApplyToDocument();
                this.RenderBackgroundLayer(MediaRecord);
                return true;
            }
        }
        this.State.HasCustomBg = false;
        this.State.CustomBgType = '';
        this.State.CustomBgName = '';
        await this.DeleteBackgroundMediaRecord();
        this.SaveSettings();
        this.ApplyToDocument();
        this.RenderBackgroundLayer(null);
        return true;
    }

    // Exports ALL persistent Valex Chess data (games, stats, streaks, puzzles, lessons, academy, settings, custom pieces, background media).
    async ExportFullBackup() {
        // Snapshots every persistent ValexChess* localStorage key plus optional custom background media into a portable JSON bundle.
        const ExcludedPrefixes = ['ValexChessRoom_', 'ValexChessPublicLobby_', 'ValexChessTourn_'];
        const StorageSnapshot = {};
        if (typeof localStorage !== 'undefined' && typeof localStorage.length === 'number') {
            for (let Index = Zero; Index < localStorage.length; Index += One) {
                const Key = localStorage.key(Index);
                if (!Key || !Key.startsWith('ValexChess')) {
                    continue;
                }
                const IsEphemeral = ExcludedPrefixes.some((Prefix) => Key.startsWith(Prefix));
                if (IsEphemeral) {
                    continue;
                }
                StorageSnapshot[Key] = localStorage.getItem(Key);
            }
        }
        let BackgroundMedia = null;
        if (this.State && this.State.HasCustomBg) {
            const Record = await this.LoadBackgroundMediaRecord();
            if (Record && Record.Blob && Record.Blob.size <= MaxInlineExportBytes) {
                const DataUrl = await SettingsManager.BlobToDataUrl(Record.Blob);
                if (DataUrl) {
                    BackgroundMedia = {
                        Kind: Record.Kind,
                        MimeType: Record.MimeType,
                        Name: Record.Name,
                        DataUrl: DataUrl
                    };
                }
            }
        }
        return {
            Format: 'ValexChessBackup',
            Version: One,
            ExportedAt: new Date().toISOString(),
            Storage: StorageSnapshot,
            BackgroundMedia: BackgroundMedia
        };
    }

    // Restores a full Valex Chess backup bundle (games, stats, streaks, puzzles, lessons, settings, pieces, and background media).
    async ImportFullBackup(Bundle) {
        // Validates Bundle format, writes all ValexChess* localStorage keys, reloads settings, and restores background media.
        if (!Bundle || typeof Bundle !== 'object' || Bundle.Format !== 'ValexChessBackup' || !Bundle.Storage || typeof Bundle.Storage !== 'object') {
            return false;
        }
        if (typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
            const Keys = Object.keys(Bundle.Storage);
            for (let Index = Zero; Index < Keys.length; Index += One) {
                const Key = Keys[Index];
                if (!Key.startsWith('ValexChess')) {
                    continue;
                }
                const Val = Bundle.Storage[Key];
                if (typeof Val === 'string') {
                    try {
                        localStorage.setItem(Key, Val);
                    } catch (Error) {
                        // Ignores individual quota errors cleanly.
                    }
                }
            }
        }
        this.State = this.LoadSettings();
        this.CustomPieces = this.LoadCustomPieces();
        if (Bundle.BackgroundMedia && Bundle.BackgroundMedia.DataUrl) {
            const MediaBlob = SettingsManager.DataUrlToBlob(Bundle.BackgroundMedia.DataUrl);
            if (MediaBlob) {
                const MediaRecord = {
                    Blob: MediaBlob,
                    MimeType: Bundle.BackgroundMedia.MimeType || MediaBlob.type || 'image/png',
                    Kind: Bundle.BackgroundMedia.Kind === 'video' ? 'video' : 'image',
                    Name: String(Bundle.BackgroundMedia.Name || 'Imported Background')
                };
                await this.SaveBackgroundMediaRecord(MediaRecord);
                this.State.HasCustomBg = true;
                this.State.CustomBgType = MediaRecord.Kind;
                this.State.CustomBgName = MediaRecord.Name;
                this.SaveSettings();
                this.ApplyToDocument();
                this.RenderBackgroundLayer(MediaRecord);
                return true;
            }
        }
        if (!this.State.HasCustomBg) {
            await this.DeleteBackgroundMediaRecord();
            this.RenderBackgroundLayer(null);
        }
        this.ApplyToDocument();
        return true;
    }

    // Permanently deletes ALL Valex Chess localStorage keys and IndexedDB media on this device.
    async DeleteAllUserData() {
        // Removes every ValexChess* and ValexFairPlay* key from localStorage, clears background media, and resets theme.
        if (typeof localStorage !== 'undefined' && typeof localStorage.length === 'number') {
            const KeysToDelete = [];
            for (let Index = Zero; Index < localStorage.length; Index += One) {
                const Key = localStorage.key(Index);
                if (Key && (Key.startsWith('ValexChess') || Key.startsWith('ValexFairPlay'))) {
                    KeysToDelete.push(Key);
                }
            }
            for (let Index = Zero; Index < KeysToDelete.length; Index += One) {
                try {
                    localStorage.removeItem(KeysToDelete[Index]);
                } catch (Error) {
                    // Ignores individual storage errors cleanly.
                }
            }
        }
        await this.DeleteBackgroundMediaRecord();
        this.State = this.BuildDefaultState();
        this.CustomPieces = {};
        this.RenderBackgroundLayer(null);
        this.ApplyToDocument();
        return true;
    }
}
