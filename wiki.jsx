const { useState, useEffect } = React;

const CURRENT_EPISODE = 149;

// ─── DATA ─────────────────────────────────────────────────────────────────────

const ARCS = [
  { id: "romance_dawn", name: "Romance Dawn Arc", episodes: [1, 3], summary: "Luffy sets sail from his home village, beginning his journey to become King of the Pirates. He recruits Zoro and escapes the pirate Alvida." },
  { id: "orange_town", name: "Orange Town Arc", episodes: [4, 8], summary: "Luffy and Zoro arrive at a town terrorized by Buggy the Clown. They meet Nami, a thief with her own agenda." },
  { id: "syrup_village", name: "Syrup Village Arc", episodes: [9, 18], summary: "The crew encounters Usopp and uncovers a conspiracy against the village's benefactor. The crew acquires the Going Merry." },
  { id: "baratie", name: "Baratie Arc", episodes: [19, 30], summary: "The Straw Hats stop at a sea-floating restaurant. Sanji joins the crew, and Mihawk appears, giving Zoro a defining defeat." },
  { id: "arlong_park", name: "Arlong Park Arc", episodes: [31, 44], summary: "The crew journeys to Nami's homeland. The truth of her enslavement under Arlong is revealed. Luffy defeats Arlong and frees her village." },
  { id: "loguetown", name: "Loguetown Arc", episodes: [48, 53], summary: "The crew visits the town where Gold Roger was executed. A narrow escape from Smoker marks the true beginning of the Grand Line journey." },
  { id: "reverse_mountain", name: "Reverse Mountain Arc", episodes: [62, 63], summary: "The crew enters the Grand Line and encounters Laboon, a whale with a connection to a musician from the past." },
  { id: "whisky_peak", name: "Whisky Peak Arc", episodes: [64, 67], summary: "A welcoming island turns out to be a Baroque Works bounty hunting base. Vivi's true identity is revealed." },
  { id: "koby_helmeppo", name: "Diary of Koby-Meppo", episodes: [68, 69], summary: "Koby and Helmeppo begin brutal Marine training under Vice Admiral Garp." },
  { id: "little_garden", name: "Little Garden Arc", episodes: [70, 77], summary: "A prehistoric island where giants Dorry and Brogy have dueled for a century. Baroque Works attacks and captures a crew member." },
  { id: "drum_island", name: "Drum Island Arc", episodes: [78, 91], summary: "With Nami gravely ill, the Straw Hats race to a snowy island. They meet Dr. Kureha and Chopper, who joins the crew after they defeat Wapol." },
  { id: "alabasta", name: "Alabasta Arc", episodes: [92, 130], summary: "The crew arrives in Alabasta, where Baroque Works has engineered a civil war. The Straw Hats fight the organization's elite agents across the desert kingdom. Luffy defeats Crocodile in multiple brutal confrontations. Zoro learns to cut steel against Mr. 1. The crew stops a massive bomb from destroying the capital. Vivi chooses to stay with her people. Robin, having been betrayed by Crocodile and saved by Luffy, joins the crew." },
  { id: "post_alabasta", name: "Post-Alabasta Arc", episodes: [131, 135], summary: "The crew recovers from the Alabasta battle. The Marines attempt to capture them, but they escape. The crew says an emotional farewell to Vivi, who stays behind to rebuild her kingdom. Robin officially becomes the seventh member of the Straw Hat Pirates." },
  { id: "goat_island", name: "Goat Island Arc", episodes: [136, 138], summary: "A short filler arc where the crew encounters an old man and his goats on a small island. A brief detour before continuing their journey." },
  { id: "rainbow_mist", name: "Ruluka Island Arc", episodes: [139, 143], summary: "The crew gets involved with a conflict on Ruluka Island involving a mysterious Rainbow Mist phenomenon. Another filler arc." },
  { id: "jaya", name: "Jaya Arc", episodes: [144, 152], summary: "The crew arrives at Jaya, a lawless island town filled with pirates. They encounter Blackbeard and his crew for the first time — a pivotal meeting that hints at much larger forces at play. Luffy and Zoro face humiliation from the Bellamy Pirates but refuse to fight back, showing a new maturity. The crew learns about a legendary sky island and begins preparing for the impossible: sailing into the sky itself." },
];

