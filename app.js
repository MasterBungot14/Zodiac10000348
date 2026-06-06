/* ============================================================
   Astro Paws — Horoscope & Real Pet Match Engine
   ============================================================ */

// ─── Zodiac Data ────────────────────────────────────────────
const ZODIAC_SIGNS = [
    {
        name: 'Aries', symbol: '♈', emoji: '🐏', element: 'Fire',
        dateRange: 'Mar 21 – Apr 19', monthRange: [[3,21],[4,19]],
        traits: ['Bold', 'Ambitious', 'Energetic', 'Competitive'],
        color: '#FF6B6B', ruling: 'Mars',
        personality: 'active-leader',
        horoscopes: [
            'A surge of fiery energy ignites your ambitions today. Trust the spark within — bold moves lead to brilliant outcomes.',
            'The stars align to fuel your courage. An unexpected opportunity awaits those brave enough to seize it.',
            'Your pioneering spirit is your superpower today. Channel your restless energy into a passion project that sets your soul ablaze.'
        ]
    },
    {
        name: 'Taurus', symbol: '♉', emoji: '🐂', element: 'Earth',
        dateRange: 'Apr 20 – May 20', monthRange: [[4,20],[5,20]],
        traits: ['Reliable', 'Patient', 'Devoted', 'Sensual'],
        color: '#34d399', ruling: 'Venus',
        personality: 'steady-loyal',
        horoscopes: [
            'Steady hands build lasting empires. Today, your patience transforms into tangible rewards. Savor every moment.',
            'Venus blesses your path with beauty and abundance. A grounding ritual will anchor your wildest dreams into reality.',
            'Your earthy resilience shines brightest now. Plant seeds of intention — they will blossom into magnificent gardens.'
        ]
    },
    {
        name: 'Gemini', symbol: '♊', emoji: '👯', element: 'Air',
        dateRange: 'May 21 – Jun 20', monthRange: [[5,21],[6,20]],
        traits: ['Curious', 'Adaptable', 'Witty', 'Expressive'],
        color: '#FECA57', ruling: 'Mercury',
        personality: 'social-curious',
        horoscopes: [
            'Your mind dances between brilliant ideas like starlight across the cosmos. Write them down — genius is fleeting.',
            'Conversations hold hidden treasures today. A chance encounter may reveal the answer you\'ve been seeking.',
            'The duality within you is your greatest asset. Embrace both sides and watch the world open its doors.'
        ]
    },
    {
        name: 'Cancer', symbol: '♋', emoji: '🦀', element: 'Water',
        dateRange: 'Jun 21 – Jul 22', monthRange: [[6,21],[7,22]],
        traits: ['Nurturing', 'Intuitive', 'Emotional', 'Protective'],
        color: '#c4b5fd', ruling: 'Moon',
        personality: 'nurturing-home',
        horoscopes: [
            'The moon whispers secrets of the heart. Listen closely — your intuition is a compass guiding you home.',
            'Emotional tides run deep today. Let vulnerability be your strength; those who love you will hold you tighter.',
            'Your nurturing spirit creates a sanctuary for wandering souls. The universe rewards your boundless compassion.'
        ]
    },
    {
        name: 'Leo', symbol: '♌', emoji: '🦁', element: 'Fire',
        dateRange: 'Jul 23 – Aug 22', monthRange: [[7,23],[8,22]],
        traits: ['Charismatic', 'Generous', 'Dramatic', 'Warm'],
        color: '#fbbf24', ruling: 'Sun',
        personality: 'showstopper-warm',
        horoscopes: [
            'You were born to shine, and today the stage is yours. Let your golden light illuminate every corner of the world.',
            'Royal energy surrounds you. Your natural magnetism draws admirers and opportunities like moths to a flame.',
            'The sun crowns you with confidence. Lead with heart, roar with passion — your pride will follow.'
        ]
    },
    {
        name: 'Virgo', symbol: '♍', emoji: '👼', element: 'Earth',
        dateRange: 'Aug 23 – Sep 22', monthRange: [[8,23],[9,22]],
        traits: ['Analytical', 'Practical', 'Meticulous', 'Kind'],
        color: '#a3e635', ruling: 'Mercury',
        personality: 'calm-meticulous',
        horoscopes: [
            'Your keen eye for detail reveals hidden patterns in the chaos. Today, precision is your magic wand.',
            'Mercury sharpens your mind to diamond clarity. Organize your thoughts and watch complex puzzles solve themselves.',
            'Your quiet devotion to excellence speaks louder than words. The cosmos notices every careful step you take.'
        ]
    },
    {
        name: 'Libra', symbol: '♎', emoji: '⚖️', element: 'Air',
        dateRange: 'Sep 23 – Oct 22', monthRange: [[9,23],[10,22]],
        traits: ['Diplomatic', 'Harmonious', 'Graceful', 'Social'],
        color: '#f9a8d4', ruling: 'Venus',
        personality: 'social-elegant',
        horoscopes: [
            'Balance is not stillness — it\'s the art of dancing between opposites. Today, find harmony in the beautiful chaos.',
            'Venus adorns your world with elegance. Aesthetic choices made now will resonate with timeless beauty.',
            'Your gift for connection weaves golden threads between hearts. A meaningful partnership blooms under tonight\'s stars.'
        ]
    },
    {
        name: 'Scorpio', symbol: '♏', emoji: '🦂', element: 'Water',
        dateRange: 'Oct 23 – Nov 21', monthRange: [[10,23],[11,21]],
        traits: ['Intense', 'Mysterious', 'Passionate', 'Resourceful'],
        color: '#dc2626', ruling: 'Pluto',
        personality: 'intense-independent',
        horoscopes: [
            'Beneath still waters, volcanic power stirs. Today, your transformative energy reshapes destiny itself.',
            'The phoenix within you demands rebirth. Release what no longer serves you and rise from the ashes, renewed.',
            'Your penetrating gaze sees through every veil. Trust the depths of your perception — the truth is your ally.'
        ]
    },
    {
        name: 'Sagittarius', symbol: '♐', emoji: '🏹', element: 'Fire',
        dateRange: 'Nov 22 – Dec 21', monthRange: [[11,22],[12,21]],
        traits: ['Optimistic', 'Adventurous', 'Philosophical', 'Free-spirited'],
        color: '#7c3aed', ruling: 'Jupiter',
        personality: 'adventurous-free',
        horoscopes: [
            'The arrow of truth flies straight and far. Your adventurous spirit leads you to uncharted territories of wonder.',
            'Jupiter expands your horizons beyond imagination. Every journey begins with a single step — take it boldly.',
            'Your infectious optimism lights up the darkest nights. Share your wisdom freely; the universe returns it tenfold.'
        ]
    },
    {
        name: 'Capricorn', symbol: '♑', emoji: '🐐', element: 'Earth',
        dateRange: 'Dec 22 – Jan 19', monthRange: [[12,22],[1,19]],
        traits: ['Disciplined', 'Ambitious', 'Wise', 'Responsible'],
        color: '#64748b', ruling: 'Saturn',
        personality: 'disciplined-loyal',
        horoscopes: [
            'Mountain summits await those who climb with purpose. Your relentless determination carves pathways through stone.',
            'Saturn rewards your discipline with lasting achievement. The foundation you build today will stand for generations.',
            'Your ancient wisdom speaks through every calculated move. Trust the long game — empires are built brick by brick.'
        ]
    },
    {
        name: 'Aquarius', symbol: '♒', emoji: '🏺', element: 'Air',
        dateRange: 'Jan 20 – Feb 18', monthRange: [[1,20],[2,18]],
        traits: ['Innovative', 'Humanitarian', 'Independent', 'Visionary'],
        color: '#22d3ee', ruling: 'Uranus',
        personality: 'unique-independent',
        horoscopes: [
            'Your revolutionary ideas are ahead of their time. Today, the world catches up to your visionary brilliance.',
            'Uranus sparks electric inspiration. A flash of genius could change everything — don\'t dismiss the unconventional.',
            'Your humanitarian heart beats for collective liberation. Channel your independence into building bridges, not walls.'
        ]
    },
    {
        name: 'Pisces', symbol: '♓', emoji: '🐟', element: 'Water',
        dateRange: 'Feb 19 – Mar 20', monthRange: [[2,19],[3,20]],
        traits: ['Empathetic', 'Artistic', 'Intuitive', 'Spiritual'],
        color: '#a78bfa', ruling: 'Neptune',
        personality: 'gentle-dreamy',
        horoscopes: [
            'The cosmic ocean calls you into its dreamy depths. Swim freely — your imagination is the compass to treasures untold.',
            'Neptune\'s mist parts to reveal divine inspiration. Your artistic vision holds the power to move mountains and hearts.',
            'Your empathic gift connects you to the pulse of the universe. Channel these visions into art that heals the world.'
        ]
    }
];

