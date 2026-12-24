// Defines a curated client-side ECO opening book keyed by normalized SAN move prefixes.
const OpeningBookEntries = [
    { Moves: 'e4 e5 Nf3 Nc6 Bb5 a6', Name: 'Ruy Lopez: Morphy Defense' },
    { Moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6', Name: 'Ruy Lopez: Berlin Defense' },
    { Moves: 'e4 e5 Nf3 Nc6 Bb5', Name: 'Ruy Lopez' },
    { Moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5', Name: 'Italian Game: Giuoco Piano' },
    { Moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5', Name: 'Italian Game: Fried Liver Attack' },
    { Moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6', Name: 'Italian Game: Two Knights Defense' },
    { Moves: 'e4 e5 Nf3 Nc6 Bc4', Name: 'Italian Game' },
    { Moves: 'e4 e5 Nf3 Nc6 d4', Name: 'Scotch Game' },
    { Moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6', Name: 'Four Knights Game' },
    { Moves: 'e4 e5 Nf3 Nf6', Name: 'Petrov Defense' },
    { Moves: 'e4 e5 Nf3 d6', Name: 'Philidor Defense' },
    { Moves: 'e4 e5 Nc3', Name: 'Vienna Game' },
    { Moves: 'e4 e5 f4', Name: 'King\'s Gambit' },
    { Moves: 'e4 e5 Qh5', Name: 'Wayward Queen Attack' },
    { Moves: 'e4 e5 Bc4', Name: 'Bishop\'s Opening' },
    { Moves: 'e4 e5', Name: 'King\'s Pawn Game' },
    { Moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6', Name: 'Sicilian Defense: Najdorf' },
    { Moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6', Name: 'Sicilian Defense: Dragon' },
    { Moves: 'e4 c5 Nf3 Nc6 d4', Name: 'Sicilian Defense: Open' },
    { Moves: 'e4 c5 Nc3', Name: 'Sicilian Defense: Closed' },
    { Moves: 'e4 c5 c3', Name: 'Sicilian Defense: Alapin' },
    { Moves: 'e4 c5', Name: 'Sicilian Defense' },
    { Moves: 'e4 e6 d4 d5 Nc3', Name: 'French Defense: Classical' },
    { Moves: 'e4 e6 d4 d5 e5', Name: 'French Defense: Advance' },
    { Moves: 'e4 e6 d4 d5 exd5', Name: 'French Defense: Exchange' },
    { Moves: 'e4 e6', Name: 'French Defense' },
    { Moves: 'e4 c6 d4 d5 Nc3', Name: 'Caro-Kann Defense: Classical' },
    { Moves: 'e4 c6 d4 d5 e5', Name: 'Caro-Kann Defense: Advance' },
    { Moves: 'e4 c6', Name: 'Caro-Kann Defense' },
    { Moves: 'e4 d5 exd5 Qxd5', Name: 'Scandinavian Defense' },
    { Moves: 'e4 d5', Name: 'Scandinavian Defense' },
    { Moves: 'e4 d6 d4 Nf6', Name: 'Pirc Defense' },
    { Moves: 'e4 Nf6', Name: 'Alekhine Defense' },
    { Moves: 'e4 g6', Name: 'Modern Defense' },
    { Moves: 'd4 d5 c4 e6', Name: 'Queen\'s Gambit Declined' },
    { Moves: 'd4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O', Eco: 'E06', Name: 'Catalan Opening: Closed Variation' },
    { Moves: 'd4 d5 c4 e6 g3 Nf6 Bg2 Be7 Nf3 O-O O-O', Eco: 'E06', Name: 'Catalan Opening: Closed Variation' },
    { Moves: 'd4 d5 c4 e6 Nf3 Nf6 g3', Eco: 'E00', Name: 'Catalan Opening' },
    { Moves: 'd4 d5 c4 e6 g3', Eco: 'E00', Name: 'Catalan Opening' },
    { Moves: 'd4 d5 c4 c6', Name: 'Slav Defense' },
    { Moves: 'd4 d5 c4 dxc4', Name: 'Queen\'s Gambit Accepted' },
    { Moves: 'd4 d5 c4', Name: 'Queen\'s Gambit' },
    { Moves: 'd4 d5 Bf4', Name: 'London System' },
    { Moves: 'd4 Nf6 c4 g6 Nc3 Bg7', Name: 'King\'s Indian Defense' },
    { Moves: 'd4 Nf6 c4 g6 Nc3 d5', Name: 'Grunfeld Defense' },
    { Moves: 'd4 Nf6 c4 e6 Nc3 Bb4', Name: 'Nimzo-Indian Defense' },
    { Moves: 'd4 Nf6 c4 e6 Nf3 b6', Name: 'Queen\'s Indian Defense' },
    { Moves: 'd4 Nf6 c4 c5', Name: 'Benoni Defense' },
    { Moves: 'd4 Nf6 Bf4', Name: 'London System' },
    { Moves: 'd4 Nf6', Name: 'Indian Game' },
    { Moves: 'd4 f5', Name: 'Dutch Defense' },
    { Moves: 'd4 d5', Name: 'Queen\'s Pawn Game' },
    { Moves: 'c4 e5', Name: 'English Opening: Reversed Sicilian' },
    { Moves: 'c4 c5', Name: 'English Opening: Symmetrical' },
    { Moves: 'c4', Name: 'English Opening' },
    { Moves: 'Nf3 d5', Name: 'Reti Opening' },
    { Moves: 'Nf3', Name: 'Zukertort Opening' },
    { Moves: 'f4', Name: 'Bird Opening' },
    { Moves: 'b3', Name: 'Nimzo-Larsen Attack' }
];

// Detects the deepest matching ECO chess opening from a SAN move history array (55 core + 3,865 CC0 ECO bank).
class OpeningDetector {
    Initialize() {
        // Builds an O(1) prefix map from the core book and lazily expands it with Data/OpeningsBank.json.
        this.BookMap = new Map();
        this.BankLoaded = false;
        this.OnBankLoaded = null;
        this.ExpandOpenings(OpeningBookEntries, false);
        this.LoadExtendedBankAsync();
    }

    // Normalizes a SAN move array or space-separated move string by stripping check/annotation symbols.
    NormalizeMoveString(MovesOrHistory) {
        const Tokens = Array.isArray(MovesOrHistory)
            ? MovesOrHistory
            : String(MovesOrHistory || '').trim().split(/\s+/);
        return Tokens
            .map((Token) => String(Token || '').replace(/[+#!?]+$/g, '').trim())
            .filter((Token) => Token.length > Zero)
            .join(' ');
    }

    // Expands the in-memory opening detector and OpeningBookEntries with additional { Eco, Name, Moves } records.
    ExpandOpenings(Entries, AppendToGlobalList) {
        if (!Array.isArray(Entries)) {
            return Zero;
        }
        let Added = Zero;
        for (let Index = Zero; Index < Entries.length; Index += One) {
            const Raw = Entries[Index];
            if (!Raw || !Raw.Moves || !Raw.Name) {
                continue;
            }
            const NormMoves = this.NormalizeMoveString(Raw.Moves);
            if (!NormMoves) {
                continue;
            }
            const Entry = {
                Eco: String(Raw.Eco || '').trim(),
                Name: String(Raw.Name).trim(),
                Moves: NormMoves
            };
            const Existed = this.BookMap.has(NormMoves);
            // Upgrades an existing entry if the new one includes an ECO code.
            if (!Existed || (Entry.Eco && !this.BookMap.get(NormMoves).Eco)) {
                this.BookMap.set(NormMoves, Entry);
            }
            if (!Existed) {
                Added += One;
                if (AppendToGlobalList !== false) {
                    OpeningBookEntries.push(Entry);
                }
            }
        }
        return Added;
    }

    // Asynchronously loads the 3,865-entry CC0 ECO database from Data/OpeningsBank.json without blocking startup.
    LoadExtendedBankAsync() {
        if (this.BankLoaded || typeof fetch !== 'function') {
            return;
        }
        fetch('Data/OpeningsBank.json')
            .then((Res) => (Res && Res.ok ? Res.json() : null))
            .then((Rows) => {
                if (!Array.isArray(Rows) || Rows.length === Zero) {
                    return;
                }
                this.ExpandOpenings(Rows, true);
                this.BankLoaded = true;
                if (typeof this.OnBankLoaded === 'function') {
                    this.OnBankLoaded(this.BookMap.size);
                }
            })
            .catch(() => {
                // Keeps the 55 built-in openings active if offline.
            });
    }

    // Returns the total number of distinct openings currently loaded in the detector.
    GetOpeningCount() {
        return this.BookMap ? this.BookMap.size : OpeningBookEntries.length;
    }

    // Parses the board placement field of a FEN string into a square-to-piece map for transposition/system detection.
    ParseFenBoard(Fen) {
        const BoardMap = Object.create(null);
        if (!Fen || typeof Fen !== 'string') {
            return BoardMap;
        }
        const Placement = Fen.trim().split(/\s+/)[Zero] || '';
        const Ranks = Placement.split('/');
        const Files = 'abcdefgh';
        const RankCount = 8;
        if (Ranks.length !== RankCount) {
            return BoardMap;
        }
        for (let RIdx = Zero; RIdx < RankCount; RIdx += One) {
            const RankNum = RankCount - RIdx;
            let FileIdx = Zero;
            const RowStr = Ranks[RIdx];
            for (let CIdx = Zero; CIdx < RowStr.length; CIdx += One) {
                const Ch = RowStr[CIdx];
                if (Ch >= '1' && Ch <= '8') {
                    FileIdx += Number(Ch);
                } else if (FileIdx < RankCount) {
                    BoardMap[`${Files[FileIdx]}${RankNum}`] = Ch;
                    FileIdx += One;
                }
            }
        }
        return BoardMap;
    }

    // Detects transposed or off-book opening systems (Catalan, London, KID, Nimzo-Indian, QG, Italian, Ruy Lopez, etc.) from the board FEN.
    DetectSystemFromFen(Fen, PlyCount) {
        if (!Fen || PlyCount < 3) {
            return null;
        }
        const B = this.ParseFenBoard(Fen);
        const Has = (Sq, Piece) => B[Sq] === Piece;

        // Catalan Opening (any transposition or off-book reply where White builds d4 + c4 + g3 + Bg2/Nf3).
        if (Has('d4', 'P') && Has('c4', 'P') && Has('g3', 'P') && (Has('g2', 'B') || Has('f3', 'N'))) {
            if (Has('d5', 'p') && Has('e6', 'p') && Has('f6', 'n') && Has('e7', 'b')) {
                return { Eco: 'E06', Name: 'Catalan Opening: Closed Variation', Moves: '' };
            }
            return { Eco: 'E00', Name: 'Catalan Opening', Moves: '' };
        }
        if (Has('d4', 'P') && Has('g3', 'P') && Has('g2', 'B') && !Has('c4', 'P') && Has('d5', 'p')) {
            return { Eco: 'E00', Name: 'Catalan Opening', Moves: '' };
        }

        // London System (d4 + Bf4 + e3/c3/Nf3 without c4).
        if (Has('d4', 'P') && Has('f4', 'B') && !Has('c4', 'P') && (Has('e3', 'P') || Has('f3', 'N') || Has('c3', 'P'))) {
            return { Eco: 'D00', Name: 'London System', Moves: '' };
        }

        // Nimzo-Indian & King's Indian transpositions.
        if (Has('d4', 'P') && Has('c4', 'P') && Has('c3', 'N') && Has('f6', 'n') && Has('e6', 'p') && Has('b4', 'b')) {
            return { Eco: 'E20', Name: 'Nimzo-Indian Defense', Moves: '' };
        }
        if (Has('d4', 'P') && Has('c4', 'P') && Has('f6', 'n') && Has('g6', 'p') && Has('g7', 'b')) {
            return { Eco: 'E60', Name: 'King\'s Indian Defense', Moves: '' };
        }

        // Queen's Gambit transpositions (QGD, Slav, QG).
        if (Has('d4', 'P') && Has('c4', 'P') && Has('d5', 'p')) {
            if (Has('e6', 'p')) {
                return { Eco: 'D30', Name: 'Queen\'s Gambit Declined', Moves: '' };
            }
            if (Has('c6', 'p')) {
                return { Eco: 'D10', Name: 'Slav Defense', Moves: '' };
            }
            return { Eco: 'D06', Name: 'Queen\'s Gambit', Moves: '' };
        }

        // Italian Game & Ruy Lopez transpositions.
        if (Has('e4', 'P') && Has('f3', 'N') && Has('c4', 'B')) {
            if (Has('e5', 'p') && Has('c6', 'n') && Has('c5', 'b')) {
                return { Eco: 'C53', Name: 'Italian Game: Giuoco Piano', Moves: '' };
            }
            if (Has('e5', 'p')) {
                return { Eco: 'C50', Name: 'Italian Game', Moves: '' };
            }
        }
        if (Has('e4', 'P') && Has('f3', 'N') && Has('b5', 'B') && Has('e5', 'p') && Has('c6', 'n')) {
            return { Eco: 'C60', Name: 'Ruy Lopez', Moves: '' };
        }

        // French & Caro-Kann transpositions.
        if ((Has('e4', 'P') || Has('e5', 'P')) && Has('d4', 'P') && Has('e6', 'p') && Has('d5', 'p')) {
            return { Eco: 'C00', Name: 'French Defense', Moves: '' };
        }
        if ((Has('e4', 'P') || Has('e5', 'P')) && Has('d4', 'P') && Has('c6', 'p') && Has('d5', 'p')) {
            return { Eco: 'B12', Name: 'Caro-Kann Defense', Moves: '' };
        }

        // English Opening fianchetto setup.
        if (Has('c4', 'P') && !Has('d4', 'P') && Has('g3', 'P') && Has('g2', 'B')) {
            return { Eco: 'A20', Name: 'English Opening', Moves: '' };
        }

        return null;
    }

    // Returns the deepest matching { Eco, Name, Moves } object for SanHistory (with FEN transposition/system upgrade), or null if out of book.
    DetectOpeningEntry(SanHistory, Fen) {
        if (!Array.isArray(SanHistory) || SanHistory.length === Zero || !this.BookMap) {
            return null;
        }
        const CleanTokens = SanHistory
            .map((Token) => String(Token || '').replace(/[+#!?]+$/g, '').trim())
            .filter((Token) => Token.length > Zero);
        let BestExact = null;
        let BestLen = Zero;
        for (let Len = CleanTokens.length; Len >= One; Len -= One) {
            const Key = CleanTokens.slice(Zero, Len).join(' ');
            if (this.BookMap.has(Key)) {
                BestExact = this.BookMap.get(Key);
                BestLen = Len;
                break;
            }
        }
        if (Fen) {
            const IsGenericOrShallow = !BestExact
                || BestLen <= 3
                || /Queen's Pawn|King's Pawn|Indian Defense|Indian Game|Zukertort|Queen's Gambit$/i.test(BestExact.Name);
            if (IsGenericOrShallow) {
                const SysMatch = this.DetectSystemFromFen(Fen, CleanTokens.length);
                if (SysMatch) {
                    return SysMatch;
                }
            }
        }
        return BestExact;
    }

    // Returns the formatted opening name (including ECO code when available) matching SanHistory and optional Fen, or empty string.
    DetectOpening(SanHistory, Fen) {
        const Entry = this.DetectOpeningEntry(SanHistory, Fen);
        if (!Entry) {
            return '';
        }
        return Entry.Eco ? `${Entry.Eco} · ${Entry.Name}` : Entry.Name;
    }
}