const CHARACTERS = [
  // STRAW HATS
  { id: "luffy", name: "Monkey D. Luffy", role: "Captain, Straw Hat Pirates", devilFruit: "Gum-Gum Fruit (Paramecia)", description: "The rubber-bodied captain who defeated Crocodile and saved Alabasta. His crew is now seven strong. Currently in Jaya, preparing for an impossible journey to a sky island. Recently encountered Blackbeard and showed new restraint by refusing to fight Bellamy's crew despite their mockery.", affiliation: "straw_hats" },
  { id: "zoro", name: "Roronoa Zoro", role: "Swordsman, Straw Hat Pirates", devilFruit: null, description: "The three-sword style swordsman who learned to cut steel in his battle with Mr. 1. His vow to never lose again remains unbroken. Like Luffy, he refused to fight back against Bellamy in Jaya, showing a new level of discipline and confidence.", affiliation: "straw_hats" },
  { id: "nami", name: "Nami", role: "Navigator, Straw Hat Pirates", devilFruit: null, description: "The brilliant navigator who continues to master her Clima-Tact. She's the one who discovered the possibility of a sky island by reading weather patterns and Log Pose behavior — something everyone else thought was impossible.", affiliation: "straw_hats" },
  { id: "usopp", name: "Usopp", role: "Sniper, Straw Hat Pirates", devilFruit: null, description: "The sniper who, despite his cowardice, always comes through when it counts. Fought alongside Chopper to defeat Mr. 4 and Miss Merry Christmas in Alabasta. His tall tales continue to have a habit of coming true.", affiliation: "straw_hats" },
  { id: "sanji", name: "Sanji", role: "Cook, Straw Hat Pirates", devilFruit: null, description: "The elite leg-fighter and chef who defeated Mr. 2 Bon Clay in a battle that tested his principles. His chivalry remains absolute — he will not harm a woman under any circumstances, even at the cost of his own life.", affiliation: "straw_hats" },
  { id: "chopper", name: "Tony Tony Chopper", role: "Doctor, Straw Hat Pirates", devilFruit: "Human-Human Fruit (Zoan)", description: "The reindeer doctor with human intelligence and multiple transformation forms. Fought bravely in Alabasta alongside Usopp. Still adjusting to life as a pirate, but his medical skills and combat versatility make him invaluable.", affiliation: "straw_hats" },
  { id: "robin", name: "Nico Robin", role: "Archaeologist, Straw Hat Pirates", devilFruit: "Flower-Flower Fruit (Paramecia)", description: "The former Baroque Works vice president who officially joined the Straw Hats after Alabasta. Her real name is Nico Robin, and she's an archaeologist with the ability to read Poneglyphs — ancient stones with forbidden historical knowledge. Crocodile betrayed and tried to kill her, but Luffy saved her life. She forced her way onto the crew, and Luffy accepted without hesitation. She's mysterious, composed, and clearly carrying deep secrets. The World Government wants her badly.", affiliation: "straw_hats" },
  { id: "vivi", name: "Nefertari Vivi", role: "Princess of Alabasta (former companion)", devilFruit: null, description: "The princess who traveled with the Straw Hats and fought to save her kingdom. At the arc's conclusion, she chose to stay in Alabasta to help rebuild, but the crew will always consider her one of them. Their farewell was one of the most emotional moments in the series so far.", affiliation: "alabasta" },

  // ALABASTA
  { id: "cobra", name: "Nefertari Cobra", role: "King of Alabasta", devilFruit: null, description: "Vivi's father, the just king who survived Crocodile's conspiracy. Now working to rebuild trust with his people and heal the kingdom.", affiliation: "alabasta" },
  { id: "pell", name: "Pell", role: "Guardian of Alabasta", devilFruit: "Bird-Bird Fruit, Falcon Model (Zoan)", description: "One of Alabasta's greatest warriors. He carried a massive bomb away from the capital to save everyone, apparently sacrificing his life in the explosion. His fate seemed certain.", affiliation: "alabasta" },

  // NEW - JAYA
  { id: "blackbeard", name: "Marshall D. Teach (Blackbeard)", role: "Pirate Captain", devilFruit: "Unknown", description: "A mysterious and ominous pirate the crew encountered in Jaya. He has a strange, contradictory personality — both jovial and menacing. He and Luffy had a brief philosophical exchange about dreams and the new era of piracy. There's something deeply unsettling about him. His presence suggests he's a major player, but his full significance is unclear.", affiliation: "pirates" },
  { id: "bellamy", name: "Bellamy the Hyena", role: "Pirate Captain", devilFruit: "Spring-Spring Fruit (Paramecia)", description: "An arrogant pirate in Jaya who mocked Luffy and Zoro for believing in sky islands and dreams. His Devil Fruit allows him to turn his body into springs. Luffy and Zoro refused to fight him despite his humiliation of them — until later, when Luffy one-shot him with a single punch for disrespecting someone's dreams.", affiliation: "pirates" },
  { id: "montblanc_cricket", name: "Montblanc Cricket", role: "Salvager, Jaya", devilFruit: null, description: "A descendant of the legendary explorer Montblanc Noland, who was executed centuries ago for 'lying' about finding a city of gold. Cricket is obsessed with clearing his ancestor's name by proving the city of gold exists — even though most believe it sank into the ocean. He's helping the Straw Hats reach the sky island.", affiliation: "neutral" },

  // LEGENDS
  { id: "roger", name: "Gol D. Roger", role: "The Pirate King (deceased)", devilFruit: null, description: "The only man to conquer the Grand Line. Executed at Loguetown. His words launched the Great Pirate Era and his shadow looms over everything.", affiliation: "legends" },
  { id: "shanks", name: "Shanks", role: "Pirate Captain, Red Hair Pirates", devilFruit: null, description: "The legendary pirate who gave Luffy his straw hat and his dream. Lost his arm saving Luffy's life. One of the most powerful pirates alive. Appears only in flashbacks so far.", affiliation: "legends" },

  // WARLORDS
  { id: "mihawk", name: "Dracule Mihawk", role: "World's Greatest Swordsman / Warlord", devilFruit: null, description: "The greatest swordsman alive — the title Zoro is pursuing. Gave Zoro his defining defeat at Baratie. Zoro's fight with Mr. 1 was a major step toward reaching Mihawk's level.", affiliation: "warlords" },

  // MARINES
  { id: "smoker", name: "Captain Smoker", role: "Marine Captain", devilFruit: "Smoke-Smoke Fruit (Logia)", description: "The relentless Marine who has pursued the Straw Hats since Loguetown. After the Alabasta incident, where Luffy saved his life, he let the crew go — but he's still on their trail. His sense of justice is rigid but personal.", affiliation: "marines" },
  { id: "tashigi", name: "Tashigi", role: "Marine Sergeant", devilFruit: null, description: "Smoker's swordswoman second-in-command. She resembles someone from Zoro's past, which unsettles him. She's conflicted about the gray areas between pirates and justice.", affiliation: "marines" },
];