// ─── Real Pet Breed Database ────────────────────────────────
// Each pet has: breed, type, emoji, matchPersonalities[], why,
// petTraits, care { energy, grooming, space, social }, suitableSpaces
const PET_DATABASE = [
    // ── Dogs ──
    {
        breed: 'Golden Retriever', type: 'Dog', emoji: '🐕',
        matchPersonalities: ['nurturing-home', 'social-curious', 'showstopper-warm', 'social-elegant'],
        why: 'Golden Retrievers radiate the same warmth and loyalty as your cosmic energy. They thrive on love, companionship, and bringing joy to everyone around them.',
        petTraits: ['Loyal', 'Friendly', 'Gentle', 'Playful'],
        care: { energy: 4, grooming: 3, space: 4, social: 5 },
        suitableSpaces: ['house', 'farm'],
        funFact: 'Golden Retrievers can carry an egg in their mouth without breaking it — that\'s how gentle they are.'
    },
    {
        breed: 'Border Collie', type: 'Dog', emoji: '🐕‍🦺',
        matchPersonalities: ['active-leader', 'adventurous-free', 'disciplined-loyal'],
        why: 'Border Collies match your incredible drive and intelligence. The most energetic souls need the most brilliant companions.',
        petTraits: ['Intelligent', 'Athletic', 'Focused', 'Loyal'],
        care: { energy: 5, grooming: 3, space: 5, social: 4 },
        suitableSpaces: ['house', 'farm'],
        funFact: 'Border Collies are considered the most intelligent dog breed and can learn over 1,000 words.'
    },
    {
        breed: 'Shiba Inu', type: 'Dog', emoji: '🐕',
        matchPersonalities: ['intense-independent', 'unique-independent', 'calm-meticulous'],
        why: 'Like you, Shiba Inus are fiercely independent spirits with a quiet intensity. They choose their people carefully — just like you.',
        petTraits: ['Independent', 'Dignified', 'Clean', 'Alert'],
        care: { energy: 3, grooming: 3, space: 3, social: 2 },
        suitableSpaces: ['apartment', 'house', 'farm'],
        funFact: 'Shiba Inus are one of the oldest dog breeds and are famously cat-like in their independence.'
    },
    {
        breed: 'Labrador', type: 'Dog', emoji: '🦮',
        matchPersonalities: ['social-curious', 'active-leader', 'nurturing-home', 'showstopper-warm'],
        why: 'Labradors embody your social butterfly energy and boundless enthusiasm. Together, you\'ll never have a dull moment.',
        petTraits: ['Outgoing', 'Active', 'Affectionate', 'Versatile'],
        care: { energy: 4, grooming: 2, space: 4, social: 5 },
        suitableSpaces: ['house', 'farm'],
        funFact: 'Labradors have webbed toes and an otter-like tail, making them natural-born swimmers.'
    },
    {
        breed: 'Cavalier King Charles', type: 'Dog', emoji: '🐶',
        matchPersonalities: ['gentle-dreamy', 'nurturing-home', 'social-elegant', 'steady-loyal'],
        why: 'This regal little companion mirrors your gentle, loving spirit. They\'re happiest curled up beside the person they adore.',
        petTraits: ['Gentle', 'Graceful', 'Affectionate', 'Adaptable'],
        care: { energy: 2, grooming: 3, space: 2, social: 4 },
        suitableSpaces: ['apartment', 'house'],
        funFact: 'Cavalier King Charles Spaniels were beloved by British royalty and would warm the laps of queens.'
    },
    {
        breed: 'Husky', type: 'Dog', emoji: '🐺',
        matchPersonalities: ['adventurous-free', 'active-leader', 'unique-independent'],
        why: 'Huskies share your love of adventure and your wild, free-spirited soul. Together, you\'ll conquer any trail.',
        petTraits: ['Adventurous', 'Vocal', 'Athletic', 'Pack-oriented'],
        care: { energy: 5, grooming: 4, space: 5, social: 4 },
        suitableSpaces: ['house', 'farm'],
        funFact: 'Huskies can run over 100 miles per day and their eyes can be two different colors.'
    },

    // ── Cats ──
    {
        breed: 'Maine Coon', type: 'Cat', emoji: '🐱',
        matchPersonalities: ['steady-loyal', 'nurturing-home', 'social-curious'],
        why: 'Maine Coons are the gentle giants of the cat world — loyal, loving, and endlessly patient, just like your earthly soul.',
        petTraits: ['Gentle Giant', 'Playful', 'Social', 'Water-loving'],
        care: { energy: 3, grooming: 4, space: 3, social: 4 },
        suitableSpaces: ['apartment', 'house', 'farm'],
        funFact: 'Maine Coons are one of the largest domestic cats and can weigh up to 25 pounds.'
    },
    {
        breed: 'Siamese Cat', type: 'Cat', emoji: '🐈',
        matchPersonalities: ['social-curious', 'showstopper-warm', 'social-elegant'],
        why: 'Siamese cats are dramatic, vocal, and utterly captivating — a mirror of your magnetic personality.',
        petTraits: ['Vocal', 'Intelligent', 'Social', 'Elegant'],
        care: { energy: 3, grooming: 2, space: 2, social: 5 },
        suitableSpaces: ['apartment', 'house'],
        funFact: 'Siamese cats are born completely white and develop their color points within the first few weeks.'
    },
    {
        breed: 'Russian Blue', type: 'Cat', emoji: '🐈‍⬛',
        matchPersonalities: ['calm-meticulous', 'intense-independent', 'gentle-dreamy'],
        why: 'Russian Blues are quietly elegant and deeply intuitive. They sense moods before words are spoken — much like you.',
        petTraits: ['Quiet', 'Intelligent', 'Reserved', 'Loyal'],
        care: { energy: 2, grooming: 2, space: 2, social: 2 },
        suitableSpaces: ['apartment', 'house'],
        funFact: 'Russian Blues are hypoallergenic and produce less of the protein that causes cat allergies.'
    },
    {
        breed: 'Bengal Cat', type: 'Cat', emoji: '🐆',
        matchPersonalities: ['active-leader', 'adventurous-free', 'unique-independent'],
        why: 'Bengal cats have the soul of a wildcat and the heart of a companion — perfect for your untamed spirit.',
        petTraits: ['Athletic', 'Striking', 'Curious', 'Energetic'],
        care: { energy: 4, grooming: 2, space: 3, social: 3 },
        suitableSpaces: ['house', 'farm'],
        funFact: 'Bengal cats love water and some will even join their owners in the shower.'
    },
    {
        breed: 'Ragdoll Cat', type: 'Cat', emoji: '🐱',
        matchPersonalities: ['gentle-dreamy', 'nurturing-home', 'steady-loyal', 'social-elegant'],
        why: 'Ragdolls go limp with contentment when held — they embody the peaceful, trusting energy your spirit radiates.',
        petTraits: ['Docile', 'Affectionate', 'Calm', 'Beautiful'],
        care: { energy: 2, grooming: 3, space: 2, social: 4 },
        suitableSpaces: ['apartment', 'house'],
        funFact: 'Ragdolls are called "puppy cats" because they follow their owners from room to room.'
    },

    // ── Small Animals ──
    {
        breed: 'Holland Lop Rabbit', type: 'Rabbit', emoji: '🐰',
        matchPersonalities: ['gentle-dreamy', 'nurturing-home', 'calm-meticulous'],
        why: 'These floppy-eared sweethearts share your gentle, dreamy nature. Watching them binky brings pure cosmic joy.',
        petTraits: ['Sweet', 'Quiet', 'Curious', 'Cuddly'],
        care: { energy: 2, grooming: 3, space: 2, social: 3 },
        suitableSpaces: ['apartment', 'house'],
        funFact: 'Happy rabbits do a move called a "binky" — they jump and twist mid-air from sheer joy.'
    },
    {
        breed: 'Cockatiel', type: 'Bird', emoji: '🦜',
        matchPersonalities: ['social-curious', 'showstopper-warm', 'social-elegant'],
        why: 'Cockatiels are little performers that love to sing, whistle, and charm everyone they meet — just like you.',
        petTraits: ['Musical', 'Social', 'Affectionate', 'Smart'],
        care: { energy: 3, grooming: 2, space: 2, social: 4 },
        suitableSpaces: ['apartment', 'house'],
        funFact: 'Cockatiels can learn to whistle entire songs and some can even mimic phrases.'
    },
    {
        breed: 'Leopard Gecko', type: 'Reptile', emoji: '🦎',
        matchPersonalities: ['unique-independent', 'intense-independent', 'calm-meticulous'],
        why: 'Leopard Geckos are low-key, mysterious, and absolutely unique — a pet as fascinatingly individual as you.',
        petTraits: ['Low-maintenance', 'Unique', 'Calm', 'Nocturnal'],
        care: { energy: 1, grooming: 1, space: 1, social: 1 },
        suitableSpaces: ['apartment', 'house'],
        funFact: 'Leopard Geckos smile naturally and are one of the few geckos that have eyelids.'
    },
    {
        breed: 'Syrian Hamster', type: 'Hamster', emoji: '🐹',
        matchPersonalities: ['calm-meticulous', 'disciplined-loyal', 'unique-independent'],
        why: 'Hamsters are industrious little architects who build elaborate burrows — your disciplined, detail-oriented kindred spirit.',
        petTraits: ['Independent', 'Curious', 'Nocturnal', 'Adorable'],
        care: { energy: 2, grooming: 1, space: 1, social: 2 },
        suitableSpaces: ['apartment', 'house'],
        funFact: 'Hamsters can run up to 5 miles a night on their wheels — tiny athletes with big energy.'
    },
    {
        breed: 'Betta Fish', type: 'Fish', emoji: '🐠',
        matchPersonalities: ['intense-independent', 'gentle-dreamy', 'calm-meticulous'],
        why: 'Betta fish are stunning, solitary beauties with flowing fins that ripple like cosmic nebulae — mesmerizing, just like you.',
        petTraits: ['Elegant', 'Independent', 'Vibrant', 'Peaceful'],
        care: { energy: 1, grooming: 2, space: 1, social: 1 },
        suitableSpaces: ['apartment', 'house'],
        funFact: 'Betta fish can recognize their owners and will swim excitedly when they see a familiar face.'
    },
    {
        breed: 'Corgi', type: 'Dog', emoji: '🐕',
        matchPersonalities: ['steady-loyal', 'social-curious', 'disciplined-loyal', 'showstopper-warm'],
        why: 'Corgis are surprisingly mighty in a compact body — loyal, smart, and endlessly charming. A perfect match for your grounded energy.',
        petTraits: ['Loyal', 'Intelligent', 'Playful', 'Compact'],
        care: { energy: 3, grooming: 3, space: 3, social: 4 },
        suitableSpaces: ['apartment', 'house', 'farm'],
        funFact: 'Welsh legend says corgis were ridden by fairies — the markings on their backs are fairy saddle marks.'
    },
    {
        breed: 'African Grey Parrot', type: 'Bird', emoji: '🦜',
        matchPersonalities: ['social-curious', 'unique-independent', 'calm-meticulous'],
        why: 'African Greys are the intellectuals of the bird world with vocabularies of over 1,000 words — the perfect conversationalist for your brilliant mind.',
        petTraits: ['Genius', 'Talkative', 'Loyal', 'Complex'],
        care: { energy: 3, grooming: 2, space: 3, social: 5 },
        suitableSpaces: ['house', 'farm'],
        funFact: 'African Grey Parrots can understand concepts like shape, color, and even zero — rivaling primate intelligence.'
    }
];

