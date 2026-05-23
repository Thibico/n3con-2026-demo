(function () {
  'use strict';

  if (typeof scrollama === 'undefined') {
    console.warn('Scrollama did not load — scrolly maps will be static.');
    return;
  }

  const scroller = scrollama();
  const steps = document.querySelectorAll('#scrolly .step');
  const maps = document.querySelectorAll('#scrolly .map-frame');

  function activateMap(index) {
    maps.forEach((frame, i) => {
      frame.classList.toggle('active', i === index);
    });
    steps.forEach((step, i) => {
      step.classList.toggle('is-active', i === index);
    });
  }

  function handleStepEnter(response) {
    activateMap(response.index);
  }

  function handleResize() {
    scroller.resize();
  }

  scroller
    .setup({
      step: '#scrolly .step',
      offset: 0.55,
      progress: false,
    })
    .onStepEnter(handleStepEnter);

  // Re-measure on resize and after fonts load
  window.addEventListener('resize', handleResize);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(handleResize);
  }
})();