const DEVIL_FRUITS = [
  { id: "gum_gum", name: "Gum-Gum Fruit", type: "Paramecia", user: "Monkey D. Luffy", effect: "Transforms the body into rubber — immunity to blunt force and electricity, extreme stretching ability. Devastating combined with Luffy's creativity and strength." },
  { id: "human_human", name: "Human-Human Fruit", type: "Zoan", user: "Tony Tony Chopper", effect: "Grants a reindeer human intelligence and speech. Chopper can shift between multiple forms: small hybrid, full reindeer, and massive human form. Flexibility in medicine and combat." },
  { id: "flower_flower", name: "Flower-Flower Fruit", type: "Paramecia", user: "Nico Robin", effect: "Allows sprouting body parts from any surface — eyes, hands, ears. Extraordinary surveillance and combat range. Can restrain or break limbs from a distance." },
  { id: "spring_spring", name: "Spring-Spring Fruit", type: "Paramecia", user: "Bellamy", effect: "Turns the user's body into springs, allowing for powerful bouncing attacks and extreme mobility. Used for rapid, unpredictable movements in combat." },
  { id: "chop_chop", name: "Chop-Chop Fruit", type: "Paramecia", user: "Buggy the Clown", effect: "Splits the body into independent flying pieces. The user feels no pain from being cut." },
  { id: "smoke_smoke", name: "Smoke-Smoke Fruit", type: "Logia", user: "Captain Smoker", effect: "Transforms into smoke — nearly intangible, can fly, manipulate smoke offensively." },
];

