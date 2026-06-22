$(document).ready(function() {
  
  // navbar scroll effect
  $(window).scroll(function() {
    if ($(this).scrollTop() > 50) {
      $('.main-nav').addClass('scrolled');
    } else {
      $('.main-nav').removeClass('scrolled');
    }
  });

  // html5 drag and drop implementation
  let draggedCard = null;

  function initDragAndDrop() {
    const cards = document.querySelectorAll('.board-card-new');
    const columns = document.querySelectorAll('.board-column-new');

    cards.forEach(card => {
      card.addEventListener('dragstart', function(e) {
        draggedCard = this;
        setTimeout(() => this.style.opacity = '0.4', 0);
      });

      card.addEventListener('dragend', function() {
        this.style.opacity = '1';
        draggedCard = null;
      });
    });

    columns.forEach(column => {
      column.addEventListener('dragover', function(e) {
        e.preventDefault();
      });

      column.addEventListener('dragenter', function(e) {
        e.preventDefault();
        this.style.backgroundColor = '#e2e4e9';
      });

      column.addEventListener('dragleave', function() {
        this.style.backgroundColor = '';
      });

      column.addEventListener('drop', function() {
        this.style.backgroundColor = '';
        if (draggedCard) {
          const cardContainer = this.querySelector('.column-cards-new');
          cardContainer.appendChild(draggedCard);
          
          if (this.dataset.col !== 'blocked') {
            draggedCard.classList.remove('card-highlight-gold');
          } else {
            draggedCard.classList.add('card-highlight-gold');
          }
        }
      });
    });
  }

  initDragAndDrop();

  // board simulation controller (play/pause)
  let simulationInterval = null;
  let isPlaying = true;
  let step = 0;

  const $playBtn = $('#btn-simulation');
  const $rovoUnblocker = $('#rovo-unblocker');
  const $rovoQa = $('#rovo-qa');
  const $partnerCard = $('.board-card-new.card-highlight-gold'); // fin-60
  const $buildCard = $('#card-build-service'); // fin-80

  function startSimulation() {
    simulationInterval = setInterval(function() {
      if (!isPlaying) return;

      switch(step) {
        case 0:
          // step 1: unblock blocked card
          $rovoUnblocker.css({
            'transform': 'scale(1.2)',
            'box-shadow': '0 0 20px #ffc400'
          });
          
          setTimeout(() => {
            $partnerCard.fadeOut(400, function() {
              $partnerCard.removeClass('card-highlight-gold');
              $partnerCard.appendTo('.board-column-new[data-col="inprogress"] .column-cards-new').fadeIn(400);
              $rovoUnblocker.css({ 'transform': '', 'box-shadow': '' });
            });
          }, 800);
          step++;
          break;

        case 1:
          // step 2: push card to review
          $rovoQa.css({
            'transform': 'scale(1.2) translateY(-50%)',
            'box-shadow': '0 0 20px #deebff'
          });

          setTimeout(() => {
            $buildCard.fadeOut(400, function() {
              $buildCard.appendTo('.board-column-new[data-col="ready"] .column-cards-new').fadeIn(400);
              $rovoQa.css({ 'transform': '', 'box-shadow': '' });
            });
          }, 800);
          step++;
          break;

        case 2:
          // step 3: reset
          setTimeout(() => {
            $partnerCard.fadeOut(400, function() {
              $partnerCard.addClass('card-highlight-gold');
              $partnerCard.appendTo('.board-column-new[data-col="blocked"] .column-cards-new').fadeIn(400);
            });
            $buildCard.fadeOut(400, function() {
              $buildCard.prependTo('.board-column-new[data-col="inprogress"] .column-cards-new').fadeIn(400);
            });
          }, 800);
          step = 0;
          break;
      }
    }, 4000);
  }

  function stopSimulation() {
    clearInterval(simulationInterval);
    simulationInterval = null;
  }

  $playBtn.on('click', function() {
    if (isPlaying) {
      isPlaying = false;
      $(this).html('<i class="fas fa-play"></i>');
      stopSimulation();
    } else {
      isPlaying = true;
      $(this).html('<i class="fas fa-pause"></i>');
      startSimulation();
    }
  });

  startSimulation();

  // teamwork showcase capsule tab switcher
  $('.capsule-tab-item').on('click', function() {
    const targetTab = $(this).data('tab');
    
    // switch active class on tab buttons
    $('.capsule-tab-item').removeClass('active');
    $(this).addClass('active');

    // switch visible tab pane with animation
    const $targetPane = $('#pane-' + targetTab);
    
    $('.collection-pane').removeClass('active').css({
      'display': 'none',
      'opacity': '0',
      'transform': 'translateY(15px)'
    });

    $targetPane.css('display', 'block');
    setTimeout(() => {
      $targetPane.addClass('active').css({
        'opacity': '1',
        'transform': 'translateY(0)'
      });
    }, 50);
  });

  // search feature mock
  $('.search-btn').on('click', function() {
    alert('Search Feature: Opening search overlay...');
  });

  // ai innovations carousel slider handler
  const innovationsTrack = document.querySelector('.innovations-track');
  const innovationsCards = document.querySelectorAll('.innovations-track .innovation-card');
  const innovationsPrevBtn = document.getElementById('innovations-prev');
  const innovationsNextBtn = document.getElementById('innovations-next');
  let innovationsCurrentIndex = 0;

  function updateInnovationsSlider() {
    if (!innovationsTrack || innovationsCards.length === 0) return;
    
    const containerWidth = innovationsTrack.parentElement.clientWidth;
    const cardWidth = innovationsCards[0].getBoundingClientRect().width;
    const gap = 20; // 20px gap as defined in css
    
    // calculate how many cards are currently visible on screen
    const visibleCards = Math.round(containerWidth / (cardWidth + gap)) || 1;
    const maxIndex = innovationsCards.length - visibleCards;
    
    // make sure index stays within bounds
    if (innovationsCurrentIndex > maxIndex) {
      innovationsCurrentIndex = maxIndex;
    }
    if (innovationsCurrentIndex < 0) {
      innovationsCurrentIndex = 0;
    }
    
    // calculate translate offset
    const offset = -innovationsCurrentIndex * (cardWidth + gap);
    innovationsTrack.style.transform = `translateX(${offset}px)`;
    
    // toggle active/disabled states for arrow buttons
    if (innovationsCurrentIndex === 0) {
      innovationsPrevBtn.classList.add('disabled');
      innovationsPrevBtn.classList.remove('active');
    } else {
      innovationsPrevBtn.classList.remove('disabled');
      innovationsPrevBtn.classList.add('active');
    }
    
    if (innovationsCurrentIndex >= maxIndex) {
      innovationsNextBtn.classList.add('disabled');
      innovationsNextBtn.classList.remove('active');
    } else {
      innovationsNextBtn.classList.remove('disabled');
      innovationsNextBtn.classList.add('active');
    }
  }

  if (innovationsPrevBtn && innovationsNextBtn) {
    innovationsNextBtn.addEventListener('click', function() {
      if (this.classList.contains('disabled')) return;
      
      const containerWidth = innovationsTrack.parentElement.clientWidth;
      const cardWidth = innovationsCards[0].getBoundingClientRect().width;
      const visibleCards = Math.round(containerWidth / (cardWidth + 20)) || 1;
      
      // on desktop (4 visible), slide by 2 cards. otherwise slide by 1 card.
      const step = (visibleCards >= 4) ? 2 : 1;
      innovationsCurrentIndex += step;
      updateInnovationsSlider();
    });

    innovationsPrevBtn.addEventListener('click', function() {
      if (this.classList.contains('disabled')) return;
      
      const containerWidth = innovationsTrack.parentElement.clientWidth;
      const cardWidth = innovationsCards[0].getBoundingClientRect().width;
      const visibleCards = Math.round(containerWidth / (cardWidth + 20)) || 1;
      
      const step = (visibleCards >= 4) ? 2 : 1;
      innovationsCurrentIndex -= step;
      updateInnovationsSlider();
    });

    // update dimensions and positions on screen resize
    window.addEventListener('resize', updateInnovationsSlider);
    
    // initial render setup
    updateInnovationsSlider();
  }

  // teamwork graph interactive slider
  const graphSteps = [
    {
      title: "It all starts with context...",
      desc: "When teams, work, and goals are linked, you can unlock Rovo's AI with a simple prompt.",
      link: "Explore Teamwork Graph →",
      activeNets: ['net-blue'],
      activeNodes: ['avatar-1', 'node-project']
    },
    {
      title: "Connect work across all your tools...",
      desc: "Rovo integrates with your existing tech stack—Slack, Teams, GitHub, Figma, and more—to search and synthesize across silos.",
      link: "See integrations →",
      activeNets: ['net-green', 'net-yellow'],
      activeNodes: ['avatar-2', 'avatar-3', 'node-workitem']
    },
    {
      title: "Discover the power of the Teamwork Graph",
      desc: "Bring everything together. Teams plan, execute, and track goals with shared knowledge and contextual AI assistance.",
      link: "Explore Teamwork Graph →",
      activeNets: ['net-purple', 'net-orange'],
      activeNodes: ['avatar-4', 'avatar-5', 'node-roadmap', 'node-focusarea']
    }
  ];

  let currentGraphStep = 0;
  const $infoCard = $('#graph-info-card');
  const $infoTitle = $('#info-title');
  const $infoDesc = $('#info-desc');
  const $infoLink = $('#info-link');
  const $trackFill = $('#slider-track-fill');
  const $skipBtn = $('#graph-skip-btn');
  const $dots = $('.step-dot');
  
  const allNets = ['net-blue', 'net-green', 'net-yellow', 'net-purple', 'net-orange'];

  function setGraphStep(stepIndex) {
    currentGraphStep = stepIndex;
    const stepData = graphSteps[stepIndex];

    // 1. update text elements with a smooth fade animation
    $infoTitle.fadeOut(200, function() {
      $(this).text(stepData.title).fadeIn(200);
    });
    $infoDesc.fadeOut(200, function() {
      $(this).text(stepData.desc).fadeIn(200);
    });
    $infoLink.fadeOut(200, function() {
      $(this).text(stepData.link).fadeIn(200);
    });

    // 2. update timeline progress filling
    const fillPercent = ((stepIndex + 1) / graphSteps.length) * 100;
    $trackFill.css('width', fillPercent + '%');

    // 3. update timeline dot statuses
    $dots.removeClass('active');
    $dots.each(function() {
      if (parseInt($(this).data('step')) <= stepIndex) {
        $(this).addClass('active');
      }
    });

    // 4. update svg elements opacity and glows
    // loop through sub-networks
    allNets.forEach(netClass => {
      const $netGroup = $(`.${netClass}`);
      if (stepData.activeNets.includes(netClass)) {
        $netGroup.removeClass('inactive').addClass('active-glow');
      } else {
        $netGroup.addClass('inactive').removeClass('active-glow');
      }
    });

    // loop through node items (capsules, avatars, logos)
    const activeNodesList = stepData.activeNodes;
    
    // we treat avatars specially to grayscale them
    $('.avatar-node').each(function() {
      const nodeID = $(this).attr('id');
      if (activeNodesList.includes(nodeID)) {
        $(this).addClass('active-node').removeClass('inactive');
      } else {
        $(this).removeClass('active-node').addClass('inactive');
      }
    });

    // also toggle capsules opacity
    $('.text-node').each(function() {
      const nodeID = $(this).attr('id');
      if (activeNodesList.includes(nodeID)) {
        $(this).addClass('active-node').removeClass('inactive');
      } else {
        $(this).removeClass('active-node').addClass('inactive');
      }
    });

    // toggle small logo circles based on which sub-network is active
    $('.logo-node').each(function() {
      let isParentActive = false;
      const $parentGroup = $(this).parent();
      
      stepData.activeNets.forEach(activeNet => {
        // if the logo sits directly in an active net group
        if ($(this).closest(`.${activeNet}`).length > 0) {
          isParentActive = true;
        }
      });
      
      if (isParentActive) {
        $(this).addClass('active-node').removeClass('inactive');
      } else {
        $(this).removeClass('active-node').addClass('inactive');
      }
    });

    // 5. update skip/next button label
    if (stepIndex === graphSteps.length - 1) {
      $skipBtn.text('Restart');
    } else {
      $skipBtn.text('Next');
    }
  }

  // bind clicks on skip/next button
  $skipBtn.on('click', function() {
    if (currentGraphStep < graphSteps.length - 1) {
      setGraphStep(currentGraphStep + 1);
    } else {
      setGraphStep(0); // restart slideshow loop
    }
  });

  // bind clicks on timeline dots
  $dots.on('click', function() {
    const step = parseInt($(this).data('step'));
    setGraphStep(step);
  });

  // initialize graph state (step 0)
  setGraphStep(0);

  // customer success stories carousel slider handler
  const storiesTrack = document.querySelector('.stories-track');
  const storiesCards = document.querySelectorAll('.stories-track .customer-card');
  const storiesPrevBtn = document.getElementById('stories-prev');
  const storiesNextBtn = document.getElementById('stories-next');
  let storiesCurrentIndex = 0;

  function updateStoriesSlider() {
    if (!storiesTrack || storiesCards.length === 0) return;
    
    const containerWidth = storiesTrack.parentElement.clientWidth;
    const cardWidth = storiesCards[0].getBoundingClientRect().width;
    const gap = 20; // 20px gap as defined in css
    
    // calculate how many cards are currently visible on screen
    const visibleCards = Math.round(containerWidth / (cardWidth + gap)) || 1;
    const maxIndex = storiesCards.length - visibleCards;
    
    // make sure index stays within bounds
    if (storiesCurrentIndex > maxIndex) {
      storiesCurrentIndex = maxIndex;
    }
    if (storiesCurrentIndex < 0) {
      storiesCurrentIndex = 0;
    }
    
    // calculate translate offset
    const offset = -storiesCurrentIndex * (cardWidth + gap);
    storiesTrack.style.transform = `translateX(${offset}px)`;
    
    // toggle active/disabled states for arrow buttons
    if (storiesCurrentIndex === 0) {
      storiesPrevBtn.classList.add('disabled');
      storiesPrevBtn.classList.remove('active');
    } else {
      storiesPrevBtn.classList.remove('disabled');
      storiesPrevBtn.classList.add('active');
    }
    
    if (storiesCurrentIndex >= maxIndex) {
      storiesNextBtn.classList.add('disabled');
      storiesNextBtn.classList.remove('active');
    } else {
      storiesNextBtn.classList.remove('disabled');
      storiesNextBtn.classList.add('active');
    }
  }

  if (storiesPrevBtn && storiesNextBtn) {
    storiesNextBtn.addEventListener('click', function() {
      if (this.classList.contains('disabled')) return;
      
      const containerWidth = storiesTrack.parentElement.clientWidth;
      const cardWidth = storiesCards[0].getBoundingClientRect().width;
      const visibleCards = Math.round(containerWidth / (cardWidth + 20)) || 1;
      
      // on desktop (4 visible), slide by 2 cards. otherwise slide by 1 card.
      const step = (visibleCards >= 4) ? 2 : 1;
      storiesCurrentIndex += step;
      updateStoriesSlider();
    });

    storiesPrevBtn.addEventListener('click', function() {
      if (this.classList.contains('disabled')) return;
      
      const containerWidth = storiesTrack.parentElement.clientWidth;
      const cardWidth = storiesCards[0].getBoundingClientRect().width;
      const visibleCards = Math.round(containerWidth / (cardWidth + 20)) || 1;
      
      const step = (visibleCards >= 4) ? 2 : 1;
      storiesCurrentIndex -= step;
      updateStoriesSlider();
    });

    // update dimensions and positions on screen resize
    window.addEventListener('resize', updateStoriesSlider);
    
    // initial render setup
    updateStoriesSlider();
  }

  // sponsors scrolling play/pause toggle
  $('#btn-sponsors-play-pause').on('click', function() {
    const $track = $('.sponsors-track');
    const isPaused = $track.hasClass('paused');
    
    if (isPaused) {
      $track.removeClass('paused');
      $(this).html('<i class="fas fa-pause"></i>');
    } else {
      $track.addClass('paused');
      $(this).html('<i class="fas fa-play"></i>');
    }
  });

});


