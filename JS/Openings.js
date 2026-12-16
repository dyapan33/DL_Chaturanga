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

// Detects the deepest matching chess opening name from a SAN move history array.
class OpeningDetector {
    Initialize() {
        // Pre-sorts opening entries longest-first for greedy prefix matching.
        this.SortedBook = OpeningBookEntries.slice().sort(
            (First, Second) => Second.Moves.length - First.Moves.length
        );
    }

    // Returns the most specific opening name matching SanHistory, or empty string.
    DetectOpening(SanHistory) {
        // Normalizes SAN tokens by stripping check/checkmate markers before prefix matching.
        if (!Array.isArray(SanHistory) || SanHistory.length === Zero) {
            return '';
        }
        const Normalized = SanHistory.map((Token) => String(Token || '').replace(/[+#!?]+$/g, '')).join(' ');
        for (let Index = Zero; Index < this.SortedBook.length; Index += One) {
            const Entry = this.SortedBook[Index];
            if (Normalized === Entry.Moves || Normalized.startsWith(`${Entry.Moves} `)) {
                return Entry.Name;
            }
        }
        return '';
    }
}
