const { useState, useEffect } = React;

const CURRENT_EPISODE = 162;

// ─── DATA ─────────────────────────────────────────────────────────────────────

const ARCS = [
  { id: "romance_dawn", name: "Romance Dawn Arc", episodes: [1, 3], summary: "Luffy begins his journey to become King of the Pirates, recruiting Zoro and escaping Alvida." },
  { id: "orange_town", name: "Orange Town Arc", episodes: [4, 8], summary: "Luffy and Zoro meet Nami while facing Buggy the Clown." },
  { id: "syrup_village", name: "Syrup Village Arc", episodes: [9, 18], summary: "The crew encounters Usopp, uncovers a conspiracy, and acquires the Going Merry." },
  { id: "baratie", name: "Baratie Arc", episodes: [19, 30], summary: "Sanji joins the crew. Mihawk gives Zoro his defining defeat." },
  { id: "arlong_park", name: "Arlong Park Arc", episodes: [31, 44], summary: "Nami's past is revealed. Luffy defeats Arlong and frees her village." },
  { id: "loguetown", name: "Loguetown Arc", episodes: [48, 53], summary: "The crew visits Gold Roger's execution site and narrowly escapes Smoker." },
  { id: "reverse_mountain", name: "Reverse Mountain Arc", episodes: [62, 63], summary: "The crew enters the Grand Line and meets Laboon." },
  { id: "whisky_peak", name: "Whisky Peak Arc", episodes: [64, 67], summary: "A Baroque Works trap is revealed. Vivi's identity comes to light." },
  { id: "little_garden", name: "Little Garden Arc", episodes: [70, 77], summary: "Giants Dorry and Brogy duel. Baroque Works attacks the crew." },
  { id: "drum_island", name: "Drum Island Arc", episodes: [78, 91], summary: "Chopper joins the crew after the Straw Hats defeat Wapol." },
  { id: "alabasta", name: "Alabasta Arc", episodes: [92, 130], summary: "The crew stops Crocodile's conspiracy and saves Alabasta from civil war. Luffy defeats Crocodile. Zoro learns to cut steel. Vivi stays behind to rebuild her kingdom. Robin joins the crew after Luffy saves her life." },
  { id: "post_alabasta", name: "Post-Alabasta Arc", episodes: [131, 135], summary: "The crew escapes the Marines. Robin officially becomes the seventh Straw Hat. An emotional farewell to Vivi." },
  { id: "jaya", name: "Jaya Arc", episodes: [144, 152], summary: "The crew encounters Blackbeard's crew in a lawless pirate town. Luffy and Zoro refuse to fight Bellamy despite humiliation, showing new maturity. They meet Montblanc Cricket, who helps them prepare for the impossible: sailing to a sky island. The legend of the city of gold is introduced." },
  { id: "skypiea", name: "Skypiea Arc", episodes: [153, 195], summary: "The crew rides the Knock-Up Stream and reaches Skypiea — a massive island in the sky built on clouds. They discover a war between the Skypieans and the Shandians over a piece of land called Upper Yard. The self-proclaimed god Enel rules with an iron fist using his terrifying lightning Devil Fruit. The crew gets entangled in a deadly survival game, battles Enel's priests, and uncovers the truth about the city of gold and the tragic history between the sky people and a man named Montblanc Noland — Cricket's ancestor. The arc is currently in full swing." },
];

