   const categories = document.querySelectorAll(".options");

   categories.forEach(category =>{

      category.addEventListener("click", () => {
         console.log(category.dataset.category);
   });
   });

   categories.forEach(category =>{
      category.addEventListener("click", function() {
         
            if(category.dataset.category ==="Science"){
            
                  document.getElementById("science-activities").style.display="block";
                  document.getElementById("main-content").style.display="none";
            }
            else if(category.dataset.category ==="History"){

               document.getElementById("history-activities").style.display="block";
               document.getElementById("main-content").style.display="none";
            }
            else if(category.dataset.category ==="Geography"){
               document.getElementById("geography-all").style.display="block";
               document.getElementById("main-content").style.display="none";
            }
            else if(category.dataset.category ==="Sports"){
               document.getElementById("sports-all").style.display="block";
               document.getElementById("main-content").style.display="none";
            }
            else if(category.dataset.category ==="Media"){
               document.getElementById("media-all").style.display="block";
               document.getElementById("main-content").style.display="none";
            }

   });     
   });



   let selectedTopic="All Science";
   let selectedDifficulty="Easy";
   let questionCount=5;

   let activeQuestions=[];
   let currentIndex=0;
   let score=0;
   let answered=false;



      const questionBank = [

      // ===== PHYSICS & SPACE - EASY =====
      {topic:"Physics & Space", difficulty:"Easy", q:"Which planet is closest to the Sun?", options:["Venus","Earth","Mercury","Mars"], a:"Mercury"},
      {topic:"Physics & Space", difficulty:"Easy", q:"Which planet is known as the Red Planet?", options:["Mars","Jupiter","Saturn","Mercury"], a:"Mars"},
      {topic:"Physics & Space", difficulty:"Easy", q:"Which force keeps us on the ground?", options:["Magnetism","Gravity","Friction","Inertia"], a:"Gravity"},
      {topic:"Physics & Space", difficulty:"Easy", q:"What is at the center of our solar system?", options:["The Earth","The Moon","The Sun","Jupiter"], a:"The Sun"},
      {topic:"Physics & Space", difficulty:"Easy", q:"Which planet is famous for its rings?", options:["Saturn","Mars","Venus","Mercury"], a:"Saturn"},
      {topic:"Physics & Space", difficulty:"Easy", q:"What is Earth's natural satellite called?", options:["Phobos","The Moon","Titan","Europa"], a:"The Moon"},
      {topic:"Physics & Space", difficulty:"Easy", q:"How many planets are in our solar system?", options:["7","8","9","10"], a:"8"},
      {topic:"Physics & Space", difficulty:"Easy", q:"Which is the largest planet in our solar system?", options:["Earth","Saturn","Jupiter","Neptune"], a:"Jupiter"},
      {topic:"Physics & Space", difficulty:"Easy", q:"About how long does sunlight take to reach Earth?", options:["8 seconds","8 minutes","8 hours","8 days"], a:"8 minutes"},
      {topic:"Physics & Space", difficulty:"Easy", q:"What do we call an icy space object that grows a glowing tail near the Sun?", options:["Asteroid","Meteor","Comet","Planet"], a:"Comet"},

      // ===== PHYSICS & SPACE - MEDIUM =====
      {topic:"Physics & Space", difficulty:"Medium", q:"Approximately how fast does light travel?", options:["30,000 km/s","150,000 km/s","300,000 km/s","1,000,000 km/s"], a:"300,000 km/s"},
      {topic:"Physics & Space", difficulty:"Medium", q:"What is the SI unit of force?", options:["Joule","Watt","Pascal","Newton"], a:"Newton"},
      {topic:"Physics & Space", difficulty:"Medium", q:"Which is the hottest planet in our solar system?", options:["Mercury","Venus","Mars","Jupiter"], a:"Venus"},
      {topic:"Physics & Space", difficulty:"Medium", q:"What is the SI unit of electrical resistance?", options:["Volt","Ampere","Ohm","Farad"], a:"Ohm"},
      {topic:"Physics & Space", difficulty:"Medium", q:"Which planet has a giant storm called the Great Red Spot?", options:["Saturn","Jupiter","Neptune","Mars"], a:"Jupiter"},
      {topic:"Physics & Space", difficulty:"Medium", q:"Which galaxy contains our solar system?", options:["Andromeda","Milky Way","Triangulum","Whirlpool"], a:"Milky Way"},
      {topic:"Physics & Space", difficulty:"Medium", q:"Which type of lens is thicker in the middle than at the edges?", options:["Concave","Convex","Flat","Cylindrical"], a:"Convex"},
      {topic:"Physics & Space", difficulty:"Medium", q:"Who developed the theory of general relativity?", options:["Isaac Newton","Niels Bohr","Albert Einstein","Galileo Galilei"], a:"Albert Einstein"},
      {topic:"Physics & Space", difficulty:"Medium", q:"What was the first artificial satellite launched into orbit?", options:["Explorer 1","Sputnik 1","Vostok 1","Apollo 11"], a:"Sputnik 1"},
      {topic:"Physics & Space", difficulty:"Medium", q:"What is the SI unit of frequency?", options:["Hertz","Decibel","Tesla","Joule"], a:"Hertz"},

      // ===== PHYSICS & SPACE - HARD =====
      {topic:"Physics & Space", difficulty:"Hard", q:"The Chandrasekhar limit for a white dwarf is approximately how many solar masses?", options:["0.8","1.4","2.9","3.5"], a:"1.4"},
      {topic:"Physics & Space", difficulty:"Hard", q:"Which gauge boson mediates the strong nuclear force?", options:["Photon","W boson","Gluon","Graviton"], a:"Gluon"},
      {topic:"Physics & Space", difficulty:"Hard", q:"The Hubble constant is approximately how many km/s per megaparsec?", options:["7","70","700","7,000"], a:"70"},
      {topic:"Physics & Space", difficulty:"Hard", q:"What is the formula for the Schwarzschild radius of a mass M?", options:["GM/c²","2GM/c²","GM/2c²","2GM/c"], a:"2GM/c²"},
      {topic:"Physics & Space", difficulty:"Hard", q:"Which quantum number determines the shape of an atomic orbital?", options:["Principal","Azimuthal (angular momentum)","Magnetic","Spin"], a:"Azimuthal (angular momentum)"},
      {topic:"Physics & Space", difficulty:"Hard", q:"Which spacecraft was the first to cross into interstellar space?", options:["Pioneer 10","Voyager 1","New Horizons","Cassini"], a:"Voyager 1"},
      {topic:"Physics & Space", difficulty:"Hard", q:"The Pauli exclusion principle applies to which class of particles?", options:["Bosons","Fermions","Photons","Gluons"], a:"Fermions"},
      {topic:"Physics & Space", difficulty:"Hard", q:"What is the approximate temperature of the Cosmic Microwave Background?", options:["0.27 K","2.7 K","27 K","270 K"], a:"2.7 K"},
      {topic:"Physics & Space", difficulty:"Hard", q:"At which Sun-Earth Lagrange point is the James Webb Space Telescope located?", options:["L1","L2","L3","L4"], a:"L2"},
      {topic:"Physics & Space", difficulty:"Hard", q:"What does the Roche limit describe?", options:["The maximum mass of a neutron star","The distance within which a satellite is torn apart by tidal forces","The boundary of a black hole","The edge of a star's habitable zone"], a:"The distance within which a satellite is torn apart by tidal forces"},

      // ===== BIOLOGY & NATURE - EASY =====
      {topic:"Biology & Nature", difficulty:"Easy", q:"What is the powerhouse of the cell?", options:["Nucleus","Mitochondria","Ribosome","Cytoplasm"], a:"Mitochondria"},
      {topic:"Biology & Nature", difficulty:"Easy", q:"Which gas do plants absorb from the air?", options:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"], a:"Carbon dioxide"},
      {topic:"Biology & Nature", difficulty:"Easy", q:"How many legs does an insect have?", options:["4","6","8","10"], a:"6"},
      {topic:"Biology & Nature", difficulty:"Easy", q:"Which organ pumps blood around the body?", options:["Lungs","Liver","Heart","Kidney"], a:"Heart"},
      {topic:"Biology & Nature", difficulty:"Easy", q:"What is the largest animal on Earth?", options:["African elephant","Blue whale","Giraffe","Great white shark"], a:"Blue whale"},
      {topic:"Biology & Nature", difficulty:"Easy", q:"How many bones does an adult human body have?", options:["106","206","306","406"], a:"206"},
      {topic:"Biology & Nature", difficulty:"Easy", q:"What do bees produce?", options:["Silk","Wax only","Honey","Milk"], a:"Honey"},
      {topic:"Biology & Nature", difficulty:"Easy", q:"Which part of a plant absorbs water from the soil?", options:["Leaves","Roots","Flowers","Stem"], a:"Roots"},
      {topic:"Biology & Nature", difficulty:"Easy", q:"Which organs do we use to breathe?", options:["Lungs","Stomach","Heart","Brain"], a:"Lungs"},
      {topic:"Biology & Nature", difficulty:"Easy", q:"What is a baby frog called?", options:["Cub","Larva only","Tadpole","Fry"], a:"Tadpole"},

      // ===== BIOLOGY & NATURE - MEDIUM =====
      {topic:"Biology & Nature", difficulty:"Medium", q:"What is the process by which plants make their food?", options:["Respiration","Digestion","Photosynthesis","Fermentation"], a:"Photosynthesis"},
      {topic:"Biology & Nature", difficulty:"Medium", q:"Which blood cells help fight infection?", options:["Red blood cells","White blood cells","Platelets","Plasma"], a:"White blood cells"},
      {topic:"Biology & Nature", difficulty:"Medium", q:"What does DNA stand for?", options:["Deoxyribonucleic acid","Dinitrogen acid","Deoxyribose nitrate acid","Dual nucleic acid"], a:"Deoxyribonucleic acid"},
      {topic:"Biology & Nature", difficulty:"Medium", q:"Which blood type is considered the universal donor?", options:["A positive","AB negative","O negative","B positive"], a:"O negative"},
      {topic:"Biology & Nature", difficulty:"Medium", q:"Which vitamin does the body make when exposed to sunlight?", options:["Vitamin A","Vitamin C","Vitamin D","Vitamin K"], a:"Vitamin D"},
      {topic:"Biology & Nature", difficulty:"Medium", q:"What is the largest organ of the human body?", options:["Liver","Skin","Brain","Small intestine"], a:"Skin"},
      {topic:"Biology & Nature", difficulty:"Medium", q:"Which organelle contains chlorophyll?", options:["Mitochondrion","Chloroplast","Nucleus","Lysosome"], a:"Chloroplast"},
      {topic:"Biology & Nature", difficulty:"Medium", q:"What is the process by which a cell divides into two identical cells?", options:["Meiosis","Mitosis","Osmosis","Diffusion"], a:"Mitosis"},
      {topic:"Biology & Nature", difficulty:"Medium", q:"Which part of the brain controls balance and coordination?", options:["Cerebrum","Cerebellum","Hypothalamus","Medulla"], a:"Cerebellum"},
      {topic:"Biology & Nature", difficulty:"Medium", q:"Who proposed the theory of evolution by natural selection?", options:["Gregor Mendel","Louis Pasteur","Charles Darwin","Carl Linnaeus"], a:"Charles Darwin"},

      // ===== BIOLOGY & NATURE - HARD =====
      {topic:"Biology & Nature", difficulty:"Hard", q:"Which enzyme unwinds the DNA double helix during replication?", options:["DNA ligase","Helicase","Primase","Topoisomerase only"], a:"Helicase"},
      {topic:"Biology & Nature", difficulty:"Hard", q:"Which type of RNA carries amino acids to the ribosome?", options:["mRNA","rRNA","tRNA","snRNA"], a:"tRNA"},
      {topic:"Biology & Nature", difficulty:"Hard", q:"In which part of the cell does the Krebs cycle take place?", options:["Cytoplasm","Mitochondrial matrix","Inner mitochondrial membrane","Golgi apparatus"], a:"Mitochondrial matrix"},
      {topic:"Biology & Nature", difficulty:"Hard", q:"Okazaki fragments are synthesized on which strand?", options:["Leading strand","Lagging strand","Template strand only","Both strands equally"], a:"Lagging strand"},
      {topic:"Biology & Nature", difficulty:"Hard", q:"What is the net ATP gain from glycolysis per glucose molecule?", options:["1","2","4","36"], a:"2"},
      {topic:"Biology & Nature", difficulty:"Hard", q:"Which nitrogenous base is found in RNA but not in DNA?", options:["Thymine","Adenine","Uracil","Guanine"], a:"Uracil"},
      {topic:"Biology & Nature", difficulty:"Hard", q:"During which phase of meiosis does crossing over occur?", options:["Prophase I","Metaphase I","Anaphase II","Telophase II"], a:"Prophase I"},
      {topic:"Biology & Nature", difficulty:"Hard", q:"Which heat-stable enzyme is used in PCR to synthesize DNA?", options:["Taq polymerase","DNA ligase","Reverse transcriptase","EcoRI"], a:"Taq polymerase"},
      {topic:"Biology & Nature", difficulty:"Hard", q:"In the Hardy-Weinberg equation p² + 2pq + q² = 1, what does 2pq represent?", options:["Frequency of the dominant homozygotes","Frequency of the recessive homozygotes","Frequency of heterozygotes","Total allele frequency"], a:"Frequency of heterozygotes"},
      {topic:"Biology & Nature", difficulty:"Hard", q:"Which molecule guides Cas9 to its DNA target in CRISPR gene editing?", options:["Guide RNA","tRNA","Ribozyme","Plasmid DNA"], a:"Guide RNA"},

      // ===== CHEMISTRY & EARTH - EASY =====
      {topic:"Chemistry & Earth", difficulty:"Easy", q:"What is the pH value of pure water?", options:["5","7","9","14"], a:"7"},
      {topic:"Chemistry & Earth", difficulty:"Easy", q:"What is the chemical formula of water?", options:["CO2","H2O","O2","NaCl"], a:"H2O"},
      {topic:"Chemistry & Earth", difficulty:"Easy", q:"What is the hardest natural substance?", options:["Gold","Iron","Diamond","Quartz"], a:"Diamond"},
      {topic:"Chemistry & Earth", difficulty:"Easy", q:"Which gas do humans need to breathe to live?", options:["Carbon dioxide","Oxygen","Helium","Nitrogen"], a:"Oxygen"},
      {topic:"Chemistry & Earth", difficulty:"Easy", q:"Which is the largest ocean on Earth?", options:["Atlantic","Indian","Pacific","Arctic"], a:"Pacific"},
      {topic:"Chemistry & Earth", difficulty:"Easy", q:"What is the common name for sodium chloride?", options:["Sugar","Baking soda","Table salt","Vinegar"], a:"Table salt"},
      {topic:"Chemistry & Earth", difficulty:"Easy", q:"In which state of matter is ice?", options:["Solid","Liquid","Gas","Plasma"], a:"Solid"},
      {topic:"Chemistry & Earth", difficulty:"Easy", q:"How many continents are there on Earth?", options:["5","6","7","8"], a:"7"},
      {topic:"Chemistry & Earth", difficulty:"Easy", q:"What mainly causes earthquakes?", options:["Ocean tides","Movement of tectonic plates","Strong winds","The Moon's gravity"], a:"Movement of tectonic plates"},
      {topic:"Chemistry & Earth", difficulty:"Easy", q:"Which gas gives fizzy drinks their bubbles?", options:["Oxygen","Hydrogen","Carbon dioxide","Helium"], a:"Carbon dioxide"},

      // ===== CHEMISTRY & EARTH - MEDIUM =====
      {topic:"Chemistry & Earth", difficulty:"Medium", q:"What is the chemical symbol for gold?", options:["Ag","Au","Gd","Go"], a:"Au"},
      {topic:"Chemistry & Earth", difficulty:"Medium", q:"Which layer of the Earth lies between the crust and the core?", options:["Mantle","Lithosphere","Troposphere","Magma"], a:"Mantle"},
      {topic:"Chemistry & Earth", difficulty:"Medium", q:"Which gas is most abundant in Earth's atmosphere?", options:["Oxygen","Nitrogen","Carbon dioxide","Argon"], a:"Nitrogen"},
      {topic:"Chemistry & Earth", difficulty:"Medium", q:"What is the chemical symbol for sodium?", options:["So","Sd","Na","S"], a:"Na"},
      {topic:"Chemistry & Earth", difficulty:"Medium", q:"Which type of rock forms from cooled magma or lava?", options:["Sedimentary","Metamorphic","Igneous","Fossiliferous"], a:"Igneous"},
      {topic:"Chemistry & Earth", difficulty:"Medium", q:"Which is the lightest element?", options:["Helium","Hydrogen","Lithium","Oxygen"], a:"Hydrogen"},
      {topic:"Chemistry & Earth", difficulty:"Medium", q:"What is the atomic number of carbon?", options:["4","6","8","12"], a:"6"},
      {topic:"Chemistry & Earth", difficulty:"Medium", q:"Which scale is used to measure the hardness of minerals?", options:["Richter scale","Mohs scale","Beaufort scale","Kelvin scale"], a:"Mohs scale"},
      {topic:"Chemistry & Earth", difficulty:"Medium", q:"Which element has the chemical symbol Fe?", options:["Fluorine","Iron","Francium","Fermium"], a:"Iron"},
      {topic:"Chemistry & Earth", difficulty:"Medium", q:"In which layer of the atmosphere is the ozone layer found?", options:["Troposphere","Stratosphere","Mesosphere","Thermosphere"], a:"Stratosphere"},

      // ===== CHEMISTRY & EARTH - HARD =====
      {topic:"Chemistry & Earth", difficulty:"Hard", q:"Which element has the highest electronegativity on the Pauling scale?", options:["Oxygen","Chlorine","Fluorine","Nitrogen"], a:"Fluorine"},
      {topic:"Chemistry & Earth", difficulty:"Hard", q:"What is the value of Avogadro's number?", options:["6.022 × 10^21","6.022 × 10^23","6.022 × 10^25","6.626 × 10^23"], a:"6.022 × 10^23"},
      {topic:"Chemistry & Earth", difficulty:"Hard", q:"What is the hybridization of each carbon atom in ethene (C2H4)?", options:["sp","sp2","sp3","sp3d"], a:"sp2"},
      {topic:"Chemistry & Earth", difficulty:"Hard", q:"Which metal has the highest melting point?", options:["Iron","Platinum","Tungsten","Titanium"], a:"Tungsten"},
      {topic:"Chemistry & Earth", difficulty:"Hard", q:"The Mohorovicic discontinuity (Moho) separates which two layers of the Earth?", options:["Crust and mantle","Mantle and outer core","Outer core and inner core","Lithosphere and asthenosphere"], a:"Crust and mantle"},
      {topic:"Chemistry & Earth", difficulty:"Hard", q:"What is the oxidation state of manganese in KMnO4?", options:["+2","+4","+6","+7"], a:"+7"},
      {topic:"Chemistry & Earth", difficulty:"Hard", q:"What is the atomic number of mendelevium?", options:["99","101","103","105"], a:"101"},
      {topic:"Chemistry & Earth", difficulty:"Hard", q:"Which mineral is number 5 on the Mohs hardness scale?", options:["Fluorite","Apatite","Orthoclase","Calcite"], a:"Apatite"},
      {topic:"Chemistry & Earth", difficulty:"Hard", q:"The Great Oxidation Event took place during which geological eon?", options:["Hadean","Archean","Proterozoic","Phanerozoic"], a:"Proterozoic"},
      {topic:"Chemistry & Earth", difficulty:"Hard", q:"What is the pH of a 0.001 M solution of HCl?", options:["1","2","3","4"], a:"3"}

   ];

      function selectOption(categoryType, value, clickedBtn){

         if (categoryType==="topic") selectedTopic =value;
         if (categoryType==="difficulty") selectedDifficulty=value;
         if (categoryType==="count") questionCount=value;


         clickedBtn.parentElement.querySelectorAll("button")
         .forEach(btn=> btn.classList.remove("active"));
         clickedBtn.classList.add("active");
      }

      document.querySelectorAll("#scienceSub-topic .scienceBtn").forEach(btn=>{
         btn.addEventListener("click",()=>selectOption("topic",btn.textContent.trim(),btn));

      });
      document.querySelectorAll("#science-difficulty .scienceBtn").forEach(btn=>{
         btn.addEventListener("click",()=>selectOption("difficulty",btn.textContent.trim(),btn));
      });
      document.querySelectorAll("#scienceNumber .scienceBtn").forEach(btn=>{
         btn.addEventListener("click",()=>selectOption("count",parseInt(btn.textContent,10),btn));
      });

         function shuffle(arr){


            const copy=[...arr];
            for (let i=copy.length-1;i>0;i--){

               const j=Math.floor(Math.random()*(i+1));
            [copy[i],copy[j]]=[copy[j],copy[i]];
            }
            return copy;
         }


         const quizBox=document.getElementById("quiz-box");
         const quizUI=document.createElement("div");
         quizUI.innerHTML=`
         <div id="quiz-question-all">
         <p id="quiz-progress"></p>
         <h2 id="quiz-question"></h2>
         <div id="quiz-options"></div>
         <p id="quiz-feedback"></p><br>
         <button id="quiz-next"> Next </button>
         <div id="quiz-end">
         <button id="quiz-again"> Play Again </button>
         <button id="quiz-back"> Back</button>
         </div>
         </div>
         `;
         quizBox.appendChild(quizUI);

   function startScienceQuiz(){

      const pool=questionBank.filter(item=>
         item.difficulty === selectedDifficulty &&
         (selectedTopic==="All Science" || item.topic===selectedTopic)
      );
      if (pool.length===0){alert("No questions for that combination.");return;}
      document.getElementById("quiz-end").style.display="none";
      activeQuestions=shuffle(pool).slice(0,questionCount);
      currentIndex=0;
      score=0;
      
      document.getElementById("science-activities").style.display="none";
      quizBox.style.display="block";
      showQuestion();
   }

   document.getElementById("sciencePlay").addEventListener("click", startScienceQuiz);

   function showQuestion(){

      const current = activeQuestions[currentIndex];
      answered=false;

      document.getElementById("quiz-progress").textContent=`
      Question ${currentIndex +1} of ${activeQuestions.length}| Score: ${score}`;
      document.getElementById("quiz-question").textContent=current.q;
      document.getElementById("quiz-feedback").textContent="";
      document.getElementById("quiz-next").style.display="none";

      const optionsEl=document.getElementById("quiz-options");
      optionsEl.innerHTML="";
      shuffle(current.options).forEach(opt=>{
         const btn=document.createElement("button");
         btn.className="quiz-option";
         btn.textContent=opt;
         btn.addEventListener("click", () => checkQuizAnswer(btn,opt,current.a));
         optionsEl.appendChild(btn);
      });

   }

   function checkQuizAnswer(clickedBtn, chosen, correct){

      if (answered) return;
      answered=true;
      document.querySelectorAll("#quiz-options button").forEach(btn =>{
         btn.disabled=true;
         if(btn.textContent===correct) btn.classList.add("correct");
      });

      const feedback = document.getElementById("quiz-feedback");
      if (chosen===correct){

         score++;
         feedback.textContent="Correct!";

      }
      else{
         clickedBtn.classList.add("wrong");
         feedback.textContent=`Wrong! The answer is ${correct}.`;
      }
      document.getElementById("quiz-next").style.display="inline-block";
   }

   document.getElementById("quiz-next").addEventListener("click",() =>{

      if (currentIndex<activeQuestions.length-1){
      currentIndex++;
      showQuestion();
      }
      else{
         document.getElementById("quiz-next").style.display="none";
         document.getElementById("quiz-feedback").textContent="";
         document.getElementById("quiz-question").textContent=`You scored ${score}/ ${activeQuestions.length}`;
         document.getElementById("quiz-options").innerHTML="";
         document.getElementById("quiz-progress").textContent="Quiz completed!";
         document.getElementById("quiz-end").style.display="block";
      }

   });

   document.getElementById("quiz-again").addEventListener("click", startScienceQuiz);
   document.getElementById("quiz-back").addEventListener("click",()=>{
      quizBox.style.display="none";
      document.getElementById("science-activities").style.display="block";
   })

   document.getElementById("hl-icon").addEventListener("click", ()=>{
      document.getElementById("geography-all").style.display="none";
      document.getElementById("hl-all").style.display="block";

   });
   
   document.getElementById("hl-back").addEventListener("click",()=>{
      document.getElementById("hl-all").style.display="none";
      document.getElementById("geography-all").style.display="block";
   })
   const countries = [
      { name: "United States", population: 349035494, area: 9525067 },
      { name: "Canada", population: 40467728, area: 9984670 },
      { name: "Mexico", population: 130861007, area: 1964375 },
      { name: "Brazil", population: 213562666, area: 8510346 },
      { name: "Argentina", population: 45696159, area: 2780400 },
      { name: "Colombia", population: 52886363, area: 1141748 },
      { name: "Peru", population: 34356734, area: 1285216 },
      { name: "Chile", population: 19764771, area: 756102 },
      { name: "United Kingdom", population: 69931528, area: 241930 },
      { name: "France", population: 66548530, area: 551695 },
      { name: "Germany", population: 83644258, area: 357022 },
      { name: "Italy", population: 59342867, area: 301340 },
      { name: "Spain", population: 47910526, area: 505992 },
      { name: "Ukraine", population: 37860221, area: 603550 },
      { name: "Poland", population: 38539201, area: 312696 },
      { name: "Netherlands", population: 18228742, area: 41850 },
      { name: "Sweden", population: 10606999, area: 450295 },
      { name: "Switzerland", population: 8921981, area: 41285 },
      { name: "Greece", population: 10341277, area: 131957 },
      { name: "Portugal", population: 10257000, area: 92212 },
      { name: "Ireland", population: 5123536, area: 70273 },
      { name: "Austria", population: 9130000, area: 83879 },
      { name: "Belgium", population: 11720000, area: 30528 },
      { name: "Norway", population: 5550000, area: 323802 },
      { name: "Denmark", population: 5930000, area: 43094 },
      { name: "Iceland", population: 393396, area: 103000 },
      { name: "India", population: 1428000000, area: 3287263 },
      { name: "China", population: 1412914089, area: 9596960 },
      { name: "Indonesia", population: 287886782, area: 1904569 },
      { name: "Pakistan", population: 259299792, area: 882363 },
      { name: "Bangladesh", population: 173562364, area: 148460 },
      { name: "Japan", population: 122427731, area: 377915 },
      { name: "Philippines", population: 115843670, area: 300000 },
      { name: "Vietnam", population: 100987686, area: 331212 },
      { name: "Turkey", population: 87473805, area: 783562 },
      { name: "Iran", population: 91567738, area: 1648195 },
      { name: "Thailand", population: 71668011, area: 513120 },
      { name: "South Korea", population: 51717590, area: 100210 },
      { name: "Saudi Arabia", population: 33962757, area: 2149690 },
      { name: "Israel", population: 9350000, area: 22072 },
      { name: "United Arab Emirates", population: 9515000, area: 83600 },
      { name: "Malaysia", population: 34300000, area: 330803 },
      { name: "Nigeria", population: 232679478, area: 923768 },
      { name: "Ethiopia", population: 132059767, area: 1104300 },
      { name: "Egypt", population: 116538258, area: 1002450 },
      { name: "DR Congo", population: 109276265, area: 2344858 },
      { name: "South Africa", population: 64007187, area: 1219090 },
      { name: "Algeria", population: 46814308, area: 2381741 },
      { name: "Morocco", population: 37840000, area: 446550 },
      { name: "Australia", population: 26713205, area: 7692024 },
      { name: "New Zealand", population: 5213944, area: 268838 },
      { name: "Russia", population: 143394458, area: 17098246 },
      { name: "Singapore", population: 5832387, area: 734 },
      { name: "Monaco", population: 39000, area: 2 },
      { name: "Maldives", population: 521000, area: 300 },
      { name: "Bahrain", population: 1485000, area: 765 },
      { name: "Malta", population: 533000, area: 316 },
      { name: "Mongolia", population: 3447000, area: 1564116 },
      { name: "Greenland", population: 56000, area: 2166086 },
      { name: "Namibia", population: 3020000, area: 825615 },
      { name: "Vatican City", population: 800, area: 0.49 },
      { name: "San Marino", population: 33600, area: 61 },
      { name: "Liechtenstein", population: 39600, area: 160 },
      { name: "Andorra", population: 80000, area: 468 },
      { name: "Luxembourg", population: 660000, area: 2586 },
      { name: "Bhutan", population: 787000, area: 38394 },
      { name: "Fiji", population: 936000, area: 18272 },
      { name: "Barbados", population: 281000, area: 430 },
      { name: "Seychelles", population: 107000, area: 452 },
      { name: "Brunei", population: 452000, area: 5765 }
   ];

   const leftCard=document.getElementById("hl-left");
   const rightCard=document.getElementById("hl-right");
   const popBtn=document.getElementById("hl-population");
   const areaBtn=document.getElementById("hl-area");
   const scoreEl=document.getElementById("hl-score");

   let hlScore=0;
   let stat = "population";
   let left,right;
   let locked=false;

   function getRandomCountry(){
   const index=Math.floor(Math.random()*countries.length);
   return countries[index];

   }
   function newRound(){
      left= getRandomCountry();
      right= getRandomCountry();

      while (right===left){
         right=getRandomCountry();
      }
      leftCard.innerHTML=left.name;
      rightCard.innerHTML=right.name;

      leftCard.classList.remove("correct","wrong");
      rightCard.classList.remove("correct", "wrong");
      locked=false;

   }
   newRound();

   function checkAnswer(chosen,other){
      if(locked) return;
      locked=true;
      const correct=chosen[stat]>other[stat];
      if(correct){
         hlScore++;
         scoreEl.textContent="Score:"+hlScore;
      }
      else{
         
         scoreEl.textContent="Game over! Final score:"+hlScore;
      }
      
      const chosenCard = chosen === left? leftCard : rightCard;
      chosenCard.classList.add( correct? "correct": "wrong");
      setTimeout(correct ? newRound: startHigherLower, 2000);
   }
   leftCard.addEventListener("click", function(){
      checkAnswer(left,right);
   });
   rightCard.addEventListener("click", function(){
      checkAnswer(right,left);
   });

   popBtn.addEventListener("click", function(){
      if (locked) return;
      stat="population";
      newRound();
   });
   areaBtn.addEventListener("click", function(){
      if(locked) return;
      stat="area";
      newRound();
   });
   function updateButtons(){
      popBtn.classList.toggle("active", stat==="population");
      areaBtn.classList.toggle("active", stat==="area");
   }


   function setStat(newStat){
      if(locked) return;
      stat=newStat;
      hlScore=0;
      scoreEl.textContent="Score: 0";
      updateButtons();
      newRound();
   }
   popBtn.addEventListener("click", function(){setStat("population")});
   areaBtn.addEventListener("click", function(){setStat("area")});

   function startHigherLower(){
      hlScore=0;
      scoreEl.textContent="Score: 0";
      updateButtons();
      newRound();
   }
   startHigherLower()



      const football=document.getElementById("football");
      document.getElementById("football").addEventListener("click",  ()=>{

         document.getElementById("sports-all").style.display="none";
         document.getElementById("club-ui").style.display="block";
      });

      const diffBtns=document.querySelectorAll(".club-ui-difficulty");
      let currentMode="easy";

      diffBtns.forEach(function(btn){

         btn.addEventListener("click", function(){
            diffBtns.forEach(function(b){b.classList.remove("active");});
            btn.classList.add("active");
            currentMode=btn.dataset.mode;
            
         });
     });

     const clubs = [

   // ---- Tier 1 ----
   { name: "Real Madrid", logo: "logos/real-madrid.png", tier: 1, aliases: ["real", "madrid"] },
   { name: "Barcelona", logo: "logos/barcelona.png", tier: 1, aliases: ["barca", "fc barcelona"] },
   { name: "Manchester United", logo: "logos/manchester-united.png", tier: 1, aliases: ["man united", "man utd", "united"] },
   { name: "Manchester City", logo: "logos/manchester-city.png", tier: 1, aliases: ["man city", "city"] },
   { name: "Liverpool", logo: "logos/liverpool.png", tier: 1, aliases: ["liverpool fc", "lfc"] },
   { name: "Chelsea", logo: "logos/chelsea.png", tier: 1, aliases: ["chelsea fc"] },
   { name: "Arsenal", logo: "logos/arsenal.png", tier: 1, aliases: ["the gunners", "arsenal fc"] },
   { name: "Bayern Munich", logo: "logos/bayern-munich.png", tier: 1, aliases: ["bayern", "fc bayern"] },
   { name: "Juventus", logo: "logos/juventus.png", tier: 1, aliases: ["juve"] },
   { name: "Paris Saint-Germain", logo: "logos/paris-saint-germain.png", tier: 1, aliases: ["psg", "paris"] },
   { name: "Tottenham Hotspur", logo: "logos/tottenham-hotspur.png", tier: 1, aliases: ["tottenham", "spurs"] },
   { name: "AC Milan", logo: "logos/ac-milan.png", tier: 1, aliases: ["milan"] },
   { name: "Inter Milan", logo: "logos/inter-milan.png", tier: 1, aliases: ["inter", "internazionale"] },
   { name: "Borussia Dortmund", logo: "logos/borussia-dortmund.png", tier: 1, aliases: ["dortmund", "bvb"] },
   { name: "Atletico Madrid", logo: "logos/atletico-madrid.png", tier: 1, aliases: ["atletico", "atleti"] },

   // ---- Tier 2 ----
   { name: "Ajax", logo: "logos/ajax.png", tier: 2, aliases: ["afc ajax"] },
   { name: "Benfica", logo: "logos/benfica.png", tier: 2, aliases: ["sl benfica"] },
   { name: "Porto", logo: "logos/porto.png", tier: 2, aliases: ["fc porto"] },
   { name: "Napoli", logo: "logos/napoli.png", tier: 2, aliases: ["ssc napoli"] },
   { name: "Al Nassr", logo: "logos/al-nassr.png", tier: 2, aliases: ["alnassr", "nassr"] },
   { name: "Celtic", logo: "logos/celtic.png", tier: 2, aliases: ["celtic fc"] },
   { name: "Roma", logo: "logos/roma.png", tier: 2, aliases: ["as roma"] },
   { name: "Galatasaray", logo: "logos/galatasaray.png", tier: 2, aliases: ["gala"] },
   { name: "Newcastle United", logo: "logos/newcastle-united.png", tier: 2, aliases: ["newcastle"] },
   { name: "Bayer Leverkusen", logo: "logos/bayer-leverkusen.png", tier: 2, aliases: ["leverkusen"] },

   // ---- Tier 3 ----
   { name: "Sevilla", logo: "logos/sevilla.png", tier: 3, aliases: ["sevilla fc"] },
   { name: "Leicester City", logo: "logos/leicester-city.png", tier: 3, aliases: ["leicester"] },
   { name: "Red Star Belgrade", logo: "logos/red-star-belgrade.png", tier: 3, aliases: ["red star", "crvena zvezda"] },
   { name: "Union Berlin", logo: "logos/union-berlin.png", tier: 3, aliases: ["fc union berlin", "1 fc union berlin"] },
   { name: "Bodo/Glimt", logo: "logos/bodo-glimt.png", tier: 3, aliases: ["bodo glimt", "bodo"] },
   { name: "Al Hilal", logo: "logos/al-hilal.png", tier: 3, aliases: ["alhilal", "hilal"] },
   { name: "Fenerbahce", logo: "logos/fenerbahce.png", tier: 3, aliases: ["fener"] },
   { name: "Olympiacos", logo: "logos/olympiacos.png", tier: 3, aliases: ["olympiakos"] },
   { name: "Club Brugge", logo: "logos/club-brugge.png", tier: 3, aliases: ["brugge", "club bruges"] },
   { name: "Slavia Prague", logo: "logos/slavia-prague.png", tier: 3, aliases: ["slavia praha", "slavia"] }
];

    


         const startBtn=document.querySelector(".club-ui-start");
         let clubList=[];
         const modes={
            easy: {tiers:[1], blur:0},
            hard: {tiers:[1,2],blur:15},
            impossible: {tiers:[2,3],blur:15}
         };

         startBtn.addEventListener("click",function(){
            clubList=clubs.filter(function(c){

               return modes[currentMode].tiers.includes(c.tier);
               
            });

      document.getElementById("club-ui-heading").style.display="none";
      document.getElementById("club-ui-difficulty").style.display="none";
      document.getElementById("club-ui-start").style.display="none";
      document.getElementById("club-game").style.display="block";
      document.getElementById("club-type").style.display="block";

      clubList=shuffle(clubList);
               round=0;
               clubScore=0;
               newClubRound();
     });

     
     let round=0;
     let clubScore=0;
     let currentClub=null;
     let clubTimer=null;

     const logoImg = document.getElementById("club-logo");
     const optionsBox=document.getElementById("club-options");
     const roundEl=document.getElementById("club-round");
     const scoreEl2=document.getElementById("club-score");
     
function newClubRound(){
   clubLocked=false;
   feedback.textContent="";
   currentClub=clubList[round];
   round++;
   roundEl.textContent= "Round "+ round +"/10";
   logoImg.src=currentClub.logo;
   logoImg.style.filter="blur("+modes[currentMode].blur+"px)";
   clubInput.value="";
   clubInput.focus();
   
}
const clubInput=document.getElementById("club-input");
const clubSubmitBtn=document.getElementById("club-submit");

let clubLocked=false;
const feedback=document.getElementById("club-feedback");

function cleanText(text){
   return text.toLowerCase().trim();
}

function checkClubAnswer(){
   if (clubLocked) return;
   const typed=cleanText(clubInput.value);
   if(typed==="") return;

   clubLocked=true;
   logoImg.style.filter="blur(0px)";
   const accepted=[cleanText(currentClub.name)].concat(currentClub.aliases);
   if (accepted.includes(typed)){
      clubScore+=1;
      feedback.textContent="Correct! "
   }
   else {
      feedback.textContent="Wrong! It was "+currentClub.name;
   }
   scoreEl2.textContent="Score: "+clubScore;
   setTimeout(nextClubRound,2000);
}

clubSubmitBtn.addEventListener("click", checkClubAnswer);
clubInput.addEventListener("keydown", function(e){
   if(e.key==="Enter") checkClubAnswer();
});
const totalRounds=10;

function nextClubRound(){
   if (round>=totalRounds){
      endClubGame();
   }
   else{
      newClubRound();
   }
}
const againBtn=document.getElementById("club-again");
function endClubGame(){
   roundEl.textContent="Game Over!";
   feedback.textContent="You scored :" + clubScore + "/"+totalRounds;
   document.getElementById("club-type").style.display="none";
   document.getElementById("club-again").style.display="inline-block";
}


againBtn.addEventListener("click", function(){

   clubList=shuffle(clubList);
   round=0;
   clubScore=0;
   scoreEl2.textContent="Score: 0";
   againBtn.style.display="none";
   document.getElementById("club-type").style.display="block";
   newClubRound();


});
document.getElementById("club-back").addEventListener("click",function(){
   clearTimeout(clubTimer);
   document.getElementById("club-game").style.display="none";
   document.getElementById("club-type").style.display="none";
   againBtn.style.display="none";
   document.getElementById("club-ui-heading").style.display="block";
   document.getElementById("club-ui-difficulty").style.display="flex";
   document.getElementById("club-ui-start").style.display="flex";
   document.getElementById("club-ui").style.display="none";
   document.getElementById("sports-all").style.display="block";

});

const homeBtn=document.querySelectorAll(".home-btn");
const sectionIds=["science-activities","history-activities","geography-all","sports-all","media-all"]

homeBtn.forEach(function(btn){
   btn.addEventListener("click", function(){
   sectionIds.forEach(function(id){
      document.getElementById(id).style.display="none";
   });
   document.getElementById("main-content").style.display="";
});
});

document.getElementById("media-hl").addEventListener("click", function(){

   document.getElementById("media-all").style.display="none";
   document.getElementById("anime-rating-ui").style.display="block";

});

document.getElementById("anime-rating-back").addEventListener("click", function(){

   document.getElementById("anime-rating-ui").style.display="none";
   document.getElementById("media-all").style.display="block";
});


const animeList = [
    { name: "Fullmetal Alchemist: Brotherhood", rating: 9.1 },
    { name: "Frieren: Beyond Journey's End", rating: 9.3 },
    { name: "Steins;Gate", rating: 9.1 },
    { name: "Attack on Titan", rating: 9.1 },
    { name: "Hunter x Hunter (2011)", rating: 9.0 },
    { name: "One Piece", rating: 9.0 },
    { name: "Gintama", rating: 9.0 },
    { name: "Bleach: Thousand-Year Blood War", rating: 9.0 },
    { name: "Monster", rating: 8.9 },
    { name: "Death Note", rating: 8.9 },
    { name: "Vinland Saga", rating: 8.8 },
    { name: "Kaguya-sama: Love Is War", rating: 8.8 },
    { name: "Code Geass: Lelouch of the Rebellion", rating: 8.7 },
    { name: "Cowboy Bebop", rating: 8.7 },
    { name: "Hajime no Ippo", rating: 8.8 },
    { name: "Mushishi", rating: 8.7 },
    { name: "Your Name", rating: 8.8 },
    { name: "A Silent Voice", rating: 8.9 },
    { name: "Spirited Away", rating: 8.8 },
    { name: "Demon Slayer: Kimetsu no Yaiba", rating: 8.6 },
    { name: "Jujutsu Kaisen", rating: 8.6 },
    { name: "Mob Psycho 100", rating: 8.5 },
    { name: "Spy x Family", rating: 8.5 },
    { name: "Haikyuu!!", rating: 8.5 },
    { name: "Chainsaw Man", rating: 8.4 },
    { name: "Violet Evergarden", rating: 8.7 },
    { name: "Gurren Lagann", rating: 8.6 },
    { name: "Ping Pong the Animation", rating: 8.6 },
    { name: "Odd Taxi", rating: 8.7 },
    { name: "Bocchi the Rock!", rating: 8.8 },
    { name: "Cyberpunk: Edgerunners", rating: 8.6 },
    { name: "Made in Abyss", rating: 8.6 },
    { name: "Clannad: After Story", rating: 8.9 },
    { name: "Your Lie in April", rating: 8.6 },
    { name: "March Comes in Like a Lion", rating: 8.9 },
    { name: "Fruits Basket (2019)", rating: 8.6 },
    { name: "Nana", rating: 8.5 },
    { name: "Samurai Champloo", rating: 8.5 },
    { name: "JoJo's Bizarre Adventure", rating: 8.5 },
    { name: "One Punch Man", rating: 8.5 },
    { name: "Neon Genesis Evangelion", rating: 8.4 },
    { name: "Berserk (1997)", rating: 8.6 },
    { name: "Great Teacher Onizuka", rating: 8.7 },
    { name: "Slam Dunk", rating: 8.6 },
    { name: "Rurouni Kenshin: Trust and Betrayal", rating: 8.7 },
    { name: "Princess Mononoke", rating: 8.7 },
    { name: "Howl's Moving Castle", rating: 8.7 },
    { name: "Grave of the Fireflies", rating: 8.5 },
    { name: "Akira", rating: 8.2 },
    { name: "Ghost in the Shell", rating: 8.3 },
    { name: "Perfect Blue", rating: 8.6 },
    { name: "Parasyte: The Maxim", rating: 8.3 },
    { name: "Psycho-Pass", rating: 8.3 },
    { name: "Fate/Zero", rating: 8.3 },
    { name: "Fate/stay night: Unlimited Blade Works", rating: 8.2 },
    { name: "Monogatari Series: Second Season", rating: 8.8 },
    { name: "Bakemonogatari", rating: 8.3 },
    { name: "Oregairu", rating: 8.3 },
    { name: "Rascal Does Not Dream of Bunny Girl Senpai", rating: 8.2 },
    { name: "Re:Zero - Starting Life in Another World", rating: 8.2 },
    { name: "KonoSuba", rating: 8.1 },
    { name: "Mushoku Tensei: Jobless Reincarnation", rating: 8.4 },
    { name: "That Time I Got Reincarnated as a Slime", rating: 8.1 },
    { name: "Overlord", rating: 7.9 },
    { name: "No Game No Life", rating: 8.1 },
    { name: "Sword Art Online", rating: 7.2 },
    { name: "The Rising of the Shield Hero", rating: 8.0 },
    { name: "Naruto: Shippuden", rating: 8.3 },
    { name: "Naruto", rating: 8.0 },
    { name: "Bleach", rating: 8.0 },
    { name: "Dragon Ball Z", rating: 8.2 },
    { name: "Dragon Ball", rating: 8.0 },
    { name: "Dragon Ball Super", rating: 7.4 },
    { name: "My Hero Academia", rating: 7.9 },
    { name: "Black Clover", rating: 8.1 },
    { name: "Fairy Tail", rating: 7.6 },
    { name: "Seven Deadly Sins", rating: 7.6 },
    { name: "Tokyo Ghoul", rating: 7.8 },
    { name: "Tokyo Revengers", rating: 7.9 },
    { name: "Blue Lock", rating: 8.2 },
    { name: "Kuroko's Basketball", rating: 8.1 },
    { name: "Assassination Classroom", rating: 8.1 },
    { name: "Dr. Stone", rating: 8.3 },
    { name: "The Promised Neverland", rating: 8.5 },
    { name: "Erased", rating: 8.3 },
    { name: "91 Days", rating: 7.8 },
    { name: "Banana Fish", rating: 8.5 },
    { name: "Yuri!!! on Ice", rating: 7.9 },
    { name: "Free!", rating: 7.3 },
    { name: "Horimiya", rating: 8.2 },
    { name: "Toradora!", rating: 8.1 },
    { name: "Golden Time", rating: 7.7 },
    { name: "Angel Beats!", rating: 8.1 },
    { name: "Anohana: The Flower We Saw That Day", rating: 8.3 },
    { name: "Plastic Memories", rating: 7.9 },
    { name: "Violet Evergarden: The Movie", rating: 8.9 },
    { name: "Demon Slayer: Mugen Train", rating: 8.6 },
    { name: "Jujutsu Kaisen 0", rating: 8.4 },
    { name: "Solo Leveling", rating: 8.3 },
    { name: "Dandadan", rating: 8.5 }
];

const leftBox=document.getElementById("anime-rating-left");
const rightBox=document.getElementById("anime-rating-right");
const scoreDisplay=document.getElementById("anime-rating-score");
const backBtn=document.getElementById("anime-rating-back");


let animeScore=0;
let leftAnime=null;
let rightAnime=null;


function loadNewRoundAnime(){

      leftBox.style.border="";
      rightBox.style.border="";
      leftBox.style.backgroundColor="";
      rightBox.style.backgroundColor="";
   const leftIndex=Math.floor(Math.random()*animeList.length);
   leftAnime=animeList[leftIndex];

   let rightIndex;
   do {
      rightIndex=Math.floor(Math.random()*animeList.length);

   } while (rightIndex === leftIndex);
   rightAnime=animeList[rightIndex];


   leftBox.innerHTML=`<h2> ${leftAnime.name}</h2> <p> Rating: ???</p>`
   rightBox.innerHTML=`<h2>${rightAnime.name}</h2> <p> Rating: ???</p>`
}

loadNewRoundAnime();

const animePlayAgain=document.getElementById("anime-rating-again")
const animeFeedback=document.getElementById("anime-rating-feedback");
function checkAnimeGuess(chosenSide){
   let isAnimeCorrect=false;
   if(chosenSide==="left"){
      isAnimeCorrect=leftAnime.rating >= rightAnime.rating;
      leftBox.style.border=isAnimeCorrect? "4px solid green":"4px solid red";
      leftBox.style.backgroundColor=isAnimeCorrect? "#abf7b1" : "#ffcccc";
   } else{
      isAnimeCorrect=rightAnime.rating >= leftAnime.rating;
      rightBox.style.border=isAnimeCorrect? "4px solid green":"4px solid red";
      rightBox.style.backgroundColor=isAnimeCorrect? "#abf7b1" : "#ffcccc";
   }



rightBox.querySelector("p").textContent=`Rating: ${rightAnime.rating}`;

leftBox.querySelector("p").textContent=`Rating: ${leftAnime.rating}`;

if(isAnimeCorrect){

   animeScore++;
   scoreDisplay.textContent=`Score : ${animeScore}`;
   setTimeout(loadNewRoundAnime, 1500);
}
else{
   setTimeout(()=>{

      scoreDisplay.textContent="";
      document.getElementById("anime-rating-again").style.display="inline-block";
      document.getElementById("anime-rating-left").style.display="none";
      document.getElementById("anime-rating-right").style.display="none";
      animeFeedback.textContent=`Game Over! Your score: ${animeScore}`;

     
      

   }, 1500);
}
}

leftBox.addEventListener("click", ()=> checkAnimeGuess("left"));
rightBox.addEventListener("click", () => checkAnimeGuess("right"));

function resetAnimeGame(){


   animeScore=0;
   scoreDisplay.textContent=`Score: ${animeScore}`;
   leftBox.style.border="";
   rightBox.style.border="";
   animeFeedback.textContent="";
   leftBox.style.display="block";
   rightBox.style.display="block";
   loadNewRoundAnime();
}
animePlayAgain.addEventListener("click", resetAnimeGame);


document.getElementById("technology").addEventListener("click", function(){

   document.getElementById("main-content").style.display="none";
   document.getElementById("comingSoon").style.display="block";
});

document.getElementById("technology-home").addEventListener("click", function(){
   document.getElementById("main-content").style.display="";
   document.getElementById("comingSoon").style.display="none";
});