const FACTIONS = [
  { id: "straw_hats", name: "Straw Hat Pirates", symbol: "🏴‍☠️", description: "Now seven members strong with Robin's addition. Fresh off saving Alabasta, they're heading toward an impossible destination: a sky island. Each member fought major battles in Alabasta and emerged stronger. Currently in Jaya, preparing for the journey upward.", members: ["Luffy", "Zoro", "Nami", "Usopp", "Sanji", "Chopper", "Robin"] },
  { id: "marines", name: "The Marines", symbol: "⚓", description: "The World Government's military force. Smoker and Tashigi continue pursuing the Straw Hats despite the complicated debt from Alabasta. The Marines are aware of Robin joining the crew — a significant development given her wanted status.", members: ["Captain Smoker", "Tashigi"] },
  { id: "warlords", name: "Warlords of the Sea (Shichibukai)", symbol: "👑", description: "Seven powerful pirates under World Government sanction. Crocodile's defeat and arrest has left a vacancy in the Seven Warlords — someone will need to fill that position.", members: ["Dracule Mihawk"] },
  { id: "blackbeard_pirates", name: "Blackbeard Pirates", symbol: "💀", description: "A mysterious pirate crew encountered briefly in Jaya. Led by Marshall D. Teach (Blackbeard), they appear to be operating with some larger agenda. Their full strength and purpose are unclear, but they give off an ominous presence.", members: ["Marshall D. Teach (Blackbeard)", "crew members seen briefly"] },
];

const LOCATIONS = [
  { id: "east_blue", name: "East Blue", arc: "Multiple", description: "The weakest of the four seas. Luffy's starting point. Home to his village, Usopp's island, the Baratie, and Nami's village." },
  { id: "grand_line", name: "The Grand Line", arc: "Ongoing", description: "The treacherous sea encircling the world. Unpredictable weather, Log Pose navigation required. The Straw Hats are now deep inside it, heading toward increasingly dangerous territory." },
  { id: "alabasta", name: "Alabasta", arc: "Alabasta Arc", description: "A vast desert kingdom that was the target of Crocodile's conspiracy. The crew saved it from civil war and Crocodile's takeover. Vivi chose to stay here to rebuild with her people. The crew's emotional farewell to her took place on the coast." },
  { id: "jaya", name: "Jaya", arc: "Jaya Arc (current)", description: "A lawless, pirate-filled island town in the Grand Line. The crew came here seeking information about sky islands — most locals laughed at the idea. They encountered Blackbeard, fought Bellamy, and met Montblanc Cricket, who is helping them prepare for the impossible journey upward. The island was once much larger but half of it was supposedly blasted into the sky centuries ago.", current: true },
];

// ─── UI ───────────────────────────────────────────────────────────────────────

const TABS = [
  { id: "arcs", label: "Story Arcs", icon: "📖" },
  { id: "characters", label: "Characters", icon: "👤" },
  { id: "fruits", label: "Devil Fruits", icon: "🍎" },
  { id: "factions", label: "Factions", icon: "⚔️" },
  { id: "locations", label: "Locations", icon: "🗺️" },
  { id: "netflix", label: "Netflix", icon: "🎬" },
];

const typeColors = { Paramecia: "#c0883a", Logia: "#4a9eca", Zoan: "#6aab5e" };

const affiliationMeta = {
  straw_hats:          { label: "Straw Hats",       color: "#c0883a" },
  alabasta:            { label: "Alabasta",         color: "#d4813a" },
  marines:             { label: "Marines",          color: "#4a9eca" },
  neutral:             { label: "Neutral",          color: "#7f8c8d" },
  pirates:             { label: "Pirate",           color: "#e74c3c" },
  legends:             { label: "Legend",           color: "#d4a843" },
  warlords:            { label: "Warlord",          color: "#c0392b" },
  blackbeard_pirates:  { label: "Blackbeard Crew", color: "#2c3e50" },
};

