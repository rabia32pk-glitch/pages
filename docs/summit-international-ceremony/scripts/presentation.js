/**
 * Summit International — Animated Ceremony Presentation Controller
 */
(function initPresentation() {
  const data = window.CEREMONY_DATA;
  if (!data) return;

  const FALLBACK_LOGO = 'assets/images/summit-logo-placeholder.svg';

  const stageEl = document.getElementById('slideStage');
  const headerLogoEl = document.getElementById('headerLogo');
  const headerSchoolEl = document.getElementById('headerSchoolName');
  const headerEventEl = document.getElementById('headerEventName');
  const sectionPillEl = document.getElementById('sectionPill');
  const slideCounterEl = document.getElementById('slideCounter');
  const progressBarEl = document.getElementById('progressBar');

  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const playIcon = document.getElementById('playIcon');
  const pauseIcon = document.getElementById('pauseIcon');
  const playLabel = document.getElementById('playLabel');
  const overviewBtn = document.getElementById('overviewBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const controlBar = document.getElementById('controlBar');

  const overviewModal = document.getElementById('overviewModal');
  const overviewBackdrop = document.getElementById('overviewBackdrop');
  const closeOverviewBtn = document.getElementById('closeOverviewBtn');
  const overviewGrid = document.getElementById('overviewGrid');

  // Set persistent header details
  const logoSrc = data.eventInfo.logo || FALLBACK_LOGO;
  headerLogoEl.src = logoSrc;
  headerLogoEl.onerror = () => {
    headerLogoEl.src = FALLBACK_LOGO;
  };
  headerSchoolEl.textContent = data.eventInfo.schoolName.toUpperCase();
  headerEventEl.textContent = data.eventInfo.eventTitle;

  // Build ordered flat deck of slides
  const slides = buildSlidesDeck(data);
  let currentIndex = 0;
  let isTransitioning = false;
  let autoPlayTimer = null;
  let isAutoPlaying = false;
  let idleTimer = null;

  function buildSlidesDeck(cfg) {
    const deck = [];

    // 1. Opening PPT Slides (1–12)
    (cfg.pptSlides || []).forEach((ppt, idx) => {
      deck.push({
        type: 'ppt',
        sectionLabel: `School Presentation • ${idx + 1} / ${cfg.pptSlides.length}`,
        overviewTitle: ppt.title || `Presentation Slide ${idx + 1}`,
        overviewSub: cfg.eventInfo.schoolName,
        data: ppt
      });
    });

    // 2. Faculty Group Photo Slide
    if (cfg.facultyGroup) {
      deck.push({
        type: 'group',
        sectionLabel: 'Leadership & Faculty',
        overviewTitle: cfg.facultyGroup.title || 'Our Dedicated Faculty',
        overviewSub: cfg.eventInfo.eventTitle,
        data: cfg.facultyGroup
      });
    } else {
      deck.push({
        type: 'hero',
        sectionLabel: 'Ceremony Opening',
        overviewTitle: cfg.eventInfo.eventTitle,
        overviewSub: cfg.eventInfo.schoolName,
        data: cfg.eventInfo
      });
    }

    // 3. Vice Principal Slide
    if (cfg.vicePrincipal) {
      deck.push({
        type: 'leadership',
        sectionLabel: 'Vice Principal',
        overviewTitle: cfg.vicePrincipal.name,
        overviewSub: cfg.vicePrincipal.designation || 'Vice Principal',
        data: cfg.vicePrincipal
      });
    }

    // 3. Coordinators (3 slides)
    (cfg.coordinators || []).forEach((coord, idx) => {
      deck.push({
        type: 'coordinator',
        sectionLabel: `Coordinator ${idx + 1} of ${cfg.coordinators.length}`,
        overviewTitle: coord.name,
        overviewSub: coord.wing || coord.designation || 'Coordinator',
        data: coord
      });
    });

    // 4. Class-wise Teachers
    (cfg.teachers || []).forEach((teacher) => {
      deck.push({
        type: 'teacher',
        sectionLabel: teacher.sectionLabel || `Class Faculty • ${teacher.className || 'Class'}`,
        overviewTitle: teacher.name,
        overviewSub: teacher.overviewSub || `${teacher.className || 'Class'} Teacher`,
        data: teacher
      });
    });

    // 5. Students (grouped by class, 6 students per slide)
    const STUDENTS_PER_SLIDE = 6;
    const studentList = cfg.students || [];
    const classBuckets = [];
    studentList.forEach((student) => {
      const cls = student.className || 'Student Achievers';
      const lastBucket = classBuckets[classBuckets.length - 1];
      if (lastBucket && lastBucket.className === cls) {
        lastBucket.items.push(student);
      } else {
        classBuckets.push({ className: cls, items: [student] });
      }
    });

    classBuckets.forEach((bucket) => {
      const totalBatches = Math.ceil(bucket.items.length / STUDENTS_PER_SLIDE);
      for (let i = 0; i < bucket.items.length; i += STUDENTS_PER_SLIDE) {
        const group = bucket.items.slice(i, i + STUDENTS_PER_SLIDE);
        const batchNum = Math.floor(i / STUDENTS_PER_SLIDE) + 1;
        deck.push({
          type: 'students',
          sectionLabel: `Students • ${bucket.className}`,
          overviewTitle: `${bucket.className} (${i + 1}–${i + group.length})`,
          overviewSub: group.map((s) => s.name).join(', '),
          data: {
            title: `${bucket.className} — Position Holders`,
            kicker:
              totalBatches > 1
                ? `★ Student Achievers • Group ${batchNum} of ${totalBatches}`
                : '★ Student Achievers',
            students: group
          }
        });
      }
    });

    // 6. Closing Celebration Slide
    if (cfg.closingSlide) {
      deck.push({
        type: 'closing',
        sectionLabel: 'Grand Finale',
        overviewTitle: 'Congratulations & Thank You',
        overviewSub: cfg.eventInfo.eventTitle,
        data: cfg.closingSlide
      });
    }

    return deck;
  }

  function getInitials(name) {
    if (!name) return 'SI';
    const parts = name
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderPortraitMarkup(member) {
    const initials = getInitials(member.name);
    if (member.photo) {
      return `
        <img
          src="${escapeHtml(member.photo)}"
          alt="${escapeHtml(member.name)}"
          onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');"
        />
        <div class="portrait-placeholder hidden">
          <div class="portrait-monogram">${escapeHtml(initials)}</div>
          <span>Photo Pending</span>
        </div>
      `;
    }
    return `
      <div class="portrait-placeholder">
        <div class="portrait-monogram">${escapeHtml(initials)}</div>
        <span>Portrait Ready</span>
      </div>
    `;
  }

  function createSlideElement(slideObj) {
    const el = document.createElement('section');
    el.className = `slide slide--${slideObj.type}`;

    if (slideObj.type === 'ppt') {
      const ppt = slideObj.data;
      el.innerHTML = `
        <div class="ceremony-card ppt-layout">
          <div class="corner-ornament-tr"></div>
          <div class="corner-ornament-bl"></div>
          <div class="ppt-frame" data-anim="1">
            <img src="${escapeHtml(ppt.image)}" alt="${escapeHtml(ppt.title || 'Presentation Slide')}" />
          </div>
        </div>
      `;
      return el;
    }

    if (slideObj.type === 'group') {
      const grp = slideObj.data;
      el.innerHTML = `
        <div class="ceremony-card group-layout">
          <div class="corner-ornament-tr"></div>
          <div class="corner-ornament-bl"></div>

          <div class="group-header" data-anim="1">
            <span class="students-kicker">${escapeHtml(grp.kicker || data.eventInfo.schoolName)}</span>
            <h1 class="group-title">${escapeHtml(grp.title)}</h1>
            ${grp.subtitle ? `<p class="group-subtitle">${escapeHtml(grp.subtitle)}</p>` : ''}
          </div>

          <div class="group-photo-frame" data-anim="2">
            <img src="${escapeHtml(grp.photo)}" alt="${escapeHtml(grp.title)}" />
          </div>

          ${(grp.chips || []).length ? `
            <div class="hero-meta-row" data-anim="3">
              ${grp.chips.map((c) => `<span class="meta-chip">${escapeHtml(c)}</span>`).join('')}
            </div>
          ` : ''}
        </div>
      `;
      return el;
    }

    if (slideObj.type === 'hero') {
      const info = slideObj.data;
      el.innerHTML = `
        <div class="ceremony-card hero-layout">
          <div class="corner-ornament-tr"></div>
          <div class="corner-ornament-bl"></div>

          <div class="hero-crest-ring" data-anim="1">
            <div class="hero-crest-inner">
              <img src="${escapeHtml(info.logo || FALLBACK_LOGO)}" alt="Summit International Crest"
                onerror="this.src='${FALLBACK_LOGO}'" />
            </div>
          </div>

          <p class="hero-eyebrow" data-anim="2">${escapeHtml(info.schoolName)}</p>
          <h1 class="hero-title" data-anim="3">${escapeHtml(info.eventTitle)}</h1>

          <div class="gold-divider" data-anim="4">
            <span></span><i></i><span></span>
          </div>

          <p class="hero-subtitle" data-anim="5">${escapeHtml(info.ceremonyTagline)}</p>

          <div class="hero-meta-row" data-anim="6">
            ${info.academicSession ? `<span class="meta-chip">${escapeHtml(info.academicSession)}</span>` : ''}
            ${info.venueOrNote ? `<span class="meta-chip">${escapeHtml(info.venueOrNote)}</span>` : ''}
          </div>
        </div>
      `;
      return el;
    }

    if (slideObj.type === 'closing') {
      const closing = slideObj.data;
      el.innerHTML = `
        <div class="ceremony-card hero-layout">
          <div class="corner-ornament-tr"></div>
          <div class="corner-ornament-bl"></div>

          <div class="hero-crest-ring" data-anim="1">
            <div class="hero-crest-inner">
              <img src="${escapeHtml(data.eventInfo.logo || FALLBACK_LOGO)}" alt="Summit International Crest"
                onerror="this.src='${FALLBACK_LOGO}'" />
            </div>
          </div>

          <p class="hero-eyebrow" data-anim="2">${escapeHtml(closing.eyebrow)}</p>
          <h1 class="hero-title" data-anim="3">${escapeHtml(closing.title)}</h1>

          <div class="gold-divider" data-anim="4">
            <span></span><i></i><span></span>
          </div>

          <p class="hero-subtitle" data-anim="5">${escapeHtml(closing.subtitle)}</p>

          <div class="hero-meta-row" data-anim="6">
            ${(closing.chips || [])
              .map((chip) => `<span class="meta-chip">${escapeHtml(chip)}</span>`)
              .join('')}
          </div>
        </div>
      `;
      return el;
    }

    if (slideObj.type === 'students') {
      const groupData = slideObj.data;
      const cardsHtml = (groupData.students || [])
        .map((st, idx) => {
          const animIdx = Math.min(6, idx + 1);
          const posLower = (st.position || '').toLowerCase();
          const rankClass =
            posLower.startsWith('1')
              ? 'rank-badge--1st'
              : posLower.startsWith('2')
                ? 'rank-badge--2nd'
                : posLower.startsWith('3')
                  ? 'rank-badge--3rd'
                  : 'rank-badge--4th';

          if (st.photo) {
            const metaParts = [st.position ? `${st.position} Position` : '', st.className, st.award].filter(Boolean);
            return `
              <article class="student-card" data-anim="${animIdx}">
                <div class="student-photo-wrap">
                  ${renderPortraitMarkup(st)}
                </div>
                <div class="student-info">
                  <h2 class="student-name">${escapeHtml(st.name)}</h2>
                  ${metaParts.length ? `<p class="student-meta">${escapeHtml(metaParts.join(' • '))}</p>` : ''}
                </div>
              </article>
            `;
          }

          return `
            <article class="student-card student-card--merit" data-anim="${animIdx}">
              <div class="student-card-top">
                <span class="rank-badge ${rankClass}">${escapeHtml(st.position || 'Merit')} Position</span>
                <div class="student-top-tags">
                  ${st.roll ? `<span class="roll-chip">Roll ${escapeHtml(st.roll)}</span>` : ''}
                  ${st.grade ? `<span class="grade-chip">${escapeHtml(st.grade)}</span>` : ''}
                </div>
              </div>

              <div class="student-merit-body">
                <h2 class="student-name student-name--prominent">${escapeHtml(st.name)}</h2>
                ${st.fatherName ? `<p class="student-father"><span>Father:</span> ${escapeHtml(st.fatherName)}</p>` : ''}
              </div>

              <div class="student-score-row">
                ${st.marks ? `<div class="score-pill"><span class="score-label">Marks</span><span class="score-val">${escapeHtml(st.marks)}</span></div>` : ''}
                ${st.percentage ? `<div class="score-pill"><span class="score-label">Score</span><span class="score-val score-val--gold">${escapeHtml(st.percentage)}</span></div>` : ''}
              </div>
            </article>
          `;
        })
        .join('');

      el.innerHTML = `
        <div class="ceremony-card students-layout">
          <div class="corner-ornament-tr"></div>
          <div class="corner-ornament-bl"></div>

          <div class="students-header" data-anim="1">
            <span class="students-kicker">${escapeHtml(groupData.kicker)}</span>
            <h1 class="students-title">${escapeHtml(groupData.title)}</h1>
          </div>

          <div class="students-grid">
            ${cardsHtml}
          </div>
        </div>
      `;
      return el;
    }

    // Member slide (Vice Principal / Coordinator / Class-wise Teacher)
    const m = slideObj.data;
    const kickerClass =
      slideObj.type === 'leadership'
        ? 'role-kicker--leadership'
        : slideObj.type === 'coordinator'
          ? 'role-kicker--coordinator'
          : 'role-kicker--teacher';

    const kickerText =
      m.kicker ||
      (slideObj.type === 'leadership'
        ? '★ Vice Principal • Leadership'
        : slideObj.type === 'coordinator'
          ? `◆ ${m.wing || 'Academic Coordinator'}`
          : `✦ Class: ${m.className || 'Faculty'}`);

    const badgeUnderPhoto =
      m.captionBadge ||
      (slideObj.type === 'teacher'
        ? `Class: ${m.className || 'Assigned Class'}`
        : slideObj.type === 'coordinator'
          ? m.designation || 'Coordinator'
          : 'Vice Principal');

    const detailsHtml = (m.details || [])
      .filter((d) => d && (d.label || d.value))
      .map(
        (d) => `
          <div class="info-tile">
            <span class="info-tile-label">${escapeHtml(d.label)}</span>
            <span class="info-tile-value">${escapeHtml(d.value)}</span>
          </div>
        `
      )
      .join('');

    const highlightsHtml = (m.highlights || [])
      .filter(Boolean)
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    el.innerHTML = `
      <div class="ceremony-card">
        <div class="corner-ornament-tr"></div>
        <div class="corner-ornament-bl"></div>

        <div class="member-layout">
          <div class="portrait-column" data-anim="1">
            <div class="portrait-frame">
              <div class="portrait-inner">
                ${renderPortraitMarkup(m)}
              </div>
            </div>
            <div class="portrait-caption-badge">${escapeHtml(badgeUnderPhoto)}</div>
          </div>

          <div class="details-column">
            <span class="role-kicker ${kickerClass}" data-anim="1">${escapeHtml(kickerText)}</span>
            <h1 class="member-name" data-anim="2">${escapeHtml(m.name)}</h1>
            <p class="member-designation" data-anim="3">${escapeHtml(m.designation || '')}</p>
            <div class="member-accent-line" data-anim="3"></div>

            ${detailsHtml ? `<div class="info-grid" data-anim="4">${detailsHtml}</div>` : ''}
            ${highlightsHtml ? `<ul class="highlights-list" data-anim="5">${highlightsHtml}</ul>` : ''}
            ${m.message ? `<blockquote class="message-box" data-anim="6">${escapeHtml(m.message)}</blockquote>` : ''}
          </div>
        </div>
      </div>
    `;

    return el;
  }

  function updateHeaderAndProgress() {
    const current = slides[currentIndex];
    sectionPillEl.textContent = current.sectionLabel;
    const pad = (n) => String(n).padStart(2, '0');
    slideCounterEl.textContent = `${pad(currentIndex + 1)} / ${pad(slides.length)}`;

    const pct = slides.length > 1 ? ((currentIndex + 1) / slides.length) * 100 : 100;
    progressBarEl.style.width = `${pct}%`;

    // Sync overview highlights if open
    const items = overviewGrid.querySelectorAll('.overview-item');
    items.forEach((item, idx) => {
      item.classList.toggle('is-current', idx === currentIndex);
    });
  }

  function showSlide(targetIndex) {
    if (isTransitioning || slides.length === 0) return;

    const normalized = (targetIndex + slides.length) % slides.length;
    if (normalized === currentIndex && stageEl.children.length > 0) return;

    const previousEl = stageEl.querySelector('.slide');
    const nextSlideEl = createSlideElement(slides[normalized]);

    currentIndex = normalized;
    updateHeaderAndProgress();
    if (window.innerWidth <= 900) {
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    }

    if (previousEl) {
      isTransitioning = true;
      previousEl.classList.remove('is-active');
      previousEl.classList.add('is-leaving');

      setTimeout(() => {
        stageEl.innerHTML = '';
        stageEl.appendChild(nextSlideEl);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            nextSlideEl.classList.add('is-active');
            isTransitioning = false;
          });
        });
      }, 260);
    } else {
      stageEl.appendChild(nextSlideEl);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          nextSlideEl.classList.add('is-active');
        });
      });
    }
  }

  function nextSlide() {
    showSlide(currentIndex + 1);
    if (isAutoPlaying) resetAutoPlayTimer();
  }

  function prevSlide() {
    showSlide(currentIndex - 1);
    if (isAutoPlaying) resetAutoPlayTimer();
  }

  function resetAutoPlayTimer() {
    clearInterval(autoPlayTimer);
    const interval = data.eventInfo.autoPlayIntervalMs || 9000;
    autoPlayTimer = setInterval(() => {
      showSlide(currentIndex + 1);
    }, interval);
  }

  function toggleAutoPlay() {
    isAutoPlaying = !isAutoPlaying;
    playIcon.classList.toggle('hidden', isAutoPlaying);
    pauseIcon.classList.toggle('hidden', !isAutoPlaying);
    playLabel.textContent = isAutoPlaying ? 'Pause' : 'Auto Play';

    if (isAutoPlaying) {
      resetAutoPlayTimer();
    } else {
      clearInterval(autoPlayTimer);
    }
  }

  function buildOverview() {
    overviewGrid.innerHTML = slides
      .map(
        (s, idx) => `
          <button class="overview-item ${idx === currentIndex ? 'is-current' : ''}" data-index="${idx}">
            <span class="overview-item-num">Slide ${String(idx + 1).padStart(2, '0')} • ${escapeHtml(s.sectionLabel)}</span>
            <span class="overview-item-title">${escapeHtml(s.overviewTitle)}</span>
            <span class="overview-item-sub">${escapeHtml(s.overviewSub)}</span>
          </button>
        `
      )
      .join('');

    overviewGrid.querySelectorAll('.overview-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-index'));
        closeOverview();
        showSlide(idx);
      });
    });
  }

  function openOverview() {
    buildOverview();
    overviewModal.classList.remove('hidden');
  }

  function closeOverview() {
    overviewModal.classList.add('hidden');
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  function wakeControls() {
    controlBar.classList.remove('is-idle');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (overviewModal.classList.contains('hidden')) {
        controlBar.classList.add('is-idle');
      }
    }, 3200);
  }

  // Event Listeners
  prevBtn.addEventListener('click', prevSlide);
  nextBtn.addEventListener('click', nextSlide);
  playPauseBtn.addEventListener('click', toggleAutoPlay);
  overviewBtn.addEventListener('click', openOverview);
  closeOverviewBtn.addEventListener('click', closeOverview);
  overviewBackdrop.addEventListener('click', closeOverview);
  fullscreenBtn.addEventListener('click', toggleFullscreen);

  document.addEventListener('keydown', (e) => {
    wakeControls();

    if (!overviewModal.classList.contains('hidden')) {
      if (e.key === 'Escape') closeOverview();
      return;
    }

    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      prevSlide();
    } else if (e.key.toLowerCase() === 'f') {
      toggleFullscreen();
    } else if (e.key.toLowerCase() === 'p') {
      toggleAutoPlay();
    } else if (e.key.toLowerCase() === 'g') {
      openOverview();
    } else if (e.key === 'Home') {
      showSlide(0);
    } else if (e.key === 'End') {
      showSlide(slides.length - 1);
    }
  });

  // Touch swipe support for tablets/touch screens
  let touchStartX = 0;
  stageEl.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });
  stageEl.addEventListener('touchend', (e) => {
    const deltaX = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) nextSlide();
      else prevSlide();
    }
  });

  document.addEventListener('mousemove', wakeControls);
  document.addEventListener('click', wakeControls);

  // Initial launch
  buildOverview();
  showSlide(0);
  wakeControls();
})();
