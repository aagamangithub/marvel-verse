// =========================================================
// MARVELVERSE POSTERS — AUTOMATIC, NO API KEY REQUIRED
// Uses the keyless StreamX search service to find IMDb IDs,
// then loads poster artwork. No TMDB account or API key needed.
// =========================================================
const POSTER_API = "https://api.streamx.qzz.io";

const detailStyle = document.createElement("style");
detailStyle.textContent = `
.movie-details{margin-top:12px;border-top:1px solid rgba(255,255,255,.12);padding-top:10px}
.movie-details summary{cursor:pointer;color:#ff5a5f;font-weight:800;font-size:.78rem;letter-spacing:.08em;list-style:none}
.movie-details summary::-webkit-details-marker{display:none}
.movie-details summary:after{content:"＋";float:right}
.movie-details[open] summary:after{content:"−"}
.movie-details-content{padding-top:12px;display:grid;gap:10px}
.movie-details-content h4{margin:0 0 4px;color:#ff666b;font-size:.72rem;letter-spacing:.1em;text-transform:uppercase}
.movie-details-content p{margin:0;line-height:1.55;font-size:.86rem;color:#d6d6dc}
.movie-info .movie-description{line-height:1.55}
`;
document.head.appendChild(detailStyle);


const titles = [
  // MCU PHASE 1
  ["Iron Man",2008,"MCU","Phase 1","Jon Favreau","Tony Stark builds an armoured suit and becomes Iron Man."],
  ["The Incredible Hulk",2008,"MCU","Phase 1","Louis Leterrier","Bruce Banner searches for a cure while escaping the military."],
  ["Iron Man 2",2010,"MCU","Phase 1","Jon Favreau","Tony faces a new enemy and the consequences of revealing his identity."],
  ["Thor",2011,"MCU","Phase 1","Kenneth Branagh","The God of Thunder is banished to Earth and learns humility."],
  ["Captain America: The First Avenger",2011,"MCU","Phase 1","Joe Johnston","Steve Rogers becomes a super soldier during World War II."],
  ["The Avengers",2012,"MCU","Phase 1","Joss Whedon","Earth's Mightiest Heroes unite against Loki."],
  // PHASE 2
  ["Iron Man 3",2013,"MCU","Phase 2","Shane Black","Tony Stark faces the Mandarin and the aftermath of New York."],
  ["Thor: The Dark World",2013,"MCU","Phase 2","Alan Taylor","Thor battles the Dark Elves and their dangerous weapon."],
  ["Captain America: The Winter Soldier",2014,"MCU","Phase 2","Anthony and Joe Russo","Steve uncovers a conspiracy inside S.H.I.E.L.D."],
  ["Guardians of the Galaxy",2014,"MCU","Phase 2","James Gunn","A group of unlikely criminals join forces to save the galaxy."],
  ["Avengers: Age of Ultron",2015,"MCU","Phase 2","Joss Whedon","The Avengers face an artificial intelligence called Ultron."],
  ["Ant-Man",2015,"MCU","Phase 2","Peyton Reed","Scott Lang discovers the power of the quantum realm."],
  // PHASE 3
  ["Captain America: Civil War",2016,"MCU","Phase 3","Anthony and Joe Russo","The Avengers split over government control."],
  ["Doctor Strange",2016,"MCU","Phase 3","Scott Derrickson","A surgeon discovers the mystic arts."],
  ["Guardians of the Galaxy Vol. 2",2017,"MCU","Phase 3","James Gunn","The Guardians uncover the mystery of Peter Quill's parentage."],
  ["Spider-Man: Homecoming",2017,"MCU","Phase 3","Jon Watts","Peter Parker balances high school with being Spider-Man."],
  ["Thor: Ragnarok",2017,"MCU","Phase 3","Taika Waititi","Thor tries to escape Sakaar and save Asgard."],
  ["Black Panther",2018,"MCU","Phase 3","Ryan Coogler","T'Challa returns to Wakanda to claim his throne."],
  ["Avengers: Infinity War",2018,"MCU","Phase 3","Anthony and Joe Russo","The heroes unite to stop Thanos collecting the Infinity Stones."],
  ["Ant-Man and the Wasp",2018,"MCU","Phase 3","Peyton Reed","Scott and Hope explore the quantum realm."],
  ["Captain Marvel",2019,"MCU","Phase 3","Anna Boden and Ryan Fleck","Carol Danvers discovers her past and her powers."],
  ["Avengers: Endgame",2019,"MCU","Phase 3","Anthony and Joe Russo","The surviving Avengers attempt to undo Thanos' snap."],
  ["Spider-Man: Far From Home",2019,"MCU","Phase 3","Jon Watts","Peter's European trip takes a dangerous turn."],
  // PHASE 4
  ["Black Widow",2021,"MCU","Phase 4","Cate Shortland","Natasha confronts her past and reunites with her former family."],
  ["Shang-Chi and the Legend of the Ten Rings",2021,"MCU","Phase 4","Destin Daniel Cretton","Shang-Chi confronts his past and the Ten Rings."],
  ["Eternals",2021,"MCU","Phase 4","Chloé Zhao","Ancient immortals return to protect Earth."],
  ["Spider-Man: No Way Home",2021,"MCU","Phase 4","Jon Watts","A spell opens the door to a dangerous multiverse."],
  ["Doctor Strange in the Multiverse of Madness",2022,"MCU","Phase 4","Sam Raimi","Doctor Strange journeys through alternate realities."],
  ["Thor: Love and Thunder",2022,"MCU","Phase 4","Taika Waititi","Thor faces Gorr the God Butcher."],
  ["Black Panther: Wakanda Forever",2022,"MCU","Phase 4","Ryan Coogler","Wakanda faces a new threat after T'Challa's death."],
  // PHASE 5
  ["Ant-Man and the Wasp: Quantumania",2023,"MCU","Phase 5","Peyton Reed","The Ant-Man family enters the quantum realm."],
  ["Guardians of the Galaxy Vol. 3",2023,"MCU","Phase 5","James Gunn","The Guardians fight to save Rocket."],
  ["The Marvels",2023,"MCU","Phase 5","Nia DaCosta","Carol, Monica and Kamala discover their powers are linked."],
  ["Deadpool & Wolverine",2024,"MCU","Phase 5","Shawn Levy","Deadpool and Wolverine team up in a multiverse adventure."],
  ["Captain America: Brave New World",2025,"MCU","Phase 5","Julius Onah","Sam Wilson takes on a global conspiracy."],
  ["Thunderbolts*",2025,"MCU","Phase 5","Jake Schreier","A team of antiheroes undertakes a dangerous mission."],
  // PHASE 6
  ["The Fantastic Four: First Steps",2025,"MCU","Phase 6","Matt Shakman","Marvel's First Family faces a cosmic threat."],
  ["Spider-Man: Brand New Day",2026,"MCU","Phase 6","Destin Daniel Cretton","Peter Parker begins a new chapter."],
  ["Avengers: Doomsday",2026,"MCU","Phase 6","Anthony and Joe Russo","Marvel's heroes face Doctor Doom.",true],
  ["Avengers: Secret Wars",2027,"MCU","Phase 6","TBA","The multiverse saga heads toward its epic conclusion.",true],

  // X-MEN / FOX UNIVERSE
  ["X-Men",2000,"X-Men","X-Men Films","Bryan Singer","The X-Men protect a world that fears and hates mutants."],
  ["X2",2003,"X-Men","X-Men Films","Bryan Singer","The X-Men face a military threat targeting mutants."],
  ["X-Men: The Last Stand",2006,"X-Men","X-Men Films","Brett Ratner","A cure for mutation divides the mutant community."],
  ["X-Men Origins: Wolverine",2009,"X-Men","X-Men Films","Gavin Hood","Logan's past and his connection to Weapon X are explored."],
  ["X-Men: First Class",2011,"X-Men","X-Men Films","Matthew Vaughn","Charles Xavier and Erik Lehnsherr form an early team."],
  ["The Wolverine",2013,"X-Men","X-Men Films","James Mangold","Logan travels to Japan and faces his past."],
  ["X-Men: Days of Future Past",2014,"X-Men","X-Men Films","Bryan Singer","The X-Men send Wolverine into the past to change the future."],
  ["Deadpool",2016,"X-Men","X-Men Films","Tim Miller","A wisecracking mercenary seeks revenge."],
  ["X-Men: Apocalypse",2016,"X-Men","X-Men Films","Bryan Singer","The X-Men face the ancient mutant Apocalypse."],
  ["Logan",2017,"X-Men","X-Men Films","James Mangold","An ageing Logan protects a young mutant."],
  ["Deadpool 2",2018,"X-Men","X-Men Films","David Leitch","Deadpool forms an unconventional team."],
  ["Dark Phoenix",2019,"X-Men","X-Men Films","Simon Kinberg","Jean Grey struggles with a powerful cosmic force."],
  ["The New Mutants",2020,"X-Men","X-Men Films","Josh Boone","Young mutants discover their abilities in a mysterious facility."],
  ["Deadpool & Wolverine",2024,"X-Men","X-Men Films","Shawn Levy","Two unlikely heroes collide across timelines."],

  // FANTASTIC FOUR
  ["The Fantastic Four",1994,"Fantastic Four","Fantastic Four","Oley Sassone","Four astronauts gain extraordinary abilities."],
  ["Fantastic Four",2005,"Fantastic Four","Fantastic Four","Tim Story","Four heroes learn to use their cosmic powers."],
  ["Fantastic Four: Rise of the Silver Surfer",2007,"Fantastic Four","Fantastic Four","Tim Story","The team faces the Silver Surfer and a cosmic danger."],
  ["Fantastic Four",2015,"Fantastic Four","Fantastic Four","Josh Trank","A new team gains powers after a dangerous experiment."],
  ["The Fantastic Four: First Steps",2025,"Fantastic Four","Fantastic Four","Matt Shakman","Marvel's First Family protects its retro-futuristic world."],

  // SPIDER-MAN — RAIMI, AMAZING, MCU & SPIDER-VERSE
  ["Spider-Man",2002,"Spider-Man","Raimi Universe","Sam Raimi","Tobey Maguire's Peter Parker becomes the friendly neighbourhood hero."],
  ["Spider-Man 2",2004,"Spider-Man","Raimi Universe","Sam Raimi","Peter struggles to balance his life and his responsibility."],
  ["Spider-Man 3",2007,"Spider-Man","Raimi Universe","Sam Raimi","Peter faces new enemies and a dark influence."],
  ["The Amazing Spider-Man",2012,"Spider-Man","Amazing Universe","Marc Webb","Andrew Garfield's Peter Parker investigates his parents' past."],
  ["The Amazing Spider-Man 2",2014,"Spider-Man","Amazing Universe","Marc Webb","Peter faces Electro and discovers more about Oscorp."],
  ["Spider-Man: Homecoming",2017,"Spider-Man","MCU Spider-Man","Jon Watts","Tom Holland's Peter Parker tries to prove himself."],
  ["Spider-Man: Far From Home",2019,"Spider-Man","MCU Spider-Man","Jon Watts","Peter faces Mysterio while travelling in Europe."],
  ["Spider-Man: No Way Home",2021,"Spider-Man","MCU Spider-Man","Jon Watts","Peter's world collides with other Spider-Man realities."],
  ["Spider-Man: Into the Spider-Verse",2018,"Spider-Man","Spider-Verse","Bob Persichetti, Peter Ramsey, Rodney Rothman","Miles Morales discovers a world of Spider-People."],
  ["Spider-Man: Across the Spider-Verse",2023,"Spider-Man","Spider-Verse","Joaquim Dos Santos, Kemp Powers, Justin K. Thompson","Miles travels across dimensions and faces a difficult choice."],
  ["Spider-Man: Beyond the Spider-Verse",2027,"Spider-Man","Spider-Verse","TBA","Miles' animated multiverse story continues.",true],
  ["Spider-Man: Brand New Day",2026,"Spider-Man","MCU Spider-Man","Destin Daniel Cretton","Tom Holland returns as Peter Parker.",true],

  // MARVEL SERIES
  ["WandaVision",2021,"Series","MCU Series","Jac Schaeffer","Wanda and Vision live through changing television realities."],
  ["The Falcon and the Winter Soldier",2021,"Series","MCU Series","Kari Skogland","Sam Wilson and Bucky Barnes face a post-Blip world."],
  ["Loki",2021,"Series","MCU Series","Michael Waldron","The God of Mischief encounters the Time Variance Authority."],
  ["What If...?",2021,"Series","MCU Animation","A.C. Bradley","Animated stories explore alternate Marvel realities."],
  ["Hawkeye",2021,"Series","MCU Series","Jonathan Igla","Clint Barton teams up with Kate Bishop in New York."],
  ["Moon Knight",2022,"Series","MCU Series","Jeremy Slater","Marc Spector discovers a mysterious connection to an Egyptian god."],
  ["Ms. Marvel",2022,"Series","MCU Series","Bisha K. Ali","Kamala Khan discovers extraordinary powers."],
  ["She-Hulk: Attorney at Law",2022,"Series","MCU Series","Jessica Gao","Jennifer Walters balances law and superhero life."],
  ["Secret Invasion",2023,"Series","MCU Series","Kyle Bradstreet","Nick Fury uncovers a secret Skrull invasion."],
  ["Echo",2024,"Series","MCU Series","Marion Dayre","Maya Lopez returns home and confronts her past."],
  ["Agatha All Along",2024,"Series","MCU Series","Jac Schaeffer","Agatha Harkness sets out on a dangerous magical journey."],
  ["Daredevil: Born Again",2025,"Series","MCU Series","Dario Scardapane","Matt Murdock returns to the fight for New York."],
  ["Ironheart",2025,"Series","MCU Series","Chinaka Hodge","Riri Williams builds advanced technology of her own."],
  ["Eyes of Wakanda",2025,"Series","MCU Animation","Todd Harris","Wakandan warriors undertake missions across history."],
  ["Marvel Zombies",2025,"Series","MCU Animation","Bryan Andrews","A terrifying animated alternate reality spreads a zombie outbreak."],
  ["Wonder Man",2026,"Series","MCU Series","Andrew Guest","Simon Williams pursues a career in Hollywood."],
  ["VisionQuest",2026,"Series","MCU Series","Christopher J. Byrne, Gandja Monteiro, Vincenzo Natali, Terry Matalas","Rebuilt Vision searches for his identity while on the run, with Ultron and other AI personas inside his mind."]
];



