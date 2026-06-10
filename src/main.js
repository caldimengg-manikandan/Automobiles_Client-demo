/* ================================================================
   CALDIM — Main Application Logic
   Scroll-driven presentation deck experience
   ================================================================ */

import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  // --- Navigation & Scroll Tracking ---
  const sections = Array.from(document.querySelectorAll('.journey-section'));
  const progressDots = document.querySelectorAll('.progress-dot');
  const progressRail = document.getElementById('journey-progress');
  
  // Track active section to manage state
  let activeSection = null;
  let stop12Interval = null;

  // --- Stop 02 Interactive Toggles & State Management ---
  const btnLegacy = document.getElementById('toggle-legacy-btn');
  const btnDigital = document.getElementById('toggle-digital-btn');
  const transformationStage = document.getElementById('transformation-stage');

  function setSystemState(state) {
    if (!transformationStage) return;
    transformationStage.setAttribute('data-state', state);
    
    if (state === 'legacy') {
      btnLegacy?.classList.add('active');
      btnLegacy?.setAttribute('aria-pressed', 'true');
      btnDigital?.classList.remove('active');
      btnDigital?.setAttribute('aria-pressed', 'false');
    } else {
      btnDigital?.classList.add('active');
      btnDigital?.setAttribute('aria-pressed', 'true');
      btnLegacy?.classList.remove('active');
      btnLegacy?.setAttribute('aria-pressed', 'false');
    }
  }

  btnLegacy?.addEventListener('click', () => setSystemState('legacy'));
  btnDigital?.addEventListener('click', () => setSystemState('digital'));

  // Intersection Observer for Section Activation
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -20% 0px', // Trigger slightly before section fills viewport
    threshold: 0.2
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        activateSection(entry.target);
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });

  // Smooth Scroll on Progress Dot Click
  progressDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const targetId = dot.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Keyboard Navigation for Presenter Flow ---
  window.addEventListener('keydown', (e) => {
    if (!activeSection) return;
    const currentIndex = sections.indexOf(activeSection);
    
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      // Go to next section
      if (currentIndex < sections.length - 1) {
        e.preventDefault();
        sections[currentIndex + 1].scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      // Go to previous section
      if (currentIndex > 0) {
        e.preventDefault();
        sections[currentIndex - 1].scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });

  // --- Section Core Activations ---
  function activateSection(section) {
    if (activeSection === section) return;

    // Deactivate current section specifics
    if (activeSection) {
      activeSection.classList.remove('is-active');
      deactivateSectionSpecifics(activeSection);
    }

    activeSection = section;
    section.classList.add('is-active');

    // Reveal general animations inside this section
    section.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
      el.classList.add('is-visible');
    });

    // Update Progress Indicators
    updateProgressRail(section);

    // Trigger specific animations for this stop
    activateSectionSpecifics(section);
  }

  function updateProgressRail(section) {
    const sectionId = section.id;
    let foundActive = false;

    progressDots.forEach(dot => {
      const targetId = dot.getAttribute('data-target');
      if (targetId === sectionId) {
        dot.classList.add('is-active');
        dot.classList.remove('is-passed');
        foundActive = true;
      } else if (!foundActive) {
        dot.classList.add('is-passed');
        dot.classList.remove('is-active');
      } else {
        dot.classList.remove('is-active', 'is-passed');
      }
    });

    // Fade progress rail out at final destination for cinema effect
    if (sectionId === 'final-destination') {
      progressRail.classList.remove('is-visible');
    } else {
      progressRail.classList.add('is-visible');
    }
  }

  // --- Section Specific Action Scripts ---
  function activateSectionSpecifics(section) {
    const id = section.id;

    // STOP 01 — Birth of Industry Staggered Narration (Handled via scroll + CSS staggers)
    if (id === 'stop-01') {
      // driven by scroll update
    }

    // STOP 02 — Invisible Problem Floating Chaos
    if (id === 'stop-02') {
      setSystemState('legacy');
    }

    // STOP 04 — AI Revolution Data Streams
    if (id === 'stop-04') {
      const container = document.getElementById('data-streams-container');
      if (container && container.children.length === 0) {
        for (let i = 0; i < 30; i++) {
          const stream = document.createElement('div');
          stream.classList.add('data-stream');
          stream.style.left = `${Math.random() * 100}%`;
          stream.style.height = `${40 + Math.random() * 100}px`;
          stream.style.animationDelay = `${Math.random() * 3}s`;
          stream.style.animationDuration = `${1.5 + Math.random() * 2.5}s`;
          container.appendChild(stream);
        }
      }
    }

    // STOP 05 — AI Reality Check Puzzle Connection
    if (id === 'stop-05') {
      const puzzle = document.getElementById('puzzle-container');
      if (puzzle) {
        setTimeout(() => {
          if (section.classList.contains('is-active')) {
            puzzle.classList.remove('is-scattered');
            puzzle.classList.add('is-connected');
          }
        }, 600);
      }
    }

    // STOP 08 — Transformation Factory Stage Flows
    if (id === 'stop-08') {
      const stages = section.querySelectorAll('.machine-stage');
      
      stages.forEach((stage, idx) => {
        setTimeout(() => {
          if (section.classList.contains('is-active')) {
            stage.classList.add('is-active');
            
            // Connect previous arrow
            const arrowBefore = section.querySelector(`.machine-arrow[data-stage="${idx}"]`);
            if (arrowBefore) arrowBefore.classList.add('is-active');

            // Last Stage: Animate output arrow and product card
            if (idx === stages.length - 1) {
              setTimeout(() => {
                if (section.classList.contains('is-active')) {
                  const finalArrow = section.querySelector('.machine-arrow[data-stage="4"]');
                  const output = section.querySelector('.machine-output');
                  if (finalArrow) finalArrow.classList.add('is-active');
                  if (output) output.classList.add('is-active');
                }
              }, 400);
            }
          }
        }, (idx + 1) * 600);
      });
    }

    // STOP 11 — Command Center Reports Sheet Animations
    if (id === 'stop-11') {
      // 1. Staggered row slide-in and fade-in
      const rows = section.querySelectorAll('.report-table tbody tr');
      rows.forEach((row, idx) => {
        row.style.opacity = '0';
        row.style.transform = 'translateY(15px)';
        row.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        row.style.transitionDelay = `${idx * 80}ms`;
        
        // Force reflow and animate
        setTimeout(() => {
          row.style.opacity = '1';
          row.style.transform = 'translateY(0)';
        }, 50);
      });

      // 2. Progress bar fill loading animation
      const progressBars = section.querySelectorAll('.score-progress-bar');
      progressBars.forEach(bar => {
        const targetWidth = bar.getAttribute('data-target');
        bar.style.width = '0%';
        bar.style.transition = 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
        bar.style.transitionDelay = '350ms'; // start filling after rows begin fading in
        
        setTimeout(() => {
          bar.style.width = targetWidth;
        }, 100);
      });
    }

    // STOP 12 — No longer requires JS animation as simulation was replaced with dashboard

    // FINAL DESTINATION — Large Editorial Transitions
    if (id === 'final-destination') {
      setTimeout(() => {
        const line1 = document.getElementById('final-line-1');
        if (line1) line1.classList.add('is-visible');
      }, 500);

      setTimeout(() => {
        const line2 = document.getElementById('final-line-2');
        if (line2) line2.classList.add('is-visible');
      }, 1800);

      setTimeout(() => {
        const branding = document.getElementById('final-branding');
        if (branding) branding.classList.add('is-visible');
      }, 3000);
    }
  }

  function deactivateSectionSpecifics(section) {
    const id = section.id;

    // Reset visibility of general elements to allow repeat plays
    section.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
      el.classList.remove('is-visible');
    });

    if (id === 'stop-01') {
      section.querySelectorAll('.narration-group').forEach(group => {
        if (group.getAttribute('data-group') !== '1') {
          group.classList.remove('is-visible');
        }
      });
    }

    if (id === 'stop-02') {
      setSystemState('legacy');
    }

    if (id === 'stop-05') {
      const puzzle = document.getElementById('puzzle-container');
      if (puzzle) {
        puzzle.classList.remove('is-connected');
        puzzle.classList.add('is-scattered');
      }
    }

    if (id === 'stop-08') {
      section.querySelectorAll('.machine-stage, .machine-arrow, .machine-output').forEach(el => {
        el.classList.remove('is-active');
      });
    }

    if (id === 'stop-11') {
      const rows = section.querySelectorAll('.report-table tbody tr');
      rows.forEach(row => {
        row.style.opacity = '0';
        row.style.transform = 'translateY(15px)';
        row.style.transition = 'none';
        row.style.transitionDelay = '0ms';
      });

      const progressBars = section.querySelectorAll('.score-progress-bar');
      progressBars.forEach(bar => {
        bar.style.width = '0%';
        bar.style.transition = 'none';
        bar.style.transitionDelay = '0ms';
      });

      const searchInput = document.getElementById('sheet-search-input');
      if (searchInput) {
        searchInput.value = '';
        rows.forEach(row => row.classList.remove('hidden'));
      }
    }

    if (id === 'stop-12') {
      if (stop12Interval) {
        clearInterval(stop12Interval);
        stop12Interval = null;
      }
      
      const steps = section.querySelectorAll('.scenario-step');
      const screens = section.querySelectorAll('.sim-screen');
      steps.forEach((step, idx) => {
        if (idx === 0) step.classList.add('active');
        else step.classList.remove('active');
      });
      screens.forEach((screen, idx) => {
        if (idx === 0) screen.classList.add('active');
        else screen.classList.remove('active');
      });
      const stage = document.getElementById('scenario-simulation-stage');
      if (stage) stage.setAttribute('data-active-step', '1');
    }

    if (id === 'final-destination') {
      const line1 = document.getElementById('final-line-1');
      const line2 = document.getElementById('final-line-2');
      const branding = document.getElementById('final-branding');
      if (line1) line1.classList.remove('is-visible');
      if (line2) line2.classList.remove('is-visible');
      if (branding) branding.classList.remove('is-visible');
    }
  }

  // --- Scroll Progress for Evolution Background (Stops 01–07) ---
  const journeyBg = document.getElementById('journey-bg');
  
  function updateEvolutionBackground() {
    if (!journeyBg) return;
    
    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;
    
    // Background is active and visible from Stop 01 up to Stop 07 (scrollY = 7 * viewportHeight)
    if (scrollY < viewportHeight * 7.0) {
      journeyBg.style.opacity = '1.0';
      
      const layerChaos = journeyBg.querySelector('.layer-present-chaos');
      const layerFactory = journeyBg.querySelector('.layer-modern-factory');
      const layerFuture = journeyBg.querySelector('.layer-future-streams');
      
      if (scrollY < viewportHeight) {
        // ── STOP 01: Birth of Industry (scrollY: 0 to 1vh) ──
        const progress = Math.min(Math.max(scrollY / viewportHeight, 0), 1);
        
        journeyBg.style.transform = 'scale(1.0)';
        if (layerChaos) layerChaos.style.opacity = '0.0';
        if (layerFactory) {
          if (progress > 0.8) {
            // Smoothly fade out campus blocks before landing on Stop 02
            layerFactory.style.opacity = ((1.0 - progress) / 0.2).toString();
          } else {
            layerFactory.style.opacity = '1.0';
          }
        }
        if (layerFuture) layerFuture.style.opacity = '0.0'; // No connections yet
        
        // Light up departments and narration groups one by one as we scroll
        const phases = [
          { deptId: 'dept-procurement', groupNum: 1, threshold: 0.05 },
          { deptId: 'dept-engineering', groupNum: 2, threshold: 0.22 },
          { deptId: 'dept-operations', groupNum: 3, threshold: 0.40 },
          { deptId: 'dept-warehouse', groupNum: 4, threshold: 0.58 },
          { deptId: 'dept-management', groupNum: 5, threshold: 0.75 }
        ];
        
        phases.forEach(phase => {
          const deptEl = document.getElementById(phase.deptId);
          if (deptEl) {
            if (progress >= phase.threshold) {
              deptEl.classList.add('is-lit');
            } else {
              deptEl.classList.remove('is-lit');
            }
          }
          
          const groupEl = document.querySelector(`.narration-group[data-group="${phase.groupNum}"]`);
          if (groupEl) {
            if (progress >= phase.threshold) {
              groupEl.classList.add('is-visible');
            } else {
              // Keep Group 1 visible by default when scroll is near 0
              if (phase.groupNum === 1 && progress < 0.05) {
                groupEl.classList.add('is-visible');
              } else {
                groupEl.classList.remove('is-visible');
              }
            }
          }
        });
        
      } else if (scrollY >= viewportHeight && scrollY < 2 * viewportHeight) {
        // ── STOP 02: The Invisible Problem (scrollY: 1vh to 2vh) ──
        const progress = Math.min(Math.max((scrollY - viewportHeight) / viewportHeight, 0), 1);
        const scale = 1.0 + progress * 0.15; // Zoom in slightly
        
        journeyBg.style.transform = `scale(${scale})`;
        if (layerChaos) layerChaos.style.opacity = '0.0';
        if (layerFactory) layerFactory.style.opacity = '0.0'; // Hide to prevent overlapping interactive showcase card
        if (layerFuture) layerFuture.style.opacity = '0.0'; // No connections yet
        
        // Make sure all departments remain lit up
        const depts = ['dept-procurement', 'dept-engineering', 'dept-operations', 'dept-warehouse', 'dept-management'];
        depts.forEach(id => {
          const el = document.getElementById(id);
          if (el) el.classList.add('is-lit');
        });
        
      } else if (scrollY >= 2 * viewportHeight && scrollY < 3 * viewportHeight) {
        // ── STOP 03: The Cost of Manual Operations (scrollY: 2vh to 3vh) ──
        journeyBg.style.transform = 'scale(1.15)';
        if (layerChaos) layerChaos.style.opacity = '0.0';
        if (layerFactory) layerFactory.style.opacity = '0.0'; // Hide to prevent overlap
        if (layerFuture) layerFuture.style.opacity = '0.0'; // No connections yet
        
        const depts = ['dept-procurement', 'dept-engineering', 'dept-operations', 'dept-warehouse', 'dept-management'];
        depts.forEach(id => {
          const el = document.getElementById(id);
          if (el) el.classList.add('is-lit');
        });
        
      } else if (scrollY >= 3 * viewportHeight && scrollY < 4 * viewportHeight) {
        // ── STOP 04: Then The World Changed (scrollY: 3vh to 4vh) ──
        // This is the AI revolution where everything gets connected!
        const progress = Math.min(Math.max((scrollY - 3 * viewportHeight) / viewportHeight, 0), 1);
        const scale = 1.15 - progress * 0.15; // Zoom back out to normal
        
        journeyBg.style.transform = `scale(${scale})`;
        if (layerChaos) layerChaos.style.opacity = '0.0';
        if (layerFactory) layerFactory.style.opacity = progress.toString(); // Fades back in!
        if (layerFuture) layerFuture.style.opacity = progress.toString(); // Connections fade in & connect to AI Core!
        
        const depts = ['dept-procurement', 'dept-engineering', 'dept-operations', 'dept-warehouse', 'dept-management'];
        depts.forEach(id => {
          const el = document.getElementById(id);
          if (el) el.classList.add('is-lit');
        });
        
      } else {
        // ── STOPS 05, 06, 07: Connected State (scrollY: 4vh to 7vh) ──
        journeyBg.style.transform = 'scale(1.0)';
        if (layerChaos) layerChaos.style.opacity = '0.0';
        if (layerFactory) layerFactory.style.opacity = '1.0';
        if (layerFuture) layerFuture.style.opacity = '1.0'; // Connections remain fully active and glowing
        
        const depts = ['dept-procurement', 'dept-engineering', 'dept-operations', 'dept-warehouse', 'dept-management'];
        depts.forEach(id => {
          const el = document.getElementById(id);
          if (el) el.classList.add('is-lit');
        });
      }
    } else {
      // Background fades out beyond Stop 07
      journeyBg.style.opacity = '0';
    }
  }

  // Combine scroll event triggers
  window.addEventListener('scroll', () => {
    updateEvolutionBackground();
    
    // Stop 06 roadmap timeline drawing
    const roadmap = document.getElementById('roadmap');
    if (roadmap) {
      const rect = roadmap.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const sectionStart = rect.top;
      const sectionHeight = rect.height;
      
      let progress = 0;
      if (sectionStart < viewportHeight && sectionStart > -sectionHeight) {
        const scrolledDistance = viewportHeight - sectionStart;
        const totalDistance = viewportHeight + sectionHeight;
        progress = scrolledDistance / totalDistance;
        progress = Math.min(Math.max(progress * 1.3 - 0.1, 0), 1);
      } else if (sectionStart <= -sectionHeight) {
        progress = 1;
      }

      const fill = document.getElementById('roadmap-fill');
      if (fill) {
        fill.style.height = `${progress * 100}%`;
      }

      const checkpoints = document.querySelectorAll('.roadmap-checkpoint');
      checkpoints.forEach((checkpoint, index) => {
        const threshold = (index + 0.5) / checkpoints.length;
        if (progress >= threshold) {
          checkpoint.classList.add('is-active');
        } else {
          checkpoint.classList.remove('is-active');
        }
      });
    }
  });

  // Initial call to set background state on load
  updateEvolutionBackground();

  // --- Interactive Features: STOP 09 World Map Stories ---
  function initMapInteractivity() {
    const markers = document.querySelectorAll('.map-marker');
    const cards = document.querySelectorAll('.story-card');

    markers.forEach(marker => {
      const storyKey = marker.getAttribute('data-story');

      marker.addEventListener('mouseenter', () => {
        const targetCard = document.querySelector(`.story-card[data-story="${storyKey}"]`);
        if (targetCard) {
          targetCard.style.borderColor = 'var(--color-accent)';
          targetCard.style.transform = 'translateY(-8px)';
          targetCard.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.4)';
        }
      });

      marker.addEventListener('mouseleave', () => {
        const targetCard = document.querySelector(`.story-card[data-story="${storyKey}"]`);
        if (targetCard) {
          targetCard.style.borderColor = '';
          targetCard.style.transform = '';
          targetCard.style.boxShadow = '';
        }
      });

      marker.addEventListener('click', () => {
        const targetCard = document.querySelector(`.story-card[data-story="${storyKey}"]`);
        if (targetCard) {
          targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
          targetCard.style.borderColor = 'var(--color-accent-bright)';
          setTimeout(() => {
            targetCard.style.borderColor = '';
          }, 1500);
        }
      });
    });

    cards.forEach(card => {
      const storyKey = card.getAttribute('data-story');

      card.addEventListener('mouseenter', () => {
        const targetMarker = document.querySelector(`.map-marker[data-story="${storyKey}"]`);
        if (targetMarker) {
          const dot = targetMarker.querySelector('.marker-dot');
          if (dot) {
            dot.setAttribute('r', '10');
            dot.style.fill = 'var(--color-accent-bright)';
          }
        }
      });

      card.addEventListener('mouseleave', () => {
        const targetMarker = document.querySelector(`.map-marker[data-story="${storyKey}"]`);
        if (targetMarker) {
          const dot = targetMarker.querySelector('.marker-dot');
          if (dot) {
            dot.setAttribute('r', '5');
            dot.style.fill = '';
          }
        }
      });
    });
  }
  initMapInteractivity();

  // --- Interactive Features: STOP 11 Executive Command Center Search ---
  function initDashboardInteractivity() {
    const searchInput = document.getElementById('sheet-search-input');
    const tableRows = document.querySelectorAll('#report-table-body tr');

    // Search filtering
    searchInput?.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      tableRows.forEach(row => {
        const category = row.getAttribute('data-category')?.toLowerCase() || '';
        if (category.includes(query)) {
          row.classList.remove('hidden');
        } else {
          row.classList.add('hidden');
        }
      });
    });
  }
  initDashboardInteractivity();

  // --- Interactive Features: STOP 10 Innovation Gallery ---
  function initEcosystemInteractivity() {
    const nodes = document.querySelectorAll('.ecosystem-node');
    const lines = document.querySelectorAll('.ecosystem-lines line');

    nodes.forEach((node, index) => {
      node.addEventListener('mouseenter', () => {
        const line = lines[index];
        if (line) {
          line.style.stroke = 'var(--color-accent)';
          line.style.strokeWidth = '2';
          line.style.strokeDasharray = 'none';
        }
      });

      node.addEventListener('mouseleave', () => {
        const line = lines[index];
        if (line) {
          line.style.stroke = '';
          line.style.strokeWidth = '';
          line.style.strokeDasharray = '';
        }
      });
    });
  }
  initEcosystemInteractivity();
});