const CHARACTERS = [
  // STRAW HATS
  { id: "luffy", name: "Monkey D. Luffy", role: "Captain, Straw Hat Pirates", devilFruit: "Gum-Gum Fruit (Paramecia)", description: "The rubber-bodied captain now exploring a sky island — something most people in the world believe is impossible. Currently caught in Enel's deadly survival game and fighting to protect both his crew and the Skypieans. His instinct for doing the right thing remains absolute.", affiliation: "straw_hats" },
  { id: "zoro", name: "Roronoa Zoro", role: "Swordsman, Straw Hat Pirates", devilFruit: null, description: "The three-sword swordsman who can now cut steel. Currently in Skypiea, facing Enel's powerful priests and navigating the bizarre cloud-based environment. His vow to never lose remains unbroken.", affiliation: "straw_hats" },
  { id: "nami", name: "Nami", role: "Navigator, Straw Hat Pirates", devilFruit: null, description: "The brilliant navigator who predicted the existence of sky islands through weather patterns — she was right. Her Clima-Tact has proven invaluable in Skypiea's unique cloud environment. Currently caught in Enel's survival game.", affiliation: "straw_hats" },
  { id: "usopp", name: "Usopp", role: "Sniper, Straw Hat Pirates", devilFruit: null, description: "The sniper and compulsive liar whose tall tales keep coming true. In Skypiea, he's facing enemies with powers he's never encountered before. Despite his terror, he keeps fighting when it counts.", affiliation: "straw_hats" },
  { id: "sanji", name: "Sanji", role: "Cook, Straw Hat Pirates", devilFruit: null, description: "The elite leg-fighter and chef. His chivalry and refusal to harm women remain absolute. Currently in Skypiea, using his combat skills against Enel's forces while protecting his crewmates.", affiliation: "straw_hats" },
  { id: "chopper", name: "Tony Tony Chopper", role: "Doctor, Straw Hat Pirates", devilFruit: "Human-Human Fruit (Zoan)", description: "The reindeer doctor with multiple transformation forms. His medical knowledge and combat versatility continue to prove essential. Currently fighting in Skypiea alongside the crew.", affiliation: "straw_hats" },
  { id: "robin", name: "Nico Robin", role: "Archaeologist, Straw Hat Pirates", devilFruit: "Flower-Flower Fruit (Paramecia)", description: "The archaeologist and former Baroque Works VP who joined after Alabasta. She can read Poneglyphs — ancient stones with forbidden history. In Skypiea, she's discovering historical secrets about the island's past and the city of gold. The World Government wants her badly. Still mysterious and composed.", affiliation: "straw_hats" },

  // SKYPIEA - SKYPIEANS
  { id: "conis", name: "Conis", role: "Skypiean Citizen", devilFruit: null, description: "A kind and gentle Skypiean girl who lives with her father Pagaya. She initially welcomed the Straw Hats to Skypiea but was terrified of breaking Enel's laws. She's caught between wanting to help the crew and fearing Enel's wrath. Owns a cloud fox named Su.", affiliation: "skypiea" },
  { id: "pagaya", name: "Pagaya", role: "Skypiean Engineer", devilFruit: null, description: "Conis's father, a skilled engineer who lives in Angel Island. He's been kind to the Straw Hats despite the danger of defying Enel. Like most Skypieans, he lives in constant fear of the god's judgment.", affiliation: "skypiea" },
  { id: "enel", name: "Enel (God of Skypiea)", role: "Self-Proclaimed God / Tyrant", devilFruit: "Rumble-Rumble Fruit (Logia)", description: "The terrifying ruler of Skypiea who calls himself god. His Logia Devil Fruit grants him complete control over lightning — one of the most destructive powers seen so far. He can move at the speed of lightning, generate massive electrical attacks, and restart his own heart if stopped. Nearly invincible and utterly ruthless. He's forcing the Straw Hats and others into a deadly survival game for his own entertainment. His goal involves something catastrophic for Skypiea itself.", affiliation: "enel" },
  { id: "priests", name: "Enel's Priests", role: "Enel's Enforcers", devilFruit: null, description: "Shura, Satori, Gedatsu, and Ohm — four powerful warriors who serve Enel and enforce his rule. Each has a unique fighting style and uses Mantra (a precognitive ability that lets them sense attacks before they happen). They're conducting Enel's survival game, hunting the Straw Hats and the Shandians through Upper Yard.", affiliation: "enel" },

  // SKYPIEA - SHANDIANS
  { id: "wyper", name: "Wyper", role: "Shandian Warrior", devilFruit: null, description: "A fierce Shandian warrior fighting to reclaim Upper Yard — the ancestral homeland his people were violently driven from 400 years ago. He's willing to sacrifice everything, including his own life, to defeat Enel and take back their land. Uses a bazooka and special Reject Dial that's devastating but damages his own body. Intense, ruthless, and driven by centuries of inherited rage.", affiliation: "shandia" },
  { id: "aisa", name: "Aisa", role: "Shandian Child", devilFruit: null, description: "A young Shandian girl with the rare ability to use Mantra innately — she can sense people's emotions and the presence of death, which terrifies her. She's caught in the crossfire of the war despite her age.", affiliation: "shandia" },

  // JAYA (previous arc)
  { id: "blackbeard", name: "Marshall D. Teach (Blackbeard)", role: "Pirate Captain", devilFruit: "Unknown", description: "A mysterious and ominous pirate encountered in Jaya. His brief philosophical exchange with Luffy about dreams hinted at much larger forces at play. His full significance remains unclear.", affiliation: "pirates" },
  { id: "montblanc_cricket", name: "Montblanc Cricket", role: "Salvager, Jaya", devilFruit: null, description: "Descendant of the legendary explorer Montblanc Noland, who was executed for 'lying' about a city of gold. Cricket helped the Straw Hats reach Skypiea to prove his ancestor wasn't a liar. The truth about Noland's story is being revealed in Skypiea.", affiliation: "neutral" },

  // LEGENDS
  { id: "roger", name: "Gol D. Roger", role: "The Pirate King (deceased)", devilFruit: null, description: "The only man to conquer the Grand Line. His execution launched the Great Pirate Era. His shadow looms over everything.", affiliation: "legends" },
  { id: "shanks", name: "Shanks", role: "Pirate Captain, Red Hair Pirates", devilFruit: null, description: "The legendary pirate who gave Luffy his straw hat and dream. Lost his arm saving Luffy. One of the most powerful pirates alive.", affiliation: "legends" },
  { id: "noland", name: "Montblanc Noland (deceased)", role: "Explorer (400 years ago)", devilFruit: null, description: "A legendary explorer from 400 years ago who claimed to have found a city of gold. He was executed as a liar when he couldn't prove it. The truth of his story — and his connection to Skypiea — is being revealed. Cricket's ancestor.", affiliation: "legends" },

  // WARLORDS & MARINES
  { id: "mihawk", name: "Dracule Mihawk", role: "World's Greatest Swordsman / Warlord", devilFruit: null, description: "The greatest swordsman alive. Gave Zoro his defining defeat. The title Zoro is chasing.", affiliation: "warlords" },
  { id: "smoker", name: "Captain Smoker", role: "Marine Captain", devilFruit: "Smoke-Smoke Fruit (Logia)", description: "The relentless Marine pursuing the Straw Hats. Let them go after Alabasta due to the debt, but he's still on their trail.", affiliation: "marines" },
];