// Season guide for every series in the catalogue. Years are original release years.
const seriesSeasons = {
  "WandaVision": [2021],
  "The Falcon and the Winter Soldier": [2021],
  "Loki": [2021, 2023],
  "What If...?": [2021, 2023, 2024],
  "Hawkeye": [2021],
  "Moon Knight": [2022],
  "Ms. Marvel": [2022],
  "She-Hulk: Attorney at Law": [2022],
  "Secret Invasion": [2023],
  "Echo": [2024],
  "Agatha All Along": [2024],
  "Daredevil: Born Again": [2025, 2026],
  "Ironheart": [2025],
  "Eyes of Wakanda": [2025],
  "Marvel Zombies": [2025],
  "Wonder Man": [2026],
  "VisionQuest": [2026]
};

function seasonGuideMarkup(movie) {
  if (movie.type !== "Series") return "";
  const years = seriesSeasons[movie.title] || [];
  if (!years.length) return "";
  const rows = years.map((year, index) =>
    `<div class="season-row"><strong>SEASON ${index + 1}</strong><span>${year}</span></div>`
  ).join("");
  return `<details class="movie-details season-guide"><summary>SEASONS (${years.length})</summary><div class="season-list">${rows}</div></details>`;
}

const seasonStyle = document.createElement("style");
seasonStyle.textContent = `
.season-guide{margin-top:10px}
.season-list{display:grid;gap:7px;padding-top:12px}
.season-row{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.09);border-radius:6px;color:#eee}
.season-row strong{font-size:.76rem;letter-spacing:.08em;color:#ff686d}
.season-row span{font-size:.82rem;color:#c9c9d0}
`;
document.head.appendChild(seasonStyle);