// ─── Cosmic Pet Facts ────────────────────────────────────────
const COSMIC_FACTS = [
    'Ancient Egyptians worshipped cats as divine and believed they carried cosmic energy from the stars.',
    'In Chinese astrology, each zodiac year is represented by an animal — your birth year animal may complement your pet match.',
    'Dogs can detect human emotions through scent — they literally smell your cosmic energy shifts.',
    'Cats purr at a frequency of 25-150 Hz, which promotes healing — they\'re basically furry sound healers.',
    'The Babylonians created the zodiac around 1000 BCE, and they kept dogs, cats, and birds as sacred companions.',
    'Goldfish can live for over 40 years — they\'re committed cosmic partners for life.',
    'Horses were considered sacred by multiple zodiac-using civilizations, believed to carry messages from the gods.',
    'The ancient Greeks believed that dolphins were star-sent guardians — hence Delphinus, the dolphin constellation.',
    'Rabbits have nearly 360-degree vision — they see the world in ways we can only dream of.',
    'Birds migrate using the Earth\'s magnetic field — they literally navigate by cosmic forces.',
    'Parrots can live 60+ years, meaning your cosmic companion could be with you through multiple Saturn returns.',
    'Ancient astrologers often kept snakes as pets, believing they could channel the wisdom of the serpent constellation.'
];

