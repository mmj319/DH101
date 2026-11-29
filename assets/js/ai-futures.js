(function () {
  'use strict';

  var futures = {
    unchecked: {
      title: 'Unchecked AI Expansion',
      label: 'High pressure future',
      description: 'AI demand grows, fossil-fuel electricity remains important, hardware is replaced quickly, and public disclosures stay limited.',
      energy: 'Growing AI demand requires more computing infrastructure. Data centers rely heavily on fossil-fuel electricity.',
      resources: 'Demand for AI hardware drives continued extraction of minerals and metals, affecting ecosystems and communities.',
      waste: 'Rapid hardware replacement creates growing piles of discarded equipment, while valuable materials can be lost.',
      transparency: 'Environmental disclosures are limited, making energy use and resource impacts difficult to assess.',
      reports: ['Unreported', 'Unclear', 'Limited'],
      pile: '▰▰▰▰▰'
    },
    sustainable: {
      title: 'Sustainable Development',
      label: 'Lower pressure future',
      description: 'Renewable energy, efficient computing, responsible sourcing, repair, reuse, recycling, and public reporting reduce impacts—but do not eliminate them.',
      energy: 'Data centers increasingly use renewable energy. More efficient computing reduces energy for individual tasks, while demand is actively managed.',
      resources: 'Responsible sourcing, longer-lasting hardware, recycling, reuse, and greater attention to mining consequences reduce resource pressure.',
      waste: 'Hardware lasts longer, equipment is repaired and reused, and recycling programs recover valuable materials.',
      transparency: 'Companies disclose energy and environmental impacts. Supply chains and standards become easier for the public to assess.',
      reports: ['Disclosed', 'Traceable', 'Clear'],
      pile: '▰'
    },
    hidden: {
      title: 'Hidden Environmental Costs',
      label: 'Mixed, obscured future',
      description: 'Some data centers use renewables and efficiency improves, but computing demand still rises and key environmental information remains difficult to find.',
      energy: 'Some data centers use renewable energy while others rely on fossil fuels. Efficiency improves, but overall demand continues to increase.',
      resources: 'Consumers see a digital service while mining and manufacturing remain distant and supply chains remain difficult to trace.',
      waste: 'New technology is visible, but disposal and recycling practices remain hard to trace and largely hidden.',
      transparency: 'Companies report some sustainability improvements, but important energy-use and supply-chain information remains unavailable.',
      reports: ['Partial', 'Obscured', 'Incomplete'],
      pile: '▰▰▰'
    }
  };

  var tabs = document.querySelectorAll('.future-tab');
  var landscape = document.getElementById('future-landscape');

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
  var demand = document.querySelector('[data-choice="demand"]');

  function updateChain() {
    var active = {};
    decisions.forEach(function (button) { active[button.dataset.choice] = button.getAttribute('aria-pressed') === 'true'; });

    var outcome = document.getElementById('chain-outcome');
    var explanation = document.getElementById('cause-explanation');
    outcome.className = 'chain-outcome';

    var improvements = Object.keys(active).filter(function (key) { return key !== 'demand' && active[key]; }).length;

    if (active.demand && improvements < 2) {
      outcome.textContent = 'Environmental pressure rises';
      outcome.classList.add('risky');
      explanation.textContent = 'Continued demand adds more computing infrastructure and hardware requirements. Efficiency or cleaner energy alone may not fully reduce total consumption.';
    } else if (improvements >= 2 && improvements < 4) {
      outcome.textContent = 'Pressure can be reduced';
      outcome.classList.add('balanced');
      explanation.textContent = 'Clean energy, efficiency, responsible sourcing, and reuse can change the chain—but several choices work together to limit total impacts.';
    } else if (improvements === 4) {
      outcome.textContent = 'A lower-pressure future';
      outcome.classList.add('strong');
      explanation.textContent = 'Managing demand, improving efficiency, using renewables, sourcing responsibly, and repairing hardware can reduce environmental pressure across AI’s lifecycle.';
    }
  }

  decisions.forEach(function (button) {
    button.addEventListener('click', function () {
      if (button === demand) {
        button.setAttribute('aria-pressed', 'true');
        return;
      }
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