// Main cast reference: principal credited performers, not a complete cast list.
const castByTitle = {
  "Iron Man": "Robert Downey Jr. (Tony Stark), Gwyneth Paltrow (Pepper Potts), Terrence Howard (James Rhodes), Jeff Bridges (Obadiah Stane), Shaun Toub (Yinsen)",
  "The Incredible Hulk": "Edward Norton (Bruce Banner), Liv Tyler (Betty Ross), Tim Roth (Emil Blonsky), William Hurt (General Ross), Tim Blake Nelson (Samuel Sterns)",
  "Iron Man 2": "Robert Downey Jr. (Tony Stark), Gwyneth Paltrow (Pepper Potts), Don Cheadle (James Rhodes), Scarlett Johansson (Natasha Romanoff), Sam Rockwell (Justin Hammer), Mickey Rourke (Whiplash)",
  "Thor": "Chris Hemsworth (Thor), Natalie Portman (Jane Foster), Tom Hiddleston (Loki), Anthony Hopkins (Odin), Stellan Skarsgård (Erik Selvig), Kat Dennings (Darcy Lewis)",
  "Captain America: The First Avenger": "Chris Evans (Steve Rogers), Hayley Atwell (Peggy Carter), Sebastian Stan (Bucky Barnes), Hugo Weaving (Red Skull), Tommy Lee Jones (Chester Phillips), Dominic Cooper (Howard Stark)",
  "The Avengers": "Robert Downey Jr. (Iron Man), Chris Evans (Captain America), Mark Ruffalo (Hulk), Chris Hemsworth (Thor), Scarlett Johansson (Black Widow), Jeremy Renner (Hawkeye), Tom Hiddleston (Loki), Samuel L. Jackson (Nick Fury)",
  "Iron Man 3": "Robert Downey Jr. (Tony Stark), Gwyneth Paltrow (Pepper Potts), Don Cheadle (James Rhodes), Guy Pearce (Aldrich Killian), Rebecca Hall (Maya Hansen), Ben Kingsley (Trevor Slattery)",
  "Thor: The Dark World": "Chris Hemsworth (Thor), Natalie Portman (Jane Foster), Tom Hiddleston (Loki), Anthony Hopkins (Odin), Christopher Eccleston (Malekith), Idris Elba (Heimdall)",
  "Captain America: The Winter Soldier": "Chris Evans (Steve Rogers), Scarlett Johansson (Natasha Romanoff), Sebastian Stan (Bucky Barnes), Anthony Mackie (Sam Wilson), Samuel L. Jackson (Nick Fury), Robert Redford (Alexander Pierce)",
  "Guardians of the Galaxy": "Chris Pratt (Peter Quill), Zoe Saldaña (Gamora), Dave Bautista (Drax), Vin Diesel (Groot, voice), Bradley Cooper (Rocket, voice), Lee Pace (Ronan)",
  "Avengers: Age of Ultron": "Robert Downey Jr., Chris Evans, Mark Ruffalo, Chris Hemsworth, Scarlett Johansson, Jeremy Renner, James Spader (Ultron), Elizabeth Olsen (Wanda), Aaron Taylor-Johnson (Pietro)",
  "Ant-Man": "Paul Rudd (Scott Lang), Evangeline Lilly (Hope van Dyne), Michael Douglas (Hank Pym), Corey Stoll (Darren Cross), Michael Peña (Luis)",
  "Captain America: Civil War": "Chris Evans, Robert Downey Jr., Scarlett Johansson, Sebastian Stan, Anthony Mackie, Don Cheadle, Chadwick Boseman (T'Challa), Tom Holland (Peter Parker)",
  "Doctor Strange": "Benedict Cumberbatch (Stephen Strange), Chiwetel Ejiofor (Mordo), Rachel McAdams (Christine Palmer), Benedict Wong (Wong), Mads Mikkelsen (Kaecilius), Tilda Swinton (The Ancient One)",
  "Guardians of the Galaxy Vol. 2": "Chris Pratt, Zoe Saldaña, Dave Bautista, Vin Diesel (voice), Bradley Cooper (voice), Michael Rooker (Yondu), Karen Gillan (Nebula), Kurt Russell (Ego)",
  "Spider-Man: Homecoming": "Tom Holland (Peter Parker), Michael Keaton (Vulture), Zendaya (MJ), Jacob Batalon (Ned), Marisa Tomei (Aunt May), Jon Favreau (Happy Hogan), Robert Downey Jr. (Tony Stark)",
  "Thor: Ragnarok": "Chris Hemsworth, Tom Hiddleston, Cate Blanchett (Hela), Mark Ruffalo (Hulk), Tessa Thompson (Valkyrie), Jeff Goldblum (Grandmaster), Idris Elba (Heimdall)",
  "Black Panther": "Chadwick Boseman (T'Challa), Michael B. Jordan (Erik Killmonger), Lupita Nyong'o (Nakia), Danai Gurira (Okoye), Letitia Wright (Shuri), Martin Freeman (Everett Ross), Angela Bassett (Ramonda)",
  "Avengers: Infinity War": "Robert Downey Jr., Chris Hemsworth, Mark Ruffalo, Chris Evans, Scarlett Johansson, Benedict Cumberbatch, Chadwick Boseman, Tom Holland, Josh Brolin (Thanos)",
  "Ant-Man and the Wasp": "Paul Rudd, Evangeline Lilly, Michael Douglas, Michelle Pfeiffer (Janet van Dyne), Hannah John-Kamen (Ghost), Laurence Fishburne (Bill Foster), Michael Peña",
  "Captain Marvel": "Brie Larson (Carol Danvers), Samuel L. Jackson (Nick Fury), Ben Mendelsohn (Talos), Jude Law (Yon-Rogg), Annette Bening (Supreme Intelligence), Lashana Lynch (Maria Rambeau)",
  "Avengers: Endgame": "Robert Downey Jr., Chris Evans, Mark Ruffalo, Chris Hemsworth, Scarlett Johansson, Jeremy Renner, Brie Larson, Paul Rudd, Josh Brolin (Thanos)",
  "Spider-Man: Far From Home": "Tom Holland, Zendaya, Jacob Batalon, Samuel L. Jackson (Nick Fury), Jake Gyllenhaal (Mysterio), Marisa Tomei, Jon Favreau",
  "Black Widow": "Scarlett Johansson (Natasha Romanoff), Florence Pugh (Yelena Belova), David Harbour (Red Guardian), Rachel Weisz (Melina), O-T Fagbenle (Mason), Ray Winstone (Dreykov)",
  "Shang-Chi and the Legend of the Ten Rings": "Simu Liu (Shang-Chi), Awkwafina (Katy), Tony Leung (Wenwu), Meng'er Zhang (Xialing), Fala Chen (Ying Li), Michelle Yeoh (Ying Nan), Ben Kingsley (Trevor Slattery)",
  "Eternals": "Gemma Chan (Sersi), Richard Madden (Ikaris), Angelina Jolie (Thena), Salma Hayek (Ajak), Kumail Nanjiani (Kingo), Brian Tyree Henry (Phastos), Barry Keoghan (Druig), Lia McHugh (Sprite)",
  "Spider-Man: No Way Home": "Tom Holland, Zendaya, Benedict Cumberbatch, Jacob Batalon, Willem Dafoe (Green Goblin), Alfred Molina (Doc Ock), Jamie Foxx (Electro), Tobey Maguire, Andrew Garfield",
  "Doctor Strange in the Multiverse of Madness": "Benedict Cumberbatch, Elizabeth Olsen (Wanda), Xochitl Gomez (America Chavez), Benedict Wong, Rachel McAdams, Chiwetel Ejiofor",
  "Thor: Love and Thunder": "Chris Hemsworth, Natalie Portman (Jane Foster/Mighty Thor), Tessa Thompson (Valkyrie), Christian Bale (Gorr), Taika Waititi (Korg, voice), Russell Crowe (Zeus)",
  "Black Panther: Wakanda Forever": "Letitia Wright (Shuri), Angela Bassett (Ramonda), Tenoch Huerta (Namor), Lupita Nyong'o (Nakia), Danai Gurira (Okoye), Winston Duke (M'Baku), Dominique Thorne (Riri Williams)",
  "Ant-Man and the Wasp: Quantumania": "Paul Rudd, Evangeline Lilly, Kathryn Newton (Cassie Lang), Michael Douglas, Michelle Pfeiffer, Jonathan Majors (Kang), Bill Murray (Lord Krylar)",
  "Guardians of the Galaxy Vol. 3": "Chris Pratt, Zoe Saldaña, Dave Bautista, Karen Gillan, Pom Klementieff, Vin Diesel (voice), Bradley Cooper (voice), Will Poulter (Adam Warlock), Chukwudi Iwuji (High Evolutionary)",
  "The Marvels": "Brie Larson (Carol Danvers), Teyonah Parris (Monica Rambeau), Iman Vellani (Kamala Khan), Samuel L. Jackson (Nick Fury), Zawe Ashton (Dar-Benn)",
  "Deadpool & Wolverine": "Ryan Reynolds (Deadpool), Hugh Jackman (Wolverine), Emma Corrin (Cassandra Nova), Matthew Macfadyen (Paradox), Morena Baccarin (Vanessa), Rob Delaney (Peter)",
  "Captain America: Brave New World": "Anthony Mackie (Sam Wilson), Danny Ramirez (Joaquin Torres), Shira Haas (Ruth Bat-Seraph), Carl Lumbly (Isaiah Bradley), Tim Blake Nelson (The Leader), Harrison Ford (Thaddeus Ross)",
  "Thunderbolts*": "Florence Pugh (Yelena Belova), Sebastian Stan (Bucky Barnes), David Harbour (Red Guardian), Wyatt Russell (U.S. Agent), Olga Kurylenko (Taskmaster), Lewis Pullman (Bob), Julia Louis-Dreyfus (Valentina)",
  "The Fantastic Four: First Steps": "Pedro Pascal (Reed Richards), Vanessa Kirby (Sue Storm), Ebon Moss-Bachrach (Ben Grimm), Joseph Quinn (Johnny Storm), Julia Garner (Shalla-Bal), Ralph Ineson (Galactus)",
  "Spider-Man: Brand New Day": "Tom Holland (Peter Parker), Zendaya (MJ), Jacob Batalon (Ned Leeds)",
  "Avengers: Doomsday": "Announced ensemble includes Robert Downey Jr. (Doctor Doom), Chris Hemsworth, Anthony Mackie, Sebastian Stan, Paul Rudd, Tom Hiddleston, Pedro Pascal, Vanessa Kirby, and returning X-Men performers; final roles and billing may change.",
  "Avengers: Secret Wars": "Full cast has not been officially confirmed.",
  "X-Men": "Hugh Jackman (Wolverine), Patrick Stewart (Professor X), Ian McKellen (Magneto), James Marsden (Cyclops), Famke Janssen (Jean Grey), Halle Berry (Storm), Anna Paquin (Rogue)",
  "X2": "Hugh Jackman, Patrick Stewart, Ian McKellen, Halle Berry, Famke Janssen, James Marsden, Anna Paquin, Brian Cox (William Stryker), Alan Cumming (Nightcrawler)",
  "X-Men: The Last Stand": "Hugh Jackman, Patrick Stewart, Ian McKellen, Halle Berry, Famke Janssen, James Marsden, Anna Paquin, Kelsey Grammer (Beast), Ellen Page (Kitty Pryde)",
  "X-Men Origins: Wolverine": "Hugh Jackman (Logan), Liev Schreiber (Victor Creed), Danny Huston (Stryker), will.i.am (John Wraith), Lynn Collins (Kayla), Ryan Reynolds (Wade Wilson)",
  "X-Men: First Class": "James McAvoy (Charles Xavier), Michael Fassbender (Erik Lehnsherr), Jennifer Lawrence (Mystique), Kevin Bacon (Sebastian Shaw), Rose Byrne (Moira), Nicholas Hoult (Beast)",
  "The Wolverine": "Hugh Jackman, Tao Okamoto (Mariko), Rila Fukushima (Yukio), Hiroyuki Sanada (Shingen), Svetlana Khodchenkova (Viper)",
  "X-Men: Days of Future Past": "Hugh Jackman, James McAvoy, Michael Fassbender, Patrick Stewart, Ian McKellen, Jennifer Lawrence, Nicholas Hoult, Evan Peters (Quicksilver)",
  "Deadpool": "Ryan Reynolds (Wade Wilson), Morena Baccarin (Vanessa), Ed Skrein (Ajax), T.J. Miller (Weasel), Gina Carano (Angel Dust), Brianna Hildebrand (Negasonic Teenage Warhead)",
  "X-Men: Apocalypse": "James McAvoy, Michael Fassbender, Jennifer Lawrence, Nicholas Hoult, Oscar Isaac (Apocalypse), Sophie Turner (Jean Grey), Tye Sheridan (Cyclops), Alexandra Shipp (Storm)",
  "Logan": "Hugh Jackman (Logan), Patrick Stewart (Charles Xavier), Dafne Keen (Laura), Boyd Holbrook (Pierce), Stephen Merchant (Caliban)",
  "Deadpool 2": "Ryan Reynolds, Josh Brolin (Cable), Zazie Beetz (Domino), Morena Baccarin, Julian Dennison (Russell), Brianna Hildebrand",
  "Dark Phoenix": "Sophie Turner (Jean Grey), James McAvoy, Michael Fassbender, Nicholas Hoult, Tye Sheridan, Alexandra Shipp, Jessica Chastain (Vuk)",
  "The New Mutants": "Blu Hunt (Dani), Anya Taylor-Joy (Illyana), Maisie Williams (Rahne), Charlie Heaton (Sam), Henry Zaga (Roberto), Alice Braga (Dr. Reyes)",
  "The Fantastic Four": "Ioan Gruffudd (Reed Richards), Jessica Alba (Sue Storm), Chris Evans (Johnny Storm), Michael Chiklis (Ben Grimm), Julian McMahon (Doctor Doom)",
  "Fantastic Four: Rise of the Silver Surfer": "Ioan Gruffudd, Jessica Alba, Chris Evans, Michael Chiklis, Julian McMahon, Doug Jones (Silver Surfer, physical performance)",
  "Fantastic Four (2015)": "Miles Teller (Reed Richards), Michael B. Jordan (Johnny Storm), Kate Mara (Sue Storm), Jamie Bell (Ben Grimm), Toby Kebbell (Doom)",
  "Spider-Man": "Tobey Maguire (Peter Parker), Kirsten Dunst (Mary Jane), Willem Dafoe (Green Goblin), James Franco (Harry Osborn), Cliff Robertson (Uncle Ben), Rosemary Harris (Aunt May)",
  "Spider-Man 2": "Tobey Maguire, Kirsten Dunst, Alfred Molina (Doctor Octopus), James Franco, Rosemary Harris, J.K. Simmons (J. Jonah Jameson)",
  "Spider-Man 3": "Tobey Maguire, Kirsten Dunst, James Franco, Thomas Haden Church (Sandman), Topher Grace (Venom), Bryce Dallas Howard (Gwen Stacy)",
  "The Amazing Spider-Man": "Andrew Garfield (Peter Parker), Emma Stone (Gwen Stacy), Rhys Ifans (Lizard), Denis Leary (Captain Stacy), Martin Sheen (Uncle Ben), Sally Field (Aunt May)",
  "The Amazing Spider-Man 2": "Andrew Garfield, Emma Stone, Jamie Foxx (Electro), Dane DeHaan (Harry Osborn), Paul Giamatti (Rhino), Sally Field",
  "Spider-Man: Into the Spider-Verse": "Shameik Moore (Miles Morales, voice), Jake Johnson (Peter B. Parker), Hailee Steinfeld (Gwen Stacy), Mahershala Ali (Aaron Davis), Brian Tyree Henry (Jefferson Davis), Nicolas Cage (Spider-Man Noir)",
  "Spider-Man: Across the Spider-Verse": "Shameik Moore, Hailee Steinfeld, Brian Tyree Henry, Luna Lauren Vélez, Jake Johnson, Issa Rae (Jessica Drew), Daniel Kaluuya (Spider-Punk), Oscar Isaac (Miguel O'Hara)",
  "Spider-Man: Beyond the Spider-Verse": "Voice cast and final credits have not been fully confirmed.",
  "WandaVision": "Elizabeth Olsen (Wanda Maximoff), Paul Bettany (Vision), Kathryn Hahn (Agatha Harkness), Teyonah Parris (Monica Rambeau), Randall Park (Jimmy Woo), Kat Dennings (Darcy Lewis)",
  "The Falcon and the Winter Soldier": "Anthony Mackie (Sam Wilson), Sebastian Stan (Bucky Barnes), Wyatt Russell (John Walker), Erin Kellyman (Karli Morgenthau), Daniel Brühl (Zemo), Emily VanCamp (Sharon Carter)",
  "Loki": "Tom Hiddleston (Loki), Sophia Di Martino (Sylvie), Owen Wilson (Mobius), Gugu Mbatha-Raw (Ravonna), Wunmi Mosaku (B-15), Jonathan Majors (He Who Remains/variants)",
  "What If...?": "Jeffrey Wright (The Watcher, voice), with an anthology voice cast including MCU actors such as Hayley Atwell, Josh Brolin, Mark Ruffalo and others depending on episode.",
  "Hawkeye": "Jeremy Renner (Clint Barton), Hailee Steinfeld (Kate Bishop), Florence Pugh (Yelena Belova), Alaqua Cox (Maya Lopez), Tony Dalton (Jack Duquesne), Vera Farmiga (Eleanor Bishop)",
  "Moon Knight": "Oscar Isaac (Marc Spector/Steven Grant), May Calamawy (Layla), Ethan Hawke (Arthur Harrow), F. Murray Abraham (Khonshu, voice)",
  "Ms. Marvel": "Iman Vellani (Kamala Khan), Matt Lintz (Bruno), Yasmeen Fletcher (Nak ia), Zenobia Shroff (Muneeba), Mohan Kapur (Yusuf), Saagar Shaikh (Aamir)",
  "She-Hulk: Attorney at Law": "Tatiana Maslany (Jennifer Walters), Ginger Gonzaga (Nikki), Jameela Jamil (Titania), Mark Ruffalo (Bruce Banner), Tim Roth (Abomination), Charlie Cox (Daredevil)",
  "Secret Invasion": "Samuel L. Jackson (Nick Fury), Ben Mendelsohn (Talos), Emilia Clarke (G'iah), Olivia Colman (Sonya Falsworth), Kingsley Ben-Adir (Gravik), Don Cheadle (Rhodey)",
  "Echo": "Alaqua Cox (Maya Lopez), Chaske Spencer (Henry), Tantoo Cardinal (Chula), Devery Jacobs (Bonnie), Zahn McClarnon (William), Vincent D'Onofrio (Kingpin)",
  "Agatha All Along": "Kathryn Hahn (Agatha Harkness), Joe Locke (Teen), Sasheer Zamata (Jennifer Kale), Ali Ahn (Alice Wu-Gulliver), Patti LuPone (Lilia Calderu), Aubrey Plaza (Rio Vidal)",
  "Daredevil: Born Again": "Charlie Cox (Matt Murdock), Vincent D'Onofrio (Wilson Fisk), Deborah Ann Woll (Karen Page), Elden Henson (Foggy Nelson), Jon Bernthal (Frank Castle), Margarita Levieva (Heather Glenn)",
  "Ironheart": "Dominique Thorne (Riri Williams), Anthony Ramos (Parker Robbins), Lyric Ross (Natalie), Alden Ehrenreich (Joe McGillicuddy), Manny Montana (John), Sacha Baron Cohen (Mephisto)",
  "Eyes of Wakanda": "Animated anthology; voice cast includes actors portraying Wakandan characters across different historical missions. Episode-specific credits vary.",
  "Marvel Zombies": "Animated ensemble featuring voices from the MCU, including Elizabeth Olsen, Paul Rudd, Florence Pugh, David Harbour and others; episode roles vary.",
  "Wonder Man": "Yahya Abdul-Mateen II (Simon Williams), Ben Kingsley (Trevor Slattery), Demetrius Grosse (Eric Williams), Lauren Glazier (Lily), Zlatko Burić (Von Kovak)",
  "VisionQuest": "Paul Bettany (Vision), James Spader (Ultron), Ruaridh Mollica (Thomas Shepherd), Todd Stashwick (Paladin), T’Nia Miller (Jocasta), Emily Hampshire (E.D.I.T.H.), Orla Brady (F.R.I.D.A.Y.), James D’Arcy (J.A.R.V.I.S.), Henry Lewis (D.U.M.-E.), Jonathan Sayer (U.), Lauren Morais (Lisa Molinari), Diane Morgan (the Handler)."
};