// ─── Pet-Type Compatibility Definitions ──────────────────────
const PET_TYPE_COMPAT = {
    'Dog':     { Fire: 92, Earth: 88, Air: 80, Water: 75 },
    'Cat':     { Fire: 70, Earth: 85, Air: 78, Water: 90 },
    'Rabbit':  { Fire: 55, Earth: 80, Air: 65, Water: 88 },
    'Bird':    { Fire: 78, Earth: 60, Air: 95, Water: 65 },
    'Reptile': { Fire: 60, Earth: 75, Air: 55, Water: 70 },
    'Hamster': { Fire: 50, Earth: 82, Air: 68, Water: 72 },
    'Fish':    { Fire: 45, Earth: 65, Air: 50, Water: 95 }
};

// ─── State ────────────────────────────────────────────────
let selectedTraits = [];
let selectedSpace = null;
let userData = null;
let selectedColor = '#a78bfa'; // default theme color
let currentPet = null;
let currentPetStats = { hp: 100, atk: 50, spd: 50, def: 50 };
let baselinePetStats = { hp: 100, atk: 50, spd: 50, def: 50 };
let maxPointsBudget = 350;

// ─── Initialize ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    initStarfield();
    initParticles();
    initZodiacWheel();
    initTraitButtons();
    initSpaceButtons();
    initColorOptions();
    initCustomizeListeners();
});

// ─── Color Options ──────────────────────────────────────────
function initColorOptions() {
    const colorOptions = document.querySelectorAll('#color-options .color-btn');
    const customColorInput = document.getElementById('custom-color');

    colorOptions.forEach(btn => {
        btn.addEventListener('click', () => {
            colorOptions.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedColor = btn.dataset.color;
            customColorInput.value = selectedColor;
        });
    });

    customColorInput.addEventListener('input', (e) => {
        colorOptions.forEach(b => b.classList.remove('selected'));
        selectedColor = e.target.value;
    });
}

// ─── Customize Listeners ────────────────────────────────────
function initCustomizeListeners() {
    const toggleBtn = document.getElementById('btn-customize-toggle');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', toggleCustomizePanel);
    }
    const resetBtn = document.getElementById('btn-reset-stats');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetStatSliders);
    }
    const saveBtn = document.getElementById('btn-save-custom');
    if (saveBtn) {
        saveBtn.addEventListener('click', savePetCustomizations);
    }

    ['hp', 'atk', 'spd', 'def'].forEach(stat => {
        const slider = document.getElementById(`slider-${stat}`);
        if (slider) {
            slider.addEventListener('input', handleStatChange);
        }
    });
}

// ─── Starfield ─────────────────────────────────────────────
function initStarfield() {
    const canvas = document.getElementById('starfield');
    const ctx = canvas.getContext('2d');
    let stars = [];
    let shootingStars = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        createStars();
    }

    function createStars() {
        stars = [];
        const count = Math.floor((canvas.width * canvas.height) / 2800);
        for (let i = 0; i < count; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 1.5 + 0.3,
                alpha: Math.random(),
                speed: Math.random() * 0.02 + 0.005,
                phase: Math.random() * Math.PI * 2
            });
        }
    }

    function addShootingStar() {
        if (Math.random() < 0.004) {
            shootingStars.push({
                x: Math.random() * canvas.width,
                y: 0,
                len: Math.random() * 80 + 40,
                speed: Math.random() * 8 + 4,
                angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
                alpha: 1,
                decay: Math.random() * 0.02 + 0.01
            });
        }
    }

    function draw(time) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Nebula glow
        const grd = ctx.createRadialGradient(
            canvas.width * 0.3, canvas.height * 0.4, 0,
            canvas.width * 0.3, canvas.height * 0.4, canvas.width * 0.5
        );
        grd.addColorStop(0, 'rgba(99, 60, 180, 0.04)');
        grd.addColorStop(0.5, 'rgba(167, 139, 250, 0.02)');
        grd.addColorStop(1, 'transparent');
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const grd2 = ctx.createRadialGradient(
            canvas.width * 0.7, canvas.height * 0.6, 0,
            canvas.width * 0.7, canvas.height * 0.6, canvas.width * 0.4
        );
        grd2.addColorStop(0, 'rgba(244, 114, 182, 0.03)');
        grd2.addColorStop(1, 'transparent');
        ctx.fillStyle = grd2;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Stars
        stars.forEach(star => {
            const twinkle = Math.sin(time * star.speed + star.phase) * 0.5 + 0.5;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(220, 220, 255, ${star.alpha * twinkle})`;
            ctx.fill();

            if (star.r > 1.2) {
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.r * 2.5, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(167, 139, 250, ${0.05 * twinkle})`;
                ctx.fill();
            }
        });

        // Shooting stars
        addShootingStar();
        shootingStars = shootingStars.filter(s => s.alpha > 0);
        shootingStars.forEach(s => {
            const ex = s.x + Math.cos(s.angle) * s.len;
            const ey = s.y + Math.sin(s.angle) * s.len;
            const gradient = ctx.createLinearGradient(s.x, s.y, ex, ey);
            gradient.addColorStop(0, `rgba(255, 255, 255, 0)`);
            gradient.addColorStop(1, `rgba(255, 255, 255, ${s.alpha})`);
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(ex, ey);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1.5;
            ctx.stroke();
            s.x += Math.cos(s.angle) * s.speed;
            s.y += Math.sin(s.angle) * s.speed;
            s.alpha -= s.decay;
        });

        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(draw);
}

