// Sınav soru bankası. Yalnızca sunucuda kullanılır (app/api/exam/*).
// Doğru cevaplar (c:true) tarayıcıya hiçbir zaman gönderilmez.

export const QB = {

// ═══════════════════════════════════════════════════════
// ENGLISH — Dil seviyesi arttıkça sözdizimi ve kelime
// hazinesi bilinçli olarak karmaşıklaşır.
// A1: Temel kelimeler, kısa cümleler
// B2: Bileşik cümleler, otelcilik terminolojisi
// C2: Akademik/idiomatik ifadeler, etik/strateji soruları
// ═══════════════════════════════════════════════════════
en:{
a1:[
  {pos:['clerk','night','leader'],cat:'English A1',q:'A guest comes to the desk. What do you say first?',opts:[{t:'Good morning! How can I help you?',c:true},{t:'What do you want?',c:false},{t:'Name, please.',c:false},{t:'Wait here.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English A1',q:'A guest says: "I want a room." What do you ask?',opts:[{t:'Of course! For how many nights?',c:true},{t:'Do you have money?',c:false},{t:'Come back later.',c:false},{t:'We are full.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English A1',q:'What is "check-out"?',opts:[{t:'Leaving the hotel and paying.',c:true},{t:'Ordering food.',c:false},{t:'Getting a key.',c:false},{t:'Going to the pool.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English A1',q:'A guest asks: "Where is the pool?" You say:',opts:[{t:'It is outside, turn right.',c:true},{t:'I do not know.',c:false},{t:'Not my job.',c:false},{t:'Ask security.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English A1',q:'Which word means "a room booking"?',opts:[{t:'Reservation',c:true},{t:'Restaurant',c:false},{t:'Reception',c:false},{t:'Recreation',c:false}]},
],
a2:[
  {pos:['clerk','night','leader'],cat:'English A2',q:'A guest is not happy with their room. What do you say first?',opts:[{t:'I am sorry. Let me help you right away.',c:true},{t:'The room is fine.',c:false},{t:'You should have booked better.',c:false},{t:'That is not my problem.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English A2',q:'How do you answer the phone at the front desk?',opts:[{t:'Good evening, Front Desk, this is [name]. How can I help?',c:true},{t:'Hello, what do you need?',c:false},{t:'Yes, speaking.',c:false},{t:'Front desk, go ahead.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English A2',q:'What is a "wake-up call"?',opts:[{t:'A phone call to wake a guest at a time they asked for.',c:true},{t:'A fire alarm.',c:false},{t:'A room-ready message.',c:false},{t:'A complaint from a guest.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English A2',q:'A guest wants to stay one more night. What do you do?',opts:[{t:'Check if a room is free and tell the guest the options.',c:true},{t:'Say no without checking.',c:false},{t:'Tell them to call tomorrow.',c:false},{t:'Send them to another hotel.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English A2',q:'A guest\'s card is declined. How do you react?',opts:[{t:'Tell the guest quietly and ask for another way to pay.',c:true},{t:'Say it loudly so others can hear.',c:false},{t:'Ask the guest to leave.',c:false},{t:'Accept cash without any record.',c:false}]},
],
b1:[
  {pos:['clerk','night','leader'],cat:'English B1',q:'A non-smoking room smells like cigarettes. A guest is complaining. What is your first step?',opts:[{t:'Apologise sincerely, arrange an immediate room change, and inform housekeeping to inspect the room.',c:true},{t:'Offer a small discount and leave the guest in the same room.',c:false},{t:'Explain that the room passed inspection.',c:false},{t:'Note the complaint and deal with it at the end of your shift.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English B1',q:'What does "upselling" mean in a hotel?',opts:[{t:'Offering a guest a better room or extra service to improve their stay and increase revenue.',c:true},{t:'Adding hidden charges to a guest\'s bill.',c:false},{t:'Selling hotel products at the front desk.',c:false},{t:'Giving a free upgrade only after a complaint.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English B1',q:'A VIP guest is arriving. How is your check-in procedure different from a regular guest?',opts:[{t:'Greet them by name, escort them personally, have their preferences ready, and follow all profile notes.',c:true},{t:'Process the check-in faster to save time.',c:false},{t:'Let them go to their room without any formalities.',c:false},{t:'Use the same steps but be more friendly.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English B1',q:'The room type a guest wants is not available. How do you explain this politely?',opts:[{t:'I\'m afraid that room type isn\'t available for your dates. May I offer you a complimentary upgrade to our [alternative]?',c:true},{t:'That room is taken. What else do you want?',c:false},{t:'Sorry, we are fully booked.',c:false},{t:'You should have booked earlier.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English B1',q:'What is the purpose of a "no-show" policy?',opts:[{t:'To charge a fee when a guest with a guaranteed booking does not arrive and did not cancel in advance.',c:true},{t:'To stop walk-in guests from making reservations.',c:false},{t:'To let housekeeping know about empty rooms earlier.',c:false},{t:'To cancel unconfirmed bookings automatically.',c:false}]},
],
b2:[
  {pos:['clerk','night','leader'],cat:'English B2',q:'A guest threatens to post a negative review unless they receive a complimentary night. What is the most appropriate response?',opts:[{t:'Acknowledge their concern, investigate the issue, offer a genuine remedy within policy, but do not yield to the threat itself.',c:true},{t:'Grant the complimentary night immediately to prevent a bad review.',c:false},{t:'Tell them their review will have no impact on the hotel.',c:false},{t:'Escalate to security.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English B2',q:'What is the key difference between a "guaranteed" and a "prepaid" reservation?',opts:[{t:'A guaranteed reservation uses a credit card to secure the booking, with charges applied upon departure; a prepaid reservation collects full payment at the time of booking.',c:true},{t:'A guaranteed reservation requires no payment whatsoever.',c:false},{t:'Prepaid reservations permit cancellation with a full refund at any time.',c:false},{t:'The two terms are operationally interchangeable.',c:false}]},
  {pos:['night','leader'],cat:'English B2',q:'During the night audit you discover a significant discrepancy in the revenue report. What is the correct course of action?',opts:[{t:'Cross-reference all transaction records, document each discrepancy with timestamps, escalate to the duty manager, and prepare a written exception report for the morning team.',c:true},{t:'Quietly adjust the figures to bring the report into balance.',c:false},{t:'Leave a brief note on the morning manager\'s desk.',c:false},{t:'Report it only if the amount exceeds a set threshold.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English B2',q:'How do data protection regulations such as GDPR affect front office operations?',opts:[{t:'Guest data must be collected with explicit consent, stored securely, used solely for the stated purpose, and deleted upon request — non-compliance carries substantial legal consequences.',c:true},{t:'GDPR applies only to digital marketing activities, not to the reception desk.',c:false},{t:'Passport copies may be freely shared with third-party partners.',c:false},{t:'Retention rules apply exclusively to corporate account holders.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English B2',q:'A long-stay guest reports the same maintenance fault three times over two days. How do you handle this?',opts:[{t:'Take personal ownership, escalate with urgency to maintenance and the duty manager, follow up until resolved, and update the guest proactively.',c:true},{t:'Log the complaint each time and wait for maintenance to respond.',c:false},{t:'Offer a room change on the second report.',c:false},{t:'Apologise and explain that maintenance is very busy.',c:false}]},
],
c1:[
  {pos:['clerk','night','leader'],cat:'English C1',q:'Articulate the operational distinction between "strategic overbooking" and "overselling" to a newly promoted supervisor, including the risk profile of each.',opts:[{t:'Strategic overbooking is a data-driven revenue practice calibrated against validated no-show and cancellation history; overselling involves accepting reservations beyond capacity without empirical justification, exposing the property to guest-relations and potential legal liability.',c:true},{t:'Both terms describe identical practices applied in different distribution channels.',c:false},{t:'Overbooking is categorically illegal; overselling is a permissible commercial tactic.',c:false},{t:'The distinction is academic — front office staff need not differentiate between them.',c:false}]},
  {pos:['night','leader'],cat:'English C1',q:'What constitutes a non-negotiable handover briefing, and why does its quality directly affect service continuity?',opts:[{t:'Pending tasks, VIP movements, open complaints, maintenance issues, cash balance, and any critical incidents — omissions create service gaps, liability exposure, and erode guest confidence in property consistency.',c:true},{t:'Incoming shift staff can retrieve all necessary context independently via the PMS.',c:false},{t:'A signed logbook entry is sufficient to ensure operational continuity.',c:false},{t:'Only safety-critical incidents require formal documentation at handover.',c:false}]},
  {pos:['leader'],cat:'English C1',q:'Your team consistently underperforms on upselling conversion metrics. Outline a structured performance improvement approach.',opts:[{t:'Diagnose root causes through observation and coaching conversations, deliver targeted product knowledge and technique training, set measurable KPIs, conduct structured role-play, and align recognition to agreed performance milestones.',c:true},{t:'Issue written warnings to the lowest performers as an immediate deterrent.',c:false},{t:'Personally assume upselling responsibilities during peak periods.',c:false},{t:'Reduce monthly targets incrementally to restore team confidence.',c:false}]},
  {pos:['leader'],cat:'English C1',q:'An OTA threatens to reduce your property\'s search ranking unless you lower published rates. Describe your strategic response.',opts:[{t:'Conduct a rate-parity audit, evaluate the OTA\'s net revenue contribution and channel dependency, consult revenue management, and negotiate from a position underpinned by distribution diversification — not concession under pressure.',c:true},{t:'Agree to the rate reduction to protect near-term visibility.',c:false},{t:'Withdraw the property from the OTA platform immediately.',c:false},{t:'Refer the matter upward and await a directive.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English C1',q:'A diplomat with full immunity behaves aggressively toward a member of your team. How do you navigate this?',opts:[{t:'Intervene calmly, remove the team member from the situation, document comprehensively, notify management, and engage legal counsel if physical harm occurs or is credibly threatened.',c:true},{t:'Contact law enforcement immediately and demand the diplomat vacate the premises.',c:false},{t:'Take no action — diplomatic immunity precludes any intervention.',c:false},{t:'Offer an apology on behalf of the team member to defuse the situation.',c:false}]},
],
c2:[
  {pos:['leader'],cat:'English C2',q:'Critically evaluate the ethical tension inherent in incentivising front desk personnel with upselling commissions, and propose a governance framework that reconciles commercial objectives with genuine guest-centricity.',opts:[{t:'Commission structures reliably drive revenue performance; however, they risk subordinating guest welfare to personal remuneration. A robust framework conditions commission eligibility on the concurrent achievement of revenue targets and post-stay satisfaction indices, ensuring commercial and experiential imperatives are mutually reinforcing rather than adversarial.',c:true},{t:'The ethical tension is overstated — commercially motivated recommendations are universally understood and accepted by guests.',c:false},{t:'Removing all financial incentives is the only ethically defensible position.',c:false},{t:'Guest satisfaction metrics are an unreliable proxy and should not condition commission eligibility.',c:false}]},
  {pos:['leader'],cat:'English C2',q:'Construct a three-week pre-opening front office onboarding programme for thirty new recruits at a 505-room resort, articulating the pedagogical rationale for each phase.',opts:[{t:'Week one: brand identity, service philosophy, SOP internalisation, and emergency protocols — establishing cognitive and cultural foundations. Week two: immersive PMS and systems training with live simulations — converting knowledge into procedural fluency. Week three: scenario-based role-play, cross-departmental integration, and a full dry-run check-in exercise, with structured daily debriefs to consolidate learning and surface residual gaps.',c:true},{t:'Distribute the SOP manual on day one and monitor performance from week two; experienced hires do not require structured onboarding.',c:false},{t:'Train shift leaders exclusively; line staff competency is best developed through live operational exposure.',c:false},{t:'Condense all training content into the first week to ensure maximum operational readiness by week two.',c:false}]},
  {pos:['clerk','night','leader'],cat:'English C2',q:'Analyse the implications of large-scale AI concierge deployment for the professional identity and skill requirements of front office personnel over the next decade.',opts:[{t:'Automated systems will absorb high-volume transactional interactions, fundamentally repositioning the human front office function toward complex service recovery, affective intelligence, high-value relationship stewardship, and judgment-intensive scenarios that defy algorithmic replication — demanding a corresponding elevation of interpersonal and analytical competencies.',c:true},{t:'AI deployment will render front office roles obsolete within a commercially viable timeframe.',c:false},{t:'The impact will be confined to back-of-house functions; guest-facing roles are inherently resistant to automation.',c:false},{t:'AI concierge systems are currently viable only in the budget accommodation segment.',c:false}]},
  {pos:['leader'],cat:'English C2',q:'A long-stay corporate guest presents a documented pattern of service failures across three departments over five consecutive days. Construct a comprehensive service-recovery response as Shift Leader.',opts:[{t:'Assume personal accountability; conduct a structured recovery dialogue to identify unmet expectations; prepare a cross-departmental incident report with root-cause analysis; implement immediate corrective interventions; present the guest with a written remediation plan; and brief the General Manager with systemic prevention recommendations.',c:true},{t:'Offer a room category upgrade and a sincere verbal apology.',c:false},{t:'Route the guest sequentially to each relevant department head.',c:false},{t:'Invite the guest to submit a formal written complaint for processing.',c:false}]},
  {pos:['leader'],cat:'English C2',q:'Articulate a revenue management philosophy for a luxury all-inclusive resort and its direct implications for front office KPI architecture.',opts:[{t:'RevPAR optimisation through dynamic rate management, strategic channel distribution, length-of-stay controls, and granular demand forecasting; front office KPIs must encompass upsell conversion rate, upgrade revenue per arrival, ADR contribution, and guest satisfaction index — each continuously monitored and causally linked to operational decision-making.',c:true},{t:'Uniform room pricing eliminates revenue management complexity and simplifies front office operations.',c:false},{t:'Revenue management is the exclusive province of the commercial function; front office KPIs should reflect operational throughput only.',c:false},{t:'All-inclusive properties are structurally insulated from revenue management considerations.',c:false}]},
],
},

// ════════════════════════════════════════
// DEUTSCH — Seviye arttıkça Almanca
// A1: Einfache Sätze, Grundwortschatz
// C2: Komplexe Syntax, Fachterminologie, kritisches Denken
// ════════════════════════════════════════
de:{
a1:[
  {pos:['clerk','night','leader'],cat:'Deutsch A1',q:'Ein Gast kommt zur Rezeption. Was sagen Sie zuerst?',opts:[{t:'Guten Tag! Wie kann ich Ihnen helfen?',c:true},{t:'Was wollen Sie?',c:false},{t:'Name, bitte.',c:false},{t:'Warten Sie.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch A1',q:'Ein Gast sagt: "Ich möchte ein Zimmer." Was fragen Sie?',opts:[{t:'Natürlich! Für wie viele Nächte?',c:true},{t:'Haben Sie Geld?',c:false},{t:'Kommen Sie später.',c:false},{t:'Wir sind voll.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch A1',q:'Was bedeutet "Check-out"?',opts:[{t:'Das Hotel verlassen und bezahlen.',c:true},{t:'Essen bestellen.',c:false},{t:'Einen Schlüssel holen.',c:false},{t:'In den Pool gehen.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch A1',q:'Ein Gast fragt: "Wo ist der Pool?" Sie sagen:',opts:[{t:'Er ist draußen, rechts.',c:true},{t:'Ich weiß es nicht.',c:false},{t:'Das ist nicht mein Job.',c:false},{t:'Fragen Sie die Sicherheit.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch A1',q:'Welches Wort bedeutet "Zimmerbuchung"?',opts:[{t:'Reservierung',c:true},{t:'Restaurant',c:false},{t:'Rezeption',c:false},{t:'Reinigung',c:false}]},
],
a2:[
  {pos:['clerk','night','leader'],cat:'Deutsch A2',q:'Ein Gast ist nicht zufrieden mit seinem Zimmer. Was sagen Sie zuerst?',opts:[{t:'Das tut mir leid. Ich helfe Ihnen sofort.',c:true},{t:'Das Zimmer ist gut.',c:false},{t:'Sie hätten besser buchen sollen.',c:false},{t:'Das ist nicht mein Problem.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch A2',q:'Wie antworten Sie professionell am Telefon?',opts:[{t:'Guten Abend, Rezeption, hier spricht [Name]. Wie kann ich helfen?',c:true},{t:'Hallo, was brauchen Sie?',c:false},{t:'Ja, ich höre.',c:false},{t:'Rezeption, bitte.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch A2',q:'Was ist ein "Weckruf"?',opts:[{t:'Ein Anruf, der einen Gast zur gewünschten Zeit weckt.',c:true},{t:'Ein Feueralarm.',c:false},{t:'Eine Zimmermitteilung.',c:false},{t:'Eine Beschwerde.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch A2',q:'Ein Gast möchte eine Nacht länger bleiben. Was tun Sie?',opts:[{t:'Verfügbarkeit prüfen und Optionen nennen.',c:true},{t:'Nein sagen ohne zu prüfen.',c:false},{t:'Morgen zurückrufen lassen.',c:false},{t:'Ihn woanders hinschicken.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch A2',q:'Die Karte eines Gastes wird abgelehnt. Wie reagieren Sie?',opts:[{t:'Leise informieren und nach einer anderen Zahlungsmethode fragen.',c:true},{t:'Laut ansagen, damit alle es hören.',c:false},{t:'Den Gast bitten zu gehen.',c:false},{t:'Bargeld ohne Beleg nehmen.',c:false}]},
],
b1:[
  {pos:['clerk','night','leader'],cat:'Deutsch B1',q:'Ein Gast beschwert sich über Rauchgeruch im Nichtraucherzimmer. Was ist Ihr erster Schritt?',opts:[{t:'Aufrichtig entschuldigen, sofort Zimmerwechsel veranlassen und Housekeeping informieren.',c:true},{t:'Kleinen Rabatt anbieten und Gast im Zimmer lassen.',c:false},{t:'Erklären, dass das Zimmer geprüft wurde.',c:false},{t:'Beschwerde notieren und am Schichtende handeln.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch B1',q:'Was bedeutet "Upselling" in einem Hotel?',opts:[{t:'Einem Gast ein besseres Zimmer oder eine Zusatzleistung anbieten, um den Aufenthalt zu verbessern und den Umsatz zu steigern.',c:true},{t:'Versteckte Gebühren zur Rechnung hinzufügen.',c:false},{t:'Hotelprodukte an der Rezeption verkaufen.',c:false},{t:'Nur nach einer Beschwerde ein Upgrade gewähren.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch B1',q:'Der gewünschte Zimmertyp ist nicht verfügbar. Wie erklären Sie das höflich?',opts:[{t:'Leider ist dieser Zimmertyp nicht verfügbar. Darf ich Ihnen ein kostenloses Upgrade auf unser [Alternative] anbieten?',c:true},{t:'Das Zimmer ist vergeben. Was sonst?',c:false},{t:'Tut mir leid, wir sind ausgebucht.',c:false},{t:'Sie hätten früher buchen sollen.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch B1',q:'Ein VIP-Gast kommt an. Wie unterscheidet sich Ihr Check-in?',opts:[{t:'Mit Namen begrüßen, persönlich begleiten, Wünsche vorbereiten, alle Profilnotizen umsetzen.',c:true},{t:'Den Check-in schneller machen.',c:false},{t:'Den Gast direkt zum Zimmer schicken.',c:false},{t:'Gleich vorgehen, aber freundlicher sein.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch B1',q:'Wozu dient eine "No-Show"-Regelung?',opts:[{t:'Eine Gebühr erheben, wenn ein Gast mit garantierter Buchung ohne Absage nicht erscheint.',c:true},{t:'Walk-in-Gäste von der Buchung abhalten.',c:false},{t:'Housekeeping früher über freie Zimmer informieren.',c:false},{t:'Unbestätigte Buchungen automatisch stornieren.',c:false}]},
],
b2:[
  {pos:['clerk','night','leader'],cat:'Deutsch B2',q:'Ein Gast droht mit einer negativen Bewertung, wenn er keine Gratisnacht bekommt. Was ist die richtige Reaktion?',opts:[{t:'Frustration anerkennen, Problem untersuchen, echte Lösung im Rahmen der Richtlinien anbieten — der Drohung jedoch nicht nachgeben.',c:true},{t:'Sofort die Gratisnacht gewähren, um die Bewertung zu verhindern.',c:false},{t:'Dem Gast sagen, Bewertungen haben keinen Einfluss.',c:false},{t:'Sicherheit einschalten.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch B2',q:'Was unterscheidet eine "garantierte" von einer "vorausbezahlten" Buchung?',opts:[{t:'Bei einer garantierten Buchung sichert die Kreditkarte die Reservierung; Abrechnung bei Abreise. Bei Vorauszahlung wird der Betrag direkt bei der Buchung eingezogen.',c:true},{t:'Eine garantierte Buchung erfordert keine Zahlung.',c:false},{t:'Vorauszahlungen sind jederzeit vollständig erstattungsfähig.',c:false},{t:'Beide Begriffe sind operativ bedeutungsgleich.',c:false}]},
  {pos:['night','leader'],cat:'Deutsch B2',q:'Im Nachtaudit entdecken Sie eine erhebliche Umsatzdiskrepanz. Was ist die korrekte Vorgehensweise?',opts:[{t:'Alle Transaktionen gegenkontrollieren, Abweichungen mit Zeitstempel dokumentieren, Nachtmanager informieren, schriftlichen Ausnahmebericht für das Morgenpersonal erstellen.',c:true},{t:'Zahlen stillschweigend korrigieren, um den Bericht auszugleichen.',c:false},{t:'Kurze Notiz auf dem Schreibtisch des Morgenmanagers hinterlassen.',c:false},{t:'Nur melden, wenn ein fester Schwellenwert überschritten wird.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch B2',q:'Wie wirken sich Datenschutzgesetze wie die DSGVO auf den Rezeptionsbetrieb aus?',opts:[{t:'Gästedaten müssen mit ausdrücklicher Zustimmung erhoben, sicher gespeichert, zweckgebunden genutzt und auf Anfrage gelöscht werden — Verstöße ziehen erhebliche Rechtsfolgen nach sich.',c:true},{t:'Die DSGVO gilt nur für digitales Marketing, nicht für die Rezeption.',c:false},{t:'Passkopien dürfen frei an Dritte weitergegeben werden.',c:false},{t:'Aufbewahrungsregeln betreffen nur Firmenkunden.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch B2',q:'Ein Langzeitgast meldet denselben Wartungsmangel dreimal innerhalb von zwei Tagen. Wie gehen Sie vor?',opts:[{t:'Persönlich Verantwortung übernehmen, mit Nachdruck an Technik und Manager eskalieren, bis zur Lösung nachverfolgen, Gast proaktiv informieren.',c:true},{t:'Jede Beschwerde einzeln erfassen und auf Rückmeldung der Technik warten.',c:false},{t:'Beim zweiten Bericht einen Zimmerwechsel anbieten.',c:false},{t:'Entschuldigen und erklären, dass die Technik sehr beschäftigt ist.',c:false}]},
],
c1:[
  {pos:['clerk','night','leader'],cat:'Deutsch C1',q:'Erläutern Sie einem neuen Vorgesetzten den operativen Unterschied zwischen "strategischem Overbooking" und "Überverkauf" einschließlich des jeweiligen Risikoprofils.',opts:[{t:'Strategisches Overbooking ist eine datengestützte Umsatzpraxis, kalibriert auf validierte No-Show- und Stornierungshistorie; Überverkauf bezeichnet die Annahme von Buchungen über die Kapazitätsgrenzen hinaus ohne empirische Rechtfertigung — mit Haftungsrisiken für die Immobilie.',c:true},{t:'Beide Begriffe beschreiben identische Praktiken in unterschiedlichen Vertriebskanälen.',c:false},{t:'Overbooking ist kategorisch rechtswidrig; Überverkauf ist eine zulässige kommerzielle Taktik.',c:false},{t:'Die Unterscheidung ist akademischer Natur und für das Rezeptionspersonal nicht relevant.',c:false}]},
  {pos:['leader'],cat:'Deutsch C1',q:'Ihr Team zeigt dauerhaft schwache Upselling-Kennzahlen. Skizzieren Sie einen strukturierten Leistungsverbesserungsansatz.',opts:[{t:'Grundursachen durch Beobachtung und Coaching-Gespräche diagnostizieren, gezielte Produkt- und Technikschulung durchführen, messbare KPIs setzen, strukturierte Rollenspiele abhalten und Anerkennung an vereinbarte Leistungsmeilensteine knüpfen.',c:true},{t:'Den schwächsten Mitarbeitern sofort schriftliche Verwarnungen als Abschreckung ausstellen.',c:false},{t:'Zu Stoßzeiten persönlich Upselling-Aufgaben übernehmen.',c:false},{t:'Monatliche Ziele schrittweise senken, um das Teamvertrauen wiederherzustellen.',c:false}]},
  {pos:['night','leader'],cat:'Deutsch C1',q:'Was konstituiert eine unverhandelbare Schichtübergabe, und warum beeinflusst ihre Qualität die Dienstleistungskontinuität unmittelbar?',opts:[{t:'Offene Aufgaben, VIP-Bewegungen, Beschwerden, Wartungsprobleme, Kassenstand und kritische Vorfälle — Auslassungen erzeugen Dienstleistungslücken, Haftungsrisiken und untergraben das Vertrauen der Gäste in die Konsistenz des Hauses.',c:true},{t:'Das eintreffende Schichtpersonal kann alle notwendigen Informationen selbständig über das PMS abrufen.',c:false},{t:'Ein unterzeichneter Logbucheintrag genügt zur Sicherstellung der operativen Kontinuität.',c:false},{t:'Nur sicherheitskritische Vorfälle erfordern eine formelle Dokumentation bei der Übergabe.',c:false}]},
  {pos:['leader'],cat:'Deutsch C1',q:'Ein OTA droht, das Suchrankings Ihrer Immobilie zu senken, wenn Sie die veröffentlichten Preise nicht reduzieren. Beschreiben Sie Ihre strategische Reaktion.',opts:[{t:'Preisparitätsprüfung durchführen, Nettoumsatzbeitrag und Kanalabhängigkeit des OTA bewerten, Revenue Management konsultieren und aus einer durch Vertriebsdiversifikation gestärkten Position verhandeln — keine Konzession unter Druck.',c:true},{t:'Der Preissenkung zustimmen, um die kurzfristige Sichtbarkeit zu schützen.',c:false},{t:'Die Immobilie sofort von der OTA-Plattform entfernen.',c:false},{t:'Die Angelegenheit weiterleiten und eine Weisung abwarten.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch C1',q:'Ein Diplomat mit vollständiger Immunität verhält sich aggressiv gegenüber einem Teammitglied. Wie gehen Sie vor?',opts:[{t:'Ruhig eingreifen, Teammitglied aus der Situation entfernen, umfassend dokumentieren, Management benachrichtigen und bei körperlichem Schaden oder glaubwürdiger Bedrohung rechtlichen Beistand hinzuziehen.',c:true},{t:'Sofort Strafverfolgungsbehörden kontaktieren und den Diplomaten zum Verlassen auffordern.',c:false},{t:'Keine Maßnahmen ergreifen — die Immunität schließt jedes Eingreifen aus.',c:false},{t:'Sich im Namen des Teammitglieds entschuldigen, um die Situation zu entschärfen.',c:false}]},
],
c2:[
  {pos:['leader'],cat:'Deutsch C2',q:'Bewerten Sie kritisch die ethische Spannung zwischen der Incentivierung von Rezeptionsmitarbeitern durch Upselling-Provisionen und der Verpflichtung zur echten Gästeorientierung, und entwerfen Sie einen Governance-Rahmen, der kommerzielle Ziele mit Gästezentrierung in Einklang bringt.',opts:[{t:'Provisionssysteme treiben zuverlässig Umsatzleistung; sie riskieren jedoch, das Gästewohl dem persönlichen Vergütungsinteresse unterzuordnen. Ein belastbarer Rahmen konditioniert die Provisionsanspruchsberechtigung auf das gleichzeitige Erreichen von Umsatzzielen und Post-Aufenthalt-Zufriedenheitsindizes — kommerzielle und erlebnisorientierte Imperative werden so wechselseitig verstärkend statt gegensätzlich gestaltet.',c:true},{t:'Die ethische Spannung ist übertrieben — kommerziell motivierte Empfehlungen werden von Gästen universell akzeptiert.',c:false},{t:'Die Abschaffung aller finanziellen Anreize ist die einzige ethisch vertretbare Position.',c:false},{t:'Gästezufriedenheitsmetriken sind ein unzuverlässiger Indikator und sollten die Provisionsanspruchsberechtigung nicht konditionieren.',c:false}]},
  {pos:['leader'],cat:'Deutsch C2',q:'Konstruieren Sie ein dreiwöchiges Pre-Opening-Onboarding-Programm für dreißig Neuzugänge in einem 505-Zimmer-Resort und artikulieren Sie die pädagogische Begründung jeder Phase.',opts:[{t:'Woche eins: Markenidentität, Servicephilosophie, SOP-Internalisierung und Notfallprotokolle — kognitive und kulturelle Grundlagen schaffen. Woche zwei: immersive PMS- und Systemschulung mit Live-Simulationen — Wissen in prozedurales Können überführen. Woche drei: szenariobasierte Rollenspiele, abteilungsübergreifende Integration und ein vollständiger Check-in-Probelauf mit strukturierten täglichen Debriefs.',c:true},{t:'SOP-Handbuch am ersten Tag ausgeben und ab Woche zwei die Leistung beobachten.',c:false},{t:'Ausschließlich Schichtführer schulen; Kompetenz der Linienmitarbeiter entwickelt sich am besten durch Live-Operationserfahrung.',c:false},{t:'Alle Schulungsinhalte in der ersten Woche verdichten, um maximale operative Bereitschaft in Woche zwei zu gewährleisten.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Deutsch C2',q:'Analysieren Sie die Implikationen eines großflächigen KI-Concierge-Einsatzes für die professionelle Identität und Kompetenzanforderungen des Empfangspersonals im kommenden Jahrzehnt.',opts:[{t:'Automatisierte Systeme werden hochvolumige Transaktionsinteraktionen absorbieren und die menschliche Funktion des Empfangs fundamental auf komplexe Servicewiederherstellung, affektive Intelligenz, hochwertige Beziehungspflege und urteilsintensive Szenarien ausrichten, die sich algorithmischer Replikation entziehen.',c:true},{t:'KI-Einsatz wird Empfangsrollen innerhalb eines wirtschaftlich vertretbaren Zeitrahmens obsolet machen.',c:false},{t:'Die Auswirkungen bleiben auf Back-of-House-Funktionen beschränkt; gastorientierte Rollen sind inhärent automationsresistent.',c:false},{t:'KI-Concierge-Systeme sind derzeit nur im Budgetbeherbergungssegment wirtschaftlich realisierbar.',c:false}]},
  {pos:['leader'],cat:'Deutsch C2',q:'Ein Langzeitkorporatgast legt über fünf aufeinanderfolgende Tage ein dokumentiertes Muster von Serviceversagen in drei Abteilungen vor. Konstruieren Sie als Schichtleiter eine umfassende Servicewiederherstellungsantwort.',opts:[{t:'Persönliche Verantwortung übernehmen; strukturierten Wiederherstellungsdialog führen; abteilungsübergreifenden Vorfallbericht mit Ursachenanalyse erstellen; sofortige Korrekturmaßnahmen umsetzen; Gast schriftlichen Sanierungsplan präsentieren; Generaldirektor mit systemischen Präventionsempfehlungen briefen.',c:true},{t:'Zimmerkategorie-Upgrade und aufrichtiges verbales Entschuldigen anbieten.',c:false},{t:'Den Gast nacheinander zu den relevanten Abteilungsleitern weiterleiten.',c:false},{t:'Den Gast einladen, eine formelle schriftliche Beschwerde einzureichen.',c:false}]},
  {pos:['leader'],cat:'Deutsch C2',q:'Artikulieren Sie eine Revenue-Management-Philosophie für ein Luxus-All-Inclusive-Resort und ihre direkten Implikationen für die Front-Office-KPI-Architektur.',opts:[{t:'RevPAR-Optimierung durch dynamisches Preismanagement, strategische Kanalverteilung, Aufenthaltsdauerkontrolle und granulare Nachfrageprognosen; Front-Office-KPIs müssen Upsell-Konversionsrate, Upgrade-Umsatz pro Ankunft, ADR-Beitrag und Gästezufriedenheitsindex umfassen — kontinuierlich überwacht und kausal mit operativen Entscheidungen verknüpft.',c:true},{t:'Einheitliche Zimmerpreise eliminieren Revenue-Management-Komplexität und vereinfachen den Empfangsbetrieb.',c:false},{t:'Revenue Management ist die ausschließliche Domäne der kommerziellen Funktion.',c:false},{t:'All-Inclusive-Immobilien sind strukturell von Revenue-Management-Überlegungen abgeschirmt.',c:false}]},
],
},

// ════════════════════════════════════════
// РУССКИЙ — уровень сложности языка растёт
// A1: простые слова и короткие фразы
// C2: академический стиль, сложный синтаксис
// ════════════════════════════════════════
ru:{
a1:[
  {pos:['clerk','night','leader'],cat:'Русский A1',q:'Гость подходит к стойке. Что вы говорите?',opts:[{t:'Здравствуйте! Чем могу помочь?',c:true},{t:'Что вам надо?',c:false},{t:'Ваше имя.',c:false},{t:'Подождите.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский A1',q:'Гость говорит: «Я хочу номер.» Что вы спрашиваете?',opts:[{t:'Конечно! На сколько ночей?',c:true},{t:'У вас есть деньги?',c:false},{t:'Приходите позже.',c:false},{t:'Мест нет.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский A1',q:'Что такое «выезд»?',opts:[{t:'Покинуть отель и заплатить.',c:true},{t:'Заказать еду.',c:false},{t:'Взять ключ.',c:false},{t:'Идти в бассейн.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский A1',q:'Гость спрашивает: «Где бассейн?» Вы говорите:',opts:[{t:'Он снаружи, направо.',c:true},{t:'Я не знаю.',c:false},{t:'Это не мой отдел.',c:false},{t:'Спросите охрану.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский A1',q:'Какое слово означает «бронирование номера»?',opts:[{t:'Бронирование',c:true},{t:'Ресторан',c:false},{t:'Регистрация',c:false},{t:'Уборка',c:false}]},
],
a2:[
  {pos:['clerk','night','leader'],cat:'Русский A2',q:'Гость недоволен своим номером. Что вы говорите первым?',opts:[{t:'Мне жаль. Я сразу же помогу вам.',c:true},{t:'Номер хороший.',c:false},{t:'Вам нужно было лучше выбирать.',c:false},{t:'Это не моя проблема.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский A2',q:'Как профессионально ответить на звонок на стойке?',opts:[{t:'Добрый вечер, стойка регистрации, говорит [имя]. Чем могу помочь?',c:true},{t:'Алло, что вам нужно?',c:false},{t:'Да, слушаю.',c:false},{t:'Регистрация, говорите.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский A2',q:'Что такое «побудка»?',opts:[{t:'Телефонный звонок, чтобы разбудить гостя в нужное время.',c:true},{t:'Пожарная тревога.',c:false},{t:'Сообщение о готовности номера.',c:false},{t:'Жалоба гостя.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский A2',q:'Гость хочет остаться ещё на ночь. Что вы делаете?',opts:[{t:'Проверяю наличие мест и называю варианты.',c:true},{t:'Говорю «нет» без проверки.',c:false},{t:'Прошу позвонить завтра.',c:false},{t:'Отправляю в другой отель.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский A2',q:'Карта гостя не принята. Как вы реагируете?',opts:[{t:'Тихо сообщаю и предлагаю другой способ оплаты.',c:true},{t:'Громко объявляю, чтобы все услышали.',c:false},{t:'Прошу гостя уйти.',c:false},{t:'Принимаю наличные без записи.',c:false}]},
],
b1:[
  {pos:['clerk','night','leader'],cat:'Русский B1',q:'Гость жалуется на запах табака в номере для некурящих. Каков ваш первый шаг?',opts:[{t:'Искренне извиниться, немедленно организовать смену номера и уведомить хозяйственную службу.',c:true},{t:'Предложить небольшую скидку и оставить гостя в том же номере.',c:false},{t:'Объяснить, что номер прошёл проверку.',c:false},{t:'Записать жалобу и заняться ею в конце смены.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский B1',q:'Что означает «апселлинг» в гостинице?',opts:[{t:'Предложить гостю номер более высокой категории или дополнительную услугу для улучшения пребывания и увеличения дохода.',c:true},{t:'Добавлять скрытые сборы к счёту.',c:false},{t:'Продавать сувениры на стойке.',c:false},{t:'Делать повышение только после жалобы.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский B1',q:'Прибывает VIP-гость. Чем ваша процедура заезда отличается от стандартной?',opts:[{t:'Приветствовать по имени, лично проводить, подготовить предпочтения заранее, выполнить все пометки профиля.',c:true},{t:'Ускорить оформление заезда.',c:false},{t:'Позволить сразу пройти в номер без формальностей.',c:false},{t:'Действовать так же, но быть дружелюбнее.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский B1',q:'Запрошенный тип номера недоступен. Как вы вежливо объясните это?',opts:[{t:'К сожалению, этот тип номера недоступен на ваши даты. Могу ли я предложить бесплатное повышение до нашего [альтернатива]?',c:true},{t:'Этот номер занят. Что ещё вы хотите?',c:false},{t:'Извините, мест нет.',c:false},{t:'Нужно было бронировать раньше.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский B1',q:'Для чего нужна политика «no-show»?',opts:[{t:'Взимать плату, когда гость с гарантированным бронированием не приезжает без предварительной отмены.',c:true},{t:'Не давать гостям-ходокам делать бронирование.',c:false},{t:'Раньше сообщать хозяйственной службе о свободных номерах.',c:false},{t:'Автоматически отменять неподтверждённые бронирования.',c:false}]},
],
b2:[
  {pos:['clerk','night','leader'],cat:'Русский B2',q:'Гость угрожает оставить негативный отзыв, если не получит бесплатную ночь. Каков наиболее подходящий ответ?',opts:[{t:'Признать обеспокоенность, разобраться в ситуации, предложить реальное решение в рамках политики — не уступать угрозе.',c:true},{t:'Немедленно предоставить бесплатную ночь.',c:false},{t:'Сообщить, что отзывы не влияют на отель.',c:false},{t:'Вызвать охрану.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский B2',q:'В чём ключевое различие между «гарантированным» и «предоплаченным» бронированием?',opts:[{t:'Гарантированное бронирование обеспечивается кредитной картой с расчётом при выезде; предоплаченное — полная оплата при бронировании.',c:true},{t:'Гарантированное не требует никакой оплаты.',c:false},{t:'Предоплаченные допускают полный возврат в любое время.',c:false},{t:'Оба термина операционно взаимозаменяемы.',c:false}]},
  {pos:['night','leader'],cat:'Русский B2',q:'В ходе ночного аудита вы обнаружили существенное расхождение в отчёте о выручке. Каков правильный порядок действий?',opts:[{t:'Сверить все транзакции, задокументировать расхождения с временными метками, доложить дежурному менеджеру, подготовить письменный отчёт для утренней смены.',c:true},{t:'Тихо скорректировать цифры для балансировки отчёта.',c:false},{t:'Оставить краткую записку на столе утреннего менеджера.',c:false},{t:'Сообщать только при превышении установленного порогового значения.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский B2',q:'Как законы о защите данных, такие как GDPR, влияют на работу стойки регистрации?',opts:[{t:'Данные гостей должны собираться с явного согласия, надёжно храниться, использоваться исключительно в заявленных целях и удаляться по запросу — нарушения влекут существенные правовые последствия.',c:true},{t:'GDPR распространяется только на цифровой маркетинг.',c:false},{t:'Копии паспортов можно свободно передавать третьим лицам.',c:false},{t:'Правила хранения касаются только корпоративных клиентов.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский B2',q:'Долгосрочный гость трижды за два дня сообщает об одной и той же неисправности. Как вы поступаете?',opts:[{t:'Взять личную ответственность, срочно эскалировать в техслужбу и дежурному менеджеру, отслеживать до устранения, проактивно информировать гостя.',c:true},{t:'Каждый раз регистрировать жалобу и ждать ответа от техслужбы.',c:false},{t:'При втором обращении предложить смену номера.',c:false},{t:'Извиниться и объяснить, что техслужба очень занята.',c:false}]},
],
c1:[
  {pos:['clerk','night','leader'],cat:'Русский C1',q:'Изложите операционное различие между «стратегическим овербукингом» и «перепродажей» новому супервайзеру, включая профиль рисков каждого понятия.',opts:[{t:'Стратегический овербукинг — практика управления доходами, откалиброванная по валидированной истории неявок и отмен; перепродажа — принятие бронирований сверх мощности без эмпирического обоснования, что создаёт юридические и репутационные риски.',c:true},{t:'Оба термина описывают идентичные практики в разных каналах дистрибуции.',c:false},{t:'Овербукинг категорически незаконен; перепродажа — допустимая коммерческая тактика.',c:false},{t:'Различие академическое и не имеет практической значимости для персонала стойки.',c:false}]},
  {pos:['leader'],cat:'Русский C1',q:'Ваша команда стабильно показывает слабые результаты по конверсии апселлинга. Опишите структурированный подход к повышению эффективности.',opts:[{t:'Диагностировать первопричины через наблюдение и коучинг-беседы, провести целевое обучение по продукту и технике, установить измеримые KPI, организовать ролевые игры и привязать признание к согласованным вехам.',c:true},{t:'Немедленно выдать письменные предупреждения слабейшим сотрудникам.',c:false},{t:'В часы пик лично взять на себя задачи апселлинга.',c:false},{t:'Постепенно снижать месячные цели для восстановления уверенности команды.',c:false}]},
  {pos:['night','leader'],cat:'Русский C1',q:'Что составляет обязательный брифинг по передаче смены и почему его качество непосредственно влияет на непрерывность обслуживания?',opts:[{t:'Незавершённые задачи, перемещения VIP, открытые жалобы, технические проблемы, баланс кассы и критические инциденты — упущения создают пробелы в обслуживании, риски ответственности и подрывают доверие гостей.',c:true},{t:'Входящая смена может самостоятельно получить всю необходимую информацию через PMS.',c:false},{t:'Подписанной записи в журнале достаточно для обеспечения операционной преемственности.',c:false},{t:'Формальная документация при передаче смены требуется только для критических инцидентов безопасности.',c:false}]},
  {pos:['leader'],cat:'Русский C1',q:'OTA угрожает снизить рейтинг вашего объекта в поиске, если вы не снизите опубликованные тарифы. Опишите вашу стратегическую реакцию.',opts:[{t:'Провести аудит ценового паритета, оценить вклад OTA в чистый доход и зависимость канала, проконсультироваться с управлением доходами и вести переговоры с позиции, подкреплённой диверсификацией дистрибуции.',c:true},{t:'Согласиться на снижение тарифов для защиты краткосрочной видимости.',c:false},{t:'Немедленно убрать объект с платформы OTA.',c:false},{t:'Передать вопрос выше и ждать директивы.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский C1',q:'Дипломат с полным иммунитетом ведёт себя агрессивно по отношению к члену вашей команды. Как вы действуете?',opts:[{t:'Спокойно вмешаться, вывести сотрудника из ситуации, полно задокументировать, уведомить руководство, при физическом вреде или угрозе привлечь юридического советника.',c:true},{t:'Немедленно связаться с правоохранителями и потребовать покинуть помещение.',c:false},{t:'Ничего не предпринимать — иммунитет исключает любое вмешательство.',c:false},{t:'Принести извинения от имени сотрудника для разрядки ситуации.',c:false}]},
],
c2:[
  {pos:['leader'],cat:'Русский C2',q:'Критически оцените этическое противоречие между стимулированием персонала стойки регистрации комиссиями с апселлинга и обязательством подлинной гостецентричности, и предложите концепцию управления, которая согласует коммерческие цели с интересами гостей.',opts:[{t:'Комиссионные структуры надёжно стимулируют доходность; однако они рискуют подчинить благополучие гостей личным интересам сотрудников. Надёжная концепция обусловливает право на комиссию одновременным достижением доходных показателей и индексов удовлетворённости после пребывания.',c:true},{t:'Этическое противоречие преувеличено — коммерчески мотивированные рекомендации universally принимаются гостями.',c:false},{t:'Устранение всех финансовых стимулов — единственная этически обоснованная позиция.',c:false},{t:'Показатели удовлетворённости гостей ненадёжны и не должны обусловливать право на комиссию.',c:false}]},
  {pos:['leader'],cat:'Русский C2',q:'Постройте трёхнедельную программу преддкрытия для тридцати новых сотрудников в 505-номерном курортном отеле, сформулировав педагогическое обоснование каждого этапа.',opts:[{t:'Неделя первая: идентичность бренда, философия сервиса, интернализация СОП и аварийные протоколы — формирование когнитивных и культурных основ. Неделя вторая: интенсивное обучение PMS и системам с живыми симуляциями — трансформация знаний в процедурное мастерство. Неделя третья: сценарное ролевое взаимодействие, межотдельская интеграция и полная репетиция заезда с ежедневными структурированными разборами.',c:true},{t:'Распределить руководство по СОП в первый день и отслеживать результативность с недели второй.',c:false},{t:'Обучить исключительно руководителей смен; компетентность линейного персонала лучше всего развивается в ходе живой операционной практики.',c:false},{t:'Уплотнить весь учебный контент в первой неделе для максимальной операционной готовности.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Русский C2',q:'Проанализируйте последствия масштабного внедрения ИИ-консьержей для профессиональной идентичности и требований к компетенциям персонала стойки регистрации в предстоящее десятилетие.',opts:[{t:'Автоматизированные системы поглотят высокообъёмные транзакционные взаимодействия, фундаментально переориентировав человеческую функцию на сложное восстановление сервиса, аффективный интеллект, управление высокоценными отношениями и ситуации, требующие суждения, не поддающегося алгоритмической репликации.',c:true},{t:'Внедрение ИИ сделает роли стойки регистрации устаревшими в коммерчески обоснованные сроки.',c:false},{t:'Воздействие ограничится функциями бэк-офиса; гостевые роли обладают врождённой устойчивостью к автоматизации.',c:false},{t:'Системы ИИ-консьержей в настоящее время жизнеспособны только в сегменте бюджетного размещения.',c:false}]},
  {pos:['leader'],cat:'Русский C2',q:'Корпоративный гость на длительном проживании представляет задокументированную закономерность сбоев сервиса в трёх отделах за пять последовательных дней. Постройте комплексный ответ по восстановлению сервиса в роли руководителя смены.',opts:[{t:'Принять личную ответственность; провести структурированный диалог по восстановлению сервиса; подготовить межотдельский отчёт об инциденте с анализом первопричин; реализовать немедленные корректирующие меры; представить гостю письменный план урегулирования; брифировать генерального директора с системными рекомендациями по предотвращению.',c:true},{t:'Предложить повышение категории номера и искреннее устное извинение.',c:false},{t:'Направить гостя последовательно к каждому руководителю отдела.',c:false},{t:'Предложить гостю подать официальную письменную жалобу.',c:false}]},
  {pos:['leader'],cat:'Русский C2',q:'Сформулируйте философию управления доходами для люксового all-inclusive курорта и её прямые импликации для архитектуры KPI стойки регистрации.',opts:[{t:'Оптимизация RevPAR посредством динамического управления тарифами, стратегического канального распределения, контроля длительности проживания и детализированного прогнозирования спроса; KPI стойки должны охватывать конверсию апселлинга, доход от повышения на прибытие, вклад в ADR и индекс удовлетворённости — непрерывно отслеживаемые и причинно связанные с операционными решениями.',c:true},{t:'Единообразное ценообразование устраняет сложность управления доходами.',c:false},{t:'Управление доходами — исключительная прерогатива коммерческой функции.',c:false},{t:'All-inclusive объекты структурно изолированы от соображений управления доходами.',c:false}]},
],
},

// ════════════════════════════════════════
// TÜRKÇE — seviye arttıkça sözdizimi zorlaşır
// A1: Temel kelimeler, kısa ve basit cümleler
// C2: Akademik dil, soyut kavramlar, karmaşık sözdizimi
// ════════════════════════════════════════
tr:{
a1:[
  {pos:['clerk','night','leader'],cat:'Türkçe A1',q:'Bir misafir resepsiyona geliyor. İlk ne söylersiniz?',opts:[{t:'İyi günler! Nasıl yardımcı olabilirim?',c:true},{t:'Ne istiyorsunuz?',c:false},{t:'Adınız, lütfen.',c:false},{t:'Bekleyin.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe A1',q:'Misafir "Oda istiyorum" diyor. Ne sorarsınız?',opts:[{t:'Tabii! Kaç gece için?',c:true},{t:'Paran var mı?',c:false},{t:'Sonra gelin.',c:false},{t:'Dolu.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe A1',q:'"Check-out" ne demektir?',opts:[{t:'Otelden ayrılmak ve ödemek.',c:true},{t:'Yemek sipariş etmek.',c:false},{t:'Anahtar almak.',c:false},{t:'Havuza gitmek.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe A1',q:'Misafir "Havuz nerede?" diye soruyor. Ne dersiniz?',opts:[{t:'Dışarıda, sağda.',c:true},{t:'Bilmiyorum.',c:false},{t:'Benim işim değil.',c:false},{t:'Güvenliğe sorun.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe A1',q:'Hangi kelime "oda ayırtma" anlamına gelir?',opts:[{t:'Rezervasyon',c:true},{t:'Restoran',c:false},{t:'Resepsiyon',c:false},{t:'Rekreasyon',c:false}]},
],
a2:[
  {pos:['clerk','night','leader'],cat:'Türkçe A2',q:'Misafir odasından memnun değil. İlk ne söylersiniz?',opts:[{t:'Üzgünüm. Hemen yardımcı oluyorum.',c:true},{t:'Oda iyi.',c:false},{t:'Daha iyi seçmeliydiniz.',c:false},{t:'Bu benim sorunum değil.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe A2',q:'Telefona profesyonelce nasıl cevap verirsiniz?',opts:[{t:'İyi akşamlar, resepsiyon, ben [isim]. Nasıl yardımcı olabilirim?',c:true},{t:'Alo, ne lazım?',c:false},{t:'Evet, buyurun.',c:false},{t:'Resepsiyon, konuşun.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe A2',q:'"Uyandırma servisi" ne demektir?',opts:[{t:'Misafiri istediği saatte telefonla uyandırmak.',c:true},{t:'Yangın alarmı.',c:false},{t:'Oda hazır bildirimi.',c:false},{t:'Misafir şikayeti.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe A2',q:'Misafir bir gece daha kalmak istiyor. Ne yaparsınız?',opts:[{t:'Müsaitliği kontrol edip seçenekleri söylerim.',c:true},{t:'Kontrol etmeden hayır derim.',c:false},{t:'Yarın aramasını söylerim.',c:false},{t:'Başka otele gönderirim.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe A2',q:'Misafirin kartı reddedildi. Nasıl tepki verirsiniz?',opts:[{t:'Sessizce söyler, başka ödeme yolu öneririm.',c:true},{t:'Herkes duysun diye yüksek sesle söylerim.',c:false},{t:'Gitmesini isterim.',c:false},{t:'Belgersiz nakit alırım.',c:false}]},
],
b1:[
  {pos:['clerk','night','leader'],cat:'Türkçe B1',q:'Sigara içilmeyen odada sigara kokusu olduğunu şikayet eden misafire ilk adımda ne yaparsınız?',opts:[{t:'Samimiyetle özür diler, anında oda değişikliği ayarlar, kat hizmetlerini bilgilendiririm.',c:true},{t:'Küçük indirim teklif eder, aynı odada bırakırım.',c:false},{t:'Odanın kontrol edildiğini söylerim.',c:false},{t:'Şikayeti not alır, vardiya sonunda hallederim.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe B1',q:'Otelcilik bağlamında "üst satış" ne anlama gelir?',opts:[{t:'Misafirin deneyimini iyileştirmek ve geliri artırmak için daha üst kategori oda veya ek hizmet proaktif önermek.',c:true},{t:'Faturaya gizli ücretler eklemek.',c:false},{t:'Resepsiyonda otel ürünleri satmak.',c:false},{t:'Yalnızca şikayet sonrası oda yükseltmek.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe B1',q:'VIP misafir geliyor. Check-in prosedürünüz nasıl farklılaşır?',opts:[{t:'İsimle karşılar, odaya bizzat eşlik eder, tercihleri önceden hazırlar, tüm profil notlarını uygularım.',c:true},{t:'Check-in\'i daha hızlı yaparım.',c:false},{t:'Direkt odaya gitmesine izin veririm.',c:false},{t:'Aynı adımları izler, daha samimi olurum.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe B1',q:'Talep edilen oda tipi müsait değil. Bunu nasıl kibarca bildirirsiniz?',opts:[{t:'Maalesef bu oda tipi bu tarihlerde müsait değil. Size [alternatif] kategorisine ücretsiz yükseltme teklif edebilir miyim?',c:true},{t:'O oda dolu, başka ne istiyorsunuz?',c:false},{t:'Üzgünüm, tamamen doluyuz.',c:false},{t:'Daha erken rezervasyon yaptırmalıydınız.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe B1',q:'"No-show" politikasının amacı nedir?',opts:[{t:'Garantili rezervasyonu olan ama önceden iptal etmeden gelmeyen misafirden ücret alarak otel gelirini korumak.',c:true},{t:'Walk-in misafirlerin rezervasyon yapmasını önlemek.',c:false},{t:'Kat hizmetlerini boş odalar hakkında daha erken bilgilendirmek.',c:false},{t:'Onaysız rezervasyonları otomatik iptal etmek.',c:false}]},
],
b2:[
  {pos:['clerk','night','leader'],cat:'Türkçe B2',q:'Misafir olumsuz yorum yazacağını söyleyerek bedava gece talep ediyor. En uygun tepki nedir?',opts:[{t:'Endişeyi kabul eder, sorunu araştırır, politika dahilinde gerçek çözüm sunar; tehdide boyun eğmem.',c:true},{t:'Kötü yorumu önlemek için hemen bedava gece veririm.',c:false},{t:'Yorumların oteli etkilemediğini söylerim.',c:false},{t:'Güvenliği devreye sokarım.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe B2',q:'"Garantili rezervasyon" ile "ön ödemeli rezervasyon" arasındaki temel fark nedir?',opts:[{t:'Garantili rezervasyonda kredi kartı güvence sağlar, çıkışta ücretlendirilir; ön ödemeli rezervasyonda tam tutar rezervasyon anında alınır.',c:true},{t:'Garantili rezervasyon hiç ödeme gerektirmez.',c:false},{t:'Ön ödemeli rezervasyonlar her zaman tam iade ile iptal edilebilir.',c:false},{t:'İkisi operasyonel olarak özdeştir.',c:false}]},
  {pos:['night','leader'],cat:'Türkçe B2',q:'Gece denetiminde gelir raporunda önemli bir tutarsızlık keşfettiniz. Doğru prosedür nedir?',opts:[{t:'Tüm işlem kayıtlarını çapraz kontrol eder, her tutarsızlığı zaman damgasıyla belgeler, nöbet müdürüne eskalasyon yapar, sabah ekibi için yazılı istisna raporu hazırlarım.',c:true},{t:'Raporu dengelemek için rakamları sessizce düzeltirim.',c:false},{t:'Sabah müdürünün masasına kısa not bırakırım.',c:false},{t:'Yalnızca belirli bir eşiği aşarsa bildiririm.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe B2',q:'KVKK/GDPR gibi veri koruma mevzuatı resepsiyon operasyonlarını nasıl etkiler?',opts:[{t:'Misafir verileri açık rıza ile toplanmalı, güvenle saklanmalı, yalnızca belirtilen amaçla kullanılmalı, talep üzerine silinmeli; ihlaller ciddi hukuki sonuçlar doğurur.',c:true},{t:'Mevzuat yalnızca dijital pazarlamayı kapsar, resepsiyonla ilgisi yoktur.',c:false},{t:'Pasaport kopyaları üçüncü taraflarla serbestçe paylaşılabilir.',c:false},{t:'Saklama kuralları yalnızca kurumsal hesap sahipleri için geçerlidir.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe B2',q:'Uzun süreli bir misafir iki gün içinde aynı bakım arızasını üç kez bildiriyor. Nasıl hareket edersiniz?',opts:[{t:'Kişisel sorumluluk alır, bakım ve nöbet müdürüne acilen eskalasyon yapar, çözülene kadar takip eder, misafiri proaktif bilgilendiririm.',c:true},{t:'Her şikayeti kayıt altına alır, bakımın yanıt vermesini beklerim.',c:false},{t:'İkinci bildirimde oda değişikliği teklif ederim.',c:false},{t:'Özür diler, bakımın çok meşgul olduğunu açıklarım.',c:false}]},
],
c1:[
  {pos:['leader'],cat:'Türkçe C1',q:'Yeni terfi eden bir süpervizöre "stratejik overbooking" ile "fazla satış" arasındaki operasyonel farkı, her birinin risk profilini de kapsayacak biçimde açıklayınız.',opts:[{t:'Stratejik overbooking, doğrulanmış geçmiş no-show ve iptal verilerine dayanan veri odaklı bir gelir yönetimi uygulamasıdır; fazla satış, ampirik dayanak olmaksızın kapasite üzerinde rezervasyon kabulüdür ve tesis için ciddi misafir ilişkileri ile hukuki riskler taşır.',c:true},{t:'Her iki terim, farklı dağıtım kanallarında uygulanan özdeş uygulamaları tanımlamaktadır.',c:false},{t:'Overbooking kategorik olarak yasadışıdır; fazla satış ise izin verilebilir bir ticari taktiktir.',c:false},{t:'Ayrım akademik niteliktedir ve resepsiyon personeli için pratik önemi yoktur.',c:false}]},
  {pos:['night','leader'],cat:'Türkçe C1',q:'Vazgeçilmez bir vardiya devir teslimini oluşturan unsurlar nelerdir ve kalitesi hizmet sürekliliğini neden doğrudan etkiler?',opts:[{t:'Bekleyen görevler, VIP hareketleri, açık şikayetler, bakım sorunları, kasa bakiyesi ve kritik olaylar; eksiklikler hizmet boşluklarına, sorumluluk risklerine ve misafir güveninin aşınmasına yol açar.',c:true},{t:'Gelen vardiya tüm gerekli bağlamı PMS üzerinden bağımsız olarak alabilir.',c:false},{t:'İmzalanmış bir kayıt defteri girişi operasyonel sürekliliği sağlamak için yeterlidir.',c:false},{t:'Yalnızca güvenlik açısından kritik olaylar devir teslimde resmi belgeleme gerektirir.',c:false}]},
  {pos:['leader'],cat:'Türkçe C1',q:'Ekibiniz üst satış dönüşüm metriklerinde sürekli zayıf performans gösteriyor. Yapılandırılmış bir performans iyileştirme yaklaşımı öneriniz.',opts:[{t:'Gözlem ve koçluk görüşmeleriyle kök nedenleri teşhis eder, ürün bilgisi ve teknik odaklı eğitim verir, ölçülebilir KPI\'lar belirler, yapılandırılmış rol yapma senaryoları uygular ve tanımayı belirlenen performans hedeflerine bağlarım.',c:true},{t:'Caydırıcı etki yaratmak amacıyla en zayıf çalışanlara anında yazılı ihtarname düzenlerim.',c:false},{t:'Yoğun dönemlerde üst satış görevlerini şahsen üstlenirim.',c:false},{t:'Ekip güvenini yenilemek için aylık hedefleri kademeli olarak düşürürüm.',c:false}]},
  {pos:['leader'],cat:'Türkçe C1',q:'Bir OTA, yayınlanan tarifeleri düşürmediğiniz takdirde tesisinizin arama sıralamasını düşüreceğini söylüyor. Stratejik tepkinizi açıklayınız.',opts:[{t:'Tarife parité denetimi yapar, OTA\'nın net gelir katkısını ve kanal bağımlılığını değerlendirir, gelir yönetimiyle koordine olur ve dağıtım çeşitlendirmesiyle desteklenen bir konumdan müzakere ederim; baskı altında taviz vermem.',c:true},{t:'Kısa vadeli görünürlüğü korumak için tarife indirimine razı olurum.',c:false},{t:'Tesisi OTA platformundan derhal kaldırırım.',c:false},{t:'Konuyu üste ileterek direktif beklerim.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe C1',q:'Tam diplomatik dokunulmazlığı olan bir misafir ekip üyenize saldırgan davranıyor. Nasıl hareket edersiniz?',opts:[{t:'Sakin biçimde müdahale eder, ekip üyesini durumdan çıkarır, kapsamlı belgeleme yapar, yönetimi bilgilendirir; fiziksel zarar veya güvenilir tehdit durumunda hukuk danışmanını devreye alırım.',c:true},{t:'Derhal kolluk kuvvetlerini arar ve diplomatın binayı terk etmesini talep ederim.',c:false},{t:'Hiçbir eylemde bulunmam; dokunulmazlık her türlü müdahaleyi dışlamaktadır.',c:false},{t:'Durumu yatıştırmak için ekip üyesi adına özür dilerim.',c:false}]},
],
c2:[
  {pos:['leader'],cat:'Türkçe C2',q:'Resepsiyon personelini üst satış komisyonuyla teşvik etmenin özünde yatan etik gerilimi ile gerçek misafir odaklılık yükümlülüğünü eleştirel biçimde değerlendiriniz ve ticari hedeflerle misafir merkeziyetini uzlaştıran bir yönetişim çerçevesi öneriniz.',opts:[{t:'Komisyon yapıları güvenilir biçimde gelir performansı üretir; ancak misafir refahını kişisel ücret çıkarına tabi kılma riskini taşır. Sağlam bir çerçeve, komisyon hakkını gelir hedeflerinin ve konaklama sonrası memnuniyet endekslerinin eş zamanlı başarısına bağlamalıdır.',c:true},{t:'Etik gerilim abartılıdır; ticari güdümlü tavsiyeler misafirler tarafından evrensel kabul görür.',c:false},{t:'Tüm finansal teşviklerin kaldırılması tek etik savunulabilir tutumu oluşturur.',c:false},{t:'Misafir memnuniyet metrikleri güvenilmez göstergelerdir ve komisyon hakkını koşullandırmamalıdır.',c:false}]},
  {pos:['leader'],cat:'Türkçe C2',q:'505 odalı bir resort\'ta otuz yeni çalışan için üç haftalık ön açılış onboarding programı tasarlayınız ve her aşamanın pedagojik gerekçesini dile getiriniz.',opts:[{t:'Birinci hafta: marka kimliği, servis felsefesi, SOP içselleştirme ve acil prosedürler — bilişsel ve kültürel temeller. İkinci hafta: canlı simülasyonlu PMS ve sistem eğitimi — bilgiyi prosedürel beceriye dönüştürme. Üçüncü hafta: senaryo bazlı rol yapma, departmanlar arası entegrasyon ve yapılandırılmış günlük değerlendirmelerle tam provası yapılan check-in egzersizi.',c:true},{t:'Birinci günde SOP kitabını dağıtmak ve ikinci haftadan itibaren performansı izlemek yeterlidir.',c:false},{t:'Yalnızca vardiya liderlerini eğitmek; hat personeli yetkinliği canlı operasyonel deneyimle geliştirilir.',c:false},{t:'Tüm eğitim içeriğini birinci haftaya sıkıştırmak.',c:false}]},
  {pos:['clerk','night','leader'],cat:'Türkçe C2',q:'Geniş ölçekli YZ konsiyer dağıtımının önümüzdeki on yılda resepsiyon personelinin mesleki kimliği ve yetkinlik gereksinimleri açısından sonuçlarını analiz ediniz.',opts:[{t:'Otomatik sistemler yüksek hacimli işlemsel etkileşimleri absorbe ederek insan fonksiyonunu kararlı biçimde karmaşık servis iyileştirme, duyuşsal zeka, yüksek değerli ilişki yönetimi ve algoritmik replikasyona direnen yargı yoğun senaryolara yönlendirecektir.',c:true},{t:'YZ dağıtımı, resepsiyon rollerini ticari açıdan sürdürülebilir bir zaman dilimi içinde işlevsiz kılacaktır.',c:false},{t:'Etki arka ofis fonksiyonlarıyla sınırlı kalacak; misafir odaklı roller özünde otomasyona dirençlidir.',c:false},{t:'YZ konsiyer sistemleri şu anda yalnızca bütçe konaklama segmentinde uygulanabilirdir.',c:false}]},
  {pos:['leader'],cat:'Türkçe C2',q:'Lüks all-inclusive bir resort için gelir yönetimi felsefesi oluşturunuz ve bunun resepsiyon KPI mimarisine doğrudan yansımalarını açıklayınız.',opts:[{t:'Dinamik tarife yönetimi, stratejik kanal dağıtımı, kalış süresi kontrolleri ve ayrıntılı talep tahminleriyle RevPAR optimizasyonu; resepsiyon KPI\'ları üst satış dönüşüm oranını, geliş başına yükseltme gelirini, ADR katkısını ve misafir memnuniyet endeksini kapsamalı; her biri sürekli izlenmeli ve operasyonel kararlarla nedensel olarak bağlantılı tutulmalıdır.',c:true},{t:'Tekdüze oda fiyatlandırması gelir yönetimi karmaşıklığını ortadan kaldırır.',c:false},{t:'Gelir yönetimi ticari fonksiyonun münhasır alanıdır.',c:false},{t:'All-inclusive tesisler yapısal olarak gelir yönetimi gereksinimlerinden yalıtılmıştır.',c:false}]},
  {pos:['leader'],cat:'Türkçe C2',q:'Uzun süreli bir kurumsal misafir, beş ardışık gün boyunca üç departmanda belgelenmiş servis başarısızlığı örüntüsü sunuyor. Vardiya lideri olarak kapsamlı bir servis iyileştirme yanıtı oluşturunuz.',opts:[{t:'Kişisel sorumluluk üstlenir; yapılandırılmış iyileştirme diyaloğu yürütür; kök neden analiziyle departmanlar arası olay raporu hazırlar; anlık düzeltici eylemler uygular; misafire yazılı iyileştirme planı sunar; genel müdürü sistemik önleme tavsiyeleriyle bilgilendirir.',c:true},{t:'Oda kategori yükseltmesi ve samimi sözlü özür sunarım.',c:false},{t:'Misafiri sırayla her ilgili departman müdürüne yönlendiririm.',c:false},{t:'Misafiri resmi yazılı şikayet sunmaya davet ederim.',c:false}]},
],
},



// ── Türkçe Otelcilik Soruları ──
hosp_tr:{

// ════════════════════════════════════════
// SIAM ELEGANCE — CLERK
// Ultra 5* All-Inclusive, Belek, Türk lüksü
// Misafir profili: Avrupalı, tekrar gelenler, SPA yoğun, yüksek beklenti
// ════════════════════════════════════════
siam_clerk:[
  {pos:['clerk'],cat:'Siam Elegance — Karşılama',q:'Siam Elegance\'ta tekrar gelen bir misafir check-in yapıyor. PMS profilinde özel tercihler kayıtlı. Doğru yaklaşım nedir?',opts:[
    {t:'Misafiri ismiyle karşılar, notları önceden uygular, tercihlerini tekrar sormadan "Her şey hazır" derim.',c:true},
    {t:'Misafirden tercihlerini güncellemesini isteyerek profili tazelemek en sağlıklı yoldur çünkü tercihler değişmiş olabilir.',c:false},
    {t:'Standart check-in yapar, sonra tercihleri sorarım; önceki ziyaretle bu seferi farklı olabilir.',c:false},
    {t:'Profildeki notları süpervizöre bildiririm, o misafiri karşılasın.',c:false}
  ]},
  {pos:['clerk'],cat:'Siam Elegance — Ultra AI',q:'Ultra All-Inclusive misafir "infinity pool özel bölgesi kullanım saatleri nedir?" diye soruyor ama siz bu konuda emin değilsiniz. Ne yaparsınız?',opts:[
    {t:'"Hemen doğru bilgiyi alıyorum" der, ilgili departmanı arar, 2 dakika içinde net cevabı veririm.',c:true},
    {t:'"Zaten her şey dahil, dilediğiniz saatte kullanabilirsiniz" derim; böylece misafir memnun ayrılır.',c:false},
    {t:'Misafiri doğrudan havuz görevlisine yönlendiririm; o daha iyi bilir.',c:false},
    {t:'Uygulamayı indirmesini öneririm; tüm detaylar dijital rehberde var.',c:false}
  ]},
  {pos:['clerk'],cat:'Siam Elegance — Servis',q:'Siam Elegance\'ta akşam 22:30\'da misafir "odama çilek ve şampanya istiyorum" diyor. Alakart servis o saat için kapalı. Ne yaparsınız?',opts:[
    {t:'Nöbet müdürüyle koordineli alternatif çözüm üretir, misafiri bilgilendiririm; "hayır" demek son seçenek.',c:true},
    {t:'"Bu saatte alakart kapalı, sabah 08:00\'de açılıyor" diyerek durumu açıklarım.',c:false},
    {t:'Misafiri 24 saat açık olan snack bara yönlendiririm; çilek yerine meyve tabağı sunabilirler.',c:false},
    {t:'Oda servisi menüsünde alternatif ürün öneririm; şampanya yerine şarap da olabilir.',c:false}
  ]},
  {pos:['clerk'],cat:'Siam Elegance — VIP',q:'Bir misafir "Balayı paketi aldık ama odada hiçbir hazırlık yok" diyor. Hata rezervasyon departmanında. İlk tepkiniz nedir?',opts:[
    {t:'Önce "Çok üzgünüm, hemen hallederiz" der, odaya ekibi yönlendirir, misafiri beklerken özür içecekleri sunarım.',c:true},
    {t:'"Rezervasyon detaylarınızı incelememiz lazım; sisteme bakayım" diyerek önce kaydı doğrularım.',c:false},
    {t:'Rezervasyon departmanını ararım; hatanın kimin kaynaklı olduğunu netleştirip süreci başlatırım.',c:false},
    {t:'"Odanızı hemen hazırlatıyorum, 20 dakika lobide bekler misiniz?" derim ve süreci başlatırım.',c:false}
  ]},
  {pos:['clerk'],cat:'Siam Elegance — Fatura',q:'Misafir check-out\'ta minibarda içmediği ürünlerin faturasına yansıtıldığını söylüyor. Kuyruğun gözetmektedir. Ne yaparsınız?',opts:[
    {t:'Misafiri sessizce özel alana alır, faturayı inceler; hata varsa anında düzeltirim.',c:true},
    {t:'"Lütfen biraz bekleyin; kat hizmetlerine minibar kontrolü yaptırmam gerekiyor" derim.',c:false},
    {t:'"Sistem otomatik kayıt yapıyor, muhtemelen kocanız/çocuğunuz tüketmiş olabilir" derim.',c:false},
    {t:'Şikayeti not alır, müdür onayı sonrası iade yapılacağını bildiririm.',c:false}
  ]},
],

// ════════════════════════════════════════
// TUI BLUE MAVISS — CLERK
// TUI Blue konsept, Avrupalı charter misafiri, brand standartları, dijital entegrasyon
// ════════════════════════════════════════
tui_clerk:[
  {pos:['clerk'],cat:'TUI Blue — Blue Feel Good',q:'TUI Blue "Blue Feel Good" felsefesine göre misafir check-in sırasında resepsiyonistten beklenen davranış nedir?',opts:[
    {t:'İsimle hitap, göz teması, proaktif bilgi; prosedürü kişiselleştirilmiş bir deneyime dönüştürmek.',c:true},
    {t:'Check-in\'i mümkün olan en kısa sürede tamamlayarak misafiri odasına göndermek; zaman kaybetmemek.',c:false},
    {t:'Önce TUI kalite formunu doldurmak, ardından odaya yönlendirmek; evrak eksiksiz olmalı.',c:false},
    {t:'Misafiri sıcak karşılamak ve tesis tanıtımını tam olarak yapmak; tüm noktaları sırasıyla anlatmak.',c:false}
  ]},
  {pos:['clerk'],cat:'TUI Blue — Dijital',q:'TUI App üzerinden online check-in yapan misafirin bazı alanları eksik. Check-in\'de ne yaparsınız?',opts:[
    {t:'Eksikleri kibarca tamamlar, PMS\'e işler, akışı durdurmadan deneyimi sürdürürüm.',c:true},
    {t:'"Online check-in eksik kalmış, baştan doldurmamız gerekiyor" diyerek formu yeniden açarım.',c:false},
    {t:'Misafiri IT destek hattına yönlendiririm; uygulama hatası teknik ekibin sorumluluğunda.',c:false},
    {t:'Eksik alanları boş bırakarak check-in\'i tamamlarım; misafir sonra tamamlayabilir.',c:false}
  ]},
  {pos:['clerk'],cat:'TUI Blue — Quality Score',q:'TUI Quality Score\'u düşüren en kritik faktörlerden biri nedir ve resepsiyonist buna nasıl katkı sağlar?',opts:[
    {t:'İlk temas kalitesi; isimle karşılama, doğru bilgi ve şikayet çözüm hızı skoru doğrudan etkiler.',c:true},
    {t:'Restoran kalitesi ve oda temizliği; bunlar skorun büyük bölümünü oluşturur, resepsiyonun etkisi azdır.',c:false},
    {t:'TUI Quality Score yalnızca yılsonu değerlendirmede işlenir; günlük operasyonla bağlantısı yoktur.',c:false},
    {t:'Misafirin kişisel beklentileri belirleyicidir; resepsiyonun yapabileceği sınırlıdır.',c:false}
  ]},
  {pos:['clerk'],cat:'TUI Blue — Local Living',q:'Bir TUI Blue misafiri "buradaki gibi yerlere gitmeyi değil, gerçek Antalya\'yı görmek istiyorum" diyor. Doğru yanıt nedir?',opts:[
    {t:'Kişiselleştirilmiş yerel deneyim önerileri sunarım: pazarlar, koylar, yerel restoranlar; standart tur kataloğu değil.',c:true},
    {t:'Tur masasına yönlendiririm; uzmanlaşmış rehberler daha iyi bilgi verir.',c:false},
    {t:'TUI\'nin önerdiği yerlerin güvenli ve kaliteli olduğunu belirterek resmi tur kataloğunu öneririm.',c:false},
    {t:'"Şehir merkezi karmaşık olabilir, tesis içi aktiviteler de çok güzel" derim.',c:false}
  ]},
  {pos:['clerk'],cat:'TUI Blue — Servis',q:'TUI Blue Maviss\'te check-in\'de Welcome Drink ve tesis tanıtımı standarttır. Misafir "atlayalım" derse ne yaparsınız?',opts:[
    {t:'"Tabii ki, oda kartınız hazır; ihtiyacınızda buradayım." Tercihine saygı gösteririm.',c:true},
    {t:'"Bu prosedür TUI standardı, 5 dakika alır" diyerek kısa tutarak yine de yapmamazı istemem.',c:false},
    {t:'"Anlaşıldı" diyerek odaya uğurlarım ama tanıtımı kağıt olarak veririm.',c:false},
    {t:'Müdürü bilgilendiririm; standart prosedürü atlayıp atlamamamı o karar versin.',c:false}
  ]},
],

// ════════════════════════════════════════
// SIAM ELEGANCE — NIGHT
// Gece denetimi, yüksek sezon yoğunluğu, bağımsız karar
// ════════════════════════════════════════
siam_night:[
  {pos:['night'],cat:'Siam Elegance — Night Audit',q:'Night audit sırasında bir misafirin hesabında aynı SPA hizmeti iki kez fatura edilmiş. Ne yaparsınız?',opts:[
    {t:'Çift kaydı belgeler, PMS\'de düzeltme yapar, nöbet raporuna işler, sabah müdüre bildiririm.',c:true},
    {t:'Misafiri uyandırıp bilgilendiririm; şeffaflık önemli, hata kabul etmek güven oluşturur.',c:false},
    {t:'Faturayı sabaha bırakırım; SPA onaylamadan düzeltme yapmak prosedüre aykırı olabilir.',c:false},
    {t:'SPA departmanını arayarak onay aldıktan sonra düzeltme yaparım.',c:false}
  ]},
  {pos:['night'],cat:'Siam Elegance — Acil',q:'Gece 02:00\'de lobide ağlayan yalnız bir misafir var. Yaklaşımınız?',opts:[
    {t:'Sessizce yaklaşır, "Yardımcı olabilir miyim?" derim; dinler, gerekirse nöbet müdürünü devreye alırım.',c:true},
    {t:'Önce güvenlik personelini gönderirim; durum bilinmeden yaklaşmak riskli olabilir.',c:false},
    {t:'Odaya dönmesini nazikçe öneririm; lobi sakin olmalı, diğer misafirler etkilenebilir.',c:false},
    {t:'Uzaktan gözlemler; kendiliğinden geçebilir, müdahale şart değil.',c:false}
  ]},
  {pos:['night'],cat:'Siam Elegance — Doluluk',q:'Gece denetiminde PMS doluluk verisi ile fiziksel oda durumu arasında tutarsızlık var. Ne yaparsınız?',opts:[
    {t:'Fiziksel oda listesiyle PMS\'i karşılaştırır, tutarsızlıkları belgeler, gerekirse güvenlikle kontrol ederim.',c:true},
    {t:'Sistem taraflı olduğunu varsayarak PMS\'i esas alır, sabaha bırakırım.',c:false},
    {t:'Tüm boş görünen odaları "dolu" olarak işaretler, hata riskini elimine ederim.',c:false},
    {t:'Kat hizmetlerini arayıp onay alarak sistemi güncellemeye çalışırım.',c:false}
  ]},
  {pos:['night'],cat:'Siam Elegance — Senaryo',q:'Gece walk-in misafir geliyor, sistemde oda yok. Ancak fiziksel olarak 1 oda müsait. Ne yaparsınız?',opts:[
    {t:'Walk-in prosedürünü uygular, kimlik ve ödemeyi alır, PMS\'e doğru kaydeder, nöbet raporuna eklerim.',c:true},
    {t:'"Sistem dolu gösteriyor, gelemeyiz" diyerek özür dilerim; hata sistemin.',c:false},
    {t:'Müdürü uyandırırım; izinsiz oda açmak prosedüre aykırı.',c:false},
    {t:'Misafiri yakın otele yönlendiririm; gecenin bu saatinde risk almak doğru değil.',c:false}
  ]},
  {pos:['night'],cat:'Siam Elegance — Kriz',q:'Gece yarısı bir misafir akut rahatsızlık geçiriyor. Kardiyak belirti var. İlk yapmanız gereken nedir?',opts:[
    {t:'112\'yi aramak.',c:true},
    {t:'Otel hekimini aramak; akut durumda medikal protokol önceliklidir, dışarıya açmadan önce iç kaynaklar denenmeli.',c:false},
    {t:'Nöbet müdürünü uyandırmak; yetkili kişi olmadan kritik kararlar alınmamalı.',c:false},
    {t:'Misafirin yakınlarını odadan uyandırarak durumu bildirmek; aile önce haberdar edilmeli.',c:false}
  ]},
],

// ════════════════════════════════════════
// TUI BLUE MAVISS — NIGHT
// Charter operasyonları, TUI sistemleri, Avrupalı misafir profili, gece bağımsızlığı
// ════════════════════════════════════════
tui_night:[
  {pos:['night'],cat:'TUI Blue — Charter Operasyon',q:'TUI charter uçuşu 4 saat gecikecek, 48 misafir 06:00\'da geliyor. İlk yapmanız gereken nedir?',opts:[
    {t:'Kat hizmetlerini, karşılama ikramlarını ve transfer koordinasyonunu organize etmek.',c:true},
    {t:'TUI temsilcisini aramak; gecikme bildiriminin resmi kanaldan gelmesi gerekiyor.',c:false},
    {t:'Sabah vardiyasına not bırakmak; gece ekibinin kapasitesi bu kadar misafir için yetmez.',c:false},
    {t:'Otobüs şirketini arayarak transferi iptal edip yeniden planlamak.',c:false}
  ]},
  {pos:['night'],cat:'TUI Blue — Sistem Kesintisi',q:'Gece TUI rezervasyon sistemine erişim kesildi. Rezervasyonu olan misafir geliyor. Ne yaparsınız?',opts:[
    {t:'Offline yedek kayıtları kullanır, manuel prosedürle check-in yapar, tüm detayları nöbet raporuna not alırım.',c:true},
    {t:'"Sistem çevrimdışı, sabah 07:00\'de tekrar gelin" derim; hatalı işlem yapmak daha kötü sonuç doğurur.',c:false},
    {t:'TUI acil hattını arayıp sistemin düzelmesini bekler, bu süre zarfında misafiri lobide ağırlarım.',c:false},
    {t:'Misafirin rezervasyon numarasını alır, sisteme girmeden odaya yönlendiririm; sabah kaydı tamamlarım.',c:false}
  ]},
  {pos:['night'],cat:'TUI Blue — Tur Temsilcisi',q:'Gece TUI tur temsilcisi bir grup şikayetini acilen iletmek için sizi arıyor. Doğru yaklaşım?',opts:[
    {t:'Şikayeti not alır, nöbet müdürünü bilgilendirir, sabah öncelikli brifinge eklerim.',c:true},
    {t:'"Sabah yöneticiyle görüşebilirsiniz" derim; gece resepsiyonunun yetki alanı dışında.',c:false},
    {t:'Şikayeti TUI merkez hattına yönlendiririm; resmi kanal burası.',c:false},
    {t:'Durumu kendi inisiyatifimle çözmeye çalışırım; müdürü uyandırmak son seçenek olmalı.',c:false}
  ]},
  {pos:['night'],cat:'TUI Blue — Anket Verisi',q:'Night audit\'ta TUI misafir memnuniyet sistemine girilmesi gereken veriler eksik. Ne yaparsınız?',opts:[
    {t:'Tamamlanabilenleri doldurur, eksikler için kaynak notunu belirtir, sabah sorumlusuna bırakırım; veri uydurmam.',c:true},
    {t:'Tüm alanları mantıklı tahminlerle doldururum; eksik veri sistem puanını düşürür.',c:false},
    {t:'Tüm anketi boş bırakırım; yarım veri yanıltıcı olabilir.',c:false},
    {t:'Sistemi geçici olarak kapatırım, sabah ekibi sıfırdan başlasın.',c:false}
  ]},
  {pos:['night'],cat:'TUI Blue — Erken Çıkış',q:'Gece misafiri erken check-out yapıyor ve kalan gecelere kısmi iade istiyor. Politika iade yok. Ne yaparsınız?',opts:[
    {t:'Politikayı açıklar, talebi kayıt altına alır, sabah müdürüne yönlendiririm; kendi inisiyatifimle onay vermem.',c:true},
    {t:'"Iade yapılamaz" diyerek konuyu hızlıca kapatırım; gece gerekli yetkiye sahip değilim.',c:false},
    {t:'Kısmi iade onaylarım; saatler geç, tartışmak verimsiz.',c:false},
    {t:'TUI merkezi müşteriyi arayıp onay alsın diye talep oluştururum.',c:false}
  ]},
],

// ════════════════════════════════════════
// SIAM ELEGANCE — SHIFT LEADER
// 5* Ultra AI operasyonel liderlik; departman koordinasyonu, revenue, kriz, misafir memnuniyeti
// ════════════════════════════════════════
siam_leader:[
  {pos:['leader'],cat:'Siam Elegance — Kriz Yönetimi',q:'Yüksek sezonda aynı anda: overbooking 3 oda, VIP arrival, lobby kuyruğu 12 kişi, 1 personel hasta. Öncelik sırası nedir?',opts:[
    {t:'VIP\'i özel hat ile al, overbooking transfer organizasyonunu başlat, sağlam personeli kuyruğa ver, hasta için destek talep et.',c:true},
    {t:'Önce kuyruğu çöz; en fazla misafir burada bekliyor, genel memnuniyet öncelikli.',c:false},
    {t:'Müdürü ara ve tüm durumu devret; bu kadar eş zamanlı kriz yetki alanını aşıyor.',c:false},
    {t:'Overbooking misafirlerine önce odada beklemelerini söyle, diğerlerini çözdükten sonra dönersin.',c:false}
  ]},
  {pos:['leader'],cat:'Siam Elegance — Misafir Memnuniyeti',q:'Siam Elegance\'ta bir misafir 5 gün boyunca farklı departmanlarda tekrar eden sorunlar bildirdi. Shift leader olarak ne yaparsınız?',opts:[
    {t:'Kişisel sorumluluk alır, structured recovery görüşmesi yapar, departmanlar arası incident raporu hazırlar, GM\'i briefler.',c:true},
    {t:'Her şikayeti ilgili departmana iletir; aynı misafirden geldikleri için önce bağlantı kurmalarını isterim.',c:false},
    {t:'Misafirden şikayetlerini yazılı olarak iletmesini isterim; sözlü bildirimler kayıt için yeterli değil.',c:false},
    {t:'Ücretsiz SPA seansı veya oda yükseltmesi teklif ederim; somut jestler en hızlı çözümdür.',c:false}
  ]},
  {pos:['leader'],cat:'Siam Elegance — Balayı Hatası',q:'Balayı paketi alan çift "odada hiçbir hazırlık yok" diyor. Hata rezervasyonda. Shift leader olarak ilk 3 dakikada ne yaparsınız?',opts:[
    {t:'Özür diler, çifti lounge\'a alır, odaya hazırlık ekibini gönderir, kişisel jesti (köpük/meyve) organize ederim; hatayı araştırmak ikinci adım.',c:true},
    {t:'Rezervasyonu sistem üzerinde kontrol ederim; paketin gerçekten alınıp alınmadığını önce doğrulamak gerekir.',c:false},
    {t:'Sorumlu rezervasyon personelini bulup müdahale ettiririm; bu onların sorumluluk alanında.',c:false},
    {t:'Standart bir özür sunar, en kısa sürede düzeltileceğini söylerim ve süreci başlatırım.',c:false}
  ]},
  {pos:['leader'],cat:'Siam Elegance — Raporlama',q:'Vardiyada ciddi bir olay yaşandı: misafir lobide düştü, yaralandı. Shift leader olarak zorunlu raporlama adımları nelerdir?',opts:[
    {t:'112 çağrısı → anında GM bildirimi → incident report (saat, tanık, eylem) → sigortacı için fotoğraflı belgeleme → vardiya notu.',c:true},
    {t:'Olay raporunu eksiksiz doldurmak yeterli; GM sadece ciddi vakalar için aranır.',c:false},
    {t:'Önce misafirin yakınlarını bilgilendirmek; aile onayı olmadan resmi kayıt açmak etik değil.',c:false},
    {t:'Güvenlik kameraları zaten kayıt yapıyor; ek belgelemeye gerek yok.',c:false}
  ]},
  {pos:['leader'],cat:'Siam Elegance — Revenue',q:'"RevPAR" nedir ve Siam Elegance gibi Ultra AI bir tesiste shift leader\'in buna katkısı nasıl olur?',opts:[
    {t:'RevPAR = doluluk × ortalama tarife; shift leader upselling, oda yükseltme ve F&B cross-sell ile katkı sağlar.',c:true},
    {t:'RevPAR gelir yönetimi departmanının metriğidir; shift leader\'in operasyonel etkisi yoktur.',c:false},
    {t:'RevPAR sadece doluluk oranını gösterir; oda fiyatıyla ilgisi yoktur.',c:false},
    {t:'Ultra AI\'da ek satış yapılmaz; her şey pakete dahil olduğu için RevPAR sabit kalır.',c:false}
  ]},
],

// ════════════════════════════════════════
// TUI BLUE MAVISS — SHIFT LEADER
// TUI brand operasyonu, pre-opening süreç, quality audit, Avrupalı misafir profili
// ════════════════════════════════════════
tui_leader:[
  {pos:['leader'],cat:'TUI Blue — Brand Audit',q:'TUI Brand Audit haftası. Denetçi bugün geliyor. Ekibiniz hazırlıksız görünüyor. Shift leader olarak sabah 07:00\'de ne yaparsınız?',opts:[
    {t:'15 dakikalık hızlı brifing: kritik SOP\'ları hatırlatır, fiziksel alanı tarar, her personelin rolünü netleştirir.',c:true},
    {t:'Denetçiye durumu açıklar, olağan koşulları değil günlük gerçeği görmesini sağlarım; dürüstlük önemli.',c:false},
    {t:'Deneyimli personeli öne çıkarır, yenileri arka planda tutar; risk minimizasyon stratejisi.',c:false},
    {t:'GM\'i arayıp denetimi ertelemesini talep ederim; hazırlıksız girmek daha büyük risk.',c:false}
  ]},
  {pos:['leader'],cat:'TUI Blue — Quality Recovery',q:'TUI Quality Review\'da önceki sezondan düşük puan. Ana sorun: misafir bilgilendirme eksikliği. 30 günlük aksiyon planınız?',opts:[
    {t:'Zayıf alanları ekiple paylaş, haftalık mikro-eğitim uygula, misafir geri bildirimlerini görünür kıl, metrikleri haftalık takip et.',c:true},
    {t:'Tüm ekibe yazılı uyarı düzenle; ciddiyet mesajı vermek motivasyonu artırır.',c:false},
    {t:'TUI\'den daha fazla eğitim materyali talep et; içerik eksikliği ana sorun.',c:false},
    {t:'Puan metodolojisine itiraz et; subjektif değerlendirme sistemine güvenmek yanıltıcı.',c:false}
  ]},
  {pos:['leader'],cat:'TUI Blue — Pre-Opening',q:'TUI Blue Maviss açılışından 10 gün önce. 12 yeni personel henüz PMS eğitimi almadı. Shift leader olarak ne yaparsınız?',opts:[
    {t:'Acil PMS eğitim takvimi hazırlar, deneyimli personeli mentor atar, açılışa kadar her gün simülasyon yaparım.',c:true},
    {t:'GM\'i bilgilendirir; bu seviyedeki hazırlık açığı shift leader\'in kapasitesini aşıyor.',c:false},
    {t:'İlk hafta deneyimli personeli öne koyar, yenileri gözlemci olarak çalıştırırım.',c:false},
    {t:'Eğitim talebini yazılı olarak İK\'ya iletir; resmi onay olmadan eğitim düzenleyemem.',c:false}
  ]},
  {pos:['leader'],cat:'TUI Blue — FAM Trip',q:'Ani bir FAM trip: 6 TUI acenta temsilcisi geliyor. Rezervasyon yok, 2 oda müsait, ekip hazırlıksız. Ne yaparsınız?',opts:[
    {t:'Temsilcileri isimle karşıla, mevcut odaları hazırlat, GM\'i bilgilendir, tesis turunu bizzat yönet.',c:true},
    {t:'"Rezervasyon olmadan ağırlama mümkün değil" derim; prosedür dışı misafir kabul etmek risk.',c:false},
    {t:'Temsilcilere standart misafir prosedürü uygular; herkese eşit muamele profesyonellik.',c:false},
    {t:'Tüm odaları onlara verir, akşam gelen rezervasyonları başka otele yönlendiririm.',c:false}
  ]},
  {pos:['leader'],cat:'TUI Blue — Upselling Etik',q:'Ekibiniz upselling baskısı nedeniyle misafirlere ihtiyaç duymadıkları hizmetleri satıyor. Bunu öğrendiniz. Tutumunuz?',opts:[
    {t:'Ekiple konuşur: upselling misafire değer katmalı, zorla satış TUI kalite skorunu ve güveni zedeler.',c:true},
    {t:'Upselling bir satış tekniğidir; misafir razı oluyorsa etik sorun yoktur.',c:false},
    {t:'Hedeflere ulaşıldığı sürece yöntem sorgulanmaz; sonuç önemlidir.',c:false},
    {t:'Durumu GM\'e raporlar; disiplin kararı benim değil, yönetimin sorumluluğu.',c:false}
  ]},
],

// ─── ORTAK GENEL SORULAR (her iki otel, pozisyon bazlı) ───
clerk:[
  {pos:['clerk'],cat:'Ön Büro — Temel',q:'PMS\'in resepsiyonist için birincil işlevi nedir?',opts:[
    {t:'Rezervasyon, check-in/out, fatura ve oda yönetimini tek sistemde yönetmek.',c:true},
    {t:'Misafir memnuniyet anketlerini toplamak ve raporlamak.',c:false},
    {t:'Kat hizmetleri ve bakım taleplerini koordine etmek.',c:false},
    {t:'Personel maaş ve vardiya çizelgesini tutmak.',c:false}
  ]},
  {pos:['clerk'],cat:'Ön Büro — Upselling',q:'Upselling ile misafiri zorla satışa yönlendirme arasındaki temel fark nedir?',opts:[
    {t:'Upselling misafirin gerçek ihtiyacına değer katar; zorla satış sadece gelir odaklıdır.',c:true},
    {t:'Upselling daha pahalı ürünler önermektir; zorla satış da aynı şeydir, fark yoktur.',c:false},
    {t:'Upselling yalnızca VIP misafirlere uygulanır; standart misafirlere zorlama sayılır.',c:false},
    {t:'Upselling geliri artırır; etik kaygı ikincil plandadır.',c:false}
  ]},
],
night:[
  {pos:['night'],cat:'Gece Denetimi — Temel',q:'Night audit\'in temel amacı nedir?',opts:[
    {t:'Günlük hesapları kapatmak, tutarsızlıkları doğrulamak ve yeni günü sisteme açmak.',c:true},
    {t:'Gece gelen misafirleri kayıt altına alarak sabah müdürüne raporlamak.',c:false},
    {t:'Kasa sayımı yaparak güvenli muhafazayı sağlamak.',c:false},
    {t:'Enerji tasarrufu için sistemlerin gece moduna alınmasını koordine etmek.',c:false}
  ]},
  {pos:['night'],cat:'Gece — Bağımsız Karar',q:'Gece vardiyasında müdüre ulaşamıyorsunuz. Acil bir karar almanız gerekiyor. Ne yaparsınız?',opts:[
    {t:'Yetki alanımda olan kararı alır, gerekçesiyle belgeler, sabah müdüre brifingte sunarım.',c:true},
    {t:'Hiçbir karar almadan misafiri bekletirim; yetkisiz eylem daha büyük risk.',c:false},
    {t:'Kararı başka bir otel yöneticisine danışarak alırım.',c:false},
    {t:'Tüm seçenekleri misafire sunarak onu karar vermeye davet ederim.',c:false}
  ]},
],
leader:[
  {pos:['leader'],cat:'Shift Leader — Vardiya Devri',q:'Etkili bir vardiya devir tesliminde mutlaka yer alması gereken bilgiler nelerdir?',opts:[
    {t:'Bekleyen görevler, VIP geliş/çıkışlar, açık şikayetler, kasa bakiyesi, olağandışı olaylar.',c:true},
    {t:'Yalnızca toplam misafir sayısı ve sabah arrival listesi yeterlidir.',c:false},
    {t:'Detaylı bilgiye gerek yok; logbook imzası sürekliliği sağlar.',c:false},
    {t:'Sadece şikayet ve acil durumlar; rutin bilgi sonraki vardiyayı bunaltır.',c:false}
  ]},
  {pos:['leader'],cat:'Shift Leader — Personel Yönetimi',q:'Bir personel misafirle tartışıyor. Shift leader olarak ilk adım nedir?',opts:[
    {t:'Personeli ortamdan sessizce çeker, misafiri bizzat devralırım.',c:true},
    {t:'Personelin yanında durur, misafirin haklı olup olmadığını değerlendiririm.',c:false},
    {t:'Güvenliği çağırırım; fiziksel müdahale ihtimaline karşı hazırlıklı olmak gerekir.',c:false},
    {t:'İki tarafı da dinleyerek arabuluculuk yaparım; tarafsız kalmalıyım.',c:false}
  ]},
],
},

// ── Hospitality Questions — ENGLISH (for EN / DE / RU selections) ──
hosp_en:{
// ════════════ SIAM ELEGANCE — CLERK (EN) ════════════
siam_clerk:[
  {pos:['clerk'],cat:'Siam Elegance — Guest Relations',q:'A returning Siam Elegance guest checks in. Their PMS profile has preferences noted. What is the correct approach?',opts:[
    {t:'Greet by name, apply notes in advance, and say "Everything is ready" without asking again.',c:true},
    {t:'Ask the guest to confirm preferences since they may have changed.',c:false},
    {t:'Process standard check-in first, then ask about preferences.',c:false},
    {t:'Forward the profile notes to the supervisor to handle the personalisation.',c:false}
  ]},
  {pos:['clerk'],cat:'Siam Elegance — Ultra AI',q:'A Siam Elegance guest asks about pool private zone hours. You are not certain. What do you do?',opts:[
    {t:'Say "Let me find the exact information for you," call the relevant department, and reply within two minutes.',c:true},
    {t:'Say "Everything is included, you can use it anytime" to keep the guest happy.',c:false},
    {t:'Direct the guest to the pool attendant — they know better.',c:false},
    {t:'Recommend downloading the hotel app where all details are listed.',c:false}
  ]},
  {pos:['clerk'],cat:'Siam Elegance — Service Recovery',q:'At 22:30 a Siam Elegance guest requests strawberries and champagne in their room. À la carte service is closed. What do you do?',opts:[
    {t:'Coordinate with the duty manager to find an alternative solution; saying "no" is the last resort.',c:true},
    {t:'Tell the guest à la carte closes at 22:00 and direct them to the 24-hour snack bar.',c:false},
    {t:'Offer a substitute from the room service menu — wine instead of champagne.',c:false},
    {t:'Apologise and explain that nothing can be done outside operating hours.',c:false}
  ]},
  {pos:['clerk'],cat:'Siam Elegance — VIP',q:'A honeymoon couple says no room preparations were done despite their package. The error is in reservations. Your first response?',opts:[
    {t:'Apologise sincerely, dispatch the setup team to the room immediately, and offer welcome drinks while they wait.',c:true},
    {t:'Verify the reservation record first to confirm whether the package was actually purchased.',c:false},
    {t:'Contact the reservations agent responsible and ask them to intervene.',c:false},
    {t:'Apologise and assure the couple it will be corrected as soon as possible.',c:false}
  ]},
  {pos:['clerk'],cat:'Siam Elegance — Billing',q:'A guest disputes mini-bar charges at check-out while other guests are waiting. How do you handle this?',opts:[
    {t:'Invite the guest to a private area, review the folio together, and correct any error immediately.',c:true},
    {t:'Ask the guest to wait while housekeeping conducts a mini-bar verification.',c:false},
    {t:'Tell the guest the system records automatically and politely suggest someone else may have used it.',c:false},
    {t:'Note the complaint and process a refund after manager approval.',c:false}
  ]},
],
// ════════════ TUI BLUE MAVISS — CLERK (EN) ════════════
tui_clerk:[
  {pos:['clerk'],cat:'TUI Blue — Blue Feel Good',q:'According to the TUI Blue "Blue Feel Good" philosophy, what behaviour is expected from a receptionist during check-in?',opts:[
    {t:'Address the guest by name, make eye contact, and provide proactive information — turning the procedure into a personalised experience.',c:true},
    {t:'Complete check-in as fast as possible so the guest reaches their room without delay.',c:false},
    {t:'Complete the TUI quality form first, then direct the guest to the room.',c:false},
    {t:'Give a warm greeting and deliver the full facilities briefing point by point.',c:false}
  ]},
  {pos:['clerk'],cat:'TUI Blue — Digital',q:'A guest who completed online check-in via the TUI App has some fields missing. What do you do at the desk?',opts:[
    {t:'Fill in the missing fields courteously, process them in the PMS, and keep the flow uninterrupted.',c:true},
    {t:'Tell the guest the online check-in is incomplete and restart the form from scratch.',c:false},
    {t:'Direct the guest to the IT support line — it is a technical issue.',c:false},
    {t:'Leave the empty fields blank and complete check-in; the guest can fill them in later.',c:false}
  ]},
  {pos:['clerk'],cat:'TUI Blue — Quality Score',q:'What is the most critical factor affecting the TUI Quality Score, and how does a receptionist directly contribute?',opts:[
    {t:'First-contact quality: greeting by name, accurate information, and speed of complaint resolution directly impact the score.',c:true},
    {t:'Restaurant quality and room cleanliness account for the largest share; reception has minimal influence.',c:false},
    {t:'The TUI Quality Score is processed only at year-end; it has no connection to daily operations.',c:false},
    {t:'Guest personal expectations are the determining factor; reception can do very little.',c:false}
  ]},
  {pos:['clerk'],cat:'TUI Blue — Local Living',q:'A TUI Blue guest says: "I do not want tourist trips — I want to experience the real Antalya." What is the correct response?',opts:[
    {t:'Offer personalised local recommendations: markets, secluded coves, authentic restaurants — not the standard tour catalogue.',c:true},
    {t:'Direct the guest to the tour desk; specialists have better information.',c:false},
    {t:'Recommend the official TUI tour options, explaining they are safe and high-quality.',c:false},
    {t:'Mention that the resort\'s own activities are also excellent and very convenient.',c:false}
  ]},
  {pos:['clerk'],cat:'TUI Blue — Service',q:'Welcome Drink and a facilities tour are standard at TUI Blue Maviss check-in. The guest says "Let\'s skip it." How do you respond?',opts:[
    {t:'"Of course, here is your key card; I am here whenever you need me." Respect their preference.',c:true},
    {t:'Explain it is a TUI standard and offer to make it brief — just five minutes.',c:false},
    {t:'Say "Understood" and hand them a printed facilities guide instead.',c:false},
    {t:'Inform the duty manager and let them decide whether to skip the standard procedure.',c:false}
  ]},
],
// ════════════ SIAM ELEGANCE — NIGHT (EN) ════════════
siam_night:[
  {pos:['night'],cat:'Siam Elegance — Night Audit',q:'During the night audit you find a guest has been charged twice for the same SPA service. What do you do?',opts:[
    {t:'Document the duplicate, correct it in the PMS, log it in the night report, and inform the manager in the morning.',c:true},
    {t:'Wake the guest to inform them; transparency is important and builds trust.',c:false},
    {t:'Leave the folio for the morning shift; correcting without SPA approval may not be correct procedure.',c:false},
    {t:'Call the SPA department to get their approval before making any correction.',c:false}
  ]},
  {pos:['night'],cat:'Siam Elegance — Emergency',q:'At 02:00 you notice a guest alone in the lobby, visibly distressed. Your approach?',opts:[
    {t:'Approach quietly, ask "May I help you?", listen attentively, and involve the duty manager if needed.',c:true},
    {t:'Send security first; approaching an unknown situation without backup can be risky.',c:false},
    {t:'Gently suggest they return to their room; the lobby must remain calm for other guests.',c:false},
    {t:'Observe from a distance; the situation may resolve itself without intervention.',c:false}
  ]},
  {pos:['night'],cat:'Siam Elegance — Discrepancy',q:'The night audit shows a mismatch between PMS occupancy data and the physical room status. What do you do?',opts:[
    {t:'Cross-reference the physical room list against the PMS, document all discrepancies, and conduct a physical check with security if needed.',c:true},
    {t:'Assume the system is correct and leave the issue for the morning.',c:false},
    {t:'Mark all apparently vacant rooms as occupied to eliminate error risk.',c:false},
    {t:'Call housekeeping for confirmation and update the system accordingly.',c:false}
  ]},
  {pos:['night'],cat:'Siam Elegance — Walk-in',q:'A walk-in guest arrives at night. The system shows no availability, but physically one room is free. What do you do?',opts:[
    {t:'Apply the walk-in procedure, take ID and payment, record correctly in the PMS, and add to the night report.',c:true},
    {t:'Tell the guest "The system shows full occupancy" and apologise.',c:false},
    {t:'Wake the duty manager; opening a room without authorisation may breach procedure.',c:false},
    {t:'Direct the guest to a nearby hotel; taking risks at this hour is inadvisable.',c:false}
  ]},
  {pos:['night'],cat:'Siam Elegance — Medical',q:'A guest appears to be having a cardiac episode. What is the very first thing you do?',opts:[
    {t:'Call emergency services (112).',c:true},
    {t:'Call the hotel doctor first; internal medical protocols should be tried before involving external services.',c:false},
    {t:'Wake the duty manager; critical decisions must not be made without an authorised person present.',c:false},
    {t:'Go to the guest\'s room and inform their family members first.',c:false}
  ]},
],
// ════════════ TUI BLUE MAVISS — NIGHT (EN) ════════════
tui_night:[
  {pos:['night'],cat:'TUI Blue — Charter Operations',q:'A TUI charter flight is delayed by 4 hours; 48 guests will arrive at 06:00 instead of 02:00. What is your first priority?',opts:[
    {t:'Notify housekeeping, arrange welcome refreshments, confirm rooms are ready, and coordinate with the transfer company.',c:true},
    {t:'Call the TUI representative; the delay notification must come through an official channel.',c:false},
    {t:'Leave a note for the morning shift; the night team does not have the capacity for this many guests.',c:false},
    {t:'Cancel and rebook the transfer with the bus company.',c:false}
  ]},
  {pos:['night'],cat:'TUI Blue — System Down',q:'The TUI reservation system goes offline at night. A guest with a reservation arrives. What do you do?',opts:[
    {t:'Use offline backup records, complete check-in manually, and log all details in the night report.',c:true},
    {t:'Tell the guest "The system is down, please come back at 07:00."',c:false},
    {t:'Call the TUI emergency line and wait for the system to recover while accommodating the guest in the lobby.',c:false},
    {t:'Take the guest\'s reservation number, send them to the room, and complete the record in the morning.',c:false}
  ]},
  {pos:['night'],cat:'TUI Blue — Tour Rep',q:'A TUI tour representative calls at night to escalate an urgent group complaint. What is the correct approach?',opts:[
    {t:'Record the complaint in full, inform the duty manager, and add it as a priority item for the morning briefing.',c:true},
    {t:'Tell them "Please speak with management in the morning"; this is outside night reception\'s authority.',c:false},
    {t:'Direct them to the TUI central line — the official escalation channel.',c:false},
    {t:'Try to resolve the situation independently; waking the manager is a last resort.',c:false}
  ]},
  {pos:['night'],cat:'TUI Blue — Survey Data',q:'During the night audit, guest satisfaction data required for the TUI system is missing. What do you do?',opts:[
    {t:'Complete what is available, note the source of gaps, and leave a handover note for the morning team. Never fabricate data.',c:true},
    {t:'Fill all fields with reasonable estimates; incomplete data lowers the system score.',c:false},
    {t:'Leave the entire survey blank; partial data can be misleading.',c:false},
    {t:'Temporarily shut down the system so the morning team can start fresh.',c:false}
  ]},
  {pos:['night'],cat:'TUI Blue — Early Departure',q:'A TUI guest checks out early at night and requests a partial refund for remaining nights. Policy states no refund. What do you do?',opts:[
    {t:'Explain the policy clearly, record the request in detail, and direct the guest to the morning manager. Do not approve a refund on your own authority.',c:true},
    {t:'Say "No refunds possible" and close the matter quickly; you have no authority at night.',c:false},
    {t:'Approve a partial refund; it is late, and arguing is counterproductive.',c:false},
    {t:'Create a TUI central request so they can contact the guest and approve it.',c:false}
  ]},
],
// ════════════ SIAM ELEGANCE — SHIFT LEADER (EN) ════════════
siam_leader:[
  {pos:['leader'],cat:'Siam Elegance — Crisis Management',q:'Simultaneously: 3-room overbooking, VIP arrival, 12-person lobby queue, 1 staff member sick. What is the correct priority order?',opts:[
    {t:'Handle VIP via a dedicated channel, launch overbooking transfer logistics, redirect available staff to the queue, and request sick-cover support.',c:true},
    {t:'Clear the queue first — the highest number of guests are waiting there.',c:false},
    {t:'Call the manager and hand over everything; simultaneous crises of this scale exceed shift leader authority.',c:false},
    {t:'Ask the overbooking guests to wait in their rooms while you address the other issues.',c:false}
  ]},
  {pos:['leader'],cat:'Siam Elegance — Service Recovery',q:'A Siam Elegance guest has reported recurring issues across five days and three departments. As Shift Leader, what is your response?',opts:[
    {t:'Take personal ownership, conduct a structured recovery conversation, prepare a cross-departmental incident report, and brief the GM.',c:true},
    {t:'Forward each complaint to the relevant department; ask them to coordinate since the issues all come from the same guest.',c:false},
    {t:'Ask the guest to submit their complaints in writing for proper record-keeping.',c:false},
    {t:'Offer a complimentary SPA session or room upgrade — concrete gestures resolve situations fastest.',c:false}
  ]},
  {pos:['leader'],cat:'Siam Elegance — Honeymoon Recovery',q:'A honeymoon couple finds their room unprepared despite their package. Error is in reservations. What do you do in the first 3 minutes?',opts:[
    {t:'Apologise sincerely, escort the couple to the lounge, dispatch the setup team to the room, and organise a personal gesture (champagne, flowers).',c:true},
    {t:'Check the reservation in the system first — confirm the package was genuinely purchased.',c:false},
    {t:'Locate the responsible reservations staff and have them intervene.',c:false},
    {t:'Offer a standard apology and assure them it will be corrected shortly.',c:false}
  ]},
  {pos:['leader'],cat:'Siam Elegance — Incident Report',q:'A guest fell in the lobby and was injured during your shift. What are your mandatory reporting steps as Shift Leader?',opts:[
    {t:'Call 112 → notify GM immediately → complete incident report (time, witnesses, actions taken) → photographic documentation → log in shift notes.',c:true},
    {t:'Completing the incident report is sufficient; GM is only contacted for serious cases.',c:false},
    {t:'Inform the guest\'s family first; opening a formal record without family consent is unethical.',c:false},
    {t:'Security cameras are already recording; additional documentation is unnecessary.',c:false}
  ]},
  {pos:['leader'],cat:'Siam Elegance — Revenue',q:'What is RevPAR, and how does a Shift Leader at an Ultra All-Inclusive property like Siam Elegance directly contribute to it?',opts:[
    {t:'RevPAR = occupancy × average rate; Shift Leader contributes through upselling, room upgrades, and F&B cross-selling.',c:true},
    {t:'RevPAR is a revenue management department metric; Shift Leader has no operational impact on it.',c:false},
    {t:'RevPAR measures only occupancy rate; it has no relation to room pricing.',c:false},
    {t:'In an Ultra AI property, upselling is irrelevant since everything is included.',c:false}
  ]},
],
// ════════════ TUI BLUE MAVISS — SHIFT LEADER (EN) ════════════
tui_leader:[
  {pos:['leader'],cat:'TUI Blue — Brand Audit',q:'A TUI Brand Audit is today and your team appears unprepared. It is 07:00. What do you do as Shift Leader?',opts:[
    {t:'Run a 15-minute rapid briefing: review critical SOPs, inspect the physical area, clarify each team member\'s role.',c:true},
    {t:'Explain the situation to the auditor and let them see the real daily reality rather than a staged performance.',c:false},
    {t:'Position experienced staff at the front and keep new staff in the background — risk minimisation.',c:false},
    {t:'Call the GM and request a postponement; entering the audit unprepared is a greater risk.',c:false}
  ]},
  {pos:['leader'],cat:'TUI Blue — Quality Recovery',q:'The TUI Quality Review shows a lower score than the previous season. Root cause: guest information gaps. Your 30-day action plan?',opts:[
    {t:'Share weak areas transparently with the team, run weekly micro-training sessions, make guest feedback visible, and track metrics weekly.',c:true},
    {t:'Issue written warnings to all team members to signal seriousness.',c:false},
    {t:'Request more training materials from TUI; content gaps are the core issue.',c:false},
    {t:'Challenge the scoring methodology; subjective assessment systems are unreliable.',c:false}
  ]},
  {pos:['leader'],cat:'TUI Blue — Pre-Opening',q:'TUI Blue Maviss opens in 10 days. Twelve new staff have not yet received PMS training. What do you do as Shift Leader?',opts:[
    {t:'Build an emergency PMS training schedule, assign experienced staff as mentors, and run daily simulations until opening.',c:true},
    {t:'Inform the GM; a preparation gap of this scale is beyond shift leader capacity.',c:false},
    {t:'Put experienced staff in front for the first week and let new staff observe.',c:false},
    {t:'Submit a training request to HR in writing; no training can be arranged without formal approval.',c:false}
  ]},
  {pos:['leader'],cat:'TUI Blue — FAM Trip',q:'6 TUI preferred-partner agency representatives arrive unannounced for a FAM trip. No reservation, 2 rooms available, team unprepared. What do you do?',opts:[
    {t:'Greet representatives by name, prepare the available rooms, notify the GM, and personally lead the property tour.',c:true},
    {t:'Explain that hosting without a reservation is not procedurally possible.',c:false},
    {t:'Apply the standard guest procedure; equal treatment is professionalism.',c:false},
    {t:'Allocate all available rooms to them and redirect tonight\'s reservation guests to another hotel.',c:false}
  ]},
  {pos:['leader'],cat:'TUI Blue — Upselling Ethics',q:'You discover your team has been selling services guests do not need due to upselling pressure. Your position?',opts:[
    {t:'Speak with the team: upselling must add value to the guest; forced selling damages TUI quality scores and erodes trust.',c:true},
    {t:'Upselling is a sales technique; if the guest agrees, there is no ethical problem.',c:false},
    {t:'Results matter; method is not questioned as long as targets are met.',c:false},
    {t:'Report to the GM; the disciplinary decision belongs to management, not to me.',c:false}
  ]},
],
// ════════════ SHARED GENERAL QUESTIONS — ENGLISH ════════════
clerk:[
  {pos:['clerk'],cat:'Front Office — Fundamentals',q:'What is the primary function of a PMS for a receptionist?',opts:[
    {t:'To manage reservations, check-in/out, billing, and room status in a single integrated system.',c:true},
    {t:'To collect and report guest satisfaction surveys.',c:false},
    {t:'To coordinate housekeeping and maintenance requests.',c:false},
    {t:'To manage staff payroll and shift schedules.',c:false}
  ]},
  {pos:['clerk'],cat:'Front Office — Upselling',q:'What is the fundamental difference between upselling and a forced sale?',opts:[
    {t:'Upselling adds genuine value to the guest\'s experience; a forced sale is purely revenue-driven.',c:true},
    {t:'Upselling means recommending more expensive products; there is no practical difference.',c:false},
    {t:'Upselling applies only to VIP guests; offering to standard guests counts as forcing a sale.',c:false},
    {t:'Upselling increases revenue; ethical considerations are secondary.',c:false}
  ]},
],
night:[
  {pos:['night'],cat:'Night Audit — Core',q:'What is the primary purpose of the night audit?',opts:[
    {t:'To close daily revenue accounts, verify all transactions, and open the new business day in the system.',c:true},
    {t:'To record night arrivals and report them to the morning manager.',c:false},
    {t:'To conduct a cash count and ensure secure storage.',c:false},
    {t:'To coordinate switching hotel systems to night-saving mode.',c:false}
  ]},
  {pos:['night'],cat:'Night — Independent Decision',q:'You cannot reach the duty manager during the night shift. An urgent decision must be made. What do you do?',opts:[
    {t:'Make the decision within your authority, document it with full reasoning, and present it to the manager at the morning briefing.',c:true},
    {t:'Take no action and keep the guest waiting; unauthorised action creates greater risk.',c:false},
    {t:'Call a manager from another hotel for advice.',c:false},
    {t:'Present all options to the guest and invite them to decide.',c:false}
  ]},
],
leader:[
  {pos:['leader'],cat:'Shift Leader — Handover',q:'What information is non-negotiable in an effective shift handover?',opts:[
    {t:'Pending tasks, VIP arrivals and departures, open complaints, cash balance, and any unusual incidents.',c:true},
    {t:'Only the total guest count and the next day\'s arrival list.',c:false},
    {t:'A signed logbook entry ensures continuity; no further detail is needed.',c:false},
    {t:'Only complaints and emergencies; routine information overwhelms the incoming shift.',c:false}
  ]},
  {pos:['leader'],cat:'Shift Leader — Team Management',q:'You see a staff member arguing with a guest. What is your first step?',opts:[
    {t:'Quietly remove the staff member from the interaction and personally take over with the guest.',c:true},
    {t:'Stand beside the staff member and assess whether the guest is actually right.',c:false},
    {t:'Call security in case the situation escalates.',c:false},
    {t:'Listen to both parties and act as a neutral mediator.',c:false}
  ]},
],
},
};