const DEVIL_FRUITS = [
  { id: "gum_gum", name: "Gum-Gum Fruit", type: "Paramecia", user: "Monkey D. Luffy", effect: "Transforms the body into rubber — immunity to blunt force and electricity, extreme stretching. Devastating with Luffy's creativity." },
  { id: "human_human", name: "Human-Human Fruit", type: "Zoan", user: "Tony Tony Chopper", effect: "Grants a reindeer human intelligence and speech. Multiple transformation forms for medicine and combat." },
  { id: "flower_flower", name: "Flower-Flower Fruit", type: "Paramecia", user: "Nico Robin", effect: "Sprouts body parts from any surface — extraordinary surveillance and combat range. Can restrain or break limbs from a distance." },
  { id: "rumble_rumble", name: "Rumble-Rumble Fruit", type: "Logia", user: "Enel", effect: "Transforms the user into lightning. Complete control over electricity — can move at lightning speed, generate devastating electrical attacks, sense electromagnetic signals, and restart their own heart. One of the most destructive Logia fruits encountered. The user is nearly invincible to physical attacks. Weakness: rubber is a natural insulator and completely negates electrical attacks." },
  { id: "chop_chop", name: "Chop-Chop Fruit", type: "Paramecia", user: "Buggy the Clown", effect: "Splits the body into independent flying pieces. Immune to cutting attacks." },
  { id: "smoke_smoke", name: "Smoke-Smoke Fruit", type: "Logia", user: "Captain Smoker", effect: "Transforms into smoke — nearly intangible, can fly, manipulate smoke offensively." },
];

const FACTIONS = [
  { id: "straw_hats", name: "Straw Hat Pirates", symbol: "🏴‍☠️", description: "Seven members strong. Currently in Skypiea, caught in Enel's survival game and fighting to survive while uncovering the island's tragic history. Each member is facing their own battles against Enel's forces.", members: ["Luffy", "Zoro", "Nami", "Usopp", "Sanji", "Chopper", "Robin"] },
  { id: "skypiea", name: "Skypieans", symbol: "☁️", description: "The people living in Skypiea who have been under Enel's tyrannical rule. They live in constant fear of divine judgment for breaking any of god's laws. Most are peaceful and want no part in the war, but they're caught in the crossfire.", members: ["Conis", "Pagaya", "citizens of Angel Island"] },
  { id: "enel", name: "Enel's Forces", symbol: "⚡", description: "Enel and his four priests rule Skypiea through fear and overwhelming power. They're conducting a deadly survival game where participants must fight to the death. Enel's goal appears to involve destroying Skypiea itself.", members: ["Enel (God)", "Shura", "Satori", "Gedatsu", "Ohm (the four priests)"] },
  { id: "shandia", name: "Shandian Warriors", symbol: "🔥", description: "The original inhabitants of Upper Yard who were violently expelled 400 years ago when their homeland was blasted into the sky. They've been fighting ever since to reclaim their ancestral land. Led by warriors like Wyper, they're willing to die to take back what was stolen from them.", members: ["Wyper", "Aisa", "other Shandian warriors"] },
  { id: "marines", name: "The Marines", symbol: "⚓", description: "The World Government's military force. Currently not involved in Skypiea — the island is literally unreachable to them.", members: ["Captain Smoker", "Tashigi"] },
];

const LOCATIONS = [
  { id: "east_blue", name: "East Blue", arc: "Multiple", description: "The weakest sea. Luffy's starting point." },
  { id: "grand_line", name: "The Grand Line", arc: "Ongoing", description: "The treacherous sea encircling the world. The Straw Hats are deep inside it — literally 10,000 meters above sea level now." },
  { id: "skypiea", name: "Skypiea", arc: "Skypiea Arc (current)", description: "A massive island in the sky, 10,000 meters above the ocean, built entirely on clouds. Most of the world below doesn't believe it exists. Ruled by the tyrant Enel, who calls himself god. The island is split between Angel Island (where Skypieans live) and Upper Yard (the sacred land at the center of the war). The crew is currently exploring Upper Yard and fighting for survival.", current: true },
  { id: "upper_yard", name: "Upper Yard", arc: "Skypiea Arc (current)", description: "The massive forest island at the center of Skypiea — this is actually part of Jaya that was blasted into the sky 400 years ago. It's the Shandians' ancestral homeland and the site of the legendary city of gold. Enel has turned it into a deadly hunting ground for his survival game. The crew is navigating its dangers now.", current: true },
  { id: "jaya", name: "Jaya", arc: "Jaya Arc", description: "A lawless pirate island where the crew met Cricket and prepared for Skypiea. Half the island was blasted into the sky 400 years ago — that half is now Upper Yard in Skypiea." },
];

