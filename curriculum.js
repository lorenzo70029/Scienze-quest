const SUBJECTS = [
  { key: "Italiano", name: "Italiano", icon: "📚", years: [1, 2, 3, 4, 5], group: "comuni" },
  { key: "Inglese", name: "Inglese", icon: "🌍", years: [1, 2, 3, 4, 5], group: "comuni" },
  { key: "Matematica", name: "Matematica", icon: "📐", years: [1, 2, 3, 4, 5], group: "comuni" },
  { key: "Informatica", name: "Informatica", icon: "💻", years: [1, 2, 3, 4, 5], group: "comuni" },
  { key: "Fisica", name: "Fisica", icon: "⚡", years: [1, 2, 3, 4, 5], group: "comuni" },
  { key: "Chimica", name: "Scienze naturali", subtitle: "Biologia · Chimica · Scienze della Terra", icon: "🧪", years: [1, 2, 3, 4, 5], group: "comuni" },
  { key: "Disegno e storia dell'arte", name: "Disegno e storia dell'arte", icon: "🎨", years: [1, 2, 3, 4, 5], group: "comuni" },
  { key: "Scienze motorie e sportive", name: "Scienze motorie e sportive", icon: "🏃", years: [1, 2, 3, 4, 5], group: "comuni" },
  { key: "Geostoria", name: "Geostoria", subtitle: "Storia e geografia integrate", icon: "🗺️", years: [1, 2], group: "biennio" },
  { key: "Storia", name: "Storia", icon: "🏛️", years: [3, 4, 5], group: "triennio" },
  { key: "Filosofia", name: "Filosofia", icon: "💭", years: [3, 4, 5], group: "triennio" },
  { key: "Religione cattolica (facoltativa)", name: "Religione cattolica (facoltativa)", icon: "🕊️", years: [1, 2, 3, 4, 5], group: "facoltative" },
  { key: "Attività alternativa (facoltativa)", name: "Attività alternativa (facoltativa)", icon: "🤝", years: [1, 2, 3, 4, 5], group: "facoltative" }
];

const YEAR_GOALS = {
  Matematica: {
    1: "Usare linguaggio, calcolo, insiemi, geometria e dati per descrivere e risolvere problemi.",
    2: "Passare tra rappresentazioni algebriche, geometriche e statistiche; motivare i procedimenti.",
    3: "Modellizzare con funzioni, geometria analitica e strumenti di calcolo.",
    4: "Studiare funzioni, probabilità e modelli con argomentazioni verificabili.",
    5: "Collegare analisi, probabilità e modelli; valutare limiti e validità dei risultati."
  },
  Fisica: {
    1: "Misurare grandezze, stimare incertezze e interpretare fenomeni meccanici semplici.",
    2: "Usare modelli di moto, forze ed energia e confrontarli con esperimenti.",
    3: "Descrivere fenomeni termici ed elettrici con leggi e misure.",
    4: "Interpretare onde, ottica e circuiti attraverso modelli e dati sperimentali.",
    5: "Collegare elettromagnetismo, fisica moderna e modelli scientifici."
  },
  Chimica: {
    1: "Descrivere materia e trasformazioni con misure, particelle e linguaggio simbolico.",
    2: "Usare mole, stechiometria e modelli dei gas per interpretare trasformazioni.",
    3: "Collegare struttura atomica, legami, geometria molecolare e proprietà.",
    4: "Interpretare soluzioni, equilibrio, cinetica, acidi e basi.",
    5: "Collegare redox e chimica del carbonio a sistemi e applicazioni reali."
  }
};

