(() => {
  const board = document.querySelector('.pcb');
  const power = document.querySelector('.pcb-power');
  const detail = document.querySelector('.pcb-detail');
  const parts = [...document.querySelectorAll('.pcb-part')];
  const content = {
    network: ['Networks that connect.', 'Structured cabling, system setup, troubleshooting, and fault restoration—including work on Syzefxis II.'],
    hardware: ['Hands-on with hardware.', 'Computer support, hardware maintenance, and printer repair, backed by official Xerox and Lexmark service training.'],
    ai: ['Still learning. Always curious.', 'I’m studying Artificial Intelligence at Aegean College and exploring how programming and automation can support everyday IT work.']
  };
  const demo = document.querySelector('.pcb-demo');
  // One link per component, shown under the board only while that component is selected.
  // Relative links: from el/ they open the Greek pages.
  const contextLink = document.querySelector('.pcb-link');
  const links = {
    hardware: { href: () => 'print-test.html', text: ['Try your own printer: open the test sheet', 'Άνοιξε τη δοκιμαστική σελίδα εκτύπωσης'] },
    network: { href: () => 'network.html', text: ['Open the IP & subnet calculator', 'Άνοιξε τον υπολογιστή IP και υποδικτύου'] },
    ai: {
      href: () => (document.documentElement.lang === 'el' ? '../projects/diabetes/el/' : 'projects/diabetes/'),
      text: ['See the project: Diabetes Prediction & Data Analytics', 'Δες το έργο: Πρόβλεψη Διαβήτη και Ανάλυση Δεδομένων'],
    },
  };
  const run = demo.querySelector('.demo-run');
  const copy = {
    label: ['INTERACTIVE DEMO', 'ΔΟΚΙΜΑΣΕ ΤΗΝ ΠΡΟΣΟΜΟΙΩΣΗ'],
    note: ['Simulation only — no access to your devices or network.', 'Πρόκειται για προσομοίωση. Δεν γίνεται πρόσβαση στις συσκευές ή στο δίκτυό σου.'],
    networkReady: ['Follow a connection from cable to gateway.', 'Δες τα βασικά στάδια μιας σύνδεσης δικτύου, από το καλώδιο έως την επικοινωνία με την πύλη δικτύου (gateway).'],
    hardwareReady: ['Watch a test page move through the printer.', 'Δες τα βασικά στάδια εκτύπωσης μιας δοκιμαστικής σελίδας.'],
    networkRun: ['Run network check', 'Προσομοίωση ελέγχου δικτύου'],
    hardwareRun: ['Run print demo', 'Προσομοίωση εκτύπωσης'],
    running: ['Running…', 'Σε εξέλιξη…'],
    again: ['Run again', 'Δοκίμασε ξανά'],
    network0: ['01 · Checking the physical link…', '01 · Έλεγχος σύνδεσης καλωδίου…'],
    network1: ['02 · Link established. Assigning an IP address…', '02 · Η σύνδεση είναι ενεργή. Εκχώρηση διεύθυνσης IP…'],
    network2: ['03 · Gateway reachable. Connection ready.', '03 · Η πύλη δικτύου απαντά. Η σύνδεση ολοκληρώθηκε.'],
    hardware0: ['01 · Sending the job to the print queue…', '01 · Η εργασία προστίθεται στην ουρά εκτύπωσης…'],
    hardware1: ['02 · Feeding paper. Printing the test pattern…', '02 · Το χαρτί τροφοδοτείται και η σελίδα εκτυπώνεται…'],
    hardware2: ['03 · Test page complete. Ready for inspection.', '03 · Η εκτύπωση ολοκληρώθηκε. Η σελίδα είναι έτοιμη για έλεγχο.']
  };
  const t = key => copy[key][document.documentElement.lang === 'el' ? 1 : 0];
  let selected = null;
  let step = -1;
  let timer;
  function resetDemo() { clearTimeout(timer); step = -1; }
  function renderDemo(on) {
    const available = on && (selected === 'network' || selected === 'hardware');
    demo.hidden = !available;
    board.dataset.activity = available && step >= 0 && step < 2 ? selected : '';
    if (!available) return;
    demo.dataset.kind = selected;
    demo.dataset.step = String(step);
    demo.querySelector('.demo-label').textContent = t('label');
    demo.querySelector('.demo-number').textContent = `${Math.max(1, step + 1).toString().padStart(2, '0')} / 03`;
    demo.querySelector('.demo-note').textContent = t('note');
    demo.querySelector('.demo-status').textContent = t(selected + (step < 0 ? 'Ready' : step));
    run.textContent = t(step < 0 ? selected + 'Run' : step < 2 ? 'running' : 'again');
    run.disabled = step >= 0 && step < 2;
  }
  run.addEventListener('click', () => {
    resetDemo();
    const advance = () => { step++; render(); if (step < 2) timer = setTimeout(advance, 1100); };
    advance();
  });
  function renderLink(on) {
    const link = on && links[selected];
    contextLink.hidden = !link;
    if (!link) {
      contextLink.removeAttribute('href');
      contextLink.replaceChildren();
      return;
    }
    contextLink.href = link.href();
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = ' →';
    contextLink.replaceChildren(link.text[document.documentElement.lang === 'el' ? 1 : 0], arrow);
  }
  function render() {
    const on = power.getAttribute('aria-checked') === 'true';
    board.dataset.powered = String(on);
    renderDemo(on);
    renderLink(on);
    power.querySelector('.power-state').textContent = window.siteLanguage.t(on ? 'on' : 'off');
    parts.forEach(part => {
      part.disabled = !on;
      part.setAttribute('aria-pressed', String(on && part.dataset.part === selected));
    });
    const [title, description] = !on
      ? ['Power is off.', 'Flip the power switch to light the traces and explore the components.']
      : selected ? content[selected] : ['Built on curiosity.', 'Tap a component to explore my work. Try the power switch to see the board come to life.'];
    detail.querySelector('h2').textContent = window.siteLanguage.t(title);
    detail.querySelector('p').textContent = window.siteLanguage.t(description);
  }
  power.addEventListener('click', () => {
    resetDemo();
    power.setAttribute('aria-checked', String(power.getAttribute('aria-checked') !== 'true'));
    render();
  });
  parts.forEach(part => part.addEventListener('click', () => { resetDemo(); selected = part.dataset.part; render(); }));
  document.addEventListener('languagechange', render);
  render();
})();
