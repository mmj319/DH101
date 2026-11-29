(function () {
  'use strict';

  var futures = {
    unchecked: {
      title: 'Unchecked AI Expansion',
      label: 'High pressure future',
      description: 'In this hypothetical, expanding AI adds pressure to electricity and hardware systems. The research benchmark—196–400 TWh in 2020—covers all data centers, not AI alone.',
      energy: 'The cited 196–400 TWh estimate is for all data centers worldwide in 2020, about 1% of global electricity use; it does not isolate AI. The paper says cooling can use up to 40% of a data center’s energy.',
      resources: 'More hardware demand means more extraction and manufacturing. The supplied lifecycle source identifies minerals, batteries, chips, servers, and transport as upstream parts of AI.',
      waste: 'The research reports 53.6 million tonnes of global e-waste in 2020; only 17.4% was officially collected and recycled. This is all e-waste, not AI-specific waste.',
      transparency: 'The supplied source says companies do not always disclose energy use, making AI’s share of broader data-center electricity difficult to identify.',
      reports: ['Unreported', 'Unclear', 'Limited'],
      pile: '▰▰▰▰▰'
    },
    sustainable: {
      title: 'Sustainable Development',
      label: 'Lower pressure future',
      description: 'In this hypothetical, cleaner electricity and longer-lived hardware ease pressure. They do not remove the need for data-center power, cooling, minerals, manufacturing, or end-of-life handling.',
      energy: 'Renewables change the electricity source; efficiency can reduce energy per task. The cited all-data-center benchmark remains 196–400 TWh in 2020, with cooling accounting for up to 40% in the paper’s account.',
      resources: 'Repair and reuse can slow replacement, but they cannot remove the mineral, battery, chip, server, and transport stages identified in the supplied lifecycle source.',
      waste: 'The 17.4% formal collection-and-recycling figure is a global 2020 baseline, not a forecast. A sustainable path would need to improve repair, reuse, and responsible recovery without claiming zero waste.',
      transparency: 'The supplied source points to disclosure and supply-chain tracing as conditions for judging environmental claims, rather than assuming a renewable-energy claim covers the whole lifecycle.',
      reports: ['Disclosed', 'Traceable', 'Clear'],
      pile: '▰'
    },
    hidden: {
      title: 'Hidden Environmental Costs',
      label: 'Mixed, obscured future',
      description: 'In this hypothetical, some operations become more efficient or use renewables while demand grows and supply-chain and energy reporting stays incomplete.',
      energy: 'Efficiency improves, but total demand may still rise. The 196–400 TWh figure describes all data centers in 2020; without disclosure, AI’s portion is not clear.',
      resources: 'A digital service can hide the physical chain: minerals and metals, battery and chip manufacture, server assembly, and transport.',
      waste: 'The global 2020 e-waste baseline is 53.6 million tonnes, with only 17.4% officially collected and recycled. The share caused by AI is not specified in the cited paper.',
      transparency: 'Partial sustainability reporting can omit total demand or supply-chain details, so an efficiency improvement alone does not establish a lower overall footprint.',
      reports: ['Partial', 'Obscured', 'Incomplete'],
      pile: '▰▰▰'
    }
  };

  var tabs = document.querySelectorAll('.future-tab');
  var landscape = document.getElementById('future-landscape');

  document.querySelectorAll('.meter-marks').forEach(function (meter) {
    var percent = Number(meter.dataset.percent);
    var wholeMarks = Math.floor(percent);
    var partialMark = percent - wholeMarks;
    for (var index = 0; index < 100; index += 1) {
      var mark = document.createElement('i');
      if (index < wholeMarks) {
        mark.className = 'selected';
      } else if (index === wholeMarks && partialMark > 0) {
        mark.className = 'partial';
        mark.style.setProperty('--partial-fill', (partialMark * 100) + '%');
      }
      meter.appendChild(mark);
    }
  });

  function setFuture(key) {
    var future = futures[key];
    tabs.forEach(function (tab) {
      var active = tab.dataset.future === key;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.setAttribute('tabindex', active ? '0' : '-1');
    });

    landscape.className = 'future-landscape ' + key;
    document.getElementById('landscape-label').textContent = future.label;
    document.getElementById('landscape-title').textContent = future.title;
    document.getElementById('landscape-description').textContent = future.description;
    document.getElementById('energy-text').textContent = future.energy;
    document.getElementById('resource-text').textContent = future.resources;
    document.getElementById('waste-text').textContent = future.waste;
    document.getElementById('transparency-text').textContent = future.transparency;
    document.getElementById('report-energy').textContent = future.reports[0];
    document.getElementById('report-supply').textContent = future.reports[1];
    document.getElementById('report-standard').textContent = future.reports[2];
    document.getElementById('waste-pile').textContent = future.pile;

  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () { setFuture(tab.dataset.future); });
    tab.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'ArrowUp' && event.key !== 'ArrowDown') {
        return;
      }
      event.preventDefault();
      var current = Array.prototype.indexOf.call(tabs, tab);
      var direction = (event.key === 'ArrowRight' || event.key === 'ArrowDown') ? 1 : -1;
      var next = (current + direction + tabs.length) % tabs.length;
      tabs[next].focus();
      setFuture(tabs[next].dataset.future);
    });
  });

  document.querySelectorAll('.impact-card-button').forEach(function (button) {
    button.addEventListener('click', function () {
      var detail = document.getElementById(button.getAttribute('aria-controls'));
      var isOpen = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      button.querySelector('.expand-mark').textContent = isOpen ? '+' : '−';
      detail.hidden = isOpen;
    });
  });

  document.querySelectorAll('.supply-chain button').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('.supply-chain button').forEach(function (item) { item.classList.remove('active'); });
      button.classList.add('active');
      document.getElementById('chain-note').textContent = button.dataset.step + ': consequences may affect ecosystems, workers, communities, and future disposal.';
    });
  });

  var decisions = document.querySelectorAll('.decision-toggle');
  function updateChain() {
    var active = {};
    decisions.forEach(function (button) { active[button.dataset.choice] = button.getAttribute('aria-pressed') === 'true'; });

    var outcome = document.getElementById('chain-outcome');
    var explanation = document.getElementById('cause-explanation');
    outcome.className = 'chain-outcome';

    var improvements = Object.keys(active).filter(function (key) { return active[key]; }).length;

    if (improvements < 2) {
      outcome.textContent = 'Environmental pressure rises';
      outcome.classList.add('risky');
      explanation.textContent = 'Continued demand adds more computing infrastructure and hardware requirements. Efficiency or cleaner energy alone may not fully reduce total consumption.';
    } else if (improvements < 5) {
      outcome.textContent = 'Pressure can be reduced';
      outcome.classList.add('balanced');
      explanation.textContent = 'Clean energy, efficiency, responsible sourcing, and reuse can change the chain—but several choices work together to limit total impacts.';
    } else {
      outcome.textContent = 'A lower-pressure future';
      outcome.classList.add('strong');
      explanation.textContent = 'Managing demand, improving efficiency, using renewables, sourcing responsibly, and repairing hardware can reduce environmental pressure across AI’s lifecycle.';
    }
  }

  decisions.forEach(function (button) {
    button.addEventListener('click', function () {
      var pressed = button.getAttribute('aria-pressed') === 'true';
      button.setAttribute('aria-pressed', pressed ? 'false' : 'true');
      updateChain();
    });
  });

  var reflections = {
    'Unchecked Expansion': 'This path prioritizes rapid growth and may leave resource use and environmental consequences with limited public oversight.',
    'Sustainable Development': 'This path recognizes that renewable energy and efficiency matter, while responsible sourcing, reuse, recycling, and transparency address the full lifecycle.',
    'Hidden Environmental Costs': 'This path raises a warning: partial disclosures and improved efficiency can make AI appear cleaner while growing demand and difficult-to-trace impacts remain.'
  };

  document.querySelectorAll('.vote-options button').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('.vote-options button').forEach(function (option) { option.setAttribute('aria-checked', 'false'); });
      button.setAttribute('aria-checked', 'true');
      var reflection = document.getElementById('vote-reflection');
      reflection.textContent = reflections[button.dataset.vote] + ' AI’s environmental future depends on decisions made by technology companies, governments, and consumers.';
      reflection.hidden = false;
    });
  });

  setFuture('unchecked');
  updateChain();
})();
