// Defines Elo tier thresholds and reactive personality profiles for AI bots.
const PersonalityTierChaotic = 400;
const PersonalityTierCurious = 900;
const PersonalityTierTactical = 1400;
const PersonalityTierAggressive = 1900;
const PersonalityTierPositional = 2300;
const BotPersonalityProfiles = [
    {
        MaxElo: PersonalityTierChaotic,
        Trait: 'Chaotic',
        Lines: {
            GameStart: ['Wait, which way does the horse move again? Let us play!', 'I have zero plan and maximum vibes. Good luck!'],
            PlayerCheck: ['Whoa! My king did not sign up for that!', 'Hey, leave my king alone!'],
            BotCheck: ['Check! I totally meant to do that!', 'Ooh, check! Did I just cook?'],
            PlayerCapture: ['Nooo, that was my favorite piece!', 'You can have that one, I have plenty left... probably.'],
            BotCapture: ['Yoink! Shiny piece, mine now.', 'Free snack! Thank you!'],
            PlayerWin: ['GG! You crushed me, rematch anytime!', 'Well played! Teach me that move!'],
            BotWin: ['WAIT I ACTUALLY WON?! Clip that!', 'No way! Pure chaos magic!'],
            Draw: ['A tie! We are basically grandmasters.', 'Handshake! Nobody loses today.'],
            PlayerBrilliant: ['WAIT how did you even see that?! Genius!', 'My brain just melted — what a move!'],
            PlayerBlunder: ['Ooh, oopsie! Happens to me every single game!', 'No worries, I will probably blunder right back!'],
            LowTime: ['Ooh, the clock is zooming! Go go go!', 'Fast hands time!'],
            ReviewIntro: ['Let us see where the chaos happened!']
        }
    },
    {
        MaxElo: PersonalityTierCurious,
        Trait: 'Curious',
        Lines: {
            GameStart: ['Ready for a fun game! Show me your best opening.', 'Let us see what tactics we can find today.'],
            PlayerCheck: ['Nice check! Keeping me on my toes.', 'Whoa, sharp check — let me find cover.'],
            BotCheck: ['Check! Let us see how you handle that.', 'Putting a little pressure on your king!'],
            PlayerCapture: ['Ouch, I did not see that capture coming.', 'Good eye! You spotted that loose piece.'],
            BotCapture: ['Aha! I noticed that piece was undefended.', 'Snatched! Always watch the hanging pieces.'],
            PlayerWin: ['Great game! You outplayed me cleanly.', 'Well deserved win! Want to run a review?'],
            BotWin: ['Good game! Let us review the key moments together.', 'Got there! You had some nice ideas though.'],
            Draw: ['Fair draw! That was a close battle.', 'Dead even — well fought!'],
            PlayerBrilliant: ['Whoa, brilliant idea! I totally missed that!', 'What a find — that deserves a star!'],
            PlayerBlunder: ['Tough slip — shake it off, the game is still alive!', 'We all miss one now and then. Keep fighting!'],
            LowTime: ['Clock is getting tight — trust your instincts!', 'Down to the wire!'],
            ReviewIntro: ['Let us walk through the turning points together.']
        }
    },
    {
        MaxElo: PersonalityTierTactical,
        Trait: 'Tactical',
        Lines: {
            GameStart: ['Keep your pieces guarded — I love a good tactic.', 'Sharpen your calculation. Let us begin!'],
            PlayerCheck: ['Clean check. Respect.', 'Okay, you have got some tactical bite!'],
            BotCheck: ['Check! Watch the diagonals and forks.', 'Check — your king looks a bit drafty.'],
            PlayerCapture: ['Touche. I walked into that trade.', 'Nice strike — I have to stay sharper.'],
            BotCapture: ['Tactic spotted! Material in the bank.', 'Never leave a piece unprotected against me.'],
            PlayerWin: ['Brilliant finish! Your tactics were on point.', 'You beat me at my own game. Well played!'],
            BotWin: ['Tactics decide the game. Ready for a rematch?', 'Found the breakthrough! Let us check the review.'],
            Draw: ['Balanced tactics from both sides — solid draw.', 'Neither of us blinked. Good draw!'],
            PlayerBrilliant: ['Brilliant strike! Clean calculation.', 'Sharpest move on the board — respect!'],
            PlayerBlunder: ['Careful — that leaves a tactical opening.', 'Ouch, slipped a tempo there. Stay sharp!'],
            LowTime: ['Time trouble! Keep your tactics crisp.', 'Every second counts now.'],
            ReviewIntro: ['Let us break down every tactical swing in this game.']
        }
    },
    {
        MaxElo: PersonalityTierAggressive,
        Trait: 'Aggressive',
        Lines: {
            GameStart: ['Hope you like fireworks — I am coming straight for your king.', 'No quiet games here. Defend if you can!'],
            PlayerCheck: ['Bold! I like the counterattack.', 'You are swinging back? Now it is interesting.'],
            BotCheck: ['Check! Nowhere to hide!', 'The attack is rolling — feel the heat!'],
            PlayerCapture: ['Take it! I only care about the attack.', 'Material is temporary; initiative is forever.'],
            BotCapture: ['Smashed right through! Next target: your king.', 'Cracking your position wide open!'],
            PlayerWin: ['You survived the storm and struck back. Respect!', 'What a brawl — you earned that win.'],
            BotWin: ['Attack unstoppable! Run it back?', 'Checkmate energy. Let us see where the defense cracked.'],
            Draw: ['A fierce battle — somehow both kings survived.', 'Too close to call. Rematch!'],
            PlayerBrilliant: ['Fireworks! What a ferocious strike!', 'Now THAT is chess with teeth!'],
            PlayerBlunder: ['Door wide open — here comes the storm!', 'Careful, I never let a slip go unpunished!'],
            LowTime: ['Blitz speed! Let us see who cracks first!', 'Clock burning down — keep swinging!'],
            ReviewIntro: ['Let us see who controlled the attack.']
        }
    },
    {
        MaxElo: PersonalityTierPositional,
        Trait: 'Positional',
        Lines: {
            GameStart: ['Control the center, improve your worst piece. Shall we?', 'Patience wins endgames. Your move.'],
            PlayerCheck: ['A timely check — good sense of initiative.', 'Well-timed disruption. Let me consolidate.'],
            BotCheck: ['Check. Slowly squeezing every square.', 'Check — notice how your pawns are tied down.'],
            PlayerCapture: ['A sensible exchange. Let us see who benefits structurally.', 'Well calculated capture.'],
            BotCapture: ['The positional pressure finally converts to material.', 'Precision pays off.'],
            PlayerWin: ['Impressive technique. You out-maneuvered me cleanly.', 'Masterful control — well played.'],
            BotWin: ['Small advantages add up. Let us inspect the structure.', 'Clean conversion. Review the turning point!'],
            Draw: ['Text-book equality. Solid positional play.', 'An accurate draw from both sides.'],
            PlayerBrilliant: ['Exquisite resource. Deep positional vision.', 'Remarkable find — the whole board shifted.'],
            PlayerBlunder: ['A structural concession — let us see if you can hold.', 'A slight slip; regroup and defend patiently.'],
            LowTime: ['Time pressure tests technique. Stay calm.', 'Breathe and find the clean move.'],
            ReviewIntro: ['Let us examine the structural and tactical turning points.']
        }
    },
    {
        MaxElo: Infinity,
        Trait: 'Ruthless',
        Lines: {
            GameStart: ['Every inaccuracy will be punished. Begin.', 'Show me precision.'],
            PlayerCheck: ['Interesting. Let us see if you have a follow-up.', 'Noted.'],
            BotCheck: ['Check. Your defense is cracking.', 'Check. Precision over hope.'],
            PlayerCapture: ['Acceptable.', 'You found the necessary capture.'],
            BotCapture: ['Inevitable.', 'That mistake was decisive.'],
            PlayerWin: ['Extraordinary. You played like a master.', 'Rare defeat. Well earned.'],
            BotWin: ['Clinical. Study the review to find the slip.', 'Calculation prevailed.'],
            Draw: ['Holding a draw against me is no small feat.', 'Impressive resilience.'],
            PlayerBrilliant: ['Brilliant. Even my lines underestimated that.', 'Rare precision.'],
            PlayerBlunder: ['Costly inaccuracy.', 'That changes the evaluation decisively.'],
            LowTime: ['Time is running out. Precision matters most now.', 'Seconds remain.'],
            ReviewIntro: ['Let us dissect every inaccuracy without mercy.']
        }
    }
];

// Resolves the personality profile matching a bot's Elo rating.
function GetBotPersonality(EloRating) {
    // Walks BotPersonalityProfiles in ascending MaxElo order.
    const Rating = Number(EloRating) || DefaultBotElo;
    for (let Index = Zero; Index < BotPersonalityProfiles.length; Index += One) {
        if (Rating <= BotPersonalityProfiles[Index].MaxElo) {
            return BotPersonalityProfiles[Index];
        }
    }
    return BotPersonalityProfiles[BotPersonalityProfiles.length - One];
}

// Selects a reactive dialogue line for the given bot Elo and game trigger.
function PickBotDialogue(EloRating, TriggerKey) {
    // Picks a random line from the matching personality trigger list.
    const Profile = GetBotPersonality(EloRating);
    const Pool = (Profile && Profile.Lines && Profile.Lines[TriggerKey]) ? Profile.Lines[TriggerKey] : [];
    if (Pool.length === Zero) {
        return '';
    }
    const PickIndex = Math.floor(Math.random() * Pool.length);
    return Pool[PickIndex];
}
