/* ============================================================
   Uncommon Women — shared data + render helpers
   ============================================================ */

const WOMEN = {
  rebels: [
    {n:"Buffalo Calf Road Woman", y:"c. 1844 – 1879", img:"Buffalo Calf Road Woman.jpg",
     blurb:"Cheyenne warrior who knocked General Custer off his horse at the Little Bighorn.",
     bio:"A Northern Cheyenne woman who fought at the Battle of the Rosebud, where she rode into gunfire to rescue her wounded brother — an act so audacious the Cheyenne renamed the battle “Where the Girl Saved Her Brother.” A week later, at Little Bighorn, oral history credits her with the blow that knocked George Armstrong Custer from his horse moments before his death."},
    {n:"Lepa Radić", y:"1925 – 1943", img:"Lepa Radic.jpg",
     blurb:"Yugoslav Partisan hanged at 17 — and refused to name her comrades on the gallows.",
     bio:"A Bosnian teenager who joined the Yugoslav Partisans at 15. Captured during the Battle of the Neretva, she was sentenced to public hanging. Offered her life if she gave up the names of fellow Partisans and their leaders, she answered, “You will know them when they come to avenge me.” She was hanged at seventeen."},
    {n:"Marie Colvin", y:"1956 – 2012", img:"Marie Colvin.jpg",
     blurb:"American war correspondent who reported from inside the wars no one else would enter.",
     bio:"Foreign-affairs correspondent for The Sunday Times for 25 years. She filed from Chechnya, Kosovo, East Timor, Sierra Leone — losing her left eye to shrapnel in Sri Lanka and wearing a black eye-patch ever after. She was killed in a targeted Syrian regime strike on a journalists’ media center in Homs while reporting on the shelling of civilians."},
    {n:"Martha Gellhorn", y:"1908 – 1998", img:"Martha Gellhorn.jpg",
     blurb:"War correspondent who covered every major conflict of the 20th century — and stowed away to land at D-Day.",
     bio:"Refused press accreditation for the D-Day landings because she was a woman, Gellhorn locked herself in a hospital ship’s bathroom, beached as a fake stretcher-bearer, and was the only woman to land on D-Day. Over six decades she reported from the Spanish Civil War, the rise of the Third Reich, the liberation of Dachau, Vietnam, Israel, and the wars in Central America. She was briefly married to Hemingway and outwrote him on every front."},
    {n:"Mildred Harnack", y:"1902 – 1943", img:"Mildred Harnack.jpg",
     blurb:"American academic in Berlin — the only US civilian executed on direct orders of Hitler.",
     bio:"A Wisconsin-born literature scholar who, with her husband Arvid, helped lead the Berlin resistance group later named the Red Orchestra. They organized aid for Jews, leafleted against the regime, and passed military intelligence to the Allies. Arrested by the Gestapo, she was first sentenced to six years; Hitler personally overturned the verdict and ordered her beheaded. Her last words: “Ich habe Deutschland auch so geliebt.” (And I had loved Germany so much.)"},
    {n:"Nellie Bly", y:"1864 – 1922", img:"Nelly Bly.jpeg",
     blurb:"Faked insanity to expose a women’s asylum, then circled the globe in 72 days.",
     bio:"Pioneer of investigative journalism. In 1887 she had herself committed to the Blackwell’s Island women’s asylum in New York, then published a searing exposé that triggered a grand jury investigation and reform of the city’s mental institutions. Two years later she travelled around the world alone in 72 days — beating the fictional record of Phileas Fogg and filing dispatches the entire way."},
    {n:"Ruth Bader Ginsburg", y:"1933 – 2020", img:"Ruth Bader Ginsburg.jpg",
     blurb:"Lawyer who dismantled gender discrimination in US law, one statute at a time, before joining the Supreme Court.",
     bio:"Co-founder of the ACLU Women’s Rights Project. Across the 1970s she argued six landmark sex-discrimination cases before the Supreme Court — and won five — strategically choosing male plaintiffs to teach an all-male court that gender bias hurt everyone. Appointed to the Court herself in 1993, she served 27 years as the “Notorious RBG,” known equally for her majority opinions on the Virginia Military Institute case and her later, fiercer dissents."},
    {n:"Sophie Scholl", y:"1921 – 1943", img:"Sophie Scoll.jpg",
     blurb:"21-year-old member of the White Rose who distributed anti-Nazi leaflets in Munich.",
     bio:"A philosophy student at the University of Munich, Sophie helped lead the White Rose — a non-violent student resistance group that wrote and distributed leaflets condemning the Nazi regime and the murder of Europe’s Jews. She was caught dropping leaflets in the university atrium, tried, and guillotined four days later. Her last recorded words to her cellmate were, “Such a fine, sunny day, and I have to go.”"},
    {n:"the Armenian Resister", y:"1915", img:"Armenian Woman.jpg",
     blurb:"An unnamed survivor of the Armenian Genocide — a face for the millions whose names were never written down.",
     bio:"This portrait stands in for the women of the Armenian Genocide of 1915 — the survivors of the deportation marches across the Syrian desert, the mothers who hid their children with strangers, the young women who refused conversion at gunpoint. Most of their names were not recorded. Their faces are part of the archive too."},
    {n:"Vera Atkins", y:"1908 – 2000", img:"Vera Atkins.jpg",
     blurb:"British spymaster who ran 37 women into Nazi-occupied France.",
     bio:"Romanian-born intelligence officer for Britain’s Special Operations Executive in WWII. As section F’s recruiter and assignments officer, she briefed and dispatched hundreds of agents — including 37 women — behind enemy lines in occupied France. After the war she spent years personally tracking down the fates of the agents who never came back, refusing to let their files close as “missing.”"},
    {n:"Victoria Woodhull", y:"1838 – 1927", img:"Victoria Woodhull.jpg",
     blurb:"First woman to run for President of the United States — in 1872, before she could vote.",
     bio:"Stockbroker, newspaper publisher, and free-love advocate. She and her sister Tennessee opened the first woman-run brokerage on Wall Street. In 1872 she ran for the US presidency on the Equal Rights Party ticket with Frederick Douglass as her would-be running mate, half a century before the 19th Amendment. She spent election day in jail on obscenity charges for publishing the truth about a famous preacher’s adultery."}
  ],

  adventurers: [
    {n:"Amelia Earhart", y:"1897 – disappeared 1937", img:"Amelia Earhart.jpg",
     blurb:"First woman to fly solo across the Atlantic.",
     bio:"Aviation pioneer, author, and women’s rights advocate. In 1932 she crossed the Atlantic alone in a Lockheed Vega, fighting icing and a leaking fuel line for nearly 15 hours to land in a cow pasture in Northern Ireland. Five years later, attempting to circumnavigate the globe at the equator, she disappeared with navigator Fred Noonan over the central Pacific. Her aircraft has never been conclusively found."},
    {n:"Elizabeth L. Gardner", y:"1921 – 2011", img:"Elizabeth L. Gardner.jpeg",
     blurb:"WWII WASP pilot in the famous “cockpit grin” photograph.",
     bio:"A Women Airforce Service Pilot who ferried military aircraft across the United States during WWII, freeing male pilots for combat. The most-circulated WASP photograph in history is of Gardner grinning from the cockpit of a B-26 Marauder at Harlingen Army Airfield. The WASPs flew 60 million miles for the war effort; their service was not officially recognized as military until 1977."},
    {n:"Gerlinde Kaltenbrunner", y:"b. 1970", img:"Gerlinde Kaltenbrunner.jpeg",
     blurb:"First woman to summit all 14 of the world’s 8,000-metre peaks without supplemental oxygen.",
     bio:"Austrian high-altitude mountaineer. Over 13 years she climbed every mountain on Earth above 8,000 metres — Everest, K2, Annapurna, the lot — without bottled oxygen and without high-altitude porters carrying her gear. She summited K2, the most lethal of them, on her seventh attempt, after losing climbing partners on previous tries."},
    {n:"Valentina Tereshkova", y:"b. 1937", img:"Valentina Tereshkova Color.jpg",
     blurb:"First woman in space — and still the only woman to have flown a solo space mission.",
     bio:"A textile-factory worker and amateur parachutist from a Russian village, Tereshkova was selected from more than 400 applicants for the Soviet women’s cosmonaut program. On 16 June 1963, aged 26, she launched aboard Vostok 6 and orbited the Earth 48 times in just under three days — more flight time than every American astronaut combined to that point. No woman has flown solo in space since."}
  ],

  inventors: [
    {n:"Hedy Lamarr", y:"1914 – 2000", img:"Hedy Lamarr.jpg",
     blurb:"Hollywood star by day, inventor of frequency-hopping by night — the basis for Wi-Fi and Bluetooth.",
     bio:"A leading actress of MGM’s golden era who, between film shoots, co-invented a frequency-hopping spread-spectrum communication system to guide WWII torpedoes undetected. The US Navy ignored the patent until the 1960s. Her invention is now a foundational technology behind Bluetooth, Wi-Fi, and GPS. She received no royalties; recognition came only at the end of her life."},
    {n:"Margaret Hamilton", y:"b. 1936", img:"Margaret Heafield.jpg",
     blurb:"Wrote the onboard flight software that landed Apollo 11 on the Moon.",
     bio:"Director of the Software Engineering Division at the MIT Instrumentation Lab. She and her team wrote the Apollo Guidance Computer’s onboard software — the code that, three minutes before lunar landing, recognized the computer was being overloaded with radar data and intelligently shed the lower-priority tasks, allowing the descent to continue. She is credited with coining the term “software engineering.”"},
    {n:"Marie Curie", y:"1867 – 1934", img:"Marie Curie.jpg",
     blurb:"Discovered polonium and radium. Only person ever to win Nobels in two different sciences.",
     bio:"Polish-French physicist and chemist. With her husband Pierre, she isolated two new elements — polonium (named for her homeland) and radium — and coined the word “radioactivity.” She won the Nobel Prize in Physics in 1903 and the Nobel Prize in Chemistry in 1911, the only person in history to win in two different sciences. In WWI she designed and personally drove mobile X-ray units to the front lines, training 150 women technicians to operate them."},
    {n:"Stephanie Kwolek", y:"1923 – 2014", img:"Stephanie Kwolek.jpeg",
     blurb:"Invented Kevlar — the fiber in every modern bulletproof vest.",
     bio:"A DuPont chemist working on a high-performance fiber for car tires, Kwolek made an unexpected solution that her colleagues told her to throw away — it looked “off.” She insisted on testing it. The result was a fiber five times stronger than steel by weight: Kevlar. It is now in body armor, helmets, fiber-optic cable, suspension bridges, and the Mars rover. She held seventeen patents."}
  ],

  icons: [
    {n:"Betty White", y:"1922 – 2021", img:"Betty White.jpg",
     blurb:"80-year career in television. Funnier at 90 than most comedians at 30.",
     bio:"A pioneer of early television — one of the first women both in front of and behind the camera as a producer of her own 1950s sitcom Life with Elizabeth. Across eight decades she became Sue Ann Nivens, Rose Nylund, the Oscar-host-by-popular-petition at 88, and the longest-credited entertainer in TV history. She was a lifelong animal-rights activist and gave away most of her fortune to animal welfare."},
    {n:"Michelle Obama", y:"b. 1964", img:"Michelle Obama.jpeg",
     blurb:"Lawyer, first African-American First Lady, and the most-admired woman in America for years on end.",
     bio:"Princeton and Harvard Law graduate, Chicago corporate lawyer turned public-service executive. As First Lady (2009–2017) she launched Let’s Move!, the largest childhood-health initiative in US history, and Reach Higher, which sent record numbers of low-income students to college. Her memoir Becoming is the best-selling memoir in US publishing history."}
  ],

  athletes: [
    {n:"Margot Fonteyn", y:"1919 – 1991", img:"Margot Fonteyn.jpeg",
     blurb:"The British prima ballerina assoluta. Danced into her sixties in a partnership that re-set the art form.",
     bio:"Principal dancer of The Royal Ballet from 1933 to 1979 — almost half a century. Her late-career partnership with the defected Soviet star Rudolf Nureyev, beginning when she was 42 and he was 23, became one of the most celebrated in ballet history and brought her on stage in Romeo and Juliet until she was sixty."},
    {n:"Serena Williams", y:"b. 1981", img:"Serena Williams.jpeg",
     blurb:"23 Grand Slam singles titles. Re-defined what dominance in a sport could look like.",
     bio:"Twenty-three Grand Slam singles titles in the Open Era — more than any man or woman of her generation. Olympic gold medalist (singles and doubles, four times), career Golden Slam, and the only player to win a Grand Slam title while pregnant. She won the 2017 Australian Open without dropping a set, eight weeks pregnant."},
    {n:"Simone Biles", y:"b. 1997", img:"Simone Biles.jpeg",
     blurb:"Most decorated gymnast in history. Has five skills named after her — because no one else can do them.",
     bio:"Eleven-time Olympic medalist and 30-time World Championship medalist — more than anyone, of any gender, in the history of gymnastics. She has had five skills officially named after her in the Code of Points, including the Biles II, a triple-twisting double tuck on floor that the sport literally had to invent a scoring level for. She has also re-shaped the conversation around mental health in elite sport."}
  ],

  humanitarians: [
    {n:"Anne Frank", y:"1929 – 1945", img:"Anne Frank.jpeg",
     blurb:"A teenage girl whose diary became one of the most-read books of the 20th century.",
     bio:"Born in Frankfurt, hidden for two years in a sealed-off back annex of an Amsterdam canal house, betrayed in August 1944 and murdered at Bergen-Belsen at fifteen. The diary she kept in the annex — written between her thirteenth and fifteenth birthdays — was published by her father after the war. It has been translated into more than 70 languages and remains the most widely read first-person account of the Holocaust."},
    {n:"Helen Keller", y:"1880 – 1968", img:"Helen Keller.jpeg",
     blurb:"Deafblind from age two; first deafblind person to earn a Bachelor of Arts.",
     bio:"Lost her sight and hearing to an undiagnosed illness at nineteen months. With her teacher Anne Sullivan she learned to read braille in five languages, to speak, and to write. She graduated cum laude from Radcliffe in 1904 — the first deafblind person ever to earn a BA — and spent the rest of her life as a suffragist, ACLU founding member, socialist organizer, and global advocate for the rights of disabled people."},
    {n:"Malala Yousafzai", y:"b. 1997", img:"Malala Yousafzai.jpg",
     blurb:"Shot by the Taliban at 15 for going to school. At 17 she was the youngest Nobel Peace laureate in history.",
     bio:"Began blogging anonymously for the BBC at 11 about life under Taliban rule in Pakistan’s Swat Valley. At 15 a gunman boarded her school bus and shot her in the head; she survived an emergency airlift to Birmingham. Two years later she was awarded the Nobel Peace Prize for her advocacy of girls’ education worldwide. She graduated from Oxford in 2020 and continues to direct the Malala Fund."},
    {n:"Marie Dutton Brown", y:"b. 1940", img:"Marie Brown.jpeg",
     blurb:"Pioneering literary agent who championed Black writers when no one else would.",
     bio:"The first Black woman senior editor at Doubleday in the 1970s, and founder of Marie Brown Associates — the first Black-owned literary agency to operate on the floors of mainstream New York publishing. She represented Susan L. Taylor, Pearl Cleage, and dozens of others, and did more than perhaps any other figure of her generation to put African-American voices on the spines of major US presses."},
    {n:"Maya Angelou", y:"1928 – 2014", img:"Maya Angelou.jpeg",
     blurb:"Poet, memoirist, civil-rights organizer; author of I Know Why the Caged Bird Sings.",
     bio:"Born Marguerite Annie Johnson in St. Louis. Streetcar conductor, dancer, journalist, organizer with Malcolm X and Dr. King, fluent in six languages, the second poet ever to read at a US presidential inauguration. Her seven-volume autobiography — beginning with I Know Why the Caged Bird Sings — broke ground for Black women in American letters and is taught around the world."},
    {n:"Rosa Parks", y:"1913 – 2005", img:"Rosa Parks.jpg",
     blurb:"NAACP secretary and lifelong organizer whose refusal to move triggered the Montgomery Bus Boycott.",
     bio:"Long before December 1, 1955, Rosa Parks was secretary of the Montgomery NAACP, an investigator of sexual violence against Black women in the Jim Crow South, and a graduate of the Highlander Folk School. The bus refusal was an act of trained, principled civil disobedience — and it sparked the 381-day boycott that introduced a 26-year-old Martin Luther King Jr. to the country and ended legalized segregation on US public transit."},
    {n:"Wangari Maathai", y:"1940 – 2011", img:"Wangari Maathai.jpeg",
     blurb:"Founder of the Green Belt Movement; first African woman to win the Nobel Peace Prize.",
     bio:"Kenyan biologist, the first woman in East and Central Africa to earn a doctorate. In 1977 she founded the Green Belt Movement, mobilizing rural women to plant trees against the deforestation, soil erosion, and water scarcity wrecking their land. The movement has planted more than 51 million trees. In 2004 she became the first African woman awarded the Nobel Peace Prize."}
  ]
};