const CURRICULUM = {
  Italiano: {
    1: { goal: "Comprendere testi, riconoscere strutture linguistiche e avviare la lettura dei generi letterari.", topics: [
      { t: "Lingua e strumenti di lettura", q: [
        ["In «Le studentesse leggono», qual è il soggetto?", "Le studentesse", "leggono", "Le", "studentesse leggono", "Il soggetto concorda con il verbo: chi compie l'azione?"],
        ["Quale frase contiene un complemento oggetto?", "Marta legge un romanzo", "Marta arriva domani", "Marta telefona a Luca", "Marta dorme", "«Un romanzo» completa direttamente il verbo transitivo."],
        ["Quale parola è un connettivo causale?", "Poiché", "Tuttavia", "Infine", "Per esempio", "«Poiché» introduce una causa."],
        ["In «un sentiero silenzioso», «silenzioso» è:", "un aggettivo qualificativo", "un avverbio", "un pronome", "una congiunzione", "L'aggettivo descrive il nome «sentiero»."],
        ["Quale sequenza rispetta la concordanza?", "Le finestre erano aperte", "Le finestre era aperta", "La finestre erano aperti", "Le finestra era aperte", "Articolo, nome e aggettivo concordano al femminile plurale."]
      ]},
      { t: "Mito, epica e narrazione", q: [
        ["Qual è una funzione tipica del mito?", "Spiegare simbolicamente origini e fenomeni", "Registrare un esperimento ripetibile", "Descrivere una legge parlamentare", "Elencare sinonimi", "Il mito offre racconti simbolici sulle origini e sul mondo."],
        ["Nell'epica, l'invocazione alla Musa è:", "una richiesta d'ispirazione poetica", "la conclusione del racconto", "una descrizione geografica", "un dialogo comico", "È un'apertura convenzionale dell'epos."],
        ["Chi racconta in prima persona una storia è:", "un narratore interno", "il narratore esterno onnisciente", "l'autore sempre identificato", "il destinatario", "Il narratore interno partecipa ai fatti come personaggio."],
        ["Una similitudine si riconosce spesso da:", "come, quale o simile a", "perché e dunque", "ma e tuttavia", "qui e là", "La similitudine accosta due elementi con un termine di paragone."],
        ["In una narrazione, un flashback interrompe l'ordine per:", "rievocare un fatto precedente", "anticipare sempre il finale", "elencare i personaggi", "spiegare una regola grammaticale", "L'analessi riporta il racconto a un momento anteriore."]
      ]}
    ]},
    2: { goal: "Analizzare testi poetici e narrativi e produrre testi coerenti, coesi e adeguati allo scopo.", topics: [
      { t: "Poesia e figure retoriche", q: [
        ["In un sonetto tradizionale, quanti versi ci sono?", "Quattordici", "Otto", "Dieci", "Sedici", "Il sonetto è composto da due quartine e due terzine."],
        ["L'allitterazione consiste nella:", "ripetizione di suoni simili", "ripetizione di un concetto con parole opposte", "assenza di rime", "divisione in strofe uguali", "La ricorrenza di suoni crea effetti fonici."],
        ["«Il vento sussurra» è un esempio di:", "personificazione", "iperbole numerica", "metonimia", "anafora", "Al vento è attribuita un'azione umana."],
        ["L'enjambement si verifica quando:", "la frase continua oltre la fine del verso", "due versi hanno la stessa rima", "un testo è privo di strofe", "un personaggio racconta un sogno", "La sintassi non coincide con la fine del verso."],
        ["La rima ABBA è detta:", "incrociata", "alternata", "baciata", "libera", "Il primo verso rima con il quarto e il secondo con il terzo."]
      ]},
      { t: "Generi e scrittura", q: [
        ["Un testo argomentativo efficace presenta:", "tesi, argomenti e conclusione", "solo una lista di date", "dialoghi senza un tema", "frasi senza legami", "La tesi viene sostenuta da ragioni pertinenti."],
        ["Quale fonte è più adatta a verificare una citazione letteraria?", "Un'edizione critica o una fonte bibliografica affidabile", "Un'immagine senza autore", "Un commento anonimo", "Un titolo ricordato a memoria", "La verifica richiede una fonte rintracciabile."],
        ["Quale connettivo introduce un'opposizione?", "Benché", "Inoltre", "Pertanto", "Infatti", "«Benché» introduce una concessione in contrasto con la reggente."],
        ["Una parafrasi corretta:", "riformula il contenuto senza cambiarne il senso", "copia ogni parola del testo", "aggiunge una nuova tesi", "elimina tutti i nessi logici", "Parafrasare significa rendere il testo più esplicito mantenendone il significato."],
        ["In una relazione scolastica, una citazione va:", "segnalata e attribuita alla fonte", "presentata come idea propria", "modificata senza avviso", "separata dal testo senza riferimento", "Attribuire le fonti rende il lavoro trasparente."]
      ]}
    ]},
    3: { goal: "Inquadrare le origini della letteratura italiana e interpretare testi medievali e danteschi.", topics: [
      { t: "Origini e Stilnovo", q: [
        ["Quale lingua caratterizza molte prime testimonianze letterarie italiane?", "Il volgare", "Il latino classico soltanto", "Il greco antico", "Il francese moderno", "I volgari locali affiancano il latino negli usi letterari."],
        ["La Scuola siciliana è legata alla corte di:", "Federico II", "Lorenzo il Magnifico", "Carlo Magno", "Napoleone", "I poeti siciliani operarono nell'ambiente federiciano del XIII secolo."],
        ["Nel Dolce Stil Novo, la donna è spesso rappresentata come:", "figura che eleva spiritualmente", "personaggio esclusivamente comico", "guerriera priva di valore simbolico", "narratrice di cronache", "La donna stilnovista assume una funzione spirituale e salvifica."],
        ["Guido Guinizzelli è associato soprattutto a:", "Al cor gentil rempaira sempre amore", "Il Principe", "Orlando furioso", "La Gerusalemme liberata", "Il componimento è un riferimento centrale dello Stilnovo."],
        ["La poesia comico-realistica medievale tende a:", "usare registro quotidiano e tono parodico", "imitare solo il linguaggio giuridico", "evitare ogni scena concreta", "descrivere esclusivamente la natura", "Il registro basso contrasta con temi e stili elevati."]
      ]},
      { t: "Dante e la lirica", q: [
        ["La Vita nuova alterna:", "prosa narrativa e componimenti poetici", "solo dialoghi teatrali", "cronache latine e carte geografiche", "lettere commerciali", "Il prosimetro intreccia racconto e liriche."],
        ["La Commedia è organizzata in:", "tre cantiche", "due atti", "quattro libri senza sezioni", "dodici canti", "Inferno, Purgatorio e Paradiso sono le tre cantiche."],
        ["La terzina dantesca usa tipicamente rime:", "incatenate", "baciate soltanto", "alternate in ogni quartina", "senza schema", "La catena ABA BCB CDC collega le terzine."],
        ["Petrarca raccolse molte liriche nel:", "Canzoniere", "Decameron", "Canzoniere di Dante", "Milione", "Il titolo d'autore è Rerum vulgarium fragmenta, noto come Canzoniere."],
        ["La prospettiva del Canzoniere è spesso centrata su:", "conflitto interiore e memoria dell'io", "cronaca impersonale di una guerra", "istruzioni per costruire un ponte", "dialogo esclusivamente scientifico", "La lirica petrarchesca indaga desiderio, tempo e coscienza."]
      ]}
    ]},
    4: { goal: "Leggere la letteratura tra Umanesimo, Rinascimento e Seicento collegando forme e contesti.", topics: [
      { t: "Umanesimo e Rinascimento", q: [
        ["L'Umanesimo valorizza lo studio:", "dei testi e delle culture classiche", "della sola tecnologia industriale", "esclusivamente delle saghe nordiche", "delle statistiche elettorali", "La riscoperta filologica dei classici è un tratto umanistico."],
        ["L'Orlando furioso è un poema di:", "Ludovico Ariosto", "Torquato Tasso", "Niccolò Machiavelli", "Giovanni Boccaccio", "Ariosto rielabora la materia cavalleresca nel poema."],
        ["Nel Principe Machiavelli analizza soprattutto:", "l'esercizio del potere e le sue condizioni", "le regole della metrica latina", "la struttura della cellula", "le origini del teatro greco", "Il trattato indaga la politica con approccio realistico."],
        ["La prospettiva lineare in pittura organizza lo spazio mediante:", "linee convergenti verso un punto di fuga", "cerchi concentrici casuali", "solo campiture senza profondità", "una scala musicale", "Il punto di fuga costruisce la profondità apparente."],
        ["Il petrarchismo rinascimentale riprende soprattutto:", "forme e lessico della lirica di Petrarca", "il verso libero novecentesco", "la commedia latina arcaica", "il romanzo poliziesco", "Il modello petrarchesco influenza temi e stile lirico."]
      ]},
      { t: "Seicento e nuovi saperi", q: [
        ["Il Barocco ricerca spesso:", "meraviglia, movimento e artificio", "semplicità documentaria assoluta", "rifiuto di ogni metafora", "un unico genere letterario", "La poetica barocca valorizza sorpresa e ingegno."],
        ["La Gerusalemme liberata è opera di:", "Torquato Tasso", "Ludovico Ariosto", "Ugo Foscolo", "Alessandro Manzoni", "Tasso compose il poema epico sulla prima crociata."],
        ["La prosa scientifica di Galileo privilegia:", "osservazione, argomentazione e chiarezza", "solo profezie simboliche", "la rima come prova sperimentale", "l'anonimato delle fonti", "Il metodo galileiano lega esperimento e ragionamento."],
        ["Un'accademia seicentesca era spesso:", "un luogo di confronto e ricerca culturale", "un tribunale militare", "una forma metrica", "un tipo di carta geografica", "Le accademie favorivano studi e scambi intellettuali."],
        ["Nel confronto tra modelli letterari è utile considerare:", "genere, pubblico e contesto storico", "solo il numero di lettere del titolo", "un giudizio senza esempi", "la biografia di un lettore qualsiasi", "Interpretare richiede testo e contesto."]
      ]}
    ]},
    5: { goal: "Interpretare trasformazioni letterarie dall'Illuminismo al Novecento e argomentare letture autonome.", topics: [
      { t: "Illuminismo, Neoclassicismo e Ottocento", q: [
        ["Un ideale centrale dell'Illuminismo è:", "l'uso critico della ragione", "il rifiuto di ogni istruzione", "la segretezza dei dati sperimentali", "la spiegazione magica di ogni fenomeno", "Gli illuministi promuovono ragione e circolazione del sapere."],
        ["I Promessi sposi è un romanzo di:", "Alessandro Manzoni", "Giacomo Leopardi", "Giovanni Verga", "Italo Svevo", "Manzoni è l'autore del romanzo storico."],
        ["La poetica romantica valorizza spesso:", "sentimento, storia e individualità", "solo regole classiche immutabili", "la neutralità del manuale tecnico", "l'eliminazione del paesaggio", "Il Romanticismo ridefinisce soggetto, storia e immaginazione."],
        ["Il pessimismo cosmico leopardiano considera:", "la sofferenza come condizione estesa alla natura", "la felicità garantita dal progresso", "la natura sempre benevola", "il conflitto soltanto politico", "La riflessione leopardiana si amplia dalla storia alla condizione umana."],
        ["Il Verismo mira a:", "rappresentare ambienti e rapporti sociali con impersonalità", "inserire sempre elementi fantastici", "scrivere solo in versi", "evitare i conflitti sociali", "La poetica verista sperimenta l'impersonalità narrativa."]
      ]},
      { t: "Novecento e interpretazione", q: [
        ["La poetica simbolista suggerisce significati attraverso:", "immagini, analogie e musicalità", "dimostrazioni geometriche", "cronologie amministrative", "elenco di definizioni", "Il simbolismo affida alle immagini una rete di significati."],
        ["La coscienza di Zeno è un romanzo di:", "Italo Svevo", "Luigi Pirandello", "Giovanni Pascoli", "Gabriele D'Annunzio", "Svevo costruisce il romanzo intorno alla voce di Zeno."],
        ["In Pirandello, il contrasto tra maschera e identità mette in discussione:", "l'idea di un io stabile e univoco", "le leggi della termodinamica", "la geografia dei continenti", "la struttura di una frase passiva", "La crisi dell'identità è un tema ricorrente."],
        ["Una lettura critica sostiene un'interpretazione con:", "passi del testo e ragioni esplicite", "solo il gusto personale", "un riassunto senza prove", "una citazione non verificata", "L'analisi testuale argomenta usando evidenze."],
        ["Per confrontare due testi è utile:", "individuare somiglianze, differenze e contesti", "cambiare autore a uno dei due", "ignorare forma e lessico", "leggere solo i titoli", "Il confronto considera più livelli e il loro contesto."]
      ]}
    ]}
  },
  Inglese: {
    1: { goal: "Comprendere e produrre messaggi semplici; consolidare lessico, strutture di base e strategie di lettura.", topics: [
      { t: "Grammar in context", q: [
        ["Choose the correct form: «She ___ to school every day.»", "goes", "go", "going", "is go", "With he/she/it, the present simple usually takes -s."],
        ["Complete: «There ___ two books on the desk.»", "are", "is", "am", "be", "The plural noun «books» takes «there are»."],
        ["Which sentence is in the present continuous?", "They are studying now", "They study every Monday", "They studied yesterday", "They will study tomorrow", "Be + verb-ing describes an action in progress."],
        ["Choose the correct article: «___ apple»", "an", "a", "the", "no article in every context", "«An» precedes a vowel sound."],
        ["What is the opposite of «early»?", "late", "soon", "quick", "first", "«Late» is the usual opposite of «early»."]
      ]},
      { t: "Reading and communication", q: [
        ["In a message, «Could you help me?» is mainly:", "a polite request", "a past-tense statement", "a direction", "a warning sign", "The modal «could» softens a request."],
        ["Which expression gives a simple opinion?", "I think that…", "Turn left at…", "Once upon a time…", "How much does it weigh?", "«I think that» introduces a viewpoint."],
        ["A dictionary entry for «book» will normally show:", "meaning and pronunciation", "the writer's private diary", "only a map", "the complete story", "Dictionaries provide information about words."],
        ["To find the main idea of a short text, first:", "identify its topic and repeated key points", "translate every comma separately", "ignore the title", "read only the last word", "Skimming helps locate the central message."],
        ["«I am from Rome» answers the question:", "Where are you from?", "How old are you?", "What time is it?", "Whose bag is this?", "The question asks about a person's origin."]
      ]}
    ]},
    2: { goal: "Comprendere testi brevi, narrare esperienze e interagire in situazioni familiari con lessico più ampio.", topics: [
      { t: "Past and future", q: [
        ["Choose the correct past form: «Yesterday we ___ a film.»", "watched", "watch", "watches", "watching", "The time marker «yesterday» calls for the past simple."],
        ["Complete: «I have lived here ___ 2022.»", "since", "for", "during", "while", "«Since» introduces the starting point."],
        ["Choose the correct comparative: «This puzzle is ___ than that one.»", "easier", "more easy", "easiest", "easyer", "Short adjectives ending in consonant + y change y to i + -er."],
        ["Complete: «If it rains, we ___ at home.»", "will stay", "stayed", "would stayed", "are stay", "The first conditional uses present simple + will."],
        ["Which is a future arrangement?", "I'm meeting Luca at six", "I met Luca yesterday", "I meet Luca every week", "I had met Luca", "Present continuous can describe a planned arrangement."]
      ]},
      { t: "Stories and culture", q: [
        ["A biography is a text about:", "a person's life", "the rules of a game only", "a fictional map", "a weather forecast", "A biography recounts someone's life."],
        ["In a narrative, «afterwards» signals:", "a later event", "a contradiction", "a reason", "a comparison", "It is a sequence marker."],
        ["Choose the correct reported idea: Tom said, «I am tired.»", "Tom said that he was tired", "Tom said that I am tired", "Tom says tired", "Tom said he will tired", "In reported speech the pronoun and tense usually shift."],
        ["«Although it was cold, we went out» expresses:", "concession", "purpose", "place", "quantity", "«Although» introduces a contrast."],
        ["A reliable cultural text should be read with attention to:", "author, context and evidence", "the colour of the page only", "a single unfamiliar word", "the font size alone", "Context and source help interpretation."]
      ]}
    ]},
    3: { goal: "Raggiungere un'interazione autonoma, comprendere testi più articolati e collegare lingua e cultura.", topics: [
      { t: "Language and argument", q: [
        ["Choose the correct passive form: «The results ___ yesterday.»", "were published", "published", "are publish", "was publish", "Past simple passive is was/were + past participle."],
        ["Which linker introduces a consequence?", "Therefore", "Nevertheless", "Although", "Meanwhile", "«Therefore» introduces a result."],
        ["Complete: «She has worked here ___ three years.»", "for", "since", "by", "during", "«For» is followed by a duration."],
        ["A balanced argument should:", "consider evidence and relevant counterarguments", "repeat the claim without support", "hide its sources", "replace facts with insults", "Argumentation weighs reasons and evidence."],
        ["«Despite the delay, the team finished» means:", "the team finished even though there was a delay", "the delay finished the team", "there was no delay", "the team did not finish", "«Despite» introduces a concessive circumstance."]
      ]},
      { t: "Literature and cultural context", q: [
        ["Shakespeare's Hamlet is a:", "tragedy", "scientific report", "travel guide", "sonnet sequence only", "Hamlet is a tragedy centred on the Danish prince."],
        ["A sonnet traditionally has:", "fourteen lines", "fourteen chapters", "twelve acts", "six couplets only", "The standard sonnet contains fourteen lines."],
        ["The Renaissance is associated with renewed interest in:", "classical learning and human experience", "industrial mass production", "digital networks", "the space race", "Renaissance humanism engaged with classical texts and human agency."],
        ["When analysing a literary character, consider:", "actions, language and relationships", "only the author's nationality", "the number of pages", "the cover colour", "Character interpretation draws on textual evidence."],
        ["A metaphor transfers meaning by:", "presenting one thing in terms of another", "listing events by date", "quoting a dictionary", "repeating a question", "A metaphor creates an implied comparison."]
      ]}
    ]},
    4: { goal: "Comprendere argomenti astratti e culturali, sostenere opinioni e interpretare testi letterari.", topics: [
      { t: "Complex grammar and expression", q: [
        ["Choose the correct third conditional: «If we ___ earlier, we would have caught the train.»", "had left", "left", "would leave", "have left", "The third conditional uses if + past perfect."],
        ["Which phrase is the most formal?", "I would be grateful if you could reply", "Gimme an answer", "What's up with that?", "Tell me now!", "The first phrase is a polite formal request."],
        ["Complete: «The report, ___ was published in May, is available online.»", "which", "who", "where", "whose", "«Which» refers to the report."],
        ["«Unless» means:", "if not", "because", "as soon as", "in addition", "«Unless» introduces a negative condition."],
        ["A paraphrase should:", "preserve the original meaning in new wording", "copy the wording without attribution", "reverse the conclusion", "remove the evidence", "Paraphrase keeps meaning while changing expression."]
      ]},
      { t: "Literature and society", q: [
        ["The Industrial Revolution profoundly changed:", "work, cities and social relations", "the structure of the solar system", "the English alphabet", "the number of Shakespeare's plays", "Industrialisation transformed economy and society."],
        ["Romantic writers often emphasised:", "imagination, emotion and nature", "only mathematical proofs", "administrative regulations", "commercial accounting", "These are common Romantic concerns."],
        ["A narrator's point of view affects:", "which information the reader receives", "the historical date of publication", "the spelling system", "the number of chapters automatically", "Narrative perspective shapes access to events."],
        ["In a literary text, an unreliable narrator:", "may present a partial or misleading account", "always knows every character's thoughts", "is the book's editor", "cannot use first person", "Reliability concerns how far the account can be trusted."],
        ["A historical context helps readers:", "interpret references and values in the text", "replace close reading", "prove every character is real", "avoid examining language", "Context complements rather than replaces textual analysis."]
      ]}
    ]},
    5: { goal: "Comprendere testi complessi, argomentare con precisione e leggere la cultura anglofona in prospettiva storica.", topics: [
      { t: "Advanced communication", q: [
        ["Which sentence correctly uses inversion after «Not only»?", "Not only did she explain the idea, but she also tested it", "Not only she explained the idea, but tested", "Not only did she explained the idea", "Not only she did explain idea", "Negative-fronted «Not only» uses auxiliary-subject inversion."],
        ["A cautious academic claim is:", "The evidence suggests that…", "This is always true, no matter what", "Everyone knows it", "There is no need to check", "Cautious language reflects the limits of evidence."],
        ["Choose the correct relative clause: «The scientist ___ work we read…»", "whose", "which", "where", "whom", "«Whose» marks possession."],
        ["A credible source is best assessed by checking:", "authorship, evidence, date and purpose", "whether the title sounds exciting", "how many exclamation marks it uses", "the colour of its logo", "Source evaluation uses verifiable criteria."],
        ["In a synthesis, the writer should:", "connect and compare ideas from several sources", "copy whole paragraphs together", "omit disagreements", "avoid identifying sources", "Synthesis relates material across sources."]
      ]},
      { t: "Modern literature and interpretation", q: [
        ["Modernist literature often experiments with:", "form, time and stream of consciousness", "only fixed medieval chronicles", "laboratory calibration tables", "a single mandatory narrator", "Modernism challenged inherited narrative forms."],
        ["A dramatic monologue typically presents:", "one speaker revealing character to a listener", "a list of stage directions only", "a conversation among a chorus", "a newspaper headline", "The speaker's voice reveals more than intended."],
        ["When two translations differ, a useful first step is to:", "compare word choice, tone and context with the original", "assume one is automatically wrong", "count letters only", "ignore the source text", "Translation choices affect register and meaning."],
        ["An intertextual reference is:", "an echo or allusion to another text", "a footnote about font size", "a change of narrator", "a grammatical tense", "Intertextuality links works through recognisable references."],
        ["A strong literary interpretation is:", "arguable and supported by details in the text", "a plot summary only", "a claim with no evidence", "a statement about the cover", "Interpretation requires reasons and textual evidence."]
      ]}
    ]}
  },
  "Storia e geografia": {
    1: { goal: "Orientarsi nel tempo e nello spazio; interpretare fonti, carte e trasformazioni delle prime civiltà.", topics: [
      { t: "Fonti e civiltà antiche", q: [
        ["Una fonte primaria è:", "una testimonianza prodotta nel periodo studiato", "un manuale scritto secoli dopo", "un riassunto senza riferimenti", "una previsione futura", "La fonte è coeva o direttamente collegata all'evento."],
        ["Perché la scrittura favorì le prime amministrazioni?", "Permise di registrare beni, scambi e decisioni", "Eliminò ogni forma di memoria", "Rese inutili le città", "Impedì il commercio", "La registrazione scritta supportò contabilità e governo."],
        ["Le prime civiltà mesopotamiche si svilupparono tra:", "Tigri ed Eufrate", "Nilo e Congo", "Reno e Danubio", "Indo e Gange soltanto", "La Mesopotamia si colloca tra Tigri ed Eufrate."],
        ["Una linea del tempo serve a:", "ordinare eventi e confrontarne la durata", "misurare la pioggia", "indicare la densità della popolazione", "calcolare la latitudine", "La cronologia rappresenta successioni temporali."],
        ["Una fonte va interpretata considerando:", "autore, scopo, contesto e destinatario", "solo il colore dell'inchiostro", "la sua lunghezza soltanto", "un commento anonimo", "Le condizioni di produzione orientano la lettura."]
      ]},
      { t: "Carte e paesaggi", q: [
        ["La scala 1:100 000 significa che 1 cm sulla carta rappresenta:", "1 km sul terreno", "100 km", "100 m", "10 km", "100 000 cm equivalgono a 1 km."],
        ["La latitudine misura la distanza angolare:", "dall'Equatore verso nord o sud", "dal meridiano di Greenwich soltanto", "dal livello del mare", "tra due montagne", "La latitudine si misura rispetto all'Equatore."],
        ["Un delta fluviale si forma soprattutto:", "dove il fiume deposita sedimenti alla foce", "alla sorgente di ogni ghiacciaio", "sulla cima di un vulcano", "in una faglia continentale", "La deposizione alla foce può costruire un delta."],
        ["Una carta tematica rappresenta:", "un fenomeno selezionato, come densità o clima", "tutti i dettagli del terreno con uguale precisione", "solo i confini storici", "un racconto orale", "La carta tematica visualizza un tema."],
        ["La posizione mediterranea favorì nel mondo antico:", "contatti e scambi tra diverse sponde", "l'isolamento assoluto delle civiltà", "l'assenza di rotte marittime", "il clima polare", "Il Mediterraneo fu un importante spazio di connessione."]
      ]}
    ]},
    2: { goal: "Confrontare mondo greco e romano e leggere l'intreccio fra ambiente, popolazioni e organizzazione politica.", topics: [
      { t: "Grecia e Roma", q: [
        ["Nell'Atene classica, la democrazia diretta coinvolgeva:", "i cittadini maschi liberi, non tutta la popolazione", "tutti gli abitanti senza distinzioni", "solo gli schiavi", "i governatori di ogni provincia", "La cittadinanza antica escludeva donne, schiavi e stranieri."],
        ["La repubblica romana era inizialmente guidata da:", "magistrature annuali e Senato", "un imperatore ereditario", "un'assemblea di tutte le province", "un sacerdote eletto a vita", "La repubblica distribuiva funzioni tra magistrature e Senato."],
        ["La cittadinanza romana si estese progressivamente fino alla:", "Constitutio Antoniniana del 212 d.C.", "pace di Westfalia", "battaglia di Waterloo", "rivoluzione industriale", "Caracalla concesse la cittadinanza a quasi tutti i liberi dell'impero."],
        ["Le guerre puniche opposero Roma a:", "Cartagine", "Sparta", "Persia", "Egizi", "Le tre guerre puniche furono combattute contro Cartagine."],
        ["Il principato di Augusto mantenne:", "forme repubblicane insieme al potere personale", "il governo diretto dei comizi su ogni provincia", "una monarchia elettiva moderna", "l'abolizione dell'esercito", "Augusto conservò istituzioni repubblicane, concentrando l'autorità."]
      ]},
      { t: "Geografia umana e territorio", q: [
        ["La densità di popolazione si calcola come:", "abitanti diviso superficie", "superficie divisa altitudine", "nascite meno migrazioni", "popolazione moltiplicata per distanza", "È il rapporto tra residenti e area."],
        ["La crescita urbana può produrre:", "espansione dei servizi e consumo di suolo", "la scomparsa automatica delle reti di trasporto", "l'arresto di ogni migrazione", "un clima polare", "Urbanizzazione e uso del suolo sono collegati."],
        ["Una piramide delle età rappresenta:", "la struttura della popolazione per età e sesso", "le fasce altimetriche", "la rete stradale", "la produzione agricola", "Il grafico descrive la composizione demografica."],
        ["Un flusso migratorio è:", "uno spostamento di persone tra luoghi", "un corso d'acqua sotterraneo", "un cambiamento di latitudine", "un tipo di carta", "La migrazione comporta un trasferimento geografico."],
        ["Per confrontare il clima di due località è utile osservare:", "serie pluriennali di temperatura e precipitazioni", "una singola giornata", "il solo nome della regione", "la distanza dalla capitale soltanto", "Il clima si descrive con condizioni medie su periodi lunghi."]
      ]}
    ]}
  },
  Storia: {
    3: { goal: "Interpretare società e poteri dall'età medievale alla prima età moderna attraverso fonti e cronologie.", topics: [
      { t: "Medioevo e istituzioni", q: [
        ["Il sistema feudale si basava anche su:", "rapporti personali di fedeltà e concessione di benefici", "suffragio universale", "contratti di lavoro industriali", "governi parlamentari moderni", "Il legame vassallatico intrecciava fedeltà e beneficio."],
        ["La rinascita urbana medievale fu favorita da:", "crescita degli scambi e delle attività artigiane", "scomparsa dei mercati", "isolamento delle città", "abolizione delle fiere", "L'espansione economica sostenne città e commerci."],
        ["La Magna Carta del 1215 limitò:", "alcuni poteri del re inglese", "il commercio nel Mediterraneo", "la stampa a caratteri mobili", "l'autorità dei comuni italiani", "Il documento impose vincoli al sovrano nei confronti dei baroni."],
        ["L'Umanesimo valorizzò la filologia per:", "studiare criticamente i testi antichi", "sostituire ogni fonte con leggende", "misurare il moto dei pianeti", "creare le prime costituzioni", "La filologia confronta e interpreta i testi."],
        ["La stampa a caratteri mobili contribuì a:", "diffondere più rapidamente libri e idee", "rendere inutili le biblioteche", "impedire la circolazione di testi", "eliminare tutte le lingue volgari", "La stampa ampliò la riproduzione e circolazione dei testi."]
      ]},
      { t: "Stati, Riforma e poteri", q: [
        ["La Riforma protestante ebbe inizio nel XVI secolo con:", "le critiche di Lutero alle pratiche ecclesiastiche", "l'unità politica italiana", "la rivoluzione francese", "la pace di Versailles", "Le tesi di Lutero del 1517 avviarono la Riforma."],
        ["La pace di Augusta del 1555 riconobbe nell'Impero:", "una pluralità confessionale regolata dai principi", "la libertà religiosa universale moderna", "la fine di tutte le monarchie", "l'unificazione dell'Europa", "La formula cuius regio, eius religio assegnava ai principi la scelta confessionale."],
        ["La rivoluzione scientifica modificò il rapporto con la natura attraverso:", "osservazione, esperimento e matematizzazione", "il solo richiamo all'autorità antica", "il rifiuto delle misure", "la sostituzione delle prove con le profezie", "Nuove pratiche di indagine affiancarono l'autorità tradizionale."],
        ["La pace di Westfalia del 1648 concluse principalmente:", "la Guerra dei Trent'anni", "la guerra dei cent'anni", "la guerra fredda", "le guerre puniche", "I trattati di Westfalia chiusero la Guerra dei Trent'anni."],
        ["Per usare una fonte politica è importante:", "distinguere ciò che afferma dai fatti che prova", "considerarla neutrale per definizione", "ignorare autore e destinatario", "leggere solo il titolo", "Una fonte testimonia una prospettiva e va contestualizzata."]
      ]}
    ]},
    4: { goal: "Comprendere rivoluzioni politiche e industriali e i processi di formazione degli Stati nazionali.", topics: [
      { t: "Illuminismo e rivoluzioni", q: [
        ["La Dichiarazione d'indipendenza americana è del:", "1776", "1648", "1815", "1914", "Il Congresso continentale la approvò nel 1776."],
        ["La presa della Bastiglia avvenne nel:", "1789", "1492", "1848", "1870", "Il 14 luglio 1789 è un simbolo della rivoluzione francese."],
        ["La separazione dei poteri è associata nel pensiero moderno a:", "Montesquieu", "Petrarca", "Copernico", "Bismarck", "Montesquieu teorizzò la distinzione dei poteri."],
        ["La rivoluzione industriale iniziò in modo pionieristico:", "in Gran Bretagna", "nell'Impero azteco", "in Grecia antica", "in Antartide", "La Gran Bretagna fu il primo centro di industrializzazione."],
        ["Il Congresso di Vienna del 1814-15 mirò a:", "ridisegnare l'ordine europeo dopo Napoleone", "creare l'ONU", "abolire ogni monarchia", "unificare la Germania nel 1871", "Le potenze restaurarono equilibri dopo le guerre napoleoniche."]
      ]},
      { t: "Ottocento e società", q: [
        ["Il Risorgimento italiano portò alla proclamazione del Regno d'Italia nel:", "1861", "1848", "1870", "1918", "Il Regno d'Italia fu proclamato nel 1861."],
        ["La Comune di Parigi si colloca nel:", "1871", "1789", "1815", "1914", "La Comune nacque dopo la guerra franco-prussiana."],
        ["Il suffragio universale maschile fu esteso in Italia nel 1912, ma il voto era:", "riservato agli uomini secondo requisiti allora previsti", "già pienamente universale per tutti", "riservato solo ai senatori", "abolito fino al 1948", "La legge Giolitti estese il voto maschile con condizioni per i più giovani."],
        ["Il nazionalismo ottocentesco contribuì a:", "movimenti di unificazione e competizione tra Stati", "eliminare ogni identità politica", "creare le Nazioni Unite", "abolire gli eserciti europei", "Nazionalismi e unificazioni trasformarono la mappa politica."],
        ["Una serie statistica storica va confrontata considerando:", "cambiamenti di definizioni e metodi di rilevazione", "solo il colore della tabella", "che i dati siano sempre identici", "l'assenza di contesto", "Categorie e metodi possono cambiare nel tempo."]
      ]}
    ]},
    5: { goal: "Analizzare il Novecento e il mondo contemporaneo con fonti, prospettive multiple e consapevolezza civica.", topics: [
      { t: "Guerre mondiali e totalitarismi", q: [
        ["La Prima guerra mondiale iniziò nel:", "1914", "1905", "1918", "1939", "La guerra europea iniziò nell'estate del 1914."],
        ["La Società delle Nazioni nacque dopo:", "la Prima guerra mondiale", "la guerra dei Trent'anni", "la caduta di Roma", "la guerra fredda", "Fu istituita nel quadro dei trattati del dopoguerra."],
        ["Le leggi razziali fasciste in Italia furono promulgate nel:", "1938", "1922", "1943", "1948", "Le leggi antiebraiche furono introdotte nel 1938."],
        ["La Shoah fu:", "il genocidio degli ebrei d'Europa perpetrato dai nazisti e collaboratori", "una crisi economica", "un trattato di pace", "una migrazione volontaria", "La Shoah è il genocidio degli ebrei europei durante il nazismo."],
        ["Una dittatura totalitaria tende a:", "controllare istituzioni e mobilitare la società", "garantire pluralismo e alternanza", "separare completamente politica e propaganda", "abolire ogni apparato coercitivo", "Il totalitarismo mira a penetrare istituzioni e vita sociale."]
      ]},
      { t: "Dopoguerra e contemporaneità", q: [
        ["La Costituzione della Repubblica italiana entrò in vigore il:", "1º gennaio 1948", "2 giugno 1946", "25 aprile 1945", "18 aprile 1948", "La Costituzione è in vigore dal 1º gennaio 1948."],
        ["La Guerra fredda fu soprattutto:", "una rivalità geopolitica tra blocchi guidati da USA e URSS", "una guerra combattuta solo nell'Artico", "un conflitto tra Roma e Cartagine", "una guerra senza competizione ideologica", "La competizione fu globale e ideologica, pur evitando lo scontro diretto tra superpotenze."],
        ["La decolonizzazione del secondo dopoguerra portò a:", "indipendenze di numerosi territori in Asia e Africa", "nuove colonie europee in America", "la scomparsa di ogni Stato", "l'abolizione delle organizzazioni internazionali", "Molti paesi conquistarono l'indipendenza dopo il 1945."],
        ["L'Unione europea si è sviluppata attraverso:", "trattati e istituzioni condivise tra Stati membri", "una sola lingua obbligatoria", "l'annessione di tutti gli Stati europei", "un governo mondiale", "L'integrazione europea è un processo fondato su trattati."],
        ["Confrontare testimonianze sulla stessa vicenda aiuta a:", "ricostruire prospettive e verificare convergenze", "cancellare le divergenze", "scegliere sempre la fonte più recente", "evitare il controllo dei fatti", "Il confronto critico distingue posizioni ed evidenze."]
      ]}
    ]}
  },
  Filosofia: {
    3: { goal: "Ricostruire domande e argomenti della filosofia antica e valutare criticamente le risposte.", topics: [
      { t: "Origini e presocratici", q: [
        ["La domanda sull'archè riguarda:", "il principio originario delle cose", "la forma del sonetto", "la legge elettorale", "la velocità della luce", "I presocratici cercarono un principio esplicativo della realtà."],
        ["Per Talete l'archè è:", "l'acqua", "il fuoco", "il numero", "l'aria", "Aristotele riferisce la tesi dell'acqua come principio."],
        ["Eraclito insiste sul tema del:", "divenire", "mondo immobile senza differenze", "rifiuto del logos", "contratto sociale", "Il mutamento è centrale nel pensiero eracliteo."],
        ["Per Parmenide, la via della verità sostiene che:", "l'essere è e il non-essere non è", "tutto nasce dal nulla", "ogni opinione è vera", "il mutamento è l'unica realtà", "La sua argomentazione distingue verità e opinione."],
        ["Un argomento filosofico si valuta considerando:", "premesse, passaggi e conclusione", "solo l'autorità di chi parla", "la lunghezza del testo", "la popolarità della tesi", "La coerenza inferenziale è essenziale."]
      ]},
      { t: "Socrate, Platone e Aristotele", q: [
        ["La maieutica socratica mira a:", "far emergere e verificare le idee attraverso domande", "trasmettere formule senza discussione", "descrivere il moto dei pianeti", "dimostrare che nessuna definizione è utile", "Il dialogo socratico mette alla prova le convinzioni."],
        ["Nel mito della caverna, le ombre simboleggiano:", "una conoscenza limitata alle apparenze", "la conoscenza scientifica perfetta", "le leggi della geometria", "la democrazia ateniese", "Il mito distingue apparenza e conoscenza."],
        ["Per Aristotele, la virtù etica è collegata a:", "abitudine e giusto mezzo", "un impulso innato immutabile", "la sola ricchezza", "l'assenza di scelta", "La virtù si forma con l'abitudine e mira alla misura appropriata."],
        ["Il sillogismo aristotelico è:", "una forma di ragionamento deduttivo", "un genere poetico", "una carta geografica", "un esperimento chimico", "Dal rapporto tra premesse si ricava una conclusione."],
        ["Confrontare Platone e Aristotele richiede:", "considerare testi e differenze delle loro spiegazioni", "attribuire loro la stessa dottrina", "ignorare i concetti", "usare solo un aneddoto", "Il confronto filosofico ricostruisce tesi e argomenti."]
      ]}
    ]},
    4: { goal: "Collegare filosofia medievale e moderna ai problemi di conoscenza, metodo, natura e politica.", topics: [
      { t: "Filosofia medievale e umanesimo", q: [
        ["La Scolastica cercò spesso di:", "mettere in dialogo ragione filosofica e teologia", "sostituire ogni argomento con esperimenti", "negare l'esistenza delle università", "studiare solo la metrica", "Il confronto tra fede e ragione caratterizza molte discussioni scolastiche."],
        ["Per Agostino, il tempo è indagato anche come:", "esperienza della coscienza tra memoria, presente e attesa", "misura solo dei pianeti", "successione priva di ogni percezione", "forma grammaticale", "Le Confessioni riflettono sul tempo vissuto."],
        ["Tommaso d'Aquino considera la ragione:", "capace di argomentare su verità compatibili con la fede", "inutile in ogni indagine", "identica a una sensazione", "una forma di poesia", "La sua filosofia integra ragionamento aristotelico e teologia."],
        ["L'umanesimo rinascimentale favorì:", "studio dei classici e centralità dell'agire umano", "l'abbandono della filologia", "la chiusura di ogni biblioteca", "la negazione dell'educazione", "Gli umanisti rilanciarono i testi classici e la formazione."],
        ["Una tesi filosofica va attribuita:", "al contesto e all'autore, distinguendo interpretazione e citazione", "a chi la ripete più spesso", "a un autore senza controllare il testo", "a ogni epoca allo stesso modo", "La contestualizzazione evita anacronismi."]
      ]},
      { t: "Rivoluzione scientifica e razionalismo", q: [
        ["Per Cartesio, il dubbio metodico serve a:", "cercare una base certa per la conoscenza", "negare ogni possibilità di sapere", "sostituire la logica con l'abitudine", "dimostrare una tesi per autorità", "Il dubbio è uno strumento di ricerca della certezza."],
        ["«Cogito, ergo sum» indica:", "la certezza dell'esistenza del soggetto che pensa", "la prova che il mondo non esiste", "una formula matematica", "un principio politico", "Il pensiero attesta l'esistenza del soggetto pensante."],
        ["Per Spinoza, Dio o Natura indica:", "un'unica sostanza infinita", "due regni completamente separati", "un insieme di atomi casuali", "una convenzione politica", "Il monismo spinoziano identifica la sostanza con Dio o Natura."],
        ["Il metodo sperimentale moderno richiede:", "ipotesi, osservazione e confronto dei risultati", "risultati non replicabili", "l'assenza di misure", "la sola intuizione", "La verifica empirica confronta previsioni e dati."],
        ["Una correlazione tra due variabili dimostra automaticamente:", "che variano insieme, non necessariamente un nesso causale", "che una causa l'altra", "che i dati sono falsi", "che l'esperimento è impossibile", "La causalità richiede ulteriori argomenti e controlli."]
      ]}
    ]},
    5: { goal: "Confrontare correnti moderne e contemporanee e argomentare problemi di ragione, libertà e società.", topics: [
      { t: "Illuminismo, Kant e idealismo", q: [
        ["L'Illuminismo promuove:", "l'uso pubblico e critico della ragione", "l'obbedienza senza discussione", "il rifiuto dell'istruzione", "la superstizione come metodo", "La ragione critica è un ideale illuminista."],
        ["Per Kant, l'illuminismo è l'uscita:", "dallo stato di minorità attraverso l'uso della ragione", "dalla vita politica", "dalla matematica", "dalla conoscenza sensibile soltanto", "La definizione compare nel saggio «Che cos'è l'Illuminismo?»."],
        ["L'imperativo categorico valuta una massima chiedendo se:", "possa valere come legge universale", "produca sempre un vantaggio personale", "sia approvata dalla maggioranza", "eviti ogni responsabilità", "La moralità kantiana si fonda sull'universalizzabilità."],
        ["L'idealismo tedesco attribuisce rilievo:", "all'attività del soggetto e alla ragione nella costituzione dell'esperienza", "alla sola misurazione del peso", "al rifiuto di ogni storia", "alla casualità dei giudizi", "L'idealismo riflette sul ruolo del soggetto e dello spirito."],
        ["Per valutare una norma morale è utile distinguere:", "intenzione, principio e conseguenze", "solo la sua lunghezza", "il colore del testo", "l'opinione di un singolo", "La valutazione etica considera criteri diversi."]
      ]},
      { t: "Filosofia contemporanea e cittadinanza", q: [
        ["Il materialismo storico di Marx interpreta la storia considerando:", "rapporti di produzione e conflitti sociali", "solo le idee dei sovrani", "le orbite planetarie", "la grammatica delle lingue", "Marx analizza strutture economiche e rapporti sociali."],
        ["Nietzsche critica tra l'altro:", "i valori assunti come eterni senza esaminarne la genesi", "la necessità di ogni interpretazione", "la storia antica come disciplina", "l'uso delle metafore", "La genealogia interroga l'origine e la funzione dei valori."],
        ["Il falsificazionismo di Popper propone che una teoria scientifica:", "rischi di essere smentita da prove possibili", "sia vera se nessuno la critica", "non possa mai essere controllata", "dipenda dalla popolarità", "La falsificabilità espone la teoria a test severi."],
        ["Nel dibattito pubblico, un argomento valido dovrebbe:", "offrire ragioni controllabili e rispettare le persone", "confondere l'avversario con insulti", "nascondere i dati contrari", "sostituire prove con fama", "La discussione razionale richiede ragioni e confronto rispettoso."],
        ["Una fonte filosofica contemporanea si interpreta meglio:", "ricostruendo concetti e problema a cui risponde", "isolando una frase dal testo", "attribuendo ogni parola al lettore", "ignorando l'epoca", "L'interpretazione contestualizza il problema."]
      ]}
    ]}
  },
  Informatica: {
    1: { goal: "Rappresentare informazioni e descrivere algoritmi semplici con precisione e consapevolezza digitale.", topics: [
      { t: "Rappresentazione dell'informazione", q: [
        ["Un bit può assumere:", "due valori distinti", "dieci valori obbligatori", "solo lettere", "qualsiasi valore reale", "Il bit rappresenta una scelta binaria."],
        ["Il numero binario 101₂ vale in base dieci:", "5", "4", "6", "10", "1·4 + 0·2 + 1·1 = 5."],
        ["Quanti bit contiene un byte convenzionale?", "8", "4", "16", "1000", "Un byte è composto da otto bit."],
        ["In ASCII, un carattere viene rappresentato tramite:", "un codice numerico convenuto", "un'immagine casuale", "una posizione geografica", "un segnale analogico non codificato", "La codifica assegna valori numerici ai caratteri."],
        ["Un algoritmo è:", "una sequenza finita e ordinata di passi per un compito", "un programma sempre scritto in Python", "un componente hardware", "un archivio di immagini", "Un algoritmo descrive una procedura finita."]
      ]},
      { t: "Hardware e primi algoritmi", q: [
        ["La CPU esegue principalmente:", "istruzioni e operazioni sui dati", "la stampa della carta", "la connessione elettrica di casa", "la memorizzazione infinita", "Il processore interpreta ed esegue istruzioni."],
        ["La RAM è una memoria:", "volatile, usata durante l'esecuzione", "permanente anche senza alimentazione in ogni caso", "solo ottica", "dedicata esclusivamente ai suoni", "Il suo contenuto normalmente si perde senza alimentazione."],
        ["Un diagramma di flusso usa il rombo per rappresentare:", "una decisione o condizione", "l'inizio obbligatorio", "un dato salvato", "la fine di un file", "Il rombo indica un test con possibili diramazioni."],
        ["In una sequenza algoritmica, un'istruzione deve essere:", "sufficientemente chiara da poter essere eseguita", "ambigua per ogni lettore", "sempre scritta in linguaggio macchina", "priva di dati", "La precisione rende eseguibile la procedura."],
        ["Quale operazione è una scelta condizionale?", "Se la temperatura supera 30°, mostra un avviso", "Ripeti 5 volte lo stesso passo", "Somma sempre 1", "Stampa una frase senza verifiche", "La regola dipende dall'esito di una condizione."]
      ]}
    ]},
    2: { goal: "Progettare algoritmi con selezione e ripetizione e tradurli in programmi semplici e verificabili.", topics: [
      { t: "Algoritmi e pseudocodice", q: [
        ["Un ciclo «ripeti finché» termina quando:", "la condizione di arresto diventa vera", "la variabile non cambia mai", "il computer si spegne", "si legge una stringa", "La condizione controlla il termine del ciclo."],
        ["Per sommare i numeri da 1 a 4, un accumulatore parte normalmente da:", "0", "1", "4", "-1", "Lo zero è l'elemento neutro della somma."],
        ["Quale struttura è adatta a scegliere tra due casi?", "if / else", "un commento", "una stringa", "una dichiarazione di licenza", "La selezione instrada l'esecuzione in base a una condizione."],
        ["Qual è un test utile per una funzione che accetta numeri positivi?", "provare un valore minimo ammesso e uno fuori limite", "provare solo il caso medio", "non inserire mai dati", "cambiare la funzione durante il test", "I casi limite aiutano a trovare errori."],
        ["Una variabile è:", "un nome associato a un valore che può essere usato o aggiornato", "una porta di rete", "un errore di sintassi", "un file sempre immutabile", "Le variabili rappresentano dati manipolati da un programma."]
      ]},
      { t: "Programmazione iniziale", q: [
        ["In Python, `len([4, 8, 2])` restituisce:", "3", "14", "8", "un errore sempre", "La lista contiene tre elementi."],
        ["Quale espressione verifica che `x` sia almeno 10?", "x >= 10", "x => 10", "x =< 10", "x == > 10", "Gli operatori relazionali confrontano i valori."],
        ["Un errore di sintassi indica che:", "il codice non rispetta le regole del linguaggio", "il programma è sempre matematicamente sbagliato", "manca una scheda video", "un dato è necessariamente falso", "Il parser non riesce a interpretare la forma del codice."],
        ["Una funzione aiuta a:", "riutilizzare un blocco di istruzioni con uno scopo definito", "cancellare tutte le variabili", "rendere il codice sempre più lungo", "evitare i test", "Le funzioni organizzano e riusano comportamento."],
        ["La divisione intera di 17 per 5 ha quoziente:", "3", "3,4", "2", "5", "17 = 3·5 + 2."]
      ]}
    ]},
    3: { goal: "Scrivere programmi modulari e testabili, scegliere strutture dati e ragionare sulla correttezza.", topics: [
      { t: "Moduli, dati e funzioni", q: [
        ["Una funzione con parametri permette di:", "riusare la procedura con input diversi", "evitare ogni input", "garantire l'assenza di bug", "sostituire la memoria centrale", "I parametri rendono generalizzabile il comportamento."],
        ["L'indice del primo elemento di una lista Python è:", "0", "1", "-1 sempre", "la lunghezza", "Gli indici standard delle sequenze Python partono da zero."],
        ["Una lista è preferibile a una variabile singola quando:", "si vuole gestire una sequenza di valori", "c'è un solo valore senza relazioni", "si devono disegnare pixel", "si vuole cifrare una password", "Una lista raccoglie più elementi ordinati."],
        ["Un test unitario controlla:", "una funzione o componente isolato con input e risultato atteso", "la rete mondiale intera", "l'aspetto della tastiera", "la velocità del Wi-Fi", "Il test unitario verifica un'unità circoscritta."],
        ["La ricerca lineare in una lista non ordinata può richiedere nel caso peggiore:", "un controllo per ogni elemento", "un solo confronto sempre", "nessun confronto", "un confronto per ogni bit del disco", "Potrebbe essere necessario esaminare tutta la sequenza."]
      ]},
      { t: "Algoritmi e affidabilità", q: [
        ["La ricerca binaria richiede che i dati siano:", "ordinati", "duplicati", "in formato immagine", "memorizzati soltanto in RAM", "A ogni passo scarta metà dell'intervallo ordinato."],
        ["Un algoritmo che termina per ogni input ammesso possiede:", "una condizione di arresto raggiungibile", "un ciclo necessariamente infinito", "una variabile globale", "una rete locale", "La terminazione è una proprietà da progettare e verificare."],
        ["La complessità O(n) descrive un costo che cresce:", "proporzionalmente alla dimensione n, in ordine di grandezza", "come n elevato alla decima sempre", "indipendentemente dall'input", "solo quando n=0", "La notazione O descrive la crescita asintotica."],
        ["Separare input, elaborazione e output aiuta a:", "organizzare e testare meglio il programma", "eliminare la necessità di dati", "rendere ogni algoritmo ricorsivo", "nascondere gli errori", "La scomposizione chiarisce responsabilità e verifiche."],
        ["Una ricerca che restituisce «non trovato» dovrebbe:", "rappresentare esplicitamente l'assenza del risultato", "inventare una posizione", "modificare la lista senza avviso", "terminare il sistema operativo", "Il caso di insuccesso fa parte della specifica."]
      ]}
    ]},
    4: { goal: "Organizzare dati, comprendere reti e basi di dati e applicare pratiche essenziali di sicurezza.", topics: [
      { t: "Dati e basi di dati", q: [
        ["In una tabella relazionale, una chiave primaria:", "identifica univocamente ciascuna riga", "contiene sempre un'immagine", "è necessariamente un nome ripetuto", "ordina i record per colore", "La chiave primaria identifica il record."],
        ["Una chiave esterna serve a:", "collegare record tra tabelle", "cifrare automaticamente il disco", "misurare la velocità della CPU", "eliminare ogni duplicato per magia", "La foreign key rappresenta una relazione tra tabelle."],
        ["In SQL, `SELECT nome FROM Studenti`:", "richiede la colonna nome dalla tabella Studenti", "cancella la tabella", "crea un nuovo utente", "ordina per data in automatico", "SELECT interroga le colonne indicate."],
        ["La normalizzazione di una base di dati mira anche a:", "ridurre ridondanze e anomalie di aggiornamento", "duplicare ogni informazione", "rendere i dati senza schema", "aumentare sempre i file", "La normalizzazione organizza dipendenze e ridondanze."],
        ["Un backup verificabile dovrebbe essere:", "separato dall'originale e testato con un ripristino", "l'unica copia sullo stesso dispositivo", "senza data e senza controllo", "una password scritta sullo schermo", "La possibilità di ripristino va provata."]
      ]},
      { t: "Reti e sicurezza digitale", q: [
        ["Un indirizzo IP serve principalmente a:", "identificare un'interfaccia in una rete IP", "identificare il proprietario legale di un sito", "cifrare ogni file in automatico", "indicare la password Wi-Fi", "IP instrada i pacchetti verso interfacce di rete."],
        ["Il DNS traduce normalmente:", "nomi di dominio in informazioni di rete come indirizzi IP", "immagini in file audio", "password in chiavi pubbliche", "HTML in elettricità", "DNS consente di risolvere nomi di dominio."],
        ["HTTPS protegge la comunicazione usando:", "cifratura TLS e autenticazione del server", "una password condivisa in chiaro", "un antivirus sul router", "un indirizzo email", "TLS protegge confidenzialità e integrità del collegamento."],
        ["Una password robusta è più sicura se:", "è lunga, unica e conservata in modo appropriato", "è uguale per tutti i servizi", "contiene solo il nome dell'utente", "viene inviata a chiunque la chieda", "L'unicità riduce l'effetto di una compromissione."],
        ["Un messaggio che richiede credenziali tramite un link inatteso va:", "verificato da un canale ufficiale prima di agire", "aperto subito perché urgente", "inoltrato con la password inclusa", "considerato sicuro se ha un logo", "L'urgenza e l'aspetto non provano autenticità."]
      ]}
    ]},
    5: { goal: "Valutare algoritmi e sistemi, comprendere modelli di calcolo e discutere responsabilità dei dati e dell'IA.", topics: [
      { t: "Modelli computazionali e prestazioni", q: [
        ["Un algoritmo O(n²), rispetto a O(n log n), tende a:", "crescere più rapidamente per n grandi", "essere sempre più veloce", "avere costo costante", "non terminare mai", "La crescita quadratica supera n log n per input grandi."],
        ["Un automa finito è utile per modellare:", "processi con un numero finito di stati", "qualsiasi memoria infinita", "la temperatura senza misure", "un database senza dati", "Gli automi finiti rappresentano transizioni tra stati finiti."],
        ["La ricorsione è corretta se include:", "un caso base che arresta le chiamate", "solo una chiamata infinita", "una variabile casuale", "l'accesso a Internet", "Il caso base evita la ricorsione senza termine."],
        ["La compressione senza perdita consente di:", "ricostruire esattamente i dati originali", "eliminare sempre metà dei dati", "migliorare ogni immagine senza compromessi", "cifrare i dati", "Nel lossless la decodifica recupera l'originale."],
        ["Un sistema distribuito usa:", "più nodi che cooperano tramite comunicazione", "un solo registro cartaceo", "una CPU senza memoria", "un programma senza input", "I componenti distinti coordinano lavoro e dati."]
      ]},
      { t: "Dati, IA ed etica", q: [
        ["Un dataset sbilanciato può produrre:", "risultati meno affidabili per gruppi poco rappresentati", "assenza di qualunque errore", "privacy automaticamente garantita", "una prova di causalità", "La rappresentatività influisce su valutazioni e bias."],
        ["Un modello di IA generativa può:", "produrre risposte plausibili ma non verificate", "garantire che ogni frase sia vera", "sostituire la verifica delle fonti", "dimostrare un teorema per autorità", "La plausibilità dell'output non equivale a verità."],
        ["La minimizzazione dei dati significa:", "raccogliere solo i dati necessari allo scopo", "conservare tutto per sempre", "pubblicare dati personali", "duplicare ogni profilo", "È un principio di protezione dei dati."],
        ["Per valutare una decisione automatizzata è utile:", "capire dati, obiettivo, limiti e possibilità di contestazione", "fidarsi solo del nome del modello", "nascondere i criteri", "ignorare chi ne subisce gli effetti", "Trasparenza e responsabilità permettono una valutazione critica."],
        ["Un progetto informatico responsabile considera:", "accessibilità, sicurezza, privacy e impatto sociale", "solo la velocità di esecuzione", "la quantità di effetti grafici", "l'assenza di test", "La qualità include conseguenze per le persone."]
      ]}
    ]}
  },
  "Disegno e storia dell'arte": {
    1: { goal: "Osservare e rappresentare forme con strumenti geometrici e riconoscere linguaggi dell'arte antica.", topics: [
      { t: "Geometria e rappresentazione", q: [
        ["Un segmento è:", "la parte di retta compresa fra due punti", "una superficie curva", "un piano infinito", "una linea senza estremi", "Il segmento ha due estremi."],
        ["La bisettrice di un angolo lo divide in:", "due angoli congruenti", "tre angoli qualsiasi", "due rette parallele", "quattro triangoli", "La bisettrice divide l'angolo in parti uguali."],
        ["In una proiezione ortogonale, le proiettanti sono:", "perpendicolari al piano di proiezione", "sempre curve", "parallele alla linea d'orizzonte soltanto", "casuali", "L'ortogonalità caratterizza la proiezione."],
        ["Il disegno in scala 1:2 rappresenta l'oggetto:", "a metà della misura reale", "al doppio", "in scala naturale", "senza proporzioni", "Il fattore di scala è un mezzo."],
        ["Per costruire una figura accurata è utile:", "segnare le linee di costruzione prima dei contorni definitivi", "cancellare ogni riferimento", "stimare tutte le misure a caso", "usare solo il colore", "Le costruzioni geometriche rendono verificabili le forme."]
      ]},
      { t: "Arte preistorica e antica", q: [
        ["Le pitture rupestri del Paleolitico si trovano spesso:", "in grotte e ripari", "su schermi digitali", "in palazzi gotici", "su carta stampata", "Sono immagini realizzate su superfici rocciose."],
        ["La piramide egizia era principalmente:", "un monumento funerario regale", "un teatro per assemblee", "una basilica cristiana", "un acquedotto romano", "Le piramidi erano legate ai complessi funerari dei faraoni."],
        ["Il canone egizio tendeva a:", "organizzare le figure secondo proporzioni convenzionali", "riprodurre sempre un punto di vista fotografico", "usare la prospettiva aerea moderna", "eliminare ogni gerarchia", "Le immagini seguivano convenzioni figurative."],
        ["Il tempio greco era dedicato principalmente:", "al culto di una divinità", "alle gare di gladiatori", "al commercio marittimo soltanto", "alla sepoltura dei consoli", "Il tempio era la casa della divinità."],
        ["L'ordine dorico si riconosce spesso per:", "colonna senza base e capitello semplice", "colonna tortile gotica", "arco a sesto acuto", "cupola emisferica", "La colonna dorica ha fusto e capitello essenziali."]
      ]}
    ]},
    2: { goal: "Applicare la prospettiva e leggere architettura e immagini tra mondo romano e Medioevo.", topics: [
      { t: "Prospettiva e spazio", q: [
        ["Nella prospettiva centrale, le linee parallele alla profondità convergono:", "verso un punto di fuga", "verso quattro scale diverse", "sul bordo della carta", "in un cerchio", "La convergenza al punto di fuga costruisce la profondità."],
        ["La linea d'orizzonte corrisponde all'altezza:", "dell'occhio dell'osservatore", "del pavimento sempre", "della cornice superiore", "del punto più lontano sulla carta", "La linea d'orizzonte rappresenta il livello visivo."],
        ["Un arco a tutto sesto ha forma:", "semicircolare", "triangolare", "ellittica appuntita", "quadrata", "L'arco romano a tutto sesto è un semicerchio."],
        ["Nelle proiezioni ortogonali, pianta, prospetto e profilo mostrano:", "viste diverse dello stesso oggetto", "tre oggetti distinti", "solo la texture", "la stessa immagine deformata a caso", "Le viste descrivono piani differenti."],
        ["La sezione di un solido mostra:", "la forma ottenuta da un taglio ideale", "il suo colore originale", "la pianta della città", "la sua ombra soltanto", "La sezione rappresenta l'intersezione con un piano."]
      ]},
      { t: "Roma e Medioevo", q: [
        ["Il Pantheon romano è celebre per:", "la grande cupola con oculo centrale", "la navata gotica a sesto acuto", "i mosaici bizantini in oro soltanto", "la facciata in vetro", "La cupola e l'oculo sono elementi distintivi."],
        ["L'arco romano permetteva di:", "distribuire carichi e costruire aperture", "eliminare ogni spinta", "sostenere solo tessuti", "creare prospettive pittoriche", "L'arco convoglia i carichi verso i sostegni."],
        ["L'arte bizantina usa spesso il mosaico per:", "rivestire superfici e creare immagini luminose", "disegnare mappe topografiche", "produrre statue in bronzo", "costruire archi di legno", "Le tessere riflettono la luce nelle superfici musive."],
        ["L'arco a sesto acuto è caratteristico:", "dell'architettura gotica", "dell'ordine dorico", "delle piramidi", "dell'architettura industriale del Novecento", "La forma acuta è diffusa nel gotico."],
        ["Una miniatura medievale è:", "un'immagine dipinta in un manoscritto", "una scultura monumentale", "un modellino architettonico", "una stampa fotografica", "La miniatura illustra e decora codici."]
      ]}
    ]},
    3: { goal: "Usare costruzioni geometriche e prospettiva e interpretare la cultura figurativa rinascimentale.", topics: [
      { t: "Prospettiva e progetto", q: [
        ["La prospettiva lineare rinascimentale organizza lo spazio con:", "un punto di fuga e linee convergenti", "una scala senza rapporti", "solo sovrapposizioni casuali", "una griglia di latitudini", "Il metodo geometrico stabilisce un punto di vista."],
        ["Un'ellisse è la sezione di un cono prodotta da un piano:", "obliquo rispetto all'asse, in condizioni appropriate", "sempre perpendicolare alla base", "parallelo all'asse in ogni caso", "esterno al cono", "Le sezioni coniche dipendono dall'orientamento del piano."],
        ["La scala 1:100 in un disegno architettonico significa:", "1 cm rappresenta 1 m", "1 cm rappresenta 100 m", "100 cm rappresentano 1 mm", "misure reali senza riduzione", "100 cm reali corrispondono a 1 cm sul disegno."],
        ["Un modulo in un progetto è:", "un'unità di misura che regola proporzioni", "una decorazione casuale", "un tipo di pigmento", "un'opera senza struttura", "La modularità organizza rapporti dimensionali."],
        ["La simmetria assiale riflette una figura rispetto a:", "una retta", "un punto soltanto", "un volume", "una circonferenza", "L'asse è la retta di riflessione."]
      ]},
      { t: "Rinascimento", q: [
        ["La cupola di Santa Maria del Fiore fu realizzata da:", "Filippo Brunelleschi", "Leon Battista Alberti", "Donatello", "Andrea Palladio", "Brunelleschi progettò e costruì la cupola fiorentina."],
        ["L'Uomo vitruviano è un disegno di:", "Leonardo da Vinci", "Michelangelo", "Raffaello", "Giotto", "Leonardo mise in relazione corpo umano e proporzioni geometriche."],
        ["Il chiaroscuro modella una forma attraverso:", "gradazioni di luce e ombra", "solo contorni paralleli", "una scala cronologica", "una pianta architettonica", "Le variazioni tonali suggeriscono volume."],
        ["Nel Rinascimento, la riscoperta dell'antico si accompagna a:", "studio della prospettiva e delle proporzioni", "rifiuto della geometria", "assenza di committenza", "uso esclusivo di materiali moderni", "Antico, geometria e osservazione si intrecciano."],
        ["Un affresco è dipinto normalmente:", "su intonaco fresco", "su vetro temperato", "su una lastra metallica asciutta", "su carta fotografica", "La tecnica applica pigmenti sull'intonaco ancora umido."]
      ]}
    ]},
    4: { goal: "Riconoscere trasformazioni tra Barocco, Neoclassicismo e Ottocento e analizzare progetto e immagine.", topics: [
      { t: "Architettura e rappresentazione", q: [
        ["Una pianta architettonica rappresenta l'edificio:", "visto dall'alto con un taglio orizzontale convenzionale", "visto dal sottosuolo", "solo in prospettiva aerea", "attraverso il prospetto frontale", "La pianta mostra la distribuzione degli spazi."],
        ["La sezione longitudinale taglia l'edificio:", "lungo il suo asse maggiore", "perpendicolarmente a ogni parete", "solo all'altezza del tetto", "in una vista assonometrica", "La sezione longitudinale segue la direzione principale."],
        ["Il chiaroscuro caravaggesco è noto per:", "forti contrasti luminosi e ombre", "l'assenza totale di luce", "la prospettiva cavalleresca", "il mosaico geometrico", "Il tenebrismo crea contrasti drammatici."],
        ["L'assonometria conserva parallelismi ma:", "non rappresenta la convergenza prospettica verso un punto", "usa sempre una sola dimensione", "elimina ogni profondità", "è una fotografia", "Le rette parallele rimangono parallele nella proiezione assonometrica."],
        ["Un elaborato tecnico dovrebbe includere:", "quote e scala leggibili", "solo colori decorativi", "misure non dichiarate", "linee senza gerarchia", "Le quote esplicitano dimensioni e scala."]
      ]},
      { t: "Dal Barocco all'Ottocento", q: [
        ["Il Barocco tende a coinvolgere lo spettatore con:", "spazio dinamico, teatralità e movimento", "forme sempre statiche e senza decorazione", "rifiuto della luce", "proporzioni esclusivamente industriali", "La regia dello spazio è tipica del Barocco."],
        ["Il Neoclassicismo si ispira soprattutto:", "all'arte e ai modelli dell'antichità classica", "all'arte digitale", "all'espressionismo astratto", "alla fotografia contemporanea", "Il richiamo all'antico è centrale."],
        ["Il Romanticismo in pittura valorizza spesso:", "sublime, natura e soggettività", "solo schemi geometrici", "la neutralità del disegno industriale", "l'assenza di storia", "Il paesaggio e il sublime sono temi romantici."],
        ["Il Realismo ottocentesco rappresenta spesso:", "vita quotidiana e condizioni sociali", "solo eroi mitologici", "il mondo invisibile delle particelle", "mappe stellari", "I realisti rivolsero attenzione al presente sociale."],
        ["La fotografia cambiò la pittura anche perché:", "offrì un nuovo modo di registrare immagini e realtà", "abolì ogni pratica artistica", "inventò la prospettiva lineare", "rese impossibile il ritratto", "La fotografia modificò usi e funzioni della rappresentazione."]
      ]}
    ]},
    5: { goal: "Interpretare arte moderna e contemporanea e valutare linguaggi visivi, patrimonio e spazio pubblico.", topics: [
      { t: "Avanguardie e modernità", q: [
        ["Il Cubismo sperimenta:", "punti di vista multipli e scomposizione delle forme", "la sola prospettiva centrale", "l'imitazione fotografica fedele", "la decorazione musiva bizantina", "Il Cubismo mette in discussione il punto di vista unico."],
        ["L'Impressionismo presta attenzione soprattutto a:", "luce e percezione del momento", "disegno tecnico industriale", "proporzioni canoniche egizie", "geometria degli archi medievali", "La luce mutevole è un tema impressionista."],
        ["Il ready-made di Duchamp mette in discussione:", "che cosa possa essere riconosciuto come opera d'arte", "la prospettiva aerea", "la conservazione dei pigmenti", "la costruzione della cupola", "L'oggetto scelto sposta l'attenzione su contesto e definizione."],
        ["Il Bauhaus collegò:", "arte, progetto, artigianato e industria", "solo pittura religiosa", "poesia e astronomia antica", "fotografia e legge romana", "La scuola integrava arti e progettazione."],
        ["Un museo conserva e interpreta opere attraverso:", "catalogazione, cura e contesto espositivo", "la sola vendita dei biglietti", "l'anonimato delle collezioni", "la cancellazione delle provenienze", "Conservazione e documentazione rendono leggibile il patrimonio."]
      ]},
      { t: "Arte contemporanea e patrimonio", q: [
        ["La land art interviene spesso:", "nel paesaggio e nell'ambiente", "solo su pagine di libri", "esclusivamente in miniature", "nei circuiti elettronici", "La land art usa il territorio come contesto o materiale."],
        ["La street art è caratterizzata dal rapporto con:", "spazi urbani e pubblico", "solo pale d'altare", "un unico supporto digitale", "l'architettura greca antica", "Il contesto urbano influenza produzione e fruizione."],
        ["Per documentare un edificio storico è utile:", "rilevare, fotografare e descrivere materiali e trasformazioni", "ridipingere la facciata senza studio", "ignorare i restauri precedenti", "misurare solo il colore", "La documentazione integra osservazione e storia."],
        ["Un restauro conservativo mira soprattutto a:", "preservare materia e leggibilità dell'opera", "far apparire l'opera nuova a ogni costo", "cancellare ogni traccia storica", "cambiare l'autore", "Il restauro rispetta autenticità e stratificazioni."],
        ["Leggere criticamente un'immagine significa chiedersi:", "chi l'ha prodotta, per chi e con quali scelte", "solo quanto è luminosa", "se è virale", "quante lettere ha la didascalia", "Contesto e intenzione aiutano a interpretare il linguaggio visivo."]
      ]}
    ]}
  },
  "Scienze motorie e sportive": {
    1: { goal: "Sviluppare capacità motorie di base, coordinazione e comportamenti sicuri nella pratica.", topics: [
      { t: "Corpo in movimento", q: [
        ["Il riscaldamento prima dell'attività serve a:", "preparare gradualmente corpo e attenzione", "sostituire ogni allenamento", "garantire che non avvengano infortuni", "aumentare subito il carico massimo", "Il riscaldamento prepara, senza annullare ogni rischio."],
        ["La coordinazione motoria coinvolge:", "controllo e organizzazione dei movimenti", "solo la forza massima", "la vista senza il sistema nervoso", "la temperatura dell'aria", "La coordinazione integra percezione e movimento."],
        ["Durante l'attività fisica, respirare regolarmente aiuta a:", "sostenere lo sforzo e l'ossigenazione", "eliminare ogni fatica", "aumentare la massa ossea in un minuto", "sostituire l'idratazione", "La respirazione contribuisce allo scambio gassoso."],
        ["Una postura stabile dipende anche da:", "equilibrio e controllo del baricentro", "solo dalla lunghezza delle braccia", "il colore delle scarpe", "l'assenza di gravità", "Il controllo posturale gestisce equilibrio e assetto."],
        ["Se si avverte dolore acuto durante un esercizio è prudente:", "interrompere e avvisare l'insegnante", "continuare aumentando il carico", "nascondere il dolore", "fare subito una gara", "Il dolore acuto richiede prudenza e valutazione."]
      ]},
      { t: "Regole e collaborazione", q: [
        ["Una regola sportiva serve a:", "rendere il gioco condiviso e sicuro", "favorire chi conosce meno il gioco", "eliminare ogni responsabilità", "garantire che vinca un solo atleta", "Le regole definiscono condotte e partecipazione."],
        ["Nel lavoro di squadra è utile:", "comunicare e rispettare i ruoli", "ignorare i compagni", "cambiare le regole a ogni azione", "escludere chi apprende", "La cooperazione richiede comunicazione e rispetto."],
        ["L'attività aerobica moderata mantiene in genere:", "uno sforzo sostenibile per un periodo prolungato", "un unico scatto massimale", "il respiro completamente fermo", "assenza di movimento", "Il metabolismo aerobico sostiene sforzi prolungati."],
        ["Per ridurre il rischio in palestra, occorre:", "usare spazi e attrezzi secondo le indicazioni", "correre tra attrezzi non riposti", "spostare carichi senza istruzioni", "ignorare le distanze", "La sicurezza dipende da regole e ambiente."],
        ["Il fair play significa:", "rispetto di regole, avversari e compagni", "vincere a ogni costo", "nascondere un fallo", "escludere chi perde", "Il fair play tutela correttezza e rispetto."]
      ]}
    ]},
    2: { goal: "Conoscere adattamenti fisiologici di base e usare regole, gesti tecnici e cooperazione.", topics: [
      { t: "Allenamento e fisiologia", q: [
        ["La frequenza cardiaca tende ad aumentare durante:", "un esercizio più intenso", "il sonno profondo soltanto", "la lettura silenziosa", "l'immobilità", "Il cuore risponde alla richiesta di lavoro muscolare."],
        ["La mobilità articolare riguarda:", "l'ampiezza controllata dei movimenti", "la velocità di lettura", "la massa corporea", "la pressione atmosferica", "La mobilità è il movimento possibile a livello articolare."],
        ["Il principio della progressività richiede di:", "aumentare il carico gradualmente", "partire sempre dal massimo", "ripetere lo stesso carico per ogni persona", "evitare ogni recupero", "L'adattamento richiede progressione adeguata."],
        ["Il recupero dopo uno sforzo consente:", "di ristabilire funzioni e adattarsi al carico", "di annullare ogni allenamento", "di evitare il sonno", "di sostituire l'acqua con bevande energetiche", "Il recupero fa parte della programmazione."],
        ["Per valutare la resistenza è importante:", "considerare durata, intensità e condizioni della prova", "contare solo l'altezza", "confrontare persone senza contesto", "usare un solo tentativo casuale", "Una misura va interpretata nelle condizioni in cui è raccolta."]
      ]},
      { t: "Giochi e abilità", q: [
        ["In un passaggio di squadra, una scelta efficace considera:", "posizione dei compagni e degli avversari", "solo la forza del lancio", "il colore del pallone", "la panchina", "La decisione tattica dipende dalla situazione di gioco."],
        ["La flessibilità migliora se gli esercizi sono:", "graduali e controllati, senza forzare il dolore", "rimbalzati al massimo", "eseguiti senza riscaldamento", "identici per ogni articolazione", "Il controllo riduce carichi impropri."],
        ["Nel badminton, un punto è assegnato dopo:", "un'azione regolare secondo le regole del gioco", "un fallo non visto", "una pausa a caso", "il lancio del volano fuori campo dal servizio valido", "Le regole determinano assegnazione del punto."],
        ["L'idratazione durante attività prolungata va:", "adattata a durata, ambiente e persona", "evitata sempre", "sostituita da soli integratori", "uguale in ogni clima", "Il fabbisogno dipende dalle condizioni individuali e ambientali."],
        ["Un gesto tecnico si apprende meglio con:", "dimostrazione, pratica e feedback", "solo punizioni", "assenza di ripetizione", "un carico massimo immediato", "Il feedback orienta l'apprendimento motorio."]
      ]}
    ]},
    3: { goal: "Applicare capacità motorie e scelte tattiche e comprendere effetti dell'esercizio sui principali apparati.", topics: [
      { t: "Apparati e capacità condizionali", q: [
        ["Durante esercizio aerobico aumenta la richiesta di:", "ossigeno ai muscoli", "calcio nelle ossa in tempo reale", "luce nella retina", "aria nello stomaco", "Il metabolismo aerobico usa ossigeno per produrre energia."],
        ["La forza muscolare è la capacità di:", "opporsi o vincere una resistenza", "mantenere sempre la stessa velocità", "riconoscere un colore", "respirare più lentamente", "La forza riguarda l'azione contro una resistenza."],
        ["La rapidità di reazione misura:", "il tempo tra stimolo e risposta motoria", "la distanza percorsa in un'ora", "la flessibilità del tronco", "il numero di battiti a riposo", "La reazione è la latenza della risposta."],
        ["L'allenamento di resistenza coinvolge in modo rilevante:", "apparati cardiovascolare e respiratorio", "solo la pelle", "l'apparato uditivo soltanto", "i capelli", "I sistemi di trasporto dell'ossigeno sostengono l'endurance."],
        ["Un piano di allenamento sicuro tiene conto di:", "età, esperienza, obiettivi e salute", "un carico uguale per tutti", "il risultato di un solo test", "la sola moda sportiva", "La programmazione si adatta alla persona."]
      ]},
      { t: "Tattica, inclusione e fair play", q: [
        ["Una tattica sportiva è:", "un piano di scelte per affrontare situazioni di gara", "una singola regola sempre uguale", "un'attrezzatura", "una capacità fisiologica", "La tattica organizza decisioni nel gioco."],
        ["Adattare un esercizio inclusivo può significare:", "modificare spazio, regola o attrezzo mantenendo l'obiettivo", "escludere chi ha esigenze diverse", "eliminare il gioco", "assegnare sempre il ruolo passivo", "L'adattamento sostiene una partecipazione significativa."],
        ["Il fair play resta importante:", "anche quando l'arbitro non vede un'azione", "solo durante le premiazioni", "solo se si vince", "mai negli sport individuali", "La correttezza è una scelta anche senza controllo esterno."],
        ["In un gioco di invasione, occupare gli spazi liberi aiuta a:", "offrire linee di passaggio e creare opportunità", "impedire ogni movimento", "perdere il pallone intenzionalmente", "evitare la collaborazione", "La disposizione nello spazio sostiene l'azione collettiva."],
        ["Una valutazione motoria è più utile se:", "descrive progressi rispetto a obiettivi e condizioni note", "etichetta una persona una volta per tutte", "ignora il miglioramento", "confronta misure diverse come equivalenti", "La valutazione formativa orienta il percorso."]
      ]}
    ]},
    4: { goal: "Progettare attività sicure, collegare movimento e salute e interpretare dati di allenamento.", topics: [
      { t: "Salute e preparazione", q: [
        ["Un carico di allenamento eccessivo senza recupero può favorire:", "affaticamento e calo della prestazione", "adattamento garantito in ogni caso", "assenza di dolore", "miglioramento immediato illimitato", "Il recupero insufficiente può compromettere l'adattamento."],
        ["La frequenza cardiaca di recupero può aiutare a osservare:", "la risposta individuale allo sforzo", "la composizione chimica del sangue senza analisi", "la statura", "l'udito", "La frequenza cardiaca è un indicatore da contestualizzare."],
        ["Una fonte energetica equilibrata per l'attività include:", "alimentazione adeguata e varia", "un singolo integratore per tutti", "digiuno obbligatorio", "solo bevande zuccherate", "L'alimentazione va adeguata a persona e attività."],
        ["La prevenzione degli infortuni comprende:", "tecnica corretta, progressione e attrezzatura adeguata", "allenarsi sempre al massimo", "ignorare i segnali", "evitare il riscaldamento", "La prevenzione combina più fattori."],
        ["I dati raccolti con uno smartwatch vanno interpretati:", "come stime, considerando sensore e contesto", "come diagnosi mediche definitive", "senza controllare la misura", "come valori identici per tutti", "I dispositivi consumer possono avere margini d'errore."]
      ]},
      { t: "Sport, regole e primo intervento", q: [
        ["In caso di sospetto trauma serio, la prima scelta è:", "interrompere l'attività e chiamare personale competente", "spostare sempre la persona rapidamente", "rimettere l'articolazione in sede", "riprendere la gara", "Serve assistenza qualificata; evitare manovre improvvisate."],
        ["Le compressioni toraciche di primo soccorso vanno eseguite:", "seguendo le istruzioni dell'operatore del 112/118 e la formazione ricevuta", "da chiunque senza chiamare aiuto", "solo dopo aver dato da bere", "sulla persona cosciente", "In emergenza si attivano i soccorsi e si seguono indicazioni formate."],
        ["Un regolamento sportivo aggiornato va consultato:", "presso la federazione o l'organizzazione competente", "in un post senza data", "solo in un ricordo personale", "sul tabellone del punteggio", "Le regole possono cambiare tra sport e competizioni."],
        ["L'attività fisica adattata mira a:", "rendere l'esercizio accessibile alle caratteristiche individuali", "assegnare lo stesso carico a tutti", "escludere le persone con disabilità", "eliminare la scelta personale", "Adattare favorisce partecipazione e sicurezza."],
        ["Il doping danneggia lo sport perché:", "altera correttezza e può mettere a rischio la salute", "migliora l'equità", "è una forma di riscaldamento", "non ha effetti sanitari", "Il doping viola regole e comporta rischi."]
      ]}
    ]},
    5: { goal: "Autovalutare il benessere, scegliere attività sostenibili e promuovere sicurezza e partecipazione per tutta la vita.", topics: [
      { t: "Benessere e autonomia", q: [
        ["Il benessere fisico è favorito da:", "movimento regolare, recupero e abitudini sostenibili", "allenamento massimale quotidiano", "assenza di sonno", "diete identiche per tutti", "La salute dipende da più abitudini integrate."],
        ["Una zona di intensità è più affidabile se stimata:", "con più indicatori e con attenzione alla persona", "da un numero universale senza età", "dalla sola velocità di un amico", "dal colore della maglia", "Gli indicatori vanno interpretati individualmente."],
        ["L'attività all'aperto richiede di valutare:", "meteo, terreno, idratazione e visibilità", "solo il risultato", "la musica scelta", "il numero di spettatori", "Pianificare riduce rischi ambientali."],
        ["Un obiettivo di attività personale dovrebbe essere:", "realistico, misurabile e rivedibile", "imposto senza considerare la salute", "sempre massimale", "irraggiungibile per definizione", "Obiettivi realistici sostengono l'autonomia."],
        ["Per una gara scolastica inclusiva è utile:", "prevedere ruoli e modalità di partecipazione diversi", "premiare solo i più veloci", "impedire ogni adattamento", "non comunicare le regole", "Più modalità favoriscono partecipazione e appartenenza."]
      ]},
      { t: "Cittadinanza sportiva", q: [
        ["La sostenibilità di un evento sportivo considera:", "spostamenti, rifiuti, accessibilità e uso degli spazi", "solo il colore delle medaglie", "unicamente la durata", "la pubblicità", "L'impatto riguarda ambiente e comunità."],
        ["La privacy di dati biometrici richiede:", "consenso informato e protezione adeguata", "pubblicazione automatica", "condivisione senza limiti", "raccolta senza scopo", "I dati sulla salute sono sensibili e vanno protetti."],
        ["Una prestazione sportiva non misura da sola:", "il valore personale di un atleta", "il tempo cronometrato", "la distanza percorsa", "il punteggio assegnato", "Il risultato è una misura contestuale, non della dignità."],
        ["Un piano di attività a lungo termine dovrebbe includere:", "varietà, progressione e occasioni di recupero", "solo competizioni", "un unico gesto per ogni giorno", "assenza di autovalutazione", "La continuità si sostiene con equilibrio e varietà."],
        ["Promuovere la salute nello sport significa:", "creare condizioni sicure e accessibili", "forzare la partecipazione", "ignorare differenze individuali", "premiare condotte rischiose", "La promozione della salute valorizza sicurezza e inclusione."]
      ]}
    ]}
  },
  "Scienze naturali (Biologia e Terra)": {
    1: { goal: "Descrivere cellule, livelli di organizzazione, materiali terrestri e processi osservabili.", topics: [
      { t: "Biologia · cellula e viventi", q: [
        ["La membrana cellulare regola:", "scambi tra cellula e ambiente", "la rotazione della Terra", "la forma dei cristalli", "la luce delle stelle", "La membrana è selettivamente permeabile."],
        ["I mitocondri sono coinvolti principalmente in:", "respirazione cellulare e produzione di ATP", "sintesi del DNA soltanto", "fotosintesi in ogni cellula", "digestione extracellulare", "Nei mitocondri avvengono tappe della respirazione cellulare."],
        ["Le cellule vegetali possiedono normalmente:", "parete cellulare e cloroplasti", "solo parete senza membrana", "nessun DNA", "mitocondri esclusivamente assenti", "Le cellule vegetali hanno parete e cloroplasti oltre agli organuli comuni."],
        ["Una popolazione biologica è:", "un insieme di individui della stessa specie in un'area", "tutte le specie del pianeta", "un singolo organo", "una catena montuosa", "La definizione dipende da specie, spazio e periodo."],
        ["Per confrontare organismi viventi si osservano:", "caratteri e relazioni evolutive", "solo il colore", "la posizione su una carta senza contesto", "il numero di parole nel nome", "La classificazione usa caratteri condivisi."]
      ]},
      { t: "Scienze della Terra · materiali", q: [
        ["Un minerale è una sostanza naturale con:", "composizione e struttura caratteristiche", "forma sempre liquida", "origine esclusivamente biologica", "una formula sempre variabile", "I minerali sono solidi naturali con proprietà definite."],
        ["Il granito è una roccia:", "magmatica intrusiva", "sedimentaria organica", "metamorfica foliata", "vulcanica vetrosa sempre", "Il raffreddamento lento in profondità forma cristalli visibili."],
        ["Le rocce sedimentarie si formano spesso per:", "deposizione e consolidamento di sedimenti", "fusione completa nel nucleo", "evaporazione del ferro", "urto tra pianeti", "Compattazione e cementazione consolidano sedimenti."],
        ["La bussola si orienta grazie a:", "campo magnetico terrestre", "rotazione della Luna", "correnti oceaniche", "gravità del Sole soltanto", "L'ago risente del campo magnetico terrestre."],
        ["Una carta con curve di livello rappresenta:", "quote e forme del rilievo", "composizione delle cellule", "la temperatura del nucleo", "le fasi lunari", "Le isoipse connettono punti alla stessa quota."]
      ]}
    ]},
    2: { goal: "Collegare ereditarietà, ecosistemi, atmosfera e ciclo delle rocce a dati e osservazioni.", topics: [
      { t: "Biologia · genetica ed ecologia", q: [
        ["Il DNA contiene:", "informazioni ereditarie codificate nella sequenza di basi", "energia luminosa", "solo lipidi", "una copia identica in ogni virus", "La sequenza delle basi contribuisce all'informazione genetica."],
        ["Un allele è:", "una variante di un gene", "una cellula completa", "un organo", "una specie distinta", "Alleli diversi possono influenzare lo stesso carattere."],
        ["In un ecosistema, i decompositori:", "riciclano materia organica", "producono luce solare", "sono sempre predatori apicali", "eliminano i nutrienti", "Funghi e batteri trasformano materia organica."],
        ["Una rete alimentare mostra:", "relazioni di trasferimento di materia ed energia", "solo il numero di specie", "la posizione delle montagne", "la sequenza del DNA umano", "Le reti collegano più catene trofiche."],
        ["La selezione naturale agisce su:", "variazioni ereditarie che influenzano sopravvivenza e riproduzione", "caratteri acquisiti sempre ereditati", "organismi senza differenze", "mutazioni dirette dal bisogno", "La selezione cambia la frequenza dei caratteri nel tempo."]
      ]},
      { t: "Scienze della Terra · atmosfera e rocce", q: [
        ["La troposfera è lo strato atmosferico in cui:", "si sviluppa la maggior parte dei fenomeni meteorologici", "si trova lo strato di ozono principale", "orbitano tutti i satelliti geostazionari", "non esiste aria", "Quasi tutto il tempo meteorologico avviene nella troposfera."],
        ["Il ciclo delle rocce descrive:", "trasformazioni tra rocce magmatiche, sedimentarie e metamorfiche", "il moto dei pianeti", "la circolazione del sangue", "il passaggio delle stagioni", "Le rocce possono trasformarsi attraverso processi geologici."],
        ["Il metamorfismo trasforma rocce per effetto di:", "pressione e temperatura senza fusione completa", "solo evaporazione dell'acqua", "luce visibile", "vento a temperatura ambiente soltanto", "Le trasformazioni avvengono allo stato solido."],
        ["La differenza tra tempo meteorologico e clima è soprattutto:", "breve periodo rispetto a statistiche di lungo periodo", "mare rispetto a montagna", "giorno rispetto a notte", "vento rispetto a pioggia", "Il clima descrive distribuzioni e medie su periodi lunghi."],
        ["Le precipitazioni si misurano normalmente in:", "millimetri di acqua", "gradi Celsius", "chilogrammi per metro", "volt", "La quantità di pioggia è espressa come altezza d'acqua."]
      ]}
    ]},
    3: { goal: "Interpretare evoluzione e fisiologia di base e collegarle alla dinamica terrestre e alla tettonica.", topics: [
      { t: "Biologia · evoluzione e fisiologia", q: [
        ["La meiosi produce cellule con:", "metà del numero di cromosomi della cellula di partenza", "il doppio dei cromosomi sempre", "nessun cromosoma", "identico patrimonio in ogni caso", "La meiosi riduce il numero cromosomico nei gameti."],
        ["La selezione naturale richiede:", "variazione, ereditarietà e differenze nel successo riproduttivo", "assenza di riproduzione", "un cambiamento intenzionale", "un ambiente immutabile", "Questi elementi rendono possibile il cambiamento evolutivo."],
        ["Gli enzimi agiscono come:", "catalizzatori biologici", "fonti di informazione genetica soltanto", "membrane cellulari", "pigmenti minerali", "Gli enzimi accelerano reazioni senza consumarsi come reagenti."],
        ["I globuli rossi trasportano soprattutto:", "ossigeno grazie all'emoglobina", "ormoni tiroidei soltanto", "impulsi nervosi", "enzimi digestivi", "L'emoglobina lega e trasporta ossigeno."],
        ["La vaccinazione prepara il sistema immunitario a:", "riconoscere un antigene e rispondere più rapidamente", "eliminare ogni microrganismo", "sostituire tutti gli anticorpi", "curare immediatamente ogni infezione", "La memoria immunologica contribuisce alla protezione."]
      ]},
      { t: "Scienze della Terra · tettonica", q: [
        ["Le placche litosferiche si muovono sopra:", "l'astenosfera duttile", "il nucleo interno solido soltanto", "l'atmosfera", "l'idrosfera", "La litosfera si muove sopra materiale più duttile del mantello superiore."],
        ["Alle dorsali oceaniche si forma:", "nuova crosta oceanica", "solo crosta continentale antica", "sedimento fluviale", "roccia metamorfica senza magma", "La risalita di magma crea fondale oceanico."],
        ["Una zona di subduzione è il luogo in cui:", "una placca sprofonda sotto un'altra", "due placche si allontanano sempre", "si forma un delta", "si inverte il campo magnetico ogni giorno", "La placca più densa può sprofondare nel mantello."],
        ["La scala Richter misura storicamente:", "la magnitudo di un terremoto", "l'intensità del vento", "la durezza dei minerali", "la temperatura del magma", "La magnitudo quantifica l'energia sismica con una scala storica."],
        ["I vulcani esplosivi sono spesso associati a magmi:", "viscosi e ricchi di gas", "molto fluidi e senza gas", "freddi e solidi", "privi di silice sempre", "Viscosità e gas favoriscono pressioni ed eruzioni esplosive."]
      ]}
    ]},
    4: { goal: "Collegare fisiologia, genetica e biotecnologie a sistemi terrestri e cicli ambientali.", topics: [
      { t: "Biologia · corpo e biotecnologie", q: [
        ["Il pancreas contribuisce alla regolazione della glicemia secernendo:", "insulina e glucagone", "emoglobina", "bile", "adrenalina soltanto", "Insulina e glucagone hanno effetti opposti sulla glicemia."],
        ["La respirazione cellulare utilizza glucosio e ossigeno per produrre:", "ATP, anidride carbonica e acqua", "DNA e azoto soltanto", "clorofilla", "sale minerale", "La respirazione aerobica libera energia immagazzinata nell'ATP."],
        ["La PCR è una tecnica usata per:", "amplificare specifiche sequenze di DNA", "osservare le rocce a occhio nudo", "misurare il pH del sangue", "trasformare proteine in DNA", "La reazione a catena della polimerasi copia regioni di DNA."],
        ["Un gene può contribuire a un carattere insieme a:", "ambiente e interazione con altri geni", "solo il gruppo sanguigno del vicino", "la latitudine in ogni caso", "nessun altro fattore", "Molti caratteri dipendono da più fattori."],
        ["Gli antibiotici agiscono contro:", "batteri sensibili, non contro i virus", "tutti i virus", "ogni forma di dolore", "le allergie", "Gli antibiotici colpiscono bersagli batterici."]
      ]},
      { t: "Scienze della Terra · clima e risorse", q: [
        ["L'effetto serra naturale dipende da gas che:", "assorbono ed emettono radiazione infrarossa", "bloccano ogni radiazione solare", "raffreddano sempre la superficie", "si trovano solo nello spazio", "Il vapore acqueo e altri gas assorbono infrarosso."],
        ["Un bacino idrografico è:", "l'area drenata da un fiume e dai suoi affluenti", "un tipo di minerale", "un serbatoio atmosferico", "una fossa oceanica sempre", "Lo spartiacque delimita le acque che defluiscono verso un corso."],
        ["La falda acquifera contiene acqua:", "nei pori e nelle fratture di rocce permeabili", "solo nei ghiacciai", "all'interno dei vulcani attivi", "sospesa nella stratosfera", "Gli acquiferi immagazzinano acqua nel sottosuolo."],
        ["L'erosione del suolo può aumentare quando:", "la copertura vegetale viene rimossa e il suolo resta esposto", "si ripristinano siepi", "si mantiene la copertura", "si riduce il ruscellamento", "La vegetazione protegge il suolo da acqua e vento."],
        ["Una risorsa non rinnovabile si rigenera:", "molto più lentamente del suo consumo su scala umana", "ogni giorno in quantità costante", "sempre prima di essere usata", "solo grazie al riciclo", "I tempi geologici possono superare ampiamente i tempi di consumo."]
      ]}
    ]},
    5: { goal: "Integrare evoluzione, ecologia, salute e sistemi della Terra nella valutazione di problemi contemporanei.", topics: [
      { t: "Biologia · ecosistemi e salute", q: [
        ["La biodiversità comprende varietà:", "genetica, di specie e di ecosistemi", "solo di animali domestici", "solo di paesaggi visibili", "di minerali prodotti", "La biodiversità ha più livelli di organizzazione."],
        ["La resistenza agli antibiotici aumenta quando:", "varianti resistenti sopravvivono e si diffondono", "i batteri decidono di cambiare", "gli antibiotici curano virus", "la selezione naturale si arresta", "L'uso selettivo favorisce la diffusione di ceppi resistenti."],
        ["Un vaccino a mRNA fornisce alle cellule:", "istruzioni temporanee per produrre un antigene", "il DNA completo del virus", "un batterio vivo obbligatoriamente", "anticorpi permanenti già pronti", "L'mRNA viene usato come istruzione temporanea e poi degradato."],
        ["Un ecosistema resiliente tende a:", "mantenere o recuperare funzioni dopo una perturbazione", "non cambiare mai", "non contenere specie diverse", "eliminare i cicli della materia", "La resilienza riguarda risposta e recupero."],
        ["Nel valutare un rischio sanitario occorre distinguere:", "pericolo, probabilità di esposizione e conseguenze", "solo la paura percepita", "la fonte da ogni dato", "una correlazione da una certezza causale", "La valutazione del rischio separa diversi elementi."]
      ]},
      { t: "Scienze della Terra · sistema climatico", q: [
        ["Il clima terrestre dipende da interazioni tra:", "atmosfera, oceani, ghiacci, suolo e biosfera", "solo la Luna", "solo i vulcani", "un unico gas", "Il sistema climatico è composto da più componenti interconnesse."],
        ["Un'impronta isotopica nei ghiacci può fornire informazioni su:", "condizioni climatiche passate", "la posizione esatta di ogni città", "il DNA di tutti i viventi", "la velocità del vento di oggi", "Gli isotopi dell'acqua conservano indicatori paleoclimatici."],
        ["Una misura di CO₂ atmosferica è più informativa se:", "è inserita in una serie lunga e controllata", "è letta una sola volta senza data", "proviene da un sensore non calibrato", "non indica unità", "Le serie temporali permettono confronti e trend."],
        ["La mitigazione climatica mira a:", "ridurre le cause delle emissioni o aumentarne gli assorbimenti", "prepararsi solo agli impatti locali", "spostare i continenti", "modificare la scala termometrica", "Mitigazione e adattamento sono strategie diverse."],
        ["Un modello climatico è:", "una rappresentazione quantitativa basata su processi e ipotesi", "una previsione certa del tempo di domani", "un termometro", "una fotografia satellitare senza calcoli", "I modelli esplorano scenari e incertezze."]
      ]}
    ]}
  },
  "Religione cattolica (facoltativa)": {
    1: { goal: "Percorso facoltativo di alfabetizzazione culturale: leggere testi e simboli senza prove di fede.", topics: [
      { t: "Testi e tradizioni", q: [
        ["La Bibbia cristiana è composta da:", "Antico e Nuovo Testamento", "solo Vangeli apocrifi", "un unico poema epico", "solo lettere moderne", "La tradizione cristiana raccoglie testi in due grandi parti."],
        ["I Vangeli canonici sono:", "quattro", "due", "sette", "dodici", "Matteo, Marco, Luca e Giovanni sono i quattro Vangeli canonici."],
        ["La parabola è:", "un racconto breve con significato simbolico o morale", "una formula chimica", "un elenco cronologico", "una carta geografica", "Le parabole comunicano un insegnamento attraverso una storia."],
        ["Nel cristianesimo, la Pasqua celebra:", "la risurrezione di Gesù", "la nascita di Mosè", "la fine del calendario", "la creazione di Roma", "La Pasqua è la principale festa cristiana."],
        ["Per studiare una tradizione religiosa in modo culturale è utile:", "contestualizzare testi, pratiche e comunità", "attribuire la stessa credenza a tutti", "valutare la fede dei compagni", "ignorare le fonti", "L'analisi culturale considera contesto e pluralità."]
      ]},
      { t: "Dialogo e cittadinanza", q: [
        ["Il dialogo interreligioso richiede:", "ascolto e rispetto delle differenze", "rinunciare a ogni domanda", "imporre una convinzione", "ridicolizzare le minoranze", "Il confronto rispettoso non richiede uniformità."],
        ["Una festività religiosa va descritta considerando:", "significato, comunità e contesto", "solo una tradizione locale come universale", "un giudizio di valore", "un calcolo astronomico", "Le pratiche variano tra comunità e contesti."],
        ["La libertà di coscienza tutela:", "la possibilità di avere, cambiare o non professare una religione", "una sola confessione", "l'obbligo di partecipare a ogni rito", "l'assenza di pluralismo", "La libertà comprende convinzioni diverse e non credenza."],
        ["Una fonte religiosa va citata:", "indicando testo, tradizione e contesto", "senza autore o provenienza", "come opinione di tutti i credenti", "solo con un'immagine", "La provenienza rende verificabile la lettura."],
        ["Un confronto tra religioni dovrebbe evitare:", "stereotipi e generalizzazioni", "domande rispettose", "fonti attendibili", "distinguere pratiche e dottrine", "Le comunità sono plurali e non si riducono a un solo tratto."]
      ]}
    ]},
    2: { goal: "Conoscere simboli, racconti e pratiche cristiane e confrontarli con pluralismo e rispetto.", topics: [
      { t: "Racconti e simboli", q: [
        ["Nella tradizione cristiana, il battesimo è un rito di:", "iniziazione e appartenenza alla comunità", "ordinazione civile", "raccolta dei testi", "celebrazione del raccolto soltanto", "Il battesimo segna l'ingresso nella comunità cristiana."],
        ["Il simbolo del pesce è stato usato storicamente dai cristiani come:", "segno di riconoscimento", "strumento musicale", "calendario agricolo", "emblema dell'Impero romano", "Il simbolo del pesce è legato alla parola greca ichthys."],
        ["Il racconto del buon Samaritano mette al centro:", "la cura del prossimo oltre le appartenenze", "la ricchezza come unico valore", "la conquista di un territorio", "la costruzione di un tempio", "La parabola valorizza la solidarietà concreta."],
        ["Il calendario liturgico organizza:", "tempi e celebrazioni della tradizione cristiana", "le fasi della Luna in ogni cultura", "le lezioni scolastiche", "gli anni bisestili soltanto", "L'anno liturgico scandisce celebrazioni e ricorrenze."],
        ["Il termine «ecumenismo» si riferisce al dialogo tra:", "confessioni cristiane", "tutte le lingue romanze", "partiti politici", "discipline scientifiche", "L'ecumenismo promuove l'unità e il dialogo tra cristiani."]
      ]},
      { t: "Etica e pluralismo", q: [
        ["Una scelta etica responsabile considera:", "persone coinvolte, conseguenze e principi", "solo il vantaggio immediato", "la popolarità della decisione", "l'esclusione dei più vulnerabili", "La riflessione etica esamina responsabilità e impatti."],
        ["In una classe plurale, una domanda sulla religione dovrebbe:", "essere formulata senza presumere le convinzioni di chi ascolta", "chiedere a una persona di rappresentare tutti", "mettere alla prova la fede", "imporre una risposta", "Il rispetto evita di attribuire identità o credenze."],
        ["La dignità umana come principio etico implica:", "rispetto della persona e dei suoi diritti", "valore basato solo sul rendimento", "esclusione delle minoranze", "assenza di responsabilità", "La dignità non dipende da prestazioni o appartenenze."],
        ["Per distinguere fatto e interpretazione è utile:", "indicare quali elementi provengono dalla fonte e quali dal lettore", "presentarli come identici", "eliminare le citazioni", "usare solo un'opinione", "La distinzione rende trasparente il ragionamento."],
        ["Una pratica di volontariato può essere letta come:", "un'esperienza concreta di solidarietà", "una prova obbligatoria di appartenenza religiosa", "un rito identico in ogni comunità", "un indicatore di rendimento", "Il volontariato ha significati diversi ma può esprimere cura."]
      ]}
    ]},
    3: { goal: "Esaminare il rapporto tra tradizioni, cultura e libertà personale nel rispetto della pluralità.", topics: [
      { t: "Cristianesimo nella storia", q: [
        ["Le prime comunità cristiane si diffusero inizialmente:", "nell'Impero romano", "nelle Americhe precolombiane", "in Oceania", "nell'Europa industriale", "Il cristianesimo nacque e si diffuse nel mondo romano."],
        ["Un concilio è:", "un'assemblea di autorità ecclesiastiche per discutere questioni comuni", "un testo poetico medievale", "un tribunale civile moderno", "una festa agricola", "I concili affrontano questioni dottrinali e disciplinari."],
        ["La Riforma protestante del XVI secolo generò:", "nuove confessioni cristiane e confronti religiosi", "l'abolizione di ogni forma di cristianesimo", "l'invenzione della stampa", "la fine delle università", "La Riforma modificò la geografia religiosa europea."],
        ["Il termine «secolarizzazione» descrive processi di:", "trasformazione del ruolo sociale delle istituzioni religiose", "conversione obbligatoria", "cambiamento delle stagioni", "traduzione di una lingua", "Il termine indica fenomeni storici e sociali complessi."],
        ["Una ricostruzione storica equilibrata distingue:", "fonti, interpretazioni e contesto", "un racconto da una prova in ogni caso", "convinzioni personali da fatti senza dichiararlo", "una comunità da tutta la società", "La critica delle fonti chiarisce diversi livelli di evidenza."]
      ]},
      { t: "Etica, scienza e società", q: [
        ["Nel dibattito bioetico, il consenso informato significa:", "ricevere informazioni adeguate e scegliere liberamente", "firmare senza comprendere", "delegare ogni decisione a un algoritmo", "non porre domande", "Il consenso richiede comprensione e volontarietà."],
        ["Una tecnologia nuova pone una questione etica quando:", "produce effetti su diritti, dignità o responsabilità", "è semplicemente recente", "ha un nome difficile", "viene usata in un laboratorio", "La riflessione considera impatti e persone coinvolte."],
        ["Il dialogo tra scienza e religione può essere:", "un confronto tra metodi e domande distinti", "una prova che ogni affermazione è equivalente", "un divieto di fare domande", "un test di fede", "I due ambiti possono dialogare senza confonderne i metodi."],
        ["Una decisione etica in un gruppo dovrebbe:", "considerare anche chi è più vulnerabile", "dare sempre ragione alla maggioranza", "nascondere le conseguenze", "ignorare i diritti", "L'impatto sui soggetti vulnerabili è rilevante."],
        ["Il pluralismo religioso in uno Stato laico comporta:", "tutela della libertà e neutralità delle istituzioni", "obbligo di una fede", "divieto di ogni convinzione", "una sola tradizione riconosciuta come personale", "La laicità tutela libertà e pari trattamento."]
      ]}
    ]},
    4: { goal: "Confrontare concezioni etiche e sociali e collegare tradizione, dialogo e responsabilità.", topics: [
      { t: "Tradizioni e riforme", q: [
        ["Il Concilio Vaticano II si svolse tra:", "1962 e 1965", "1517 e 1521", "1789 e 1799", "1945 e 1948", "Il concilio fu convocato da Giovanni XXIII e concluso da Paolo VI."],
        ["La dottrina sociale cattolica affronta anche:", "lavoro, giustizia sociale e dignità", "solo le regole della metrica", "la classificazione dei minerali", "la programmazione informatica", "I documenti sociali trattano questioni di vita collettiva."],
        ["Un testo religioso può essere interpretato:", "tenendo conto di genere, contesto e tradizione esegetica", "sempre alla lettera senza contesto", "come fonte identica per tutte le comunità", "senza indicare il brano", "La lettura critica distingue generi e interpretazioni."],
        ["Il dialogo ecumenico riguarda principalmente:", "il confronto tra confessioni cristiane", "la sola cooperazione economica", "il dialogo tra lingue", "la diplomazia militare", "Ecumenismo è dialogo tra cristiani."],
        ["La coscienza morale è:", "la capacità personale di valutare scelte e responsabilità", "un organo anatomico", "una regola sempre identica senza interpretazione", "un voto scolastico", "La coscienza implica giudizio personale e responsabilità."]
      ]},
      { t: "Etica sociale e cura", q: [
        ["La solidarietà riconosce:", "interdipendenza e responsabilità reciproca", "isolamento come unico dovere", "differenze come motivo di esclusione", "il merito come misura della dignità", "La solidarietà collega persone e comunità."],
        ["La cura del creato può essere discussa in relazione a:", "responsabilità verso ambiente e generazioni future", "la sola decorazione dei paesaggi", "l'assenza di scelte quotidiane", "la proprietà esclusiva del clima", "La responsabilità ambientale ha dimensioni sociali e intergenerazionali."],
        ["La libertà religiosa tutela:", "credenza, pratica e non credenza entro i limiti dei diritti altrui", "l'imposizione di una convinzione", "solo le maggioranze", "l'assenza di coscienza", "La libertà include convinzioni diverse nel quadro dei diritti."],
        ["Una testimonianza personale è utile come fonte per:", "comprendere un'esperienza, con limiti e prospettiva propri", "dimostrare da sola un fenomeno universale", "sostituire ogni dato", "rappresentare tutti i gruppi", "La testimonianza offre un punto di vista situato."],
        ["In un conflitto di valori è utile:", "esplicitare i principi in tensione e ascoltare le persone coinvolte", "decidere senza motivare", "ridicolizzare una parte", "nascondere il disaccordo", "La deliberazione richiede chiarezza e rispetto."]
      ]}
    ]},
    5: { goal: "Argomentare temi etici contemporanei e promuovere dialogo, responsabilità e cittadinanza consapevole.", topics: [
      { t: "Etica contemporanea e diritti", q: [
        ["La Dichiarazione universale dei diritti umani fu adottata dall'ONU nel:", "1948", "1918", "1968", "2001", "L'Assemblea generale ONU la adottò nel 1948."],
        ["Il principio di non discriminazione richiede:", "pari dignità e tutela senza esclusioni arbitrarie", "trattamenti diversi senza ragioni", "una sola identità ammessa", "l'assenza di diritti", "La non discriminazione protegge l'eguaglianza."],
        ["Un dilemma etico presenta:", "ragioni o valori in tensione tra più scelte", "una risposta già dimostrata", "solo un errore ortografico", "un calcolo senza conseguenze", "Il dilemma implica alternative con implicazioni morali."],
        ["La responsabilità digitale include:", "rispetto della privacy e verifica prima di condividere contenuti", "diffusione di dati senza consenso", "inoltro automatico di ogni voce", "assenza di attribuzione", "La condotta online ha effetti su persone e diritti."],
        ["Una discussione di temi religiosi in classe dovrebbe:", "essere informativa e rispettosa, senza valutare la fede", "richiedere dichiarazioni personali", "premiare una convinzione", "escludere chi non professa", "Il percorso è culturale e non confessionale."]
      ]},
      { t: "Dialogo e futuro comune", q: [
        ["Un dialogo autentico richiede:", "ascolto, domande e possibilità di non essere d'accordo", "consenso obbligatorio", "una sola voce", "la rinuncia alle fonti", "Il confronto può mantenere differenze."],
        ["La responsabilità verso le generazioni future riguarda:", "conseguenze di scelte ambientali e sociali nel tempo", "solo i risultati del giorno", "un obbligo esclusivamente individuale", "la cancellazione della storia", "Le decisioni presenti incidono su chi verrà."],
        ["Nel confronto tra tradizioni è importante:", "descrivere ciascuna secondo fonti e contesto", "generalizzare da un solo esempio", "confondere pratica e dottrina", "attribuire credenze senza verificarle", "La comparazione richiede precisione e fonti."],
        ["Una scelta solidale può essere valutata chiedendo:", "chi beneficia, chi rischia e quali alternative esistono", "quanto è popolare", "se produce un'immagine virale", "quale gruppo prevale", "Le conseguenze e la distribuzione degli effetti contano."],
        ["Questo percorso facoltativo valuta:", "conoscenze culturali e argomentazione, non l'adesione religiosa", "la fede personale", "la partecipazione a un rito", "l'appartenenza familiare", "Il quiz non misura convinzioni personali."]
      ]}
    ]}
  },
  "Attività alternativa (facoltativa)": {
    1: { goal: "Percorso facoltativo di cittadinanza: regole condivise, rispetto e collaborazione.", topics: [
      { t: "Convivenza e regole", q: [
        ["Una regola condivisa aiuta a:", "coordinare le azioni e proteggere diritti", "eliminare ogni discussione", "favorire sempre una sola persona", "sostituire ogni responsabilità", "Le regole rendono possibile la convivenza."],
        ["Ascoltare attivamente significa:", "prestare attenzione e verificare di aver compreso", "preparare una risposta senza ascoltare", "interrompere chi parla", "ripetere ogni parola senza capire", "L'ascolto attivo include attenzione e chiarimento."],
        ["Un diritto è:", "una tutela riconosciuta alla persona", "un favore concesso solo agli amici", "una sanzione", "una preferenza senza responsabilità", "I diritti proteggono dignità e libertà."],
        ["Per risolvere un disaccordo è utile:", "descrivere il problema senza attaccare la persona", "usare insulti", "diffondere voci", "impedire ogni risposta", "La comunicazione rispettosa separa problema e persona."],
        ["Collaborare in un gruppo richiede:", "obiettivi chiari e contributi rispettati", "un solo membro che fa tutto", "compiti non comunicati", "esclusione dei dissensi", "La collaborazione organizza il contributo di tutti."]
      ]},
      { t: "Media e responsabilità", q: [
        ["Prima di condividere una notizia è utile:", "controllare fonte, data e conferme indipendenti", "guardare solo il titolo", "fidarsi del numero di condivisioni", "rimuovere il nome dell'autore", "La verifica riduce la circolazione di errori."],
        ["Un dato personale è un'informazione che:", "può identificare direttamente o indirettamente una persona", "riguarda soltanto i libri", "è sempre pubblica", "non va mai protetta", "I dati personali vanno trattati con attenzione."],
        ["Una password non va condivisa perché:", "può consentire accesso non autorizzato agli account", "fa consumare la batteria", "è un dato geografico", "impedisce di usare Internet", "Le credenziali sono segreti di accesso."],
        ["Un commento rispettoso critica:", "idee o azioni senza umiliare la persona", "l'identità di un compagno", "l'aspetto fisico", "la possibilità di rispondere", "La critica non deve diventare attacco personale."],
        ["Se un contenuto online sembra manipolato, conviene:", "verificare con fonti attendibili prima di rilanciarlo", "inoltrarlo per chiedere se è vero", "aggiungere dati personali", "cancellare le prove", "La verifica precede la condivisione."]
      ]}
    ]},
    2: { goal: "Riconoscere diritti, responsabilità e strumenti per la partecipazione democratica.", topics: [
      { t: "Diritti e istituzioni", q: [
        ["La Costituzione italiana è:", "la legge fondamentale della Repubblica", "un regolamento scolastico", "un trattato tra comuni", "una raccolta di sentenze casuali", "La Costituzione definisce principi e istituzioni."],
        ["La separazione dei poteri mira a:", "limitare concentrazioni e abusi del potere", "eliminare ogni controllo", "riunire tutte le decisioni in una persona", "sostituire il voto", "Poteri distinti possono controllarsi reciprocamente."],
        ["Un'elezione democratica richiede:", "regole trasparenti e voto libero", "minacce agli elettori", "risultati decisi prima del voto", "l'assenza di alternative", "La libertà del voto è essenziale."],
        ["La libertà di espressione comporta anche:", "responsabilità e rispetto dei diritti altrui", "diritto di minacciare", "obbligo di avere un'opinione", "divieto di critica", "I diritti si esercitano nel rispetto delle tutele altrui."],
        ["Una petizione è uno strumento per:", "presentare una richiesta a un'autorità competente", "sostituire una sentenza", "annullare ogni legge", "registrare un voto segreto", "La petizione consente di sottoporre una richiesta."]
      ]},
      { t: "Ambiente e cittadinanza digitale", q: [
        ["Ridurre i rifiuti alla fonte significa:", "evitare o diminuire la produzione di oggetti e imballaggi", "riciclare tutto senza selezione", "bruciare i rifiuti domestici", "usare più imballaggi", "La prevenzione precede riuso e riciclo."],
        ["Un'impronta digitale può includere:", "tracce lasciate da attività online", "solo impronte fisiche", "l'identità di un server", "un codice fiscale sempre", "Navigazione e contenuti lasciano tracce digitali."],
        ["Il consenso a pubblicare una foto di un'altra persona è:", "da chiedere, soprattutto se la persona è identificabile", "automatico se la foto è online", "inutile in ogni caso", "deciso dai commenti", "La condivisione deve rispettare privacy e contesto."],
        ["Una fonte autorevole su una norma italiana è:", "il testo pubblicato in Gazzetta Ufficiale", "un post anonimo", "un meme", "una voce non datata", "La Gazzetta Ufficiale pubblica atti normativi."],
        ["Un progetto civico efficace dovrebbe:", "definire bisogno, destinatari e risultati osservabili", "evitare di ascoltare la comunità", "promettere risultati impossibili", "non valutare gli effetti", "La progettazione parte da bisogni e indicatori."]
      ]}
    ]},
    3: { goal: "Valutare fonti e argomenti e comprendere cittadinanza, discriminazioni e partecipazione.", topics: [
      { t: "Costituzione e società", q: [
        ["L'articolo 3 della Costituzione italiana afferma:", "pari dignità sociale e uguaglianza davanti alla legge", "un diritto alla discriminazione", "un obbligo di voto per minorenni", "la libertà di ignorare le leggi", "L'articolo 3 enuncia uguaglianza formale e compiti di rimozione degli ostacoli."],
        ["Un'associazione democratica si basa su:", "partecipazione e regole condivise", "assenza di ogni responsabilità", "decisioni segrete permanenti", "esclusione degli iscritti", "Statuto e partecipazione regolano l'attività associativa."],
        ["Una discriminazione indiretta può derivare da:", "una regola apparentemente neutra con effetti svantaggiosi ingiustificati", "un insulto diretto soltanto", "una preferenza casuale", "un'opinione privata sempre", "Gli effetti delle regole vanno esaminati."],
        ["La libertà di stampa è importante perché:", "favorisce informazione e controllo del potere", "garantisce che ogni notizia sia vera", "impedisce il pluralismo", "sostituisce le elezioni", "Il pluralismo informativo è essenziale, ma le notizie vanno verificate."],
        ["Per valutare una statistica occorre controllare:", "campione, definizioni e metodo di raccolta", "solo il grafico", "il colore usato", "il numero di commenti", "Il metodo determina come interpretare il dato."]
      ]},
      { t: "Media literacy", q: [
        ["Una correlazione osservata tra due fenomeni:", "non prova da sola che uno causi l'altro", "dimostra una causa certa", "è sempre inventata", "non può essere misurata", "Altre variabili o causalità inversa possono spiegare l'associazione."],
        ["Un deepfake è:", "un contenuto audio o video sintetico o manipolato che imita persone", "un archivio protetto", "un protocollo di rete", "un tipo di carta", "La tecnica può produrre media realistici ma falsi."],
        ["Una fonte secondaria:", "analizza o interpreta fonti e fatti", "è sempre falsa", "è necessariamente anonima", "non contiene argomenti", "Manuali e studi spesso rielaborano fonti primarie."],
        ["Un messaggio persuasivo va analizzato chiedendo:", "quale tesi propone e quali prove offre", "solo chi lo ha condiviso", "quante volte appare", "se ha una fotografia", "Tesi e prove sono centrali nella valutazione."],
        ["Il fact-checking efficace dovrebbe:", "citare prove verificabili e correggere con trasparenza", "sostituire una voce con un'altra", "nascondere le fonti", "umiliare chi ha condiviso", "La verifica è documentata e rispettosa."]
      ]}
    ]},
    4: { goal: "Comprendere responsabilità collettive, sostenibilità e implicazioni etiche delle scelte pubbliche.", topics: [
      { t: "Cittadinanza e lavoro", q: [
        ["Il lavoro nella Costituzione è:", "un diritto e un dovere che contribuisce alla società", "una concessione privata senza tutele", "un obbligo senza dignità", "un'attività senza valore sociale", "La Costituzione collega lavoro, dignità e partecipazione."],
        ["Una discriminazione sul lavoro è:", "un trattamento ingiustificatamente sfavorevole legato a caratteristiche protette", "una valutazione basata su criteri pertinenti", "una pausa", "un colloquio", "Le tutele antidiscriminatorie proteggono pari opportunità."],
        ["La sostenibilità intergenerazionale considera:", "conseguenze delle scelte per chi vivrà in futuro", "solo il prezzo immediato", "i risultati di una sola stagione", "la moda del momento", "Le politiche sostenibili tengono conto del lungo periodo."],
        ["In un dibattito pubblico, una fonte statistica va:", "citata con ente, periodo e definizioni", "riportata senza data", "separata dall'unità di misura", "modificata senza dichiararlo", "I metadati rendono il dato interpretabile."],
        ["Una decisione pubblica equa valuta:", "distribuzione di benefici, costi e possibilità di accesso", "solo il vantaggio per il gruppo più forte", "la popolarità", "l'assenza di consultazione", "L'equità considera effetti diversi sui gruppi."]
      ]},
      { t: "Etica e tecnologie", q: [
        ["Un sistema automatizzato che decide su persone dovrebbe:", "essere sottoposto a controllo, verifica e possibilità di ricorso", "restare opaco per definizione", "sostituire ogni responsabilità umana", "usare dati senza scopo", "La responsabilità richiede controlli e rimedi."],
        ["Il consenso digitale dovrebbe essere:", "specifico, comprensibile e revocabile quando previsto", "nascosto in un testo illeggibile", "implicito per sempre", "impossibile da rifiutare", "Un consenso valido richiede chiarezza e libertà."],
        ["Un conflitto d'interesse va:", "dichiarato e gestito con misure trasparenti", "nascosto se è conveniente", "confuso con un disaccordo", "ignorato in ogni caso", "La trasparenza aiuta a gestire interessi concorrenti."],
        ["La responsabilità ambientale di un prodotto si valuta considerando:", "ciclo di vita, materiali, uso e smaltimento", "solo il colore", "la pubblicità", "il prezzo senza contesto", "L'analisi del ciclo di vita considera più fasi."],
        ["Una deliberazione informata richiede:", "informazioni accessibili e confronto tra alternative", "un'unica opzione segreta", "assenza di motivazioni", "dati non verificabili", "La partecipazione efficace dipende da informazione e confronto."]
      ]}
    ]},
    5: { goal: "Progettare cittadinanza attiva e valutare diritti, informazione e responsabilità nel contesto globale.", topics: [
      { t: "Diritti e istituzioni", q: [
        ["La Corte costituzionale italiana giudica principalmente:", "la legittimità costituzionale delle leggi e degli atti aventi forza di legge", "ogni controversia sportiva", "i risultati elettorali di ogni comune", "le domande di cittadinanza individuali", "La Corte garantisce il rispetto della Costituzione."],
        ["Il principio di sussidiarietà favorisce:", "decisioni al livello più vicino possibile ai cittadini, quando adeguato", "la concentrazione automatica di ogni potere", "l'assenza di servizi pubblici", "la sostituzione delle autonomie", "Il principio distribuisce responsabilità tra livelli di governo."],
        ["Un trattato internazionale entra in un ordinamento secondo:", "procedure previste dal diritto e dalle istituzioni competenti", "una condivisione sui social", "un referendum sempre obbligatorio", "una decisione di un singolo cittadino", "La ratifica segue norme costituzionali e legislative."],
        ["La cittadinanza attiva comprende:", "partecipazione informata e cura dei beni comuni", "solo il pagamento delle tasse", "rinunciare ai diritti", "condividere ogni notizia", "La partecipazione si esercita in forme diverse e responsabili."],
        ["Un diritto fondamentale è tutelato anche attraverso:", "norme, istituzioni e rimedi effettivi", "la sola buona volontà", "l'assenza di procedure", "la popolarità della persona", "Le garanzie rendono i diritti esercitabili."]
      ]},
      { t: "Progetto e responsabilità sociale", q: [
        ["Un progetto di cittadinanza dovrebbe rendere pubblici:", "obiettivo, metodo, risultati e limiti", "solo una fotografia", "dati personali di tutti", "una promessa senza risorse", "La rendicontazione consente di valutarne l'impatto."],
        ["Una consultazione pubblica significativa offre:", "informazioni accessibili e possibilità reale di contribuire", "un modulo chiuso senza spiegazioni", "una decisione già presa", "un solo canale inaccessibile", "L'accessibilità e il riscontro sostengono la partecipazione."],
        ["Per contrastare disinformazione senza censura arbitraria è utile:", "alfabetizzazione, verifica e trasparenza delle piattaforme", "diffondere dati personali", "impedire ogni dissenso", "rimuovere fonti senza criteri", "Le risposte democratiche combinano competenze e responsabilità."],
        ["Il volontariato dovrebbe essere:", "libero, sicuro e rispettoso delle persone coinvolte", "imposto come prova di valore", "privo di tutele", "sostitutivo di ogni servizio professionale", "Il volontariato non annulla diritti o responsabilità."],
        ["Nella valutazione di un progetto è utile distinguere:", "attività svolte, risultati immediati e impatti nel tempo", "solo il budget", "successo e popolarità come sinonimi", "un'opinione da un dato", "Gli indicatori misurano dimensioni diverse."]
      ]}
    ]}
  }
};

for (const [subject, years] of Object.entries(CURRICULUM)) {
  for (const [year, curriculum] of Object.entries(years)) {
    if (!curriculum.goal || curriculum.topics.length < 2) {
      throw new Error(`Curriculum incompleto: ${subject}, anno ${year}`);
    }
    for (const topic of curriculum.topics) {
      if (!topic.t || topic.q.length < 5 || topic.q.some((question) => question.length !== 6)) {
        throw new Error(`Quiz incompleto: ${subject}, anno ${year}, ${topic.t}`);
      }
    }
  }
}