// ─── Floating Particles ────────────────────────────────────
function initParticles() {
    const container = document.getElementById('particles');
    const colors = ['var(--accent-primary)', 'var(--accent-warm)', 'var(--accent-cyan)', 'var(--accent-gold)'];

    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 4 + 2;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        p.style.animationDuration = (Math.random() * 15 + 10) + 's';
        p.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(p);
    }
}

// ─── Zodiac Wheel ──────────────────────────────────────────
function initZodiacWheel() {
    const wheel = document.getElementById('zodiac-wheel');
    const signs = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];

    signs.forEach((sign, i) => {
        const el = document.createElement('div');
        el.className = 'wheel-sign';
        el.textContent = sign;
        const angle = (i * 30) - 90;
        const rad = angle * Math.PI / 180;
        const radius = 72;
        const x = Math.cos(rad) * radius;
        const y = Math.sin(rad) * radius;
        el.style.left = `calc(50% + ${x}px - 18px)`;
        el.style.top = `calc(50% + ${y}px - 18px)`;
        wheel.appendChild(el);
    });
}

// ─── Trait Buttons ─────────────────────────────────────────
function initTraitButtons() {
    document.querySelectorAll('.trait-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const trait = btn.dataset.trait;
            if (btn.classList.contains('selected')) {
                btn.classList.remove('selected');
                selectedTraits = selectedTraits.filter(t => t !== trait);
            } else {
                if (selectedTraits.length < 3) {
                    btn.classList.add('selected');
                    selectedTraits.push(trait);
                }
            }
        });
    });
}

// ─── Space Buttons ──────────────────────────────────────────
function initSpaceButtons() {
    document.querySelectorAll('.space-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.space-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedSpace = btn.dataset.space;
        });
    });
}

// ─── Section Navigation ─────────────────────────────────────
function showSection(id) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(id);
    if (target) {
        target.scrollTop = 0;
        setTimeout(() => target.classList.add('active'), 50);
    }
}

// ─── Reset & Restart ─────────────────────────────────────────
function resetAndRestart() {
    // Reset stat bars
    ['stat-love', 'stat-career', 'stat-health', 'stat-luck'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.width = '0';
    });

    const matchFill = document.getElementById('match-fill-primary');
    if (matchFill) matchFill.style.width = '0';

    document.querySelectorAll('.compat-bar-fill').forEach(bar => {
        bar.style.width = '0';
    });

    // Reset RPG stat fills
    ['fill-hp', 'fill-atk', 'fill-spd', 'fill-def'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.width = '0';
    });

    // Reset pet card theme and clear sprite image
    const card = document.getElementById('pet-card-primary');
    if (card) {
        card.style.borderColor = '';
        card.style.boxShadow = '';
    }
    const wrapper = document.getElementById('pet-image-primary');
    if (wrapper) {
        wrapper.style.borderColor = '';
        wrapper.style.boxShadow = '';
        wrapper.style.backgroundImage = '';
        wrapper.style.backgroundSize = '';
        wrapper.style.backgroundPosition = '';
        wrapper.textContent = '';
    }

    // Hide customize panel
    const panel = document.getElementById('customize-panel');
    if (panel) panel.style.display = 'none';

    showSection('form-section');
}

// ─── Form Submit ─────────────────────────────────────────────
function handleFormSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('user-name').value.trim();
    const birthDate = document.getElementById('birth-date').value;
    const birthTime = document.getElementById('birth-time').value;

    if (!name || !birthDate) return;

    userData = {
        name,
        birthDate: new Date(birthDate),
        birthTime,
        traits: [...selectedTraits],
        space: selectedSpace || 'apartment',
        favoriteColor: selectedColor
    };

    // Show loading
    showSection('loading-section');

    // Animate loading messages
    const messages = [
        'Consulting the stars…',
        'Mapping your cosmic profile…',
        'Scanning the pet kingdom…',
        'Aligning celestial energies…',
        'Finding your perfect match…'
    ];
    let msgIndex = 0;
    const loadingText = document.getElementById('loading-text');
    const msgInterval = setInterval(() => {
        msgIndex++;
        if (msgIndex < messages.length) {
            loadingText.textContent = messages[msgIndex];
        }
    }, 600);

    // Generate results after animation
    setTimeout(() => {
        clearInterval(msgInterval);
        generateResults();
        showSection('results-section');
    }, 3200);
}

// ─── Get Zodiac Sign ─────────────────────────────────────────
function getZodiacSign(date) {
    const month = date.getMonth() + 1;
    const day = date.getDate();

    for (const sign of ZODIAC_SIGNS) {
        const [[m1, d1], [m2, d2]] = sign.monthRange;
        if (m1 === m2) {
            if (month === m1 && day >= d1 && day <= d2) return sign;
        } else if (m2 < m1) {
            // Capricorn wrap-around
            if ((month === m1 && day >= d1) || (month === m2 && day <= d2)) return sign;
        } else {
            if ((month === m1 && day >= d1) || (month === m2 && day <= d2)) return sign;
        }
    }
    return ZODIAC_SIGNS[0]; // fallback
}