const AFF_FILTERS = [
  { id: "all",                label: "All" },
  { id: "straw_hats",         label: "🏴‍☠️ Straw Hats" },
  { id: "pirates",            label: "🏴‍☠️ Pirates" },
  { id: "blackbeard_pirates", label: "💀 Blackbeard" },
  { id: "alabasta",           label: "🏜️ Alabasta" },
  { id: "marines",            label: "⚓ Marines" },
  { id: "warlords",           label: "👑 Warlords" },
  { id: "legends",            label: "⭐ Legends" },
  { id: "neutral",            label: "Neutral" },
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

      {/* ── HEADER ── */}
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

      {/* ── CONTENT ── */}
      <div style={{ maxWidth: 940, margin: "0 auto", padding: isMobile ? "20px 12px" : "28px 20px" }}>

        {/* ARCS */}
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

        {/* CHARACTERS */}
        {activeTab === "characters" && (
          <div>
            <SH icon="👤" title="Characters" sub="Everyone you've met so far" mobile={isMobile} />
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

        {/* DEVIL FRUITS */}
        {activeTab === "fruits" && (
          <div>
            <SH icon="🍎" title="Devil Fruits" sub="Fruits encountered so far" mobile={isMobile} />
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

        {/* FACTIONS */}
        {activeTab === "factions" && (
          <div>
            <SH icon="⚔️" title="Factions & Groups" sub="Organizations encountered so far" mobile={isMobile} />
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

        {/* LOCATIONS */}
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

        {/* NETFLIX */}
        {activeTab === "netflix" && (
          <div>
            <SH icon="🎬" title="Netflix Guide" sub="Your roadmap: Netflix → Crunchyroll" mobile={isMobile} />
            <div style={{ marginTop: 18, padding: isMobile ? "14px" : "18px 22px", background: "rgba(39,174,96,0.06)", border: "1px solid rgba(39,174,96,0.25)", borderRadius: 10, display: "flex", alignItems: "flex-start", gap: 12 }}>
              <span style={{ fontSize: 24, flexShrink: 0 }}>✅</span>
              <div>
                <div style={{ fontWeight: "bold", color: "#e8dfc8", fontSize: isMobile ? 14 : 15, marginBottom: 6 }}>Still good on Netflix</div>
                <div style={{ fontSize: isMobile ? 12 : 13, color: "#a09070", lineHeight: 1.8 }}>You're on Episode {episode}. Netflix has everything through Episode 750 — you've got 600+ episodes left.</div>
              </div>
            </div>
            <div style={{ marginTop: 10, padding: isMobile ? "14px" : "18px 20px", background: "rgba(212,168,67,0.04)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 10 }}>
              <div style={{ fontWeight: "bold", color: "#d4a843", marginBottom: 10, fontSize: isMobile ? 13 : 14 }}>🧭 The Short Version</div>
              <div style={{ fontSize: isMobile ? 12 : 13, color: "#a09070", lineHeight: 2 }}>
                <strong style={{ color: "#c8b88a" }}>Netflix:</strong> Episodes 1–750<br />
                <strong style={{ color: "#c8b88a" }}>Switch to Crunchyroll at:</strong> Episode 751<br />
                <strong style={{ color: "#c8b88a" }}>Missing on Netflix:</strong> 9 major arcs (Zou → Egghead lead-up)<br />
                <strong style={{ color: "#c8b88a" }}>⚠️ Warning:</strong> Don't let Netflix autoplay past ep 750
              </div>
            </div>
          </div>
        )}

        <div style={{ marginTop: 48, paddingTop: 18, borderTop: "1px solid rgba(255,255,255,0.04)", textAlign: "center", fontSize: 11, color: "#2a2015", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Grand Line Logbook • Episode {episode} • Spoiler-Free • All Ahead Full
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

// Render
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<OnePieceWiki />);