const CATEGORIES = [
  { slug:"rebels",        page:"uncommon-rebels.html",        roman:"i",   feature:2,
    intro:"women who said no when no was dangerous — to empires, to occupations, to the men in the room." },
  { slug:"adventurers",   page:"uncommon-adventurers.html",   roman:"ii",  feature:0,
    intro:"the first to fly it, climb it, orbit it. pilots and cosmonauts and women who walked into thin air on purpose." },
  { slug:"inventors",     page:"uncommon-inventors.html",     roman:"iii", feature:2,
    intro:"two nobel prizes. the software that landed apollo. a bulletproof fiber. they saw it first." },
  { slug:"icons",         page:"uncommon-icons.html",         roman:"iv",  feature:0,
    intro:"faces and voices that re-wrote what a stage, a sentence, or a sitcom could hold." },
  { slug:"athletes",      page:"uncommon-athletes.html",      roman:"v",   feature:0,
    intro:"when the body becomes argument." },
  { slug:"humanitarians", page:"uncommon-humanitarians.html", roman:"vi",  feature:2,
    intro:"a bus seat. a robe. a schoolbook. a forest. the small, repeated acts that bend the country." }
];

/* ----------------- helpers ----------------- */

function renderCategory(slug, gridEl){
  WOMEN[slug].forEach(w => {
    const card = document.createElement("button");
    card.className = "card reveal";
    card.setAttribute("aria-label", w.n + ", " + w.y + ". " + w.blurb);
    card.innerHTML =
      '<div class="frame">' +
        '<img loading="lazy" src="' + w.img + '" alt="Portrait of ' + w.n + '">' +
        '<div class="bio-overlay">' + w.bio + '</div>' +
      '</div>' +
      '<div class="caption">' + w.n.toLowerCase() + '</div>' +
      '<div class="yrs">' + w.y + '</div>' +
      '<div class="blurb">' + w.blurb + '</div>';
    // tap-to-toggle for touch devices
    card.addEventListener("click", e => {
      e.preventDefault();
      card.classList.toggle("show");
    });
    gridEl.appendChild(card);
  });
}

function setActiveNav(slug){
  document.querySelectorAll("nav.primary a[data-cat]").forEach(a => {
    a.classList.toggle("active", a.dataset.cat === slug);
  });
}

function renderHomeSheet(sheetEl){
  CATEGORIES.forEach(cat => {
    const w = WOMEN[cat.slug][cat.feature];
    const a = document.createElement("a");
    a.href = cat.page;
    a.className = "reveal";
    a.innerHTML =
      '<div class="frame">' +
        '<img loading="lazy" src="' + w.img + '" alt="Featured: ' + w.n + '">' +
        '<div class="bio-overlay">' + w.bio + '</div>' +
      '</div>' +
      '<div class="label">' +
        '<span class="cat">' + cat.slug + '</span>' +
      '</div>';
    sheetEl.appendChild(a);
  });
}

/* scroll reveal + footer year (runs on every page) */
document.addEventListener("DOMContentLoaded", () => {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold:.08, rootMargin:"0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  const yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();
});