// ─── Seed-based Random ──────────────────────────────────────
function seededRandom(seed) {
    let x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

function getDaySeed() {
    const now = new Date();
    return now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
}

// ─── Match Pets to User ──────────────────────────────────────
function matchPets(sign) {
    const personality = sign.personality;
    const space = userData.space;
    const element = sign.element;

    const scored = PET_DATABASE.map(pet => {
        let score = 0;

        // Personality match (biggest weight)
        if (pet.matchPersonalities.includes(personality)) {
            score += 50;
        }

        // Partial personality match (e.g. shared words)
        const pParts = personality.split('-');
        pet.matchPersonalities.forEach(mp => {
            const mpParts = mp.split('-');
            pParts.forEach(pp => {
                if (mpParts.includes(pp)) score += 8;
            });
        });

        // Space suitability
        if (pet.suitableSpaces.includes(space)) {
            score += 20;
        } else {
            score -= 15;
        }

        // Element affinity
        const typeCompat = PET_TYPE_COMPAT[pet.type];
        if (typeCompat) {
            score += (typeCompat[element] || 60) / 5;
        }

        // User lifestyle trait bonuses
        const traitBoosts = {
            active: ['Dog'],
            homebody: ['Cat', 'Hamster', 'Fish', 'Reptile'],
            social: ['Dog', 'Bird'],
            quiet: ['Cat', 'Fish', 'Reptile', 'Rabbit'],
            outdoorsy: ['Dog'],
            creative: ['Cat', 'Bird'],
            nurturing: ['Dog', 'Cat', 'Rabbit'],
            independent: ['Cat', 'Reptile', 'Fish', 'Hamster']
        };

        userData.traits.forEach(t => {
            if (traitBoosts[t] && traitBoosts[t].includes(pet.type)) {
                score += 10;
            }
        });

        // Normalize to 60-99 range
        const normalizedScore = Math.min(99, Math.max(60, Math.round(score * 0.8 + 40)));

        return { ...pet, matchScore: normalizedScore };
    });

    // Sort by score descending
    scored.sort((a, b) => b.matchScore - a.matchScore);

    return scored;
}

// ─── Generate Results ────────────────────────────────────────
function generateResults() {
    const sign = getZodiacSign(userData.birthDate);
    const daySeed = getDaySeed();
    const nameHash = userData.name.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    const seed = daySeed + nameHash;

    // --- Greeting ---
    const traitsSummary = userData.traits.length > 0
        ? `Your cosmic traits — <em>${userData.traits.join(', ')}</em> — shine through your profile.`
        : '';
    const colorHex = userData.favoriteColor || '#a78bfa';
    document.getElementById('greeting-text').innerHTML =
        `Welcome, <strong>${userData.name}</strong>! The cosmos has spoken. As a ${sign.name} born under ${sign.ruling}'s influence, here is what the stars have aligned for you and your future companion. ${traitsSummary}
        <br><br>
        <span class="user-color-badge" style="background:${colorHex}22; border:1px solid ${colorHex}80; color:${colorHex}; padding:4px 12px; border-radius:30px; font-size:0.85rem; display:inline-block; margin-top:4px;">
            🎨 Your Cosmic Color: <span style="font-style:normal; font-weight:700;">${colorHex.toUpperCase()}</span>
            <span style="display:inline-block; width:14px; height:14px; border-radius:50%; background:${colorHex}; margin-left:6px; vertical-align:middle; border:1px solid rgba(255,255,255,0.4);"></span>
        </span>`;

    // --- Zodiac Card ---
    document.getElementById('zodiac-symbol').textContent = sign.emoji;
    document.getElementById('zodiac-name').textContent = sign.name;
    document.getElementById('zodiac-dates').textContent = sign.dateRange;

    const elementColors = {
        Fire:  { bg: 'rgba(255,107,107,0.15)', border: '#FF6B6B', text: '#FF6B6B' },
        Earth: { bg: 'rgba(52,211,153,0.15)',  border: '#34d399', text: '#34d399' },
        Air:   { bg: 'rgba(254,202,87,0.15)',  border: '#FECA57', text: '#FECA57' },
        Water: { bg: 'rgba(167,139,250,0.15)', border: '#a78bfa', text: '#a78bfa' }
    };
    const ec = elementColors[sign.element];
    const elementEl = document.getElementById('zodiac-element');
    elementEl.textContent = `${sign.element} Element · Ruled by ${sign.ruling}`;
    elementEl.style.background = ec.bg;
    elementEl.style.border = `1px solid ${ec.border}`;
    elementEl.style.color = ec.text;

    // Zodiac traits (Western) + user lifestyle traits
    const allTraitTags = sign.traits.map(t => `<span class="zodiac-trait-tag">${t}</span>`);
    if (userData.traits.length > 0) {
        userData.traits.forEach(t => {
            const label = t.charAt(0).toUpperCase() + t.slice(1);
            allTraitTags.push(`<span class="zodiac-trait-tag user-trait-tag">${label}</span>`);
        });
    }
    document.getElementById('zodiac-traits').innerHTML = allTraitTags.join('');

    // Chinese Zodiac from birth year
    const CHINESE_ZODIAC = [
        { animal: 'Rat',     emoji: '🐀', year: 0 },
        { animal: 'Ox',      emoji: '🐂', year: 1 },
        { animal: 'Tiger',   emoji: '🐅', year: 2 },
        { animal: 'Rabbit',  emoji: '🐇', year: 3 },
        { animal: 'Dragon',  emoji: '🐉', year: 4 },
        { animal: 'Snake',   emoji: '🐍', year: 5 },
        { animal: 'Horse',   emoji: '🐎', year: 6 },
        { animal: 'Goat',    emoji: '🐏', year: 7 },
        { animal: 'Monkey',  emoji: '🐒', year: 8 },
        { animal: 'Rooster', emoji: '🐓', year: 9 },
        { animal: 'Dog',     emoji: '🐕', year: 10 },
        { animal: 'Pig',     emoji: '🐖', year: 11 },
    ];
    const birthYear = userData.birthDate.getFullYear();
    const chineseIndex = ((birthYear - 1900) % 12 + 12) % 12;
    const chineseSign = CHINESE_ZODIAC[chineseIndex];

    // Inject Chinese zodiac after the dates if an element exists, or append to zodiac card
    const zodiacDatesEl = document.getElementById('zodiac-dates');
    if (zodiacDatesEl) {
        zodiacDatesEl.innerHTML = `${sign.dateRange} &nbsp;·&nbsp; ${chineseSign.emoji} ${birthYear} · Year of the ${chineseSign.animal}`;
    }

    // --- Horoscope ---
    const horoscopeIdx = Math.floor(seededRandom(seed) * sign.horoscopes.length);
    document.getElementById('horoscope-body').textContent = sign.horoscopes[horoscopeIdx];

    // Stats
    const love   = Math.floor(seededRandom(seed + 1) * 40 + 60);
    const career = Math.floor(seededRandom(seed + 2) * 40 + 60);
    const health = Math.floor(seededRandom(seed + 3) * 40 + 60);
    const luck   = Math.floor(seededRandom(seed + 4) * 40 + 60);

    setTimeout(() => {
        document.getElementById('stat-love').style.width   = love + '%';
        document.getElementById('stat-career').style.width = career + '%';
        document.getElementById('stat-health').style.width = health + '%';
        document.getElementById('stat-luck').style.width   = luck + '%';
    }, 400);

    const luckyNum = Math.floor(seededRandom(seed + 5) * 99) + 1;
    const luckyColors = ['Crimson', 'Indigo', 'Gold', 'Silver', 'Emerald', 'Sapphire', 'Rose', 'Amethyst', 'Cobalt', 'Ivory'];
    const luckyColor = luckyColors[Math.floor(seededRandom(seed + 6) * luckyColors.length)];
    document.getElementById('lucky-number').innerHTML = `🎲 Lucky Number: <strong>${luckyNum}</strong>`;
    document.getElementById('lucky-color').innerHTML  = `🎨 Lucky Color: <strong>${luckyColor}</strong>`;

    // --- Match Pets ---
    const matchedPets = matchPets(sign);
    const primaryPet = matchedPets[0];
    currentPet = primaryPet;

    // Calculate base stats based on user cosmic profile
    baselinePetStats = calculateBaseStats(primaryPet, sign, userData.favoriteColor, userData.traits);
    currentPetStats = { ...baselinePetStats };
    maxPointsBudget = baselinePetStats.hp + baselinePetStats.atk + baselinePetStats.spd + baselinePetStats.def + 30;

    // Primary Pet
    // Use Chinese zodiac sprite for companion appearance
    const SPRITE_ORDER = [
        'Rat','Ox','Tiger','Rabbit',        // row 0 (cols 0-3)
        'Dragon','Snake','Horse','Goat',    // row 1 (cols 0-3)
        'Monkey','Rooster','Dog','Pig'      // row 2 (cols 0-3)
    ];
    const birthYearForSprite = userData.birthDate.getFullYear();
    const spriteIndex = ((birthYearForSprite - 1900) % 12 + 12) % 12;
    // Sprite layout: 4 cols x 3 rows
    const spriteCol = spriteIndex % 4;
    const spriteRow = Math.floor(spriteIndex / 4);

    const petImgEl = document.getElementById('pet-image-primary');
    petImgEl.textContent = ''; // clear emoji
    petImgEl.style.backgroundImage = 'url(zodiac_sprite_v2.png)';
    petImgEl.style.backgroundColor = userData.favoriteColor || '#fff';
    petImgEl.style.backgroundBlendMode = 'multiply';
    petImgEl.style.backgroundSize = '500% 380%';
    
    // Calculate centered background-position for the zoomed cell
    // bgX: offsets for a 500% width background
    const bgX = 3.125 + (spriteCol * 31.25);
    // bgY: offsets for a 380% height background
    const bgY = 4.76 + (spriteRow * 45.2);
    petImgEl.style.backgroundPosition = `${bgX}% ${bgY}%`;
    petImgEl.style.backgroundRepeat = 'no-repeat';

    document.getElementById('zodiac-companion-badge').textContent = `✨ ${birthYearForSprite} Year of the ${SPRITE_ORDER[spriteIndex]} ✨`;
    document.getElementById('pet-breed-primary').textContent = primaryPet.breed;
    document.getElementById('pet-type-primary').textContent  = primaryPet.type;


    document.getElementById('match-value-primary').textContent = primaryPet.matchScore + '%';
    setTimeout(() => {
        document.getElementById('match-fill-primary').style.width = primaryPet.matchScore + '%';
    }, 600);

    document.getElementById('pet-why-primary').textContent = primaryPet.why;

    // Pet traits
    document.getElementById('pet-traits-primary').innerHTML = primaryPet.petTraits.map((t, i) =>
        `<span class="pet-trait-tag ${i < 2 ? 'positive' : 'neutral'}">${t}</span>`
    ).join('');

    // Care grid
    const careLabels = { energy: '⚡ Energy', grooming: '✂️ Grooming', space: '🏠 Space Needed', social: '💕 Social Need' };
    document.getElementById('pet-care-primary').innerHTML = Object.entries(primaryPet.care).map(([key, val]) =>
        `<div class="care-item">
            <div class="care-item-label">${careLabels[key]}</div>
            <div class="care-item-value">
                <span class="care-dots">
                    ${Array.from({length: 5}, (_, i) => `<span class="care-dot ${i < val ? 'filled' : ''}"></span>`).join('')}
                </span>
            </div>
        </div>`
    ).join('');

    // Render calculated RPG stats (delayed for smooth animation)
    setTimeout(() => {
        renderPetStats();
        applyPetThemeColor(userData.favoriteColor);
    }, 800);
    
    // Ensure customization panel is closed
    const customizePanel = document.getElementById('customize-panel');
    if (customizePanel) {
        customizePanel.style.display = 'none';
    }

    // --- Alternative Pets ---
    const altPets = matchedPets.slice(1, 7);
    const altGrid = document.getElementById('alt-pets-grid');
    altGrid.innerHTML = altPets.map(pet => `
        <div class="alt-pet-item">
            <span class="alt-pet-emoji">${pet.emoji}</span>
            <div class="alt-pet-name">${pet.breed}</div>
            <div class="alt-pet-type">${pet.type}</div>
            <div class="alt-pet-match">${pet.matchScore}% match</div>
        </div>
    `).join('');

    // --- Compatibility ---
    document.getElementById('compat-sign-name').textContent = sign.name;

    const compatGrid = document.getElementById('compat-grid');
    compatGrid.innerHTML = '';

    const petTypes = ['Dog', 'Cat', 'Bird', 'Rabbit', 'Reptile', 'Fish'];
    const petTypeEmojis = { Dog: '🐕', Cat: '🐱', Bird: '🦜', Rabbit: '🐰', Reptile: '🦎', Fish: '🐠' };

    petTypes.forEach(type => {
        const compat = PET_TYPE_COMPAT[type];
        const score = compat ? compat[sign.element] : 50;

        const item = document.createElement('div');
        item.className = 'compat-item';
        item.innerHTML = `
            <span class="compat-emoji">${petTypeEmojis[type]}</span>
            <span class="compat-sign">${type}</span>
            <span class="compat-level">${score}% vibe</span>
            <div class="compat-bar">
                <div class="compat-bar-fill" style="--target-width: ${score}%"></div>
            </div>
        `;
        compatGrid.appendChild(item);
    });

    // Animate compat bars
    setTimeout(() => {
        document.querySelectorAll('.compat-bar-fill').forEach(bar => {
            bar.style.width = bar.style.getPropertyValue('--target-width');
        });
    }, 800);

    // --- Fun Fact ---
    const factIdx = Math.floor(seededRandom(seed + 50) * COSMIC_FACTS.length);
    document.getElementById('fact-text').textContent = COSMIC_FACTS[factIdx];
}

// ─── Customization & Stat Helper Functions ───────────────────

function calculateBaseStats(pet, sign, color, userTraits) {
    let hp = 80;
    let atk = 40;
    let spd = 40;
    let def = 40;

    if (pet.type === 'Dog') { hp += 10; atk += 15; spd += 15; def += 5; }
    else if (pet.type === 'Cat') { hp += 5; atk += 10; spd += 20; def += 5; }
    else if (pet.type === 'Rabbit') { hp += 15; atk += 5; spd += 15; def += 5; }
    else if (pet.type === 'Bird') { hp += 5; atk += 10; spd += 25; def += 0; }
    else if (pet.type === 'Reptile') { hp += 20; atk += 10; spd += 5; def += 25; }
    else if (pet.type === 'Hamster') { hp += 10; atk += 5; spd += 10; def += 15; }
    else if (pet.type === 'Fish') { hp += 5; atk += 5; spd += 10; def += 20; }

    if (sign.element === 'Fire') { atk += 20; spd += 10; }
    else if (sign.element === 'Water') { hp += 25; def += 5; }
    else if (sign.element === 'Earth') { def += 20; hp += 10; }
    else if (sign.element === 'Air') { spd += 20; atk += 10; }

    userTraits.forEach(t => {
        if (t === 'active') { spd += 10; atk += 10; }
        else if (t === 'homebody') { def += 10; hp += 10; }
        else if (t === 'social') { spd += 10; }
        else if (t === 'quiet') { def += 10; hp += 10; }
        else if (t === 'outdoorsy') { hp += 15; spd += 5; }
        else if (t === 'creative') { atk += 10; }
        else if (t === 'nurturing') { hp += 15; def += 5; }
        else if (t === 'independent') { spd += 10; def += 10; }
    });

    const hex = color.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16) || 0;
    const g = parseInt(hex.substring(2, 4), 16) || 0;
    const b = parseInt(hex.substring(4, 6), 16) || 0;

    if (r > g && r > b) { atk += 15; }
    else if (g > r && g > b) { hp += 20; }
    else if (b > r && b > g) { def += 15; }
    else { hp += 10; atk += 5; }

    return { hp, atk, spd, def };
}