const HISTORICAL_INSPIRATIONS = [
  {
    id: "golden_age",
    title: "The Golden Age of Piracy (1650s–1730s)",
    icon: "🏴‍☠️",
    description: "The entire pirate aesthetic draws from this era: skull flags, treasure hunting, lawless seas, and pirate havens. The concept of a 'Pirate King' echoes legendary pirates who became myths. Loguetown's public execution mirrors how real pirates were executed as warnings to others. The romanticized freedom of pirate life versus the brutal reality of naval law."
  },
  {
    id: "ancient_egypt",
    title: "Ancient Egypt (Alabasta Arc)",
    icon: "🏜️",
    description: "The desert kingdom with ancient ruins, hieroglyphic-like Poneglyphs carved in stone, royal dynasties, and architectural grandeur. The forbidden ancient language that only select people can read. A civilization with deep historical significance and buried secrets that powerful forces want to keep hidden. The contrast between the surface (desert and poverty) and what lies beneath (ancient knowledge and gold)."
  },
  {
    id: "spanish_conquest",
    title: "Spanish Conquest & Colonialism (Skypiea/Jaya)",
    icon: "⚔️",
    description: "The Noland story parallels real explorers who discovered incredible places but couldn't prove it upon return — executed as liars for claims that were true. The city of gold echoes the El Dorado legend that drove Spanish conquistadors across South America for centuries. The Shandians represent indigenous displacement: violently expelled from their ancestral homeland 400 years ago, fighting ever since to reclaim stolen land. The Skypieans now occupy it and call it sacred despite it being stolen. The '400-year war' timeframe matches the colonial period. The occupiers treat the original inhabitants as 'savages' for fighting to reclaim what was always theirs."
  },
  {
    id: "exploration",
    title: "The Age of Exploration (15th–17th centuries)",
    icon: "🧭",
    description: "Navigating uncharted waters with primitive instruments. The Log Pose functions like early magnetic compasses that behaved unpredictably. The Grand Line as a dangerous 'New World' to be conquered. Sky islands as the ultimate undiscovered territory — places that exist but seem impossible. The tension between what maps say exists and what explorers actually find."
  },
  {
    id: "weather_control",
    title: "Weather Manipulation & Environmental Warfare",
    icon: "🌧️",
    description: "Dance Powder in Alabasta echoes real attempts at cloud seeding and weather control technology. The idea of technology being weaponized to create droughts and blamed for natural disasters. Using environmental manipulation as a tool of political destabilization — making people turn against their leaders by manufacturing scarcity."
  },
  {
    id: "class_systems",
    title: "Vertical Class & Divine Right",
    icon: "👑",
    description: "The idea that certain people are inherently 'above' others — nobles vs. commoners, royalty claiming divine mandate. Enel calling himself 'god' and demanding absolute obedience under threat of annihilation. The World Government structure suggests a rigid hierarchy where questioning authority is met with violence. Celestial Dragons briefly mentioned as beings supposedly above normal humans."
  },
  {
    id: "erased_history",
    title: "Erased History & Forbidden Knowledge",
    icon: "📜",
    description: "The Poneglyphs represent forbidden historical records that powerful forces want destroyed. Robin's ability to read them makes her a target because she can access truths that were meant to stay buried. The World Government actively suppressing information. The question: who gets to write history, and what happens to the people whose stories are erased? Noland's true story becoming a children's tale about a liar — truth degraded into myth when it's inconvenient for those in power."
  },
  {
    id: "feudal_japan",
    title: "Feudal Japan & Bushido Code",
    icon: "⚔️",
    description: "Zoro's samurai aesthetic and three-sword style. The concept of absolute loyalty to a captain or lord. Honor-based combat philosophy — refusing to strike from behind, respecting opponents, the shame of retreat. The idea that a warrior's word is unbreakable."
  },
  {
    id: "privateers",
    title: "Privateers & Sanctioned Pirates (Warlords)",
    icon: "⚓",
    description: "The Warlord system resembles real privateers — pirates given government sanction to operate legally in exchange for serving state interests. Turning enemies into controlled assets. The tension between official legitimacy and criminal reality. Crocodile's abuse of this system shows how easily it can be exploited."
  }
];

// ─── UI ───────────────────────────────────────────────────────────────────────