const data = titles.map((t,i)=>({
  id: `${t[2].toLowerCase().replace(/[^a-z]/g,"")}-${i}`,
  title:t[0], year:t[1], universe:t[2], group:t[3], director:t[4], description:t[5],
  upcoming:!!t[6], type:t[2]==="Series"?"Series":"Movie", cast:(t[0]==="Fantastic Four" && t[1]===2015 ? castByTitle["Fantastic Four (2015)"] : castByTitle[t[0]]) || "Cast details not yet added."
}));

const sections = {
  home:{title:"EXPLORE THE MULTIVERSE",kicker:"MARVEL STUDIOS & BEYOND",desc:"Every universe. Every hero. Your Marvel watch journey.",filter:()=>true},
  avengers:{title:"THE MARVEL CINEMATIC UNIVERSE",kicker:"AVENGERS & MCU",desc:"Explore the MCU in release order, from Phase One through the Multiverse Saga.",filter:m=>m.universe==="MCU"},
  xmen:{title:"THE X-MEN UNIVERSE",kicker:"MUTANTS. HEROES. LEGENDS.",desc:"Follow the mutant saga, from the original team to Logan and Deadpool.",filter:m=>m.universe==="X-Men"},
  "fantastic-four":{title:"FANTASTIC FOUR",kicker:"MARVEL'S FIRST FAMILY",desc:"Explore the different cinematic versions of Marvel's First Family.",filter:m=>m.universe==="Fantastic Four"},
  "spider-verse":{title:"YOUR FRIENDLY NEIGHBOURHOOD SPIDER-MAN",kicker:"WITH GREAT POWER...",desc:"Raimi, Amazing, Tom Holland and Miles Morales — every Spider-world in one place.",filter:m=>m.universe==="Spider-Man"},
  series:{title:"MARVEL SERIES",kicker:"SMALL SCREEN. BIG UNIVERSE.",desc:"Live-action and animated Marvel stories.",filter:m=>m.type==="Series"},
  watchlist:{title:"YOUR WATCHLIST",kicker:"SAVE IT FOR LATER",desc:"All the movies and series you've saved to watch next.",filter:m=>watchlist.has(m.id)}
};