function renderPetStats() {
    const hp = currentPetStats.hp;
    const atk = currentPetStats.atk;
    const spd = currentPetStats.spd;
    const def = currentPetStats.def;

    document.getElementById('pet-stat-hp').textContent = hp;
    document.getElementById('pet-stat-atk').textContent = atk;
    document.getElementById('pet-stat-spd').textContent = spd;
    document.getElementById('pet-stat-def').textContent = def;

    document.getElementById('fill-hp').style.width = Math.min(100, (hp / 200) * 100) + '%';
    document.getElementById('fill-atk').style.width = Math.min(100, (atk / 150) * 100) + '%';
    document.getElementById('fill-spd').style.width = Math.min(100, (spd / 150) * 100) + '%';
    document.getElementById('fill-def').style.width = Math.min(100, (def / 150) * 100) + '%';
}

function applyPetThemeColor(color) {
    const card = document.getElementById('pet-card-primary');
    if (card) {
        card.style.borderColor = color + '80';
        card.style.boxShadow = `0 0 40px ${color}30, inset 0 1px 0 rgba(255,255,255,0.04)`;
    }
    const wrapper = document.getElementById('pet-image-primary');
    if (wrapper) {
        wrapper.style.borderColor = color + '50';
        wrapper.style.boxShadow = `0 0 40px ${color}60`;
        if (wrapper.style.backgroundImage) {
            wrapper.style.backgroundColor = color || '#fff';
        }
    }
}