const TABS = [
  { id: "arcs", label: "Story Arcs", icon: "📖" },
  { id: "characters", label: "Characters", icon: "👤" },
  { id: "fruits", label: "Devil Fruits", icon: "🍎" },
  { id: "factions", label: "Factions", icon: "⚔️" },
  { id: "locations", label: "Locations", icon: "🗺️" },
  { id: "history", label: "History", icon: "🏛️" },
  { id: "netflix", label: "Netflix", icon: "🎬" },
];

const typeColors = { Paramecia: "#c0883a", Logia: "#4a9eca", Zoan: "#6aab5e" };

const affiliationMeta = {
  straw_hats: { label: "Straw Hats", color: "#c0883a" },
  skypiea:    { label: "Skypiean",   color: "#87ceeb" },
  enel:       { label: "Enel",       color: "#ffd700" },
  shandia:    { label: "Shandian",   color: "#d2691e" },
  marines:    { label: "Marines",    color: "#4a9eca" },
  neutral:    { label: "Neutral",    color: "#7f8c8d" },
  pirates:    { label: "Pirate",     color: "#e74c3c" },
  legends:    { label: "Legend",     color: "#d4a843" },
  warlords:   { label: "Warlord",    color: "#c0392b" },
};

const AFF_FILTERS = [
  { id: "all",        label: "All" },
  { id: "straw_hats", label: "🏴‍☠️ Straw Hats" },
  { id: "skypiea",    label: "☁️ Skypieans" },
  { id: "enel",       label: "⚡ Enel" },
  { id: "shandia",    label: "🔥 Shandians" },
  { id: "marines",    label: "⚓ Marines" },
  { id: "warlords",   label: "👑 Warlords" },
  { id: "legends",    label: "⭐ Legends" },
  { id: "pirates",    label: "Pirates" },
  { id: "neutral",    label: "Neutral" },
];

