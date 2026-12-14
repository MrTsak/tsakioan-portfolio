// Greek text for the portfolio homepage.
// Keys are the English text in index.html, with runs of whitespace collapsed to one space.
// tools/build-greek.mjs uses this to write el/index.html; board.js uses it in the browser
// for the circuit-board captions.
(function (root) {
  const greek = {
    // Page title, search description and link preview (head of index.html)
    "Ioannis Tsakalidis · IT & Artificial Intelligence":
      "Ιωάννης Τσακαλίδης | Τεχνικός Υπολογιστών και Δικτύων",
    "Ioannis Tsakalidis is a computer and network technician in Larissa, Greece, studying Artificial Intelligence, with experience in IT support and networking.":
      "Ο Ιωάννης Τσακαλίδης είναι τεχνικός υπολογιστών και δικτύων στη Λάρισα και σπουδάζει Τεχνητή Νοημοσύνη, με εμπειρία στην τεχνική υποστήριξη και τα δίκτυα.",
    "Computer and network technician in Larissa, Greece, studying Artificial Intelligence. IT support, networking and Xerox/Lexmark printer repair.":
      "Τεχνικός υπολογιστών και δικτύων στη Λάρισα, φοιτητής Τεχνητής Νοημοσύνης. Τεχνική υποστήριξη, δίκτυα και επισκευή εκτυπωτών Xerox και Lexmark.",
    "tsakioan — Hands-on IT. Building towards smarter systems. Ioannis Tsakalidis, Larissa, Greece.":
      "tsakioan — Τεχνική εμπειρία, με στόχο πιο έξυπνα συστήματα. Ιωάννης Τσακαλίδης, Λάρισα.",
    // Page titles, search descriptions and link previews of the calculator and test sheet
    "IP & network calculator · Tsakioan": "Υπολογιστής IP και υποδικτύου · Tsakioan",
    "Calculate IPv4 subnet details and compare printer and computer addresses in English or Greek.":
      "Υπολόγισε τα στοιχεία ενός υποδικτύου IPv4 και σύγκρινε τις διευθύνσεις ενός υπολογιστή και ενός εκτυπωτή, στα ελληνικά ή στα αγγλικά.",
    "Calculate IPv4 subnet details and check whether a computer and a printer are on the same subnet. Runs entirely in your browser.":
      "Υπολόγισε τα στοιχεία ενός υποδικτύου IPv4 και έλεγξε αν ένας υπολογιστής και ένας εκτυπωτής βρίσκονται στο ίδιο υποδίκτυο. Λειτουργεί εξ ολοκλήρου στον browser σου.",
    "Printer test sheet · Tsakioan": "Δοκιμαστική σελίδα εκτύπωσης · Tsakioan",
    "A low-coverage printer test sheet in English and Greek: print it in your browser or download the PDF.":
      "Δοκιμαστική σελίδα εκτύπωσης χαμηλής κάλυψης, στα ελληνικά και στα αγγλικά: εκτύπωσέ τη από τον περιηγητή σου ή κατέβασε το PDF.",
    // Page text
    "Tap a component to explore my work. Flip the power switch to bring the board to life.":
      "Επίλεξε ένα εξάρτημα για να δεις περισσότερα για τη δουλειά μου. Με τον διακόπτη μπορείς να ανάψεις ή να σβήσεις την πλακέτα.",
    "My background spans networks and hardware support, and I’m studying Artificial Intelligence. Enable JavaScript to explore the board.":
      "Έχω εμπειρία σε δίκτυα και τεχνική υποστήριξη εξοπλισμού και σπουδάζω Τεχνητή Νοημοσύνη. Ενεργοποίησε τη JavaScript για να εξερευνήσεις την πλακέτα.",
    "IT Specialist": "Τεχνικός Πληροφορικής",
    "IT support": "Τεχνική υποστήριξη",
    "Syzefxis II": "ΣΥΖΕΥΞΙΣ II",
    // Professional experience
    "Technical Services": "Τεχνικός Υποστήριξης",
    Representative: "και Επισκευών",
    "Larissa, Greece · July 2025 – Present": "Λάρισα, Ελλάδα · Ιούλιος 2025 – Σήμερα",
    "Independently manage on-site, workshop and remote technical support for Xerox and Lexmark printers and multifunction devices.":
      "Αυτόνομη διαχείριση περιστατικών τεχνικής υποστήριξης για εκτυπωτές και πολυμηχανήματα Xerox και Lexmark, στον χώρο του πελάτη, στο εργαστήριο και εξ αποστάσεως.",
    "Perform advanced fault diagnostics, hardware repairs, component replacements, firmware updates and functional testing.":
      "Διάγνωση σύνθετων βλαβών, επισκευές εξοπλισμού, αντικατάσταση εξαρτημάτων, αναβαθμίσεις firmware και έλεγχος καλής λειτουργίας.",
    "Configure network printing, scan-to-email, SMB and FTP services within customer IT environments.":
      "Παραμετροποίηση δικτυακής εκτύπωσης, σάρωσης προς email και υπηρεσιών SMB και FTP στις υποδομές πληροφορικής των πελατών.",
    "Use Xerox CentreWare Web (XCW) and Xerox Device Agent (XDA) for device management and remote monitoring, ProLibro for technical diagnostics and service documentation, and AnyDesk for remote technical support.":
      "Χρήση των Xerox CentreWare Web (XCW) και Xerox Device Agent (XDA) για τη διαχείριση και απομακρυσμένη παρακολούθηση εξοπλισμού, του ProLibro για τη διάγνωση βλαβών και την πρόσβαση σε τεχνικά εγχειρίδια, καθώς και του AnyDesk για απομακρυσμένη τεχνική υποστήριξη.",
    "Install and configure drivers, operating systems and applications, resolving hardware, software and network connectivity issues.":
      "Εγκατάσταση και παραμετροποίηση προγραμμάτων οδήγησης, λειτουργικών συστημάτων και εφαρμογών, καθώς και αντιμετώπιση προβλημάτων υλικού, λογισμικού και δικτυακής συνδεσιμότητας.",
    "Hold official Xerox and Lexmark technical training certificates covering multiple equipment models.":
      "Κάτοχος επίσημων πιστοποιητικών τεχνικής εκπαίδευσης Xerox και Lexmark για πολλαπλά μοντέλα εξοπλισμού.",
    "CONTRACT ROLE": "ΣΥΜΒΑΣΗ ΕΡΓΑΣΙΑΣ",
    "Larissa, Greece · April 2025 – July 2025": "Λάρισα, Ελλάδα · Απρίλιος 2025 – Ιούλιος 2025",
    "Provided on-site and remote IT support, troubleshooting hardware, software, printers and network connectivity issues.":
      "Παροχή επιτόπιας και απομακρυσμένης τεχνικής υποστήριξης για προβλήματα υλικού, λογισμικού, εκτυπωτών και δικτυακής συνδεσιμότητας.",
    "Worked with Windows Server and Active Directory environments, and installed and configured routers, switches, wireless access points and firewalls.":
      "Εργασία σε περιβάλλοντα Windows Server και Active Directory, καθώς και εγκατάσταση και παραμετροποίηση routers, switches, ασύρματων σημείων πρόσβασης και firewalls.",
    "Performed computer assembly, hardware upgrades, repairs and preventive maintenance.":
      "Συναρμολόγηση υπολογιστών, αναβαθμίσεις υλικού, επισκευές και προληπτική συντήρηση εξοπλισμού.",
    "Installed, configured and deployed Windows operating systems and applications.":
      "Εγκατάσταση και παραμετροποίηση λειτουργικών συστημάτων Windows και εφαρμογών.",
    "Installed network infrastructure and structured cabling, including UTP cables and RJ45 termination, and contributed to equipment preparation, configuration and installation for the public-sector Syzefxis II project.":
      "Εγκατάσταση δικτυακών υποδομών και δομημένης καλωδίωσης με καλώδια UTP και βύσματα RJ45, καθώς και συμμετοχή στην προετοιμασία, παραμετροποίηση και εγκατάσταση εξοπλισμού στο πλαίσιο του έργου ΣΥΖΕΥΞΙΣ II για τον δημόσιο τομέα.",
    "Computer & Network Technician Intern": "Τεχνικός Υπολογιστών και Δικτύων — Πρακτική Άσκηση",
    "Larissa, Greece · November 2022 – August 2023":
      "Λάρισα, Ελλάδα · Νοέμβριος 2022 – Αύγουστος 2023",
    "Provided daily IT support to public-sector employees across multiple departments, resolving hardware and software issues.":
      "Καθημερινή παροχή τεχνικής υποστήριξης σε υπαλλήλους διαφορετικών τμημάτων της Περιφέρειας, με αντιμετώπιση προβλημάτων υλικού και λογισμικού.",
    "Performed equipment maintenance and repairs, and installed and configured Windows, applications, printers and peripheral devices.":
      "Συντήρηση και επισκευή εξοπλισμού, εγκατάσταση και παραμετροποίηση Windows, εφαρμογών, εκτυπωτών και περιφερειακών συσκευών.",
    "Assisted with network troubleshooting and cabling, and maintained IT equipment inventory and technical documentation.":
      "Συμμετοχή στην αντιμετώπιση δικτυακών προβλημάτων και σε εργασίες καλωδίωσης, καθώς και καταγραφή εξοπλισμού πληροφορικής και τήρηση τεχνικής τεκμηρίωσης.",
    "Prepared technical reports and proposed improvements to existing hardware and network infrastructure.":
      "Σύνταξη τεχνικών αναφορών και υποβολή προτάσεων για τη βελτίωση του εξοπλισμού και των υφιστάμενων δικτυακών υποδομών.",
    INTERNSHIP: "ΠΡΑΚΤΙΚΗ ΑΣΚΗΣΗ",
    "Region of Thessaly": "Περιφέρεια Θεσσαλίας",
    "User support": "Υποστήριξη χρηστών",
    "Hardware & networks": "Εξοπλισμός & δίκτυα",
    "Computer and network technician with practical experience in IT support, networking and hardware diagnostics. Currently pursuing a BSc (Hons) in Computing (Artificial Intelligence), exploring how programming and automation can solve real-world technical problems.":
      "Τεχνικός υπολογιστών και δικτύων με πρακτική εμπειρία στην τεχνική υποστήριξη, στα δίκτυα και στη διάγνωση βλαβών εξοπλισμού. Παράλληλα, σπουδάζω στο πρόγραμμα BSc (Hons) Computing με κατεύθυνση την Τεχνητή Νοημοσύνη και εξερευνώ πώς ο προγραμματισμός και οι αυτοματισμοί μπορούν να λύνουν πραγματικά τεχνικά προβλήματα.",
    "Building towards": "με στόχο πιο",
    "smarter systems.": "έξυπνα συστήματα.",
    "CURRENT ROLE": "ΤΩΡΙΝΗ ΘΕΣΗ",
    "Diagnostics & repair": "Διάγνωση & επισκευή",
    "On-site & remote support": "Επιτόπια & απομακρυσμένη υποστήριξη",
    "Skip to content": "Μετάβαση στο περιεχόμενο",
    About: "Σχετικά",
    Experience: "Εμπειρία",
    Tools: "Εργαλεία",
    "Let’s connect": "Επικοινωνία",
    Skills: "Δεξιότητες",
    Education: "Εκπαίδευση",
    Projects: "Έργα",
    Menu: "Μενού",
    "IOANNIS TSAKALIDIS": "ΙΩΑΝΝΗΣ ΤΣΑΚΑΛΙΔΗΣ",
    "LARISSA, GREECE": "ΛΑΡΙΣΑ, ΕΛΛΑΔΑ",
    "Hands-on IT.": "Τεχνική εμπειρία,",
    "Explore my background": "Δες την εμπειρία μου",
    "THE HANDS-ON SIDE": "ΓΝΩΡΙΣΕ ΤΗ ΔΟΥΛΕΙΑ ΜΟΥ",
    Power: "Ρεύμα",
    on: "ON",
    off: "OFF",
    Printers: "Εκτυπωτές",
    Networks: "Δίκτυα",
    "AI & learning": "Τεχνητή νοημοσύνη",
    "Built on curiosity.": "Δες με τι ασχολούμαι.",
    "Tap a component to explore my work. Try the power switch to see the board come to life.":
      "Επίλεξε ένα εξάρτημα για να δεις περισσότερα για τη δουλειά μου. Με τον διακόπτη μπορείς να ανάψεις ή να σβήσεις την πλακέτα.",
    "Networks that connect.": "Εγκατάσταση και υποστήριξη δικτύων",
    "Structured cabling, system setup, troubleshooting, and fault restoration—including work on Syzefxis II.":
      "Έχω εμπειρία στη δομημένη καλωδίωση, στην εγκατάσταση και ρύθμιση συστημάτων και στην αποκατάσταση βλαβών δικτύου. Έχω επίσης συμμετάσχει στο έργο ΣΥΖΕΥΞΙΣ II.",
    "Hands-on with hardware.": "Συντήρηση και επισκευή εξοπλισμού",
    "Computer support, hardware maintenance, and printer repair, backed by official Xerox and Lexmark service training.":
      "Ασχολούμαι με την υποστήριξη υπολογιστών και τη συντήρηση και επισκευή εκτυπωτών. Έχω ολοκληρώσει επίσημη τεχνική εκπαίδευση από τη Xerox και τη Lexmark.",
    "Still learning. Always curious.": "Σπουδές και νέες δεξιότητες",
    "I’m studying Artificial Intelligence at Aegean College and exploring how programming and automation can support everyday IT work.":
      "Σπουδάζω Πληροφορική με κατεύθυνση την Τεχνητή Νοημοσύνη στο Aegean College. Με ενδιαφέρει πώς ο προγραμματισμός και οι αυτοματισμοί μπορούν να βοηθήσουν στην καθημερινή τεχνική υποστήριξη.",
    "Power is off.": "Η πλακέτα είναι σβηστή.",
    "Flip the power switch to light the traces and explore the components.":
      "Πάτησε τον διακόπτη για να ανάψεις την πλακέτα και να επιλέξεις ένα εξάρτημα.",
    "Technical support": "Τεχνική υποστήριξη",
    "Computer networks": "Δίκτυα υπολογιστών",
    "Hardware maintenance": "Συντήρηση εξοπλισμού",
    "Artificial intelligence": "Τεχνητή νοημοσύνη",
    "A FEW WORDS ABOUT ME": "ΛΙΓΑ ΛΟΓΙΑ ΓΙΑ ΕΜΕΝΑ",
    "Curiosity meets": "Η περιέργεια συναντά",
    "practical experience.": "την πρακτική εμπειρία.",
    "I enjoy understanding how technology works, identifying why things fail and finding practical ways to solve problems. My professional experience has taught me the importance of systematic troubleshooting, reliability and clear communication.":
      "Μου αρέσει να κατανοώ πώς λειτουργεί η τεχνολογία, να εντοπίζω τις αιτίες των προβλημάτων και να βρίσκω πρακτικές λύσεις. Μέσα από την επαγγελματική μου εμπειρία, έχω κατανοήσει τη σημασία της μεθοδικής αντιμετώπισης προβλημάτων, της αξιοπιστίας και της αποτελεσματικής επικοινωνίας.",
    "Working with computers, networks and printing systems has given me a practical foundation in IT. Through my studies in Artificial Intelligence, I’m building on that foundation by exploring programming, automation and intelligent systems.":
      "Η ενασχόλησή μου με υπολογιστές, δίκτυα και εκτυπωτικά συστήματα μου έχει προσφέρει γερές βάσεις στον χώρο της πληροφορικής. Μέσα από τις σπουδές μου στην Τεχνητή Νοημοσύνη, διευρύνω τις γνώσεις μου στον προγραμματισμό, στους αυτοματισμούς και στα ευφυή συστήματα.",
    "My goal is to bring these areas together, developing solutions that make technology more reliable, efficient and useful.":
      "Στόχος μου είναι να συνδυάσω την πρακτική εμπειρία με αυτές τις γνώσεις, αναπτύσσοντας λύσεις που κάνουν την τεχνολογία πιο αξιόπιστη, αποδοτική και χρήσιμη.",
    "WHERE I’VE PUT IT INTO PRACTICE": "",
    "A foundation in": "Η επαγγελματική",
    "the real world.": "μου εμπειρία",
    "From cabling and system setup to diagnosis and repair, my experience starts with making technology reliable.":
      "Έχω εργαστεί στην υποστήριξη χρηστών, στην εγκατάσταση δικτύων και στη συντήρηση και επισκευή εξοπλισμού, τόσο στον χώρο του πελάτη όσο και στο εργαστήριο.",
    "Structured cabling": "Δομημένη καλωδίωση",
    // Education and qualifications (supplied wording; product and institution names stay in English)
    "EDUCATION & QUALIFICATIONS":
      "ΕΚΠΑΙΔΕΥΣΗ ΚΑΙ ΠΡΟΣΟΝΤΑ",
    "Building knowledge. Expanding possibilities.":
      "Διευρύνω τις γνώσεις μου. Ανοίγω νέους ορίζοντες.",
    "Combining vocational training, academic studies and continuous professional development.":
      "Συνδυάζω την επαγγελματική κατάρτιση, τις ακαδημαϊκές σπουδές και τη συνεχή επαγγελματική επιμόρφωση.",
    "In progress":
      "Σε εξέλιξη",
    "BSc (Hons) Computing (Artificial Intelligence)":
      "BSc (Hons) Computing – Τεχνητή Νοημοσύνη",
    "University of Essex — delivered at Aegean College":
      "University of Essex — μέσω του Aegean College",
    "October 2025 – Expected June 2027":
      "Οκτώβριος 2025 – Αναμενόμενη ολοκλήρωση: Ιούνιος 2027",
    "Larissa, Greece":
      "Λάρισα, Ελλάδα",
    "Entered directly into the second year of the programme following previous vocational studies.":
      "Απευθείας ένταξη στο δεύτερο έτος του προγράμματος σπουδών, κατόπιν προηγούμενης επαγγελματικής κατάρτισης.",
    "Selected academic modules:":
      "Επιλεγμένα μαθήματα σπουδών:",
    "Advanced Programming":
      "Προχωρημένος Προγραμματισμός",
    "Object-Oriented Programming":
      "Αντικειμενοστραφής Προγραμματισμός",
    "Data Structures and Algorithms":
      "Δομές Δεδομένων και Αλγόριθμοι",
    "Database Development":
      "Ανάπτυξη Βάσεων Δεδομένων",
    "Computer Networks and Security":
      "Δίκτυα Υπολογιστών και Ασφάλεια",
    "Web Application Programming":
      "Προγραμματισμός Διαδικτυακών Εφαρμογών",
    "Machine Learning":
      "Μηχανική Μάθηση",
    "Supervised and Unsupervised Learning":
      "Επιβλεπόμενη και Μη Επιβλεπόμενη Μάθηση",
    "Computer Software Technician":
      "Τεχνικός Λογισμικού Η/Υ",
    "IEK Omiros":
      "ΙΕΚ Όμηρος",
    "October 2024 – June 2025":
      "Οκτώβριος 2024 – Ιούνιος 2025",
    "Final grade: 10/10":
      "Τελικός βαθμός: 10/10",
    "Exempted from mandatory practical training based on relevant professional experience. Vocational Training Certificate (VEK) issued in April 2026.":
      "Απαλλαγή από την υποχρεωτική πρακτική άσκηση λόγω συναφούς επαγγελματικής εμπειρίας. Έκδοση Βεβαίωσης Επαγγελματικής Κατάρτισης (ΒΕΚ) τον Απρίλιο του 2026.",
    "Post-secondary Apprenticeship Programme":
      "Μεταλυκειακό Έτος – Τάξη Μαθητείας",
    "Computer and Network Technician":
      "Τεχνικός Η/Υ και Δικτύων Η/Υ",
    "Completed August 2023":
      "Ολοκλήρωση: Αύγουστος 2023",
    "EOPPEP certification — 2025":
      "Πιστοποίηση ΕΟΠΠΕΠ — 2025",
    "EQF Level 5":
      "Επίπεδο 5 του Ευρωπαϊκού Πλαισίου Προσόντων",
    "Vocational Upper Secondary School Specialisation Diploma":
      "Πτυχίο Επαγγελματικού Λυκείου",
    "7th EPAL of Larissa":
      "7ο Ημερήσιο ΕΠΑΛ Λάρισας",
    "June 2022":
      "Ιούνιος 2022",
    "Final grade: 19/20 — Excellent":
      "Βαθμός πτυχίου: 19/20 — Άριστα",
    "EQF Level 4":
      "Επίπεδο 4 του Ευρωπαϊκού Πλαισίου Προσόντων",
    "CERTIFICATIONS & PROFESSIONAL DEVELOPMENT":
      "ΠΙΣΤΟΠΟΙΗΣΕΙΣ ΚΑΙ ΕΠΑΓΓΕΛΜΑΤΙΚΗ ΕΠΙΜΟΡΦΩΣΗ",
    "Official Technical Service Training":
      "Επίσημη τεχνική εκπαίδευση",
    "Ongoing manufacturer training covering multiple printer and multifunction device models.":
      "Συνεχής επιμόρφωση από τη Xerox σε διαφορετικά μοντέλα εκτυπωτών και πολυμηχανημάτων.",
    "Ongoing manufacturer training in printer diagnostics, maintenance and repair.":
      "Συνεχής επιμόρφωση από τη Lexmark στη διάγνωση βλαβών, τη συντήρηση και την επισκευή εκτυπωτών.",
    "Artificial Intelligence Course Completion Certificate":
      "Πιστοποιητικό ολοκλήρωσης προγράμματος εκπαίδευσης στην Τεχνητή Νοημοσύνη",
    "August 2026":
      "Αύγουστος 2026",
    "IEK Omiros / Gatehouse Awards":
      "ΙΕΚ Όμηρος / Gatehouse Awards",
    "AI Data Analyst Seminar":
      "Σεμινάριο ανάλυσης δεδομένων με Τεχνητή Νοημοσύνη (AI Data Analyst)",
    "AI Ethics Conference":
      "Ημερίδα για την Ηθική στην Τεχνητή Νοημοσύνη",
    "January 2025":
      "Ιανουάριος 2025",
    // Featured project (supplied wording; technology and model names stay in English)
    "FEATURED PROJECT":
      "ΕΠΙΛΕΓΜΕΝΟ ΕΡΓΟ",
    "Putting knowledge into practice.":
      "Από τη γνώση στην πράξη.",
    "Applying programming, data analysis and machine learning to an interactive software project.":
      "Εφαρμογή του προγραμματισμού, της ανάλυσης δεδομένων και της μηχανικής μάθησης σε μια διαδραστική εφαρμογή.",
    "Comparison of Logistic Regression, Random Forest and Generalised Additive Model performance, showing a table of evaluation metrics and ROC curves for all three models.":
      "Σύγκριση της απόδοσης τριών μοντέλων: Λογιστική Παλινδρόμηση, Random Forest και Γενικευμένο Προσθετικό Μοντέλο, με πίνακα μετρικών αξιολόγησης και καμπύλες ROC για τα τρία μοντέλα.",
    "MACHINE LEARNING & DATA ANALYTICS":
      "ΜΗΧΑΝΙΚΗ ΜΑΘΗΣΗ ΚΑΙ ΑΝΑΛΥΣΗ ΔΕΔΟΜΕΝΩΝ",
    "Diabetes Prediction & Data Analytics":
      "Πρόβλεψη Διαβήτη και Ανάλυση Δεδομένων",
    "An end-to-end educational machine learning project, covering data preparation, statistical analysis, model development and evaluation. Originally developed as a desktop application for a Gatehouse Awards qualification, it has since evolved into a bilingual interactive web application that can also run entirely offline.":
      "Εκπαιδευτικό έργο μηχανικής μάθησης που καλύπτει όλα τα στάδια, από την προετοιμασία και τη στατιστική ανάλυση των δεδομένων έως την ανάπτυξη και αξιολόγηση μοντέλων. Αναπτύχθηκε αρχικά ως εφαρμογή υπολογιστή στο πλαίσιο προγράμματος πιστοποίησης της Gatehouse Awards και εξελίχθηκε σε μια δίγλωσση διαδραστική διαδικτυακή εφαρμογή, με δυνατότητα λειτουργίας χωρίς σύνδεση στο διαδίκτυο.",
    "Data preprocessing, exploratory statistical analysis and K-means clustering.":
      "Προεπεξεργασία δεδομένων, διερευνητική στατιστική ανάλυση και ομαδοποίηση με τον αλγόριθμο K-means.",
    "Development and evaluation of Logistic Regression, Random Forest and Generalised Additive models.":
      "Ανάπτυξη και αξιολόγηση τριών μοντέλων: Λογιστική Παλινδρόμηση, Random Forest και Γενικευμένο Προσθετικό Μοντέλο.",
    "Interactive model comparison, sensitivity analysis and training-data coverage assessment.":
      "Διαδραστική σύγκριση μοντέλων, ανάλυση ευαισθησίας και αξιολόγηση της κάλυψης των δεδομένων εκπαίδευσης.",
    "Browser-based inference and offline operation without the original dataset.":
      "Υπολογισμός προβλέψεων στον φυλλομετρητή και λειτουργία χωρίς σύνδεση στο διαδίκτυο ή πρόσβαση στο αρχικό σύνολο δεδομένων.",
    "Automated testing, reproducibility checks and validation of consistency between Python and JavaScript predictions.":
      "Αυτοματοποιημένοι έλεγχοι, επαλήθευση αναπαραγωγιμότητας και έλεγχος της συμφωνίας των προβλέψεων μεταξύ Python και JavaScript.",
    "Cleaned records":
      "Εγγραφές μετά τον καθαρισμό",
    "#projects 96,128":
      "96.128",
    "Highest test-set ROC-AUC":
      "Υψηλότερη τιμή ROC-AUC στο σύνολο ελέγχου",
    "#projects 0.975":
      "0,975",
    "Predictive models":
      "Μοντέλα πρόβλεψης",
    "Explore project":
      "Δες το έργο",
    "View source":
      "Προβολή πηγαίου κώδικα",
    "Educational project. Not intended for medical use or diagnosis.":
      "Εκπαιδευτικό έργο. Δεν προορίζεται για ιατρική χρήση ή διάγνωση.",
    "FROM MY EVERYDAY WORK": "ΑΠΟ ΤΗΝ ΚΑΘΗΜΕΡΙΝΗ ΜΟΥ ΔΟΥΛΕΙΑ",
    "Useful tools": "Χρήσιμα εργαλεία",
    "Free to use in your browser, on any computer.": "Δωρεάν, στον browser σου, από οποιονδήποτε υπολογιστή.",
    "Printer test sheet": "Δοκιμαστική σελίδα εκτύπωσης",
    "Check text clarity, fine lines and grayscale.": "Έλεγξε την ευκρίνεια του κειμένου, τις λεπτές γραμμές και τις διαβαθμίσεις του γκρι.",
    "IP & subnet calculator": "Υπολογιστής IP και υποδικτύου",
    "Calculate network details and check whether two addresses share a subnet.":
      "Υπολόγισε τα στοιχεία ενός δικτύου και έλεγξε αν δύο διευθύνσεις ανήκουν στο ίδιο υποδίκτυο.",
    "Download CV (PDF)": "Κατέβασε το βιογραφικό μου (PDF)",
    "Download CV": "Κατέβασε το βιογραφικό",
    "(PDF)": "(PDF)",
    "KEEP THE CONVERSATION GOING": "ΑΣ ΜΙΛΗΣΟΥΜΕ",
    "Let’s talk": "Επικοινωνία",
    "technology.": "",
    "Let’s connect about IT support, networking, or an opportunity to work together.":
      "Αν θέλεις να συζητήσουμε για τεχνική υποστήριξη, δίκτυα ή μια επαγγελματική ευκαιρία,",
    "Send me an email or find me on LinkedIn.": "στείλε μου email ή βρες με στο LinkedIn.",
    "Email me": "Στείλε μου email",
    "Connect on LinkedIn": "Βρες με στο LinkedIn",
    "(opens in a new tab)": "(ανοίγει σε νέα καρτέλα)",
    "Ioannis Tsakalidis": "Ιωάννης Τσακαλίδης",
    "Back to top": "Επιστροφή στην αρχή",
    "Privacy policy": "Πολιτική απορρήτου",
    "Tsakioan home": "Tsakioan — Αρχική",
    "Main navigation": "Κύρια πλοήγηση",
    "Interactive circuit board": "Διαδραστική πλακέτα",
    "Circuit board power": "Τροφοδοσία πλακέτας",
    "Technologies and skills used": "Τεχνολογίες και δεξιότητες που χρησιμοποιήθηκαν",
    "Fine line sample": "Δείγμα λεπτών γραμμών",
    "Grid sample": "Δείγμα πλέγματος",
    // Technical skills. Product names (Windows Server, Python, ...) stay in English. "Structured cabling"
    // is shared with the Experience tags above; "#skills Xerox & Lexmark" applies only in the skills
    // section, so the Experience tag keeps its English text.
    "TECHNICAL SKILLS": "ΤΕΧΝΙΚΕΣ ΔΕΞΙΟΤΗΤΕΣ",
    "The technologies I work with.": "Οι τεχνολογίες με τις οποίες εργάζομαι.",
    "A combination of professional IT experience, technical knowledge and continuous learning.":
      "Ένας συνδυασμός επαγγελματικής εμπειρίας στην πληροφορική, τεχνικών γνώσεων και συνεχούς μάθησης.",
    "PROFESSIONAL EXPERIENCE": "ΕΠΑΓΓΕΛΜΑΤΙΚΗ ΕΜΠΕΙΡΙΑ",
    "IT Support & Systems": "Τεχνική υποστήριξη και συστήματα",
    "Software deployment": "Εγκατάσταση και διάθεση λογισμικού",
    "Networking": "Δίκτυα υπολογιστών",
    "Routers & switches": "Routers και switches",
    "Wireless access points": "Ασύρματα σημεία πρόσβασης",
    "SMB & FTP": "SMB και FTP",
    "Hardware & Diagnostics": "Εξοπλισμός και διάγνωση βλαβών",
    "Advanced fault diagnostics": "Διάγνωση σύνθετων βλαβών",
    "Hardware repairs": "Επισκευές εξοπλισμού",
    "Computer assembly": "Συναρμολόγηση υπολογιστών",
    "Component replacement": "Αντικατάσταση εξαρτημάτων",
    "Firmware updates": "Αναβαθμίσεις firmware",
    "Enterprise Printing": "Επαγγελματικά συστήματα εκτύπωσης",
    "#skills Xerox & Lexmark": "Xerox και Lexmark",
    "Network printing & scanning": "Δικτυακή εκτύπωση και σάρωση",
    "DEVELOPMENT & CONTINUOUS LEARNING": "ΑΝΑΠΤΥΞΗ ΛΟΓΙΣΜΙΚΟΥ ΚΑΙ ΣΥΝΕΧΗΣ ΜΑΘΗΣΗ",
    "Programming & Web": "Προγραμματισμός και ανάπτυξη ιστοσελίδων",
    "HTML & CSS": "HTML και CSS",
    "Development Tools": "Εργαλεία ανάπτυξης λογισμικού",
    "Virtualisation & Containers": "Εικονικοποίηση και containers",
    "AI & Data Analysis": "Τεχνητή νοημοσύνη και ανάλυση δεδομένων",
    "Pandas & NumPy": "Pandas και NumPy",
    "Machine learning": "Μηχανική μάθηση",
    "Data preprocessing": "Προεπεξεργασία δεδομένων",
    "Statistical analysis": "Στατιστική ανάλυση",
  };
  if (typeof module !== "undefined" && module.exports) module.exports = greek;
  else root.tsakGreek = greek;
})(typeof window !== "undefined" ? window : globalThis);