function toggleCustomizePanel() {
    const panel = document.getElementById('customize-panel');
    if (panel) {
        if (panel.style.display === 'none' || panel.style.display === '') {
            panel.style.display = 'block';
            document.getElementById('custom-pet-name').value = document.getElementById('pet-breed-primary').textContent;
            document.getElementById('custom-pet-color').value = selectedColor;
            
            const traitTags = Array.from(document.querySelectorAll('#pet-traits-primary .pet-trait-tag')).map(el => el.textContent);
            document.getElementById('custom-pet-traits').value = traitTags.join(', ');

            document.getElementById('slider-hp').value = currentPetStats.hp;
            document.getElementById('slider-atk').value = currentPetStats.atk;
            document.getElementById('slider-spd').value = currentPetStats.spd;
            document.getElementById('slider-def').value = currentPetStats.def;

            handleStatChange();
            panel.scrollIntoView({ behavior: 'smooth' });
        } else {
            panel.style.display = 'none';
        }
    }
}

function handleStatChange() {
    const hp = parseInt(document.getElementById('slider-hp').value);
    const atk = parseInt(document.getElementById('slider-atk').value);
    const spd = parseInt(document.getElementById('slider-spd').value);
    const def = parseInt(document.getElementById('slider-def').value);

    document.getElementById('slider-val-hp').textContent = hp;
    document.getElementById('slider-val-atk').textContent = atk;
    document.getElementById('slider-val-spd').textContent = spd;
    document.getElementById('slider-val-def').textContent = def;

    const currentSum = hp + atk + spd + def;
    const remaining = maxPointsBudget - currentSum;
    const pointsLeftEl = document.getElementById('stat-points-left');
    pointsLeftEl.textContent = remaining;

    if (remaining < 0) {
        pointsLeftEl.style.color = '#ff6b6b';
        document.getElementById('btn-save-custom').disabled = true;
    } else {
        pointsLeftEl.style.color = 'var(--accent-gold)';
        document.getElementById('btn-save-custom').disabled = false;
    }
}

function resetStatSliders() {
    currentPetStats = { ...baselinePetStats };
    document.getElementById('slider-hp').value = baselinePetStats.hp;
    document.getElementById('slider-atk').value = baselinePetStats.atk;
    document.getElementById('slider-spd').value = baselinePetStats.spd;
    document.getElementById('slider-def').value = baselinePetStats.def;
    handleStatChange();
}

function savePetCustomizations() {
    const hp = parseInt(document.getElementById('slider-hp').value);
    const atk = parseInt(document.getElementById('slider-atk').value);
    const spd = parseInt(document.getElementById('slider-spd').value);
    const def = parseInt(document.getElementById('slider-def').value);

    const currentSum = hp + atk + spd + def;
    if (maxPointsBudget - currentSum < 0) {
        alert("You have exceeded the stat points budget allocated by the stars!");
        return;
    }

    currentPetStats = { hp, atk, spd, def };
    renderPetStats();

    const newName = document.getElementById('custom-pet-name').value.trim();
    if (newName) {
        document.getElementById('pet-breed-primary').textContent = newName;
    }

    const newColor = document.getElementById('custom-pet-color').value;
    selectedColor = newColor;
    applyPetThemeColor(newColor);

    const newTraitsStr = document.getElementById('custom-pet-traits').value;
    const newTraits = newTraitsStr.split(',').map(t => t.trim()).filter(t => t.length > 0);
    if (newTraits.length > 0) {
        document.getElementById('pet-traits-primary').innerHTML = newTraits.map((t, i) =>
            `<span class="pet-trait-tag ${i < 2 ? 'positive' : 'neutral'}">${t}</span>`
        ).join('');
    }

    document.getElementById('customize-panel').style.display = 'none';
}