function OnePieceWiki() {
  const [activeTab, setActiveTab]   = useState("arcs");
  const [selectedId, setSelectedId] = useState(null);
  const [episode, setEpisode]       = useState(CURRENT_EPISODE);
  const [editingEp, setEditingEp]   = useState(false);
  const [epInput, setEpInput]       = useState(String(CURRENT_EPISODE));
  const [affFilter, setAffFilter]   = useState("all");
  const [isMobile, setIsMobile]     = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const handleEpSubmit = () => {
    const val = parseInt(epInput);
    if (!isNaN(val) && val >= 1 && val <= 516) { setEpisode(val); setSelectedId(null); }
    setEditingEp(false);
  };

  const toggle = (id) => setSelectedId(selectedId === id ? null : id);
  const filteredChars = affFilter === "all" ? CHARACTERS : CHARACTERS.filter(c => c.affiliation === affFilter);

  const card = (selected) => ({
    background: selected ? "rgba(212,168,67,0.05)" : "rgba(255,255,255,0.02)",
    border: `1px solid ${selected ? "rgba(212,168,67,0.3)" : "rgba(255,255,255,0.07)"}`,
    borderRadius: 10,
    padding: isMobile ? "14px" : "16px 20px",
    cursor: "pointer",
    transition: "border-color 0.2s",
  });

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d0f", fontFamily: "'Georgia','Times New Roman',serif", color: "#e8dfc8",
      backgroundImage: "radial-gradient(ellipse at 20% 50%, rgba(180,120,30,0.04) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(30,80,140,0.05) 0%, transparent 60%)" }}>

      {/* HEADER */}
      <div style={{ borderBottom: "1px solid rgba(180,140,60,0.3)", background: "rgba(10,8,5,0.97)", backdropFilter: "blur(10px)", position: "sticky", top: 0, zIndex: 100, padding: "0 16px" }}>
        <div style={{ maxWidth: 940, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: isMobile ? 56 : 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: isMobile ? 10 : 14 }}>
            <span style={{ fontSize: isMobile ? 22 : 26 }}>🏴‍☠️</span>
            <div>
              <div style={{ fontSize: isMobile ? 16 : 20, fontWeight: "bold", letterSpacing: "0.05em", color: "#d4a843", fontStyle: "italic" }}>Grand Line Logbook</div>
              {!isMobile && <div style={{ fontSize: 11, color: "#7a6a4a", letterSpacing: "0.1em", textTransform: "uppercase" }}>One Piece • Spoiler-Free Wiki</div>}
            </div>
          </div>
          <div onClick={() => { setEditingEp(true); setEpInput(String(episode)); }}
            style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.25)", borderRadius: 8, padding: isMobile ? "5px 10px" : "6px 14px", cursor: "pointer" }}>
            {editingEp ? (
              <>
                <span style={{ fontSize: 11, color: "#a08040", textTransform: "uppercase", letterSpacing: "0.08em" }}>Ep</span>
                <input autoFocus value={epInput} onChange={e => setEpInput(e.target.value)} onBlur={handleEpSubmit} onKeyDown={e => e.key === "Enter" && handleEpSubmit()}
                  style={{ background: "transparent", border: "none", outline: "none", color: "#d4a843", fontSize: isMobile ? 14 : 16, fontWeight: "bold", width: 44, fontFamily: "inherit" }} />
              </>
            ) : (
              <>
                <span style={{ fontSize: 11, color: "#a08040", textTransform: "uppercase", letterSpacing: "0.08em" }}>Ep</span>
                <span style={{ fontSize: isMobile ? 16 : 18, fontWeight: "bold", color: "#d4a843" }}>{episode}</span>
                <span style={{ fontSize: 11, color: "#5a4a2a" }}>✏️</span>
              </>
            )}
          </div>
        </div>
        <div style={{ maxWidth: 940, margin: "0 auto", display: "flex", overflowX: "auto", WebkitOverflowScrolling: "touch", scrollbarWidth: "none" }}>
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => { setActiveTab(tab.id); setSelectedId(null); }}
              style={{ background: "none", border: "none", cursor: "pointer", padding: isMobile ? "9px 11px" : "10px 14px", color: activeTab === tab.id ? "#d4a843" : "#6a5a3a", borderBottom: activeTab === tab.id ? "2px solid #d4a843" : "2px solid transparent", fontSize: isMobile ? 12 : 13, fontFamily: "inherit", letterSpacing: "0.03em", transition: "color 0.2s", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 4 }}>
              {tab.icon}{!isMobile && " "}{!isMobile && tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ maxWidth: 940, margin: "0 auto", padding: isMobile ? "20px 12px" : "28px 20px" }}>

        {activeTab === "arcs" && (
          <div style={{ display: "grid", gap: 12 }}>
            <SH icon="📖" title="Story Arcs" sub={`Through Episode ${episode}`} mobile={isMobile} />
            {ARCS.filter(a => a.episodes[0] <= episode).map(arc => {
              const current = episode >= arc.episodes[0] && episode <= arc.episodes[1];
              const open = selectedId === arc.id;
              return (
                <div key={arc.id} onClick={() => toggle(arc.id)}
                  style={{ ...card(open), border: current ? "1px solid rgba(212,168,67,0.4)" : open ? "1px solid rgba(212,168,67,0.3)" : "1px solid rgba(255,255,255,0.07)", background: current ? "rgba(212,168,67,0.06)" : "rgba(255,255,255,0.02)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ flex: 1, marginRight: 10 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <span style={{ fontSize: isMobile ? 14 : 15, fontWeight: "bold", color: "#d4a843", fontStyle: "italic" }}>{arc.name}</span>
                        {current && <span style={{ fontSize: 10, background: "rgba(212,168,67,0.15)", color: "#d4a843", border: "1px solid rgba(212,168,67,0.3)", padding: "2px 7px", borderRadius: 20, letterSpacing: "0.08em", textTransform: "uppercase" }}>Current</span>}
                      </div>
                      <div style={{ fontSize: 12, color: "#5a4a2a", marginTop: 3 }}>Episodes {arc.episodes[0]}–{arc.episodes[1]}</div>
                    </div>
                    <span style={{ color: "#5a4a2a", fontSize: 13, flexShrink: 0 }}>{open ? "▲" : "▼"}</span>
                  </div>
                  {open && <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)", fontSize: isMobile ? 13 : 14, lineHeight: 1.85, color: "#c8b88a" }}>{arc.summary}</div>}
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "characters" && (
          <div>
            <SH icon="👤" title="Characters" sub="Everyone you've met" mobile={isMobile} />
            <div style={{ display: "flex", gap: 7, margin: "14px 0 18px", flexWrap: "wrap" }}>
              {AFF_FILTERS.map(f => (
                <button key={f.id} onClick={() => setAffFilter(f.id)}
                  style={{ background: affFilter === f.id ? "rgba(212,168,67,0.12)" : "rgba(255,255,255,0.03)", border: affFilter === f.id ? "1px solid rgba(212,168,67,0.35)" : "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: isMobile ? "4px 11px" : "5px 14px", cursor: "pointer", color: affFilter === f.id ? "#d4a843" : "#7a6a4a", fontSize: isMobile ? 11 : 12, fontFamily: "inherit" }}>{f.label}</button>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(270px, 1fr))", gap: 12 }}>
              {filteredChars.map(char => {
                const aff = affiliationMeta[char.affiliation] || affiliationMeta.neutral;
                const open = selectedId === char.id;
                return (
                  <div key={char.id} onClick={() => toggle(char.id)} style={card(open)}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ flex: 1, marginRight: 8 }}>
                        <div style={{ fontWeight: "bold", color: "#d4a843", fontSize: isMobile ? 14 : 15, fontStyle: "italic" }}>{char.name}</div>
                        <div style={{ fontSize: 12, color: "#7a6a4a", marginTop: 3 }}>{char.role}</div>
                      </div>
                      <span style={{ fontSize: 10, background: `${aff.color}18`, border: `1px solid ${aff.color}40`, color: aff.color, padding: "2px 8px", borderRadius: 12, whiteSpace: "nowrap", flexShrink: 0, marginTop: 2 }}>{aff.label}</span>
                    </div>
                    {open && (
                      <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                        <p style={{ fontSize: isMobile ? 12 : 13, lineHeight: 1.8, color: "#c8b88a", margin: "0 0 10px 0" }}>{char.description}</p>
                        {char.devilFruit && <div style={{ display: "inline-block", fontSize: 12, background: "rgba(180,120,30,0.12)", border: "1px solid rgba(180,120,30,0.25)", color: "#c09040", padding: "3px 9px", borderRadius: 20 }}>🍎 {char.devilFruit}</div>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "fruits" && (
          <div>
            <SH icon="🍎" title="Devil Fruits" sub="Fruits encountered" mobile={isMobile} />
            <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
              {DEVIL_FRUITS.map(fruit => {
                const open = selectedId === fruit.id;
                return (
                  <div key={fruit.id} onClick={() => toggle(fruit.id)} style={card(open)}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ flex: 1, marginRight: 8 }}>
                        <div style={{ fontWeight: "bold", color: "#d4a843", fontSize: isMobile ? 14 : 15, fontStyle: "italic" }}>{fruit.name}</div>
                        <div style={{ fontSize: 12, color: "#7a6a4a", marginTop: 3 }}>User: {fruit.user}</div>
                      </div>
                      <span style={{ fontSize: 11, background: `${typeColors[fruit.type]}22`, border: `1px solid ${typeColors[fruit.type]}55`, color: typeColors[fruit.type], padding: "3px 10px", borderRadius: 20, letterSpacing: "0.06em", whiteSpace: "nowrap", flexShrink: 0 }}>{fruit.type}</span>
                    </div>
                    {open && <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)", fontSize: isMobile ? 12 : 13, lineHeight: 1.85, color: "#c8b88a" }}>{fruit.effect}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "factions" && (
          <div>
            <SH icon="⚔️" title="Factions & Groups" sub="Organizations encountered" mobile={isMobile} />
            <div style={{ display: "grid", gap: 14, marginTop: 18 }}>
              {FACTIONS.map(f => (
                <div key={f.id} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, padding: isMobile ? "16px 14px" : "20px 22px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <span style={{ fontSize: isMobile ? 20 : 22 }}>{f.symbol}</span>
                    <span style={{ fontWeight: "bold", color: "#d4a843", fontSize: isMobile ? 15 : 17, fontStyle: "italic" }}>{f.name}</span>
                  </div>
                  <p style={{ fontSize: isMobile ? 12 : 13, lineHeight: 1.85, color: "#c8b88a", margin: "0 0 14px 0" }}>{f.description}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                    {f.members.map((m, i) => (
                      <span key={i} style={{ fontSize: 12, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#a09070", padding: "3px 10px", borderRadius: 20 }}>{m}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "locations" && (
          <div>
            <SH icon="🗺️" title="Locations" sub="Islands & seas visited" mobile={isMobile} />
            <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
              {LOCATIONS.map(loc => {
                const open = selectedId === loc.id;
                return (
                  <div key={loc.id} onClick={() => toggle(loc.id)}
                    style={{ ...card(open), border: loc.current ? "1px solid rgba(212,168,67,0.35)" : open ? "1px solid rgba(212,168,67,0.3)" : "1px solid rgba(255,255,255,0.07)", background: loc.current ? "rgba(212,168,67,0.05)" : "rgba(255,255,255,0.02)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ flex: 1, marginRight: 8 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                          <span style={{ fontWeight: "bold", color: "#d4a843", fontSize: isMobile ? 14 : 15, fontStyle: "italic" }}>{loc.name}</span>
                          {loc.current && <span style={{ fontSize: 10, background: "rgba(212,168,67,0.15)", color: "#d4a843", border: "1px solid rgba(212,168,67,0.3)", padding: "2px 7px", borderRadius: 20, letterSpacing: "0.08em", textTransform: "uppercase" }}>Current</span>}
                        </div>
                        <div style={{ fontSize: 12, color: "#5a4a2a", marginTop: 2 }}>{loc.arc}</div>
                      </div>
                      <span style={{ color: "#5a4a2a", fontSize: 13, flexShrink: 0 }}>{open ? "▲" : "▼"}</span>
                    </div>
                    {open && <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)", fontSize: isMobile ? 12 : 13, lineHeight: 1.85, color: "#c8b88a" }}>{loc.description}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* HISTORY */}
        {activeTab === "history" && (
          <div>
            <SH icon="🏛️" title="Historical Inspirations" sub="Real-world connections in One Piece" mobile={isMobile} />
            <div style={{ marginTop: 16, padding: isMobile ? "14px" : "16px 20px", background: "rgba(212,168,67,0.04)", border: "1px solid rgba(212,168,67,0.15)", borderRadius: 10, fontSize: isMobile ? 12 : 13, color: "#a09070", lineHeight: 1.8 }}>
              One Piece draws from real historical events, eras, and injustices — remixing them into a fantasy adventure that asks deeper questions about power, truth, and whose stories get remembered.
            </div>
            <div style={{ display: "grid", gap: 14, marginTop: 18 }}>
              {HISTORICAL_INSPIRATIONS.map(item => {
                const open = selectedId === item.id;
                return (
                  <div key={item.id} onClick={() => toggle(item.id)}
                    style={{ ...card(open) }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ flex: 1, marginRight: 10 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: open ? 0 : 0 }}>
                          <span style={{ fontSize: isMobile ? 18 : 20 }}>{item.icon}</span>
                          <span style={{ fontSize: isMobile ? 14 : 15, fontWeight: "bold", color: "#d4a843", fontStyle: "italic" }}>{item.title}</span>
                        </div>
                      </div>
                      <span style={{ color: "#5a4a2a", fontSize: 13, flexShrink: 0 }}>{open ? "▲" : "▼"}</span>
                    </div>
                    {open && <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)", fontSize: isMobile ? 12 : 13, lineHeight: 1.85, color: "#c8b88a" }}>{item.description}</div>}
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 20, padding: isMobile ? "14px" : "16px 20px", background: "rgba(30,80,140,0.06)", border: "1px solid rgba(30,80,140,0.2)", borderRadius: 10, fontSize: isMobile ? 12 : 13, color: "#a09070", lineHeight: 1.85 }}>
              <strong style={{ color: "#c8b88a", display: "block", marginBottom: 8 }}>What makes One Piece smart about this:</strong>
              Oda doesn't just copy history — he <strong>remixes it</strong>. The Shandian conflict isn't a 1:1 allegory. It's a meditation on colonialism, stolen land, generational trauma, and whether violence can reclaim what was lost. The Noland story asks: what happens when truth becomes myth? When explorers are called liars? When history is written by the powerful?
              <br /><br />
              These aren't just adventure backdrops — they're Oda engaging with real historical injustices through fantasy. The further you go, the clearer it becomes: One Piece is deeply concerned with <strong>how history is recorded, who gets to write it, and what happens to people whose stories are erased.</strong>
              <br /><br />
              That's why the Poneglyphs matter. That's why Robin's ability to read them makes her dangerous. That's why the World Government wants to control information.
            </div>
          </div>
        )}

        {activeTab === "netflix" && (
          <div>
            <SH icon="🎬" title="Netflix Guide" sub="Netflix → Crunchyroll roadmap" mobile={isMobile} />
            <div style={{ marginTop: 18, padding: isMobile ? "14px" : "18px 22px", background: "rgba(39,174,96,0.06)", border: "1px solid rgba(39,174,96,0.25)", borderRadius: 10, display: "flex", alignItems: "flex-start", gap: 12 }}>
              <span style={{ fontSize: 24, flexShrink: 0 }}>✅</span>
              <div>
                <div style={{ fontWeight: "bold", color: "#e8dfc8", fontSize: isMobile ? 14 : 15, marginBottom: 6 }}>Still good on Netflix</div>
                <div style={{ fontSize: isMobile ? 12 : 13, color: "#a09070", lineHeight: 1.8 }}>Episode {episode}. Netflix has everything through Episode 750 — you've got 580+ episodes left.</div>
              </div>
            </div>
            <div style={{ marginTop: 10, padding: isMobile ? "14px" : "18px 20px", background: "rgba(212,168,67,0.04)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 10 }}>
              <div style={{ fontWeight: "bold", color: "#d4a843", marginBottom: 10, fontSize: isMobile ? 13 : 14 }}>🧭 Quick Guide</div>
              <div style={{ fontSize: isMobile ? 12 : 13, color: "#a09070", lineHeight: 2 }}>
                <strong style={{ color: "#c8b88a" }}>Netflix:</strong> Episodes 1–750<br />
                <strong style={{ color: "#c8b88a" }}>Switch at:</strong> Episode 751<br />
                <strong style={{ color: "#c8b88a" }}>Missing:</strong> 9 arcs (Zou → Egghead lead-up)<br />
                <strong style={{ color: "#c8b88a" }}>⚠️:</strong> Don't autoplay past 750
              </div>
            </div>
          </div>
        )}

        <div style={{ marginTop: 48, paddingTop: 18, borderTop: "1px solid rgba(255,255,255,0.04)", textAlign: "center", fontSize: 11, color: "#2a2015", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Grand Line Logbook • Episode {episode} • Spoiler-Free
        </div>
      </div>
    </div>
  );
}

function SH({ icon, title, sub, mobile }) {
  return (
    <div style={{ marginBottom: 4 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: mobile ? 18 : 20 }}>{icon}</span>
        <span style={{ fontSize: mobile ? 19 : 22, fontWeight: "bold", fontStyle: "italic", color: "#d4a843" }}>{title}</span>
      </div>
      <div style={{ fontSize: 12, color: "#5a4a2a", marginTop: 3, letterSpacing: "0.05em" }}>{sub}</div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<OnePieceWiki />);