const watched = new Set(JSON.parse(localStorage.getItem("mv-watched")||"[]"));
const watchlist = new Set(JSON.parse(localStorage.getItem("mv-watchlist")||"[]"));
let currentSection = "home";
let currentPhase = "all";

const container = document.getElementById("movie-container");
const searchInput = document.getElementById("search");
const phaseFilters = document.getElementById("phase-filters");
const statusFilter = document.getElementById("status-filter");
const sortFilter = document.getElementById("sort-filter");

function saveState(){
  localStorage.setItem("mv-watched",JSON.stringify([...watched]));
  localStorage.setItem("mv-watchlist",JSON.stringify([...watchlist]));
  updateStats();
}
function updateStats(){
  document.getElementById("total-count").textContent=data.length;
  document.getElementById("watched-count").textContent=watched.size;
  document.getElementById("saved-count").textContent=watchlist.size;
  document.getElementById("watch-count").textContent=watchlist.size;
}
function escapeHTML(value){
  return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function cleanTitle(value){
  return String(value||"").toLowerCase().replace(/[^a-z0-9]/g,"");
}
function collectResults(value, output=[]){
  if(!value) return output;
  if(Array.isArray(value)){value.forEach(item=>collectResults(item,output));return output;}
  if(typeof value==="object"){
    if(value.id && (String(value.id).startsWith("tt") || value.id.startsWith("nm"))) output.push(value);
    Object.values(value).forEach(item=>{
      if(item && typeof item==="object") collectResults(item,output);
    });
  }
  return output;
}
async function getPoster(movie){
  // Official VisionQuest poster from Disney's press kit (direct image URL).
  if(movie.title === "VisionQuest") return "https://lumiere-a.akamaihd.net/v1/images/vq_poster_7dd3795f.jpeg?region=0%2C0%2C560%2C800";
  try{
    const url=`${POSTER_API}/imdb/search?q=${encodeURIComponent(movie.title)}`;
    const response=await fetch(url);
    if(!response.ok) throw new Error("Poster search unavailable");
    const json=await response.json();
    const results=collectResults(json);
    const wanted=cleanTitle(movie.title);
    const ranked=results.map(item=>{
      const name=cleanTitle(item.title||item.name||item.l);
      const year=Number(item.year||item.releaseYear||item.y||0);
      const exact=name===wanted;
      const close=name.includes(wanted)||wanted.includes(name);
      const yearMatch=!year||Math.abs(year-movie.year)<=1;
      return {item,score:(exact?4:close?1:0)+(yearMatch?2:0)};
    }).filter(x=>x.score>=3).sort((a,b)=>b.score-a.score);
    const match=ranked[0]?.item;
    if(!match) return null;
    // Prefer a poster URL returned by the search result; otherwise use its IMDb ID.
    const image=match.poster||match.image||match.imageUrl||match.i?.imageUrl||match.l;
    if(typeof image==="string" && /^https?:\/\//i.test(image)) return image;
    return `${POSTER_API}/img/poster/medium/${match.id}/img`;
  }catch(error){
    console.warn(`Could not load poster for ${movie.title}:`,error);
    return null;
  }
}
// Cache the in-flight request as well as the final URL. This prevents a
// quick re-render (search/filter/watchlist) from losing a poster request.
const posterCache = new Map();

function loadPoster(card,movie){
  const cacheKey=`${movie.title}-${movie.year}`;
  let request=posterCache.get(cacheKey);

  if(!request){
    request=getPoster(movie);
    posterCache.set(cacheKey,request);
  }

  request.then(url=>{
    if(url && card.isConnected) setPoster(card,url);
  }).catch(error=>{
    console.warn(`Poster request failed for ${movie.title}:`,error);
  });
}

function setPoster(card,url){
  const img=card.querySelector(".poster img");
  if(!img || !url) return;

  // Attach handlers before assigning src, and show the poster only after
  // the browser confirms that the image has actually loaded.
  img.onload=()=>{
    img.hidden=false;
    const fallback=card.querySelector(".poster-fallback");
    if(fallback) fallback.remove();
  };
  img.onerror=()=>{
    img.hidden=true;
    img.removeAttribute("src");
  };
  img.alt=`${card.dataset.title} poster`;
  img.loading="eager";
  img.decoding="async";
  if(img.src!==url) img.src=url;

  // Handle cached images that complete before the onload handler runs.
  if(img.complete && img.naturalWidth>0) img.onload();
}

function posterMarkup(movie){
  return `<div class="poster"><div class="poster-fallback"><strong>${escapeHTML(movie.title)}</strong></div><img alt="${escapeHTML(movie.title)} poster" loading="eager" decoding="async" hidden><span class="poster-tag">${escapeHTML(movie.group)}</span>${movie.upcoming?'<span class="coming-tag">UPCOMING</span>':''}<div class="poster-shade"></div></div>`;
}
function render(){
  const config=sections[currentSection];
  document.getElementById("section-title").innerHTML=config.title.replace(/(MCU|UNIVERSE|FOUR|WATCHLIST)/g,'<span>$1</span>');
  document.getElementById("section-kicker").textContent=config.kicker;
  document.getElementById("section-description").textContent=config.desc;
  phaseFilters.style.display=currentSection==="avengers"?"flex":"none";

  let list=data.filter(config.filter);
  if(currentSection==="avengers"&&currentPhase!=="all") list=list.filter(m=>m.group===`Phase ${currentPhase}`);
  const term=searchInput.value.trim().toLowerCase();
  if(term) list=list.filter(m=>[m.title,m.director,m.description,m.group,m.universe].join(" ").toLowerCase().includes(term));
  const status=statusFilter.value;
  if(status==="watched")list=list.filter(m=>watched.has(m.id));
  if(status==="unwatched")list=list.filter(m=>!watched.has(m.id));
  if(status==="watchlist")list=list.filter(m=>watchlist.has(m.id));
  if(currentSection==="watchlist")list=list.filter(m=>watchlist.has(m.id));
  if(sortFilter.value==="newest")list.sort((a,b)=>b.year-a.year);
  if(sortFilter.value==="title")list.sort((a,b)=>a.title.localeCompare(b.title));
  else if(sortFilter.value==="release")list.sort((a,b)=>a.year-b.year);

  document.getElementById("result-count").textContent=`${list.length} TITLES`;
  container.innerHTML="";
  if(!list.length){container.innerHTML='<div class="empty">Nothing here yet. Try another filter or add titles to your watchlist.</div>';return;}
  // In the MCU section, display titles under separate Phase 1–6 headings.
  // Other sections keep their normal single-grid layout.
  const displayList = currentSection === "avengers"
    ? [1,2,3,4,5,6].flatMap(phase => list.filter(movie => movie.group === `Phase ${phase}`))
    : list;

  let lastPhase = null;
  displayList.forEach(movie=>{
    if(currentSection === "avengers" && movie.group !== lastPhase){
      lastPhase = movie.group;
      const heading = document.createElement("div");
      heading.className = "mcu-phase-heading";
      heading.style.cssText = "grid-column:1/-1;display:flex;align-items:center;gap:14px;margin:30px 0 4px;padding:13px 16px;border-left:4px solid #e62429;background:linear-gradient(90deg,rgba(230,36,41,.16),rgba(230,36,41,0));border-radius:5px;";
      const label = document.createElement("span");
      label.textContent = movie.group.toUpperCase();
      label.style.cssText = "font-family:Oswald, sans-serif;font-size:23px;font-weight:700;letter-spacing:2px;color:#fff;white-space:nowrap;";
      const rule = document.createElement("span");
      rule.style.cssText = "height:1px;flex:1;background:linear-gradient(90deg,rgba(230,36,41,.75),transparent);";
      heading.append(label,rule);
      container.appendChild(heading);
    }
    const card=document.createElement("article");
    card.className="movie-card";card.dataset.title=movie.title;
    const isWatched=watched.has(movie.id),isSaved=watchlist.has(movie.id);
    card.innerHTML=`${posterMarkup(movie)}<div class="movie-info"><span class="movie-meta">${escapeHTML(movie.universe)} · ${escapeHTML(movie.group)}</span><h3>${escapeHTML(movie.title)}</h3><p class="movie-year">${movie.year}${movie.upcoming?" · Announced":""}</p><p class="movie-description">${escapeHTML(movie.description)}</p><details class="movie-details"><summary>VIEW FULL DETAILS & CAST</summary><div class="movie-details-content"><div><h4>Story overview</h4><p>${escapeHTML(movie.description)}${movie.upcoming?" This title is listed as upcoming/announced in this catalogue.":""}</p></div><div><h4>Main cast</h4><p>${escapeHTML(movie.cast)}</p></div><div><h4>Director</h4><p>${escapeHTML(movie.director)}</p></div><div><h4>Release year</h4><p>${movie.year}</p></div><div><h4>Universe / collection</h4><p>${escapeHTML(movie.universe)} · ${escapeHTML(movie.group)}</p></div></div></details>${seasonGuideMarkup(movie)}<div class="card-actions"><button class="card-btn ${isWatched?"watched":""}" data-action="watched" data-id="${movie.id}">${isWatched?"✓ WATCHED":"+ MARK WATCHED"}</button><button class="card-btn ${isSaved?"saved":""}" data-action="watchlist" data-id="${movie.id}">${isSaved?"♥ SAVED":"+ WATCHLIST"}</button></div></div>`;
    container.appendChild(card);loadPoster(card,movie);
  });
}
function navigate(section){
  if(!sections[section])section="home";
  currentSection=section;currentPhase="all";
  document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.section===section));
  document.querySelectorAll(".chip").forEach(b=>b.classList.toggle("active",b.dataset.phase==="all"));
  searchInput.value="";statusFilter.value="all";sortFilter.value="release";
  document.getElementById("main-nav").classList.remove("open");
  document.getElementById("menu-toggle").setAttribute("aria-expanded","false");
  render();
}
document.querySelectorAll(".nav-link").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();navigate(a.dataset.section);history.replaceState(null,"",`#${a.dataset.section}`);document.getElementById("catalog").scrollIntoView({behavior:"smooth"});}));
document.querySelectorAll(".chip").forEach(b=>b.addEventListener("click",()=>{currentPhase=b.dataset.phase;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));render();}));
container.addEventListener("click",e=>{
  const btn=e.target.closest("button[data-action]");if(!btn)return;
  const id=btn.dataset.id;
  if(btn.dataset.action==="watched"){watched.has(id)?watched.delete(id):watched.add(id);}
  if(btn.dataset.action==="watchlist"){watchlist.has(id)?watchlist.delete(id):watchlist.add(id);}
  saveState();render();
});
searchInput.addEventListener("input",render);
statusFilter.addEventListener("change",render);
sortFilter.addEventListener("change",render);
document.getElementById("menu-toggle").addEventListener("click",()=>{
  const nav=document.getElementById("main-nav");nav.classList.toggle("open");
  document.getElementById("menu-toggle").setAttribute("aria-expanded",nav.classList.contains("open")?"true":"false");
});
// MARVELVERSE LIVE CLOCK + DOOMSDAY COUNTDOWN
(function addMarvelTimePanel(){
  const heroContent=document.querySelector(".hero-content");
  if(!heroContent || document.getElementById("marvel-time-panel")) return;
  const panel=document.createElement("section");
  panel.id="marvel-time-panel";
  panel.className="marvel-time-panel";
  panel.setAttribute("aria-label","Local time and Avengers Doomsday countdown");
  panel.innerHTML=`
    <div class="mv-clock-card">
      <span class="mv-panel-kicker">YOUR LOCAL TIME</span>
      <div class="mv-live-time" id="mv-live-time">--:--:--</div>
      <div class="mv-live-date" id="mv-live-date">Loading your device date…</div>
      <span class="mv-clock-zone" id="mv-clock-zone">DEVICE TIME</span>
    </div>
    <div class="mv-doomsday-card">
      <span class="mv-panel-kicker">THE MULTIVERSE IS COUNTING DOWN</span>
      <div class="mv-doomsday-title">AVENGERS <b>DOOMSDAY</b></div>
      <div class="mv-countdown" aria-live="off">
        <div><strong id="mv-dd-days">---</strong><span>DAYS</span></div>
        <i>:</i><div><strong id="mv-dd-hours">--</strong><span>HRS</span></div>
        <i>:</i><div><strong id="mv-dd-minutes">--</strong><span>MIN</span></div>
        <i>:</i><div><strong id="mv-dd-seconds">--</strong><span>SEC</span></div>
      </div>
      <span class="mv-release-date">IN THEATRES · 18 DECEMBER 2026</span>
    </div>`;
  heroContent.appendChild(panel);

  const pad=n=>String(n).padStart(2,"0");
  const release=new Date(2026,11,18,0,0,0,0); // Local-device midnight on release day.
  function tick(){
    const now=new Date();
    const time=document.getElementById("mv-live-time");
    const date=document.getElementById("mv-live-date");
    const zone=document.getElementById("mv-clock-zone");
    if(time) time.textContent=new Intl.DateTimeFormat(undefined,{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(now);
    if(date) date.textContent=new Intl.DateTimeFormat(undefined,{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(now);
    if(zone) zone.textContent=`DEVICE TIME · ${Intl.DateTimeFormat().resolvedOptions().timeZone||"LOCAL"}`;
    let remaining=Math.max(0,release.getTime()-now.getTime());
    const days=Math.floor(remaining/86400000);remaining%=86400000;
    const hours=Math.floor(remaining/3600000);remaining%=3600000;
    const minutes=Math.floor(remaining/60000);remaining%=60000;
    const seconds=Math.floor(remaining/1000);
    const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
    set("mv-dd-days",String(days).padStart(3,"0"));set("mv-dd-hours",pad(hours));set("mv-dd-minutes",pad(minutes));set("mv-dd-seconds",pad(seconds));
    const releaseLabel=document.querySelector(".mv-release-date");
    if(releaseLabel && now>=release) releaseLabel.textContent="NOW IN THEATRES · 18 DECEMBER 2026";
  }
  tick();window.setInterval(tick,1000);

  // Add a self-contained Marvel-inspired treatment; no external CSS file edits needed.
  const style=document.createElement("style");
  style.textContent=`
  .marvel-time-panel{display:grid;grid-template-columns:minmax(190px,.8fr) minmax(280px,1.2fr);gap:12px;margin-top:25px;max-width:760px}
  .mv-clock-card,.mv-doomsday-card{position:relative;overflow:hidden;padding:17px 19px;border:1px solid rgba(255,255,255,.16);border-radius:12px;background:linear-gradient(135deg,rgba(23,25,33,.96),rgba(8,9,14,.94));box-shadow:0 12px 35px rgba(0,0,0,.25)}
  .mv-clock-card:before,.mv-doomsday-card:before{content:"";position:absolute;inset:0 auto 0 0;width:3px;background:#e62429}
  .mv-panel-kicker{display:block;color:#ff696e;font:700 10px Oswald,sans-serif;letter-spacing:2px}
  .mv-live-time{margin-top:8px;color:#fff;font:700 clamp(30px,4vw,43px) Oswald,sans-serif;letter-spacing:2px;font-variant-numeric:tabular-nums}
  .mv-live-date{margin-top:2px;color:#c5c7d0;font:500 12px Inter,sans-serif}
  .mv-clock-zone{display:block;margin-top:10px;color:#777f91;font:700 9px Inter,sans-serif;letter-spacing:1.3px}
  .mv-doomsday-title{margin-top:5px;color:#f4f4f6;font:700 22px Bangers,Oswald,sans-serif;letter-spacing:1.5px}
  .mv-doomsday-title b{color:#e62429;font-weight:inherit}
  .mv-countdown{display:flex;align-items:center;gap:8px;margin-top:7px}
  .mv-countdown div{display:grid;gap:2px;min-width:42px;text-align:center}
  .mv-countdown strong{color:#fff;font:700 clamp(24px,3vw,34px) Oswald,sans-serif;font-variant-numeric:tabular-nums}
  .mv-countdown span{color:#9297a5;font:700 8px Inter,sans-serif;letter-spacing:1.2px}
  .mv-countdown i{padding-bottom:12px;color:#e62429;font-style:normal;font-weight:900}
  .mv-release-date{display:block;margin-top:9px;color:#b7bac5;font:700 9px Inter,sans-serif;letter-spacing:1.1px}
  @media(max-width:620px){.marvel-time-panel{grid-template-columns:1fr}.mv-clock-card,.mv-doomsday-card{padding:14px 16px}.mv-countdown{gap:6px}}
  `;
  document.head.appendChild(style);
})();

// The hero CTA originally pointed to #avengers, which is not an element ID.
// Route it through the same navigation function as the MCU navigation item.
const exploreMcuButton=document.querySelector('.hero-actions a[href="#avengers"]');
if(exploreMcuButton){
  exploreMcuButton.addEventListener("click",event=>{
    event.preventDefault();navigate("avengers");
    history.replaceState(null,"","#avengers");
    document.getElementById("catalog").scrollIntoView({behavior:"smooth"});
  });
}

document.getElementById("total-count").textContent=data.length;
updateStats();
const initial=location.hash.replace("#","");
navigate(sections[initial]?initial:"home");