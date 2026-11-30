(() => {
  'use strict';
  const { places, sources, plans, weekdays, flights } = window.JOURNAL;
  const photos = window.JOURNAL_PHOTOS;
  const $ = (id) => document.getElementById(id);
  const two = (n) => String(n).padStart(2, '0');
  const esc = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch],
    );
  const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  const a = (url, label) =>
    `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
  function sourceLink(key) {
    const [label, url] = sources[key];
    return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}${icon('out')}</a>`;
  }
  const goTo = (place) => `https://maps.apple.com/?daddr=${place.ll[0]},${place.ll[1]}`;
  const motion = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  const dateFor = (index) => `12 月 ${index + 6} 日`;
  const chapter = $('chapter');
  const mapDialog = $('mapDialog');
  const overview = $('overview');
  const lightbox = $('lightbox');
  const credits = $('credits');
  let dayIndex = 0,
    planKey = 'main',
    photoIndex = 0,
    scope = 'local';
  let gallery = [],
    coverOnly = false,
    activePlace = null;
  let map,
    layers,
    markerById = new Map(),
    pinNumbers = new Map();
  const selections = new Map();
  const choiceFor = (i = dayIndex, plan = planKey) => selections.get(`${plan}-${i}`) || 'default';
  function effectiveDay(i, plan = planKey) {
    const day = plans[plan][i];
    return day.alternatives?.[choiceFor(i, plan)]?.day || day;
  }
  const current = () => effectiveDay(dayIndex);
  const namedPins = {
    airport: ['机场 T1', 'right'],
    expo: ['ICC · 会议中心', 'left'],
    quay: ['环形码头', 'right'],
    quayStation: ['环形码头站', 'right'],
    central: ['Central', 'right'],
    iceberg: ['Bondi Icebergs', 'right'],
    coogee: ['Coogee', 'left'],
    darling: ['达令港', 'right'],
    barangaroo: ['Barangaroo', 'left'],
    dawes: ['Dawes Point', 'right'],
    hall: ['ICC · 展览中心', 'left'],
    blowhole: ['Kiama', 'right'],
    werri: ['Werri Beach', 'right'],
    watsons: ['Watsons Bay', 'left'],
    hornby: ['Hornby', 'right'],
    opera: ['歌剧院', 'right'],
    qvb: ['QVB', 'left'],
    point: ['麦考利夫人岬角', 'right'],
  };
  const abs = (id) => places[id].ll;

  function stateFromHash() {
    const found = location.hash.match(/^#day-0?([1-7])(?:\/(meeting))?(?:~([a-z]+))?$/);
    return (
      found && { index: Number(found[1]) - 1, plan: found[2] || 'main', variant: found[3] || 'default' }
    );
  }
  function saveLocation() {
    const hash = `#day-${two(dayIndex + 1)}${planKey === 'meeting' ? '/meeting' : ''}${choiceFor() === 'default' ? '' : '~' + choiceFor()}`;
    if (location.hash !== hash) history.pushState(null, '', hash);
  }
  function centerTab(smooth) {
    const rail = $('dayTabs');
    const tab = rail.children[dayIndex];
    if (!tab || rail.scrollWidth <= rail.clientWidth + 2) return;
    rail.scrollTo({
      left:
        tab.getBoundingClientRect().left -
        rail.getBoundingClientRect().left +
        rail.scrollLeft +
        tab.clientWidth / 2 -
        rail.clientWidth / 2,
      behavior: smooth ? motion() : 'instant',
    });
  }
  function makeTabs() {
    $('dayTabs').innerHTML = plans[planKey]
      .map(
        (d, i) =>
          `<button class="day-tab" data-day="${i}" aria-current="${i === dayIndex}" aria-label="${dateFor(i)} ${weekdays[i]}，${esc(d.short)}"><span class="tab-top"><b>12.${two(i + 6)}</b>${weekdays[i]}</span><span class="tab-short">${esc(d.short)}</span></button>`,
      )
      .join('');
    centerTab(false);
  }
  function changeDay(index, options = {}) {
    if (index < 0 || index > 6) return;
    dayIndex = index;
    if (options.plan) planKey = options.plan;
    if (options.variant) {
      const base = plans[planKey][dayIndex];
      selections.set(
        `${planKey}-${dayIndex}`,
        base.alternatives?.[options.variant] ? options.variant : 'default',
      );
    }
    if (!options.fromHistory) saveLocation();
    renderPage();
    if (options.scroll) chapter.scrollIntoView({ behavior: motion(), block: 'start' });
    if (options.animate !== false) {
      chapter.classList.remove('turning');
      void chapter.offsetWidth;
      chapter.classList.add('turning');
    }
  }
  function updateGallery() {
    const key = gallery[photoIndex];
    const photo = photos[key];
    $('photo').src = photo.src;
    $('photo').alt = photo.caption;
    $('photoName').textContent = photo.en;
    $('photoCaption').textContent = photo.caption;
    $('photoCount').textContent = `${two(photoIndex + 1)} / ${two(gallery.length)}`;
    $('photoOpen').setAttribute('aria-label', `放大照片，${photo.caption}`);
    $('prevPhoto').disabled = $('nextPhoto').disabled = gallery.length < 2;
    if (lightbox.open && !coverOnly) fillLightbox();
  }
  function movePhoto(delta) {
    if (!gallery.length) return;
    photoIndex = (photoIndex + delta + gallery.length) % gallery.length;
    updateGallery();
  }
  function fillLightbox() {
    const p = photos[coverOnly ? 'heroDay' : gallery[photoIndex]];
    $('lightImg').src = p.src;
    $('lightImg').alt = p.caption;
    $('lightName').textContent = p.caption;
    $('lightLabel').textContent = coverOnly
      ? '封面 · Sydney Harbour'
      : `DAY ${two(dayIndex + 1)}　/　${two(photoIndex + 1)} of ${two(gallery.length)}`;
    $('lightCredit').innerHTML =
      `${a(p.source, p.credit)} · ${a(p.licenseUrl, p.license)} · 已缩放并转为 WebP`;
    $('lightPrev').hidden = $('lightNext').hidden = coverOnly || gallery.length < 2;
  }
  function openPhoto(cover = false) {
    coverOnly = cover;
    fillLightbox();
    openDialog(lightbox);
  }

  function setupMap() {
    if (map) return;
    map = L.map('map', {
      zoomControl: false,
      scrollWheelZoom: false,
      zoomSnap: 0.25,
      zoomDelta: 0.75,
      minZoom: 7,
      maxZoom: 17,
      maxBounds: window.JournalBasemap.bounds,
      maxBoundsViscosity: 0.85,
      attributionControl: true,
      zoomAnimation: false,
      fadeAnimation: false,
      markerZoomAnimation: false,
    });
    map.attributionControl.setPrefix(false);
    JournalBasemap.addTo(map);
    L.control.scale({ position: 'bottomleft', metric: true, imperial: false, maxWidth: 72 }).addTo(map);
    layers = L.layerGroup().addTo(map);
    map.on('popupclose', () => markActive(null));
    map.on('zoomend', () => {
      $('zoomIn').disabled = map.getZoom() >= 17;
      $('zoomOut').disabled = map.getZoom() <= 7;
      updateMapDetail();
    });
  }
  function updateMapDetail() {
    map.getContainer().classList.toggle('wide-route', scope === 'all' && map.getZoom() < 13.5);
  }
  function mapStops() {
    return current().stops.filter((s) => places[s.place].ll);
  }
  function scopeButtons() {
    const day = current();
    $('mapScopes').innerHTML = day.focusName
      ? [
          ['local', day.focusName],
          ['all', '全程'],
        ]
          .map(
            ([key, label]) =>
              `<button data-scope="${key}" aria-pressed="${key === scope}">${esc(label)}</button>`,
          )
          .join('')
      : '';
  }
  function fitMap() {
    if (!map) return;
    const day = current();
    const ids = scope === 'all' ? mapStops().map((s) => s.place) : day.focus;
    const points = ids.map(abs);
    if (!points.length) return;
    map.invalidateSize({ animate: false, pan: false });
    const dim = map.getSize();
    const horizontal = dim.x < 420 ? 32 : 55;
    map.fitBounds(L.latLngBounds(points), {
      paddingTopLeft: [horizontal, 52],
      paddingBottomRight: [horizontal, 31],
      maxZoom: day.zoomCap || 15.75,
      animate: false,
    });
    updateMapDetail();
  }
  function markActive(id) {
    if (activePlace) {
      markerById.get(activePlace)?.getElement()?.classList.remove('active-pin');
      document.querySelector(`.stop[data-place="${activePlace}"]`)?.classList.remove('active');
    }
    activePlace = id;
    if (!id) return;
    markerById.get(id)?.getElement()?.classList.add('active-pin');
    document.querySelector(`.stop[data-place="${id}"]`)?.classList.add('active');
  }
  function syncPlace(id) {
    markActive(id);
    const idx = gallery.indexOf(places[id].photo);
    if (idx >= 0 && idx !== photoIndex) {
      photoIndex = idx;
      updateGallery();
    }
  }
  function showStopOnMap(id) {
    const marker = markerById.get(id);
    if (!marker) return;
    const b = $('atlas').getBoundingClientRect();
    if (b.top < 0 || b.bottom > innerHeight)
      $('atlas').scrollIntoView({ behavior: motion(), block: 'center' });
    const latlng = marker.getLatLng();
    if (!map.getBounds().pad(-0.17).contains(latlng) || map.getZoom() < 13.5)
      map.setView(latlng, Math.max(map.getZoom(), 14.5), { animate: false });
    marker.openPopup();
    syncPlace(id);
  }
  function renderMap() {
    setupMap();
    map.closePopup();
    layers.clearLayers();
    markerById = new Map();
    const day = current();
    scope = day.defaultScope || 'local';
    scopeButtons();
    $('mapRegion').textContent = day.region;
    fitMap();
    day.routes.forEach((route) => {
      const points = route.map((point) => (typeof point === 'string' ? abs(point) : point));
      L.polyline(points, {
        weight: 4.8,
        color: '#fff9e6',
        opacity: 0.92,
        interactive: false,
        lineJoin: 'round',
      }).addTo(layers);
      L.polyline(points, {
        weight: 2.4,
        color: '#b46044',
        opacity: 0.98,
        dashArray: '4 6',
        interactive: false,
        lineJoin: 'round',
        lineCap: 'round',
      }).addTo(layers);
    });
    mapStops().forEach((s) => {
      const p = places[s.place],
        n = pinNumbers.get(s.place);
      const detailClass = day.overviewStops && !day.overviewStops.includes(s.place) ? ' detail-only' : '';
      const marker = L.marker(p.ll, {
        title: `${n} · ${p.zh}`,
        alt: `${n} · ${p.zh}`,
        riseOnHover: true,
        icon: L.divIcon({
          className: `map-marker${s.optional ? ' optional-pin' : ''}${detailClass}`,
          html: `<span class="pin-shape"></span><span class="pin-number">${n}</span>`,
          iconSize: [29, 32],
          iconAnchor: [14, 29],
          popupAnchor: [0, -26],
          tooltipAnchor: [0, -16],
        }),
      }).addTo(layers);
      const tip = namedPins[s.place];
      if (tip)
        marker.bindTooltip(esc(tip[0]), {
          permanent: true,
          direction: tip[1],
          offset: [tip[1] === 'left' ? -10 : 10, 0],
          className: 'route-tag' + detailClass,
          opacity: 1,
        });
      const localPhoto = photos[p.photo];
      const thumb = localPhoto
        ? `<button class="popup-photo" data-popup-photo="${s.place}" aria-label="放大照片，${esc(localPhoto.caption)}"><img src="${esc(localPhoto.src)}" alt="${esc(localPhoto.caption)}"></button>`
        : '';
      const popup = `<div class="popup-head">${thumb}<div><span class="popup-time">${esc(s.when)}</span><strong>${esc(s.title || p.zh)}</strong></div></div><p>${esc(s.body)}</p><a href="${esc(goTo(p))}" target="_blank" rel="noopener noreferrer">在 Apple 地图中导航 ${icon('out')}</a>`;
      marker.bindPopup(popup, {
        maxWidth: 228,
        minWidth: 145,
        autoPanPaddingTopLeft: [10, 47],
        autoPanPaddingBottomRight: [36, 20],
      });
      marker.on('popupopen', () => syncPlace(s.place));
      markerById.set(s.place, marker);
    });
  }
  function renderStops() {
    const stops = current().stops;
    pinNumbers = new Map();
    stops.forEach((s) => {
      if (places[s.place].ll && !pinNumbers.has(s.place)) pinNumbers.set(s.place, pinNumbers.size + 1);
    });
    $('stopCount').textContent = `${stops.length} 项安排`;
    $('stops').innerHTML = stops
      .map((s) => {
        const p = places[s.place];
        const n = pinNumbers.get(s.place);
        const heading = esc(s.title || p.zh);
        const label = `在手记地图中查看${esc(p.zh)}`;
        const bullet = n
          ? `<button class="stop-bullet" data-locate="${s.place}" aria-label="${label}">${n}</button>`
          : `<span class="stop-bullet">${icon('bag')}</span>`;
        return `<li class="stop${s.fixed ? ' fixed' : ''}${s.optional ? ' optional' : ''}" data-place="${s.place}">${bullet}<div class="stop-time">${esc(s.when)}${s.optional ? '<i>备选</i>' : ''}</div><div class="stop-top">${n ? `<button class="stop-place" data-locate="${s.place}" title="${label}">${heading}</button>` : `<span class="stop-place">${heading}</span>`}${n ? `<a class="stop-direction" href="${esc(goTo(p))}" target="_blank" rel="noopener noreferrer" aria-label="在 Apple 地图中导航到${esc(p.zh)}">导航${icon('out')}</a>` : ''}</div><p>${esc(s.body)}</p></li>`;
      })
      .join('');
  }
  function renderPage() {
    const day = current();
    activePlace = null;
    makeTabs();
    const solo = dayIndex < 2;
    $('party').innerHTML = icon(solo ? 'solo' : 'duo') + esc(day.party || (solo ? '独自探路' : '两人同行'));
    const base = plans[planKey][dayIndex];
    const options = $('routeOptions');
    options.hidden = !base.alternatives;
    options.innerHTML = base.alternatives
      ? `<span>${icon('route')}今天的走法</span><div>` +
        [
          ['default', base.defaultVariant],
          ...Object.entries(base.alternatives).map(([key, v]) => [key, v.label]),
        ]
          .map(
            ([key, label]) =>
              `<button data-variant="${key}" aria-pressed="${choiceFor() === key}">${esc(label)}</button>`,
          )
          .join('') +
        '</div>'
      : '';
    $('dayFlag').textContent = `DAY ${two(dayIndex + 1)}`;
    $('dayDate').textContent = `${dateFor(dayIndex)} · ${weekdays[dayIndex]}`;
    $('folioNum').textContent = two(dayIndex + 1);
    $('dayTitle').textContent = day.title;
    $('dayIntro').textContent = day.intro;
    $('prevDay').disabled = dayIndex === 0;
    $('nextDay').disabled = dayIndex === 6;
    $('bottomPrev').disabled = dayIndex === 0;
    $('bottomPrev').querySelector('span').textContent = dayIndex
      ? `上一页 · ${plans[planKey][dayIndex - 1].short}`
      : '已到第一页';
    $('bottomNext').querySelector('span').textContent =
      dayIndex < 6 ? `下一页 · ${plans[planKey][dayIndex + 1].short}` : '回看七日总览';
    const ticket = day.ticket;
    $('ticketSpot').innerHTML = ticket
      ? `<div class="ticket"><span>${icon(ticket.icon)}${esc(ticket.label)}</span><strong>${esc(ticket.time)}</strong><b>${esc(ticket.title)}</b><small>${esc(ticket.text)}</small>${ticket.group ? `<button class="ticket-link" data-flight-group="${ticket.group}">航班票夹 ${icon('chev')}</button>` : ''}</div>`
      : '';
    $('notes').innerHTML = day.notes
      .map((n) => {
        const links = n.links.length ? `<div class="note-links">${n.links.map(sourceLink).join('')}</div>` : '';
        return `<div class="note"><h4>${esc(n.title)}</h4><p>${esc(n.body)}</p>${links}</div>`;
      })
      .join('');
    $('sources').innerHTML = day.links.map(sourceLink).join('');
    document.querySelector('.refs').open = false;
    gallery = [...new Set([...day.photos, ...day.stops.map((s) => places[s.place].photo)])].filter(
      (k) => photos[k],
    );
    photoIndex = 0;
    updateGallery();
    renderStops();
    renderMap();
    $('mapDialogTitle').textContent = `${dateFor(dayIndex)} · ${day.region}`;
    document.title = `${dateFor(dayIndex)} · ${day.short} | 悉尼旅行手记`;
  }
  function openDialog(dlg) {
    if (!dlg.open) dlg.showModal();
    document.body.classList.add('has-modal');
  }
  function renderOverview() {
    $('planSelect').innerHTML = [
      ['main', '原定行程'],
      ['meeting', '10 日也参会'],
    ]
      .map(
        ([key, label]) =>
          `<button data-plan="${key}" aria-pressed="${key === planKey}">${label}</button>`,
      )
      .join('');
    $('planExplain').textContent =
      planKey === 'main'
        ? `6 日和 7 日白天独自探路。7 日晚上去 T1 接她，CZ301 于 ${flights.partner.legs[1].arrivalTime} 抵达。8 日一起看海，9 日上午合影，16:00 到 ICC。`
        : '8 日一起去南海岸，9 日上午仍留给歌剧院合影。10 日参会，11 日白天在 Bondi 和 Watsons Bay 中选一处，晚上逛夜市。';
    $('overviewRows').innerHTML = plans[planKey]
      .map((_, i) => {
        const d = effectiveDay(i);
        const thumbnail = d.photos.map((key) => photos[key]).find(Boolean) || photos.heroDay;
        const hint = d.ticket ? `${d.ticket.time} ${d.ticket.title}` : d.region;
        return `<button class="overview-row${i === dayIndex ? ' selected' : ''}" data-day="${i}"><span class="odate"><b>12.${two(i + 6)}</b>${weekdays[i]}</span><img src="${esc(thumbnail.src)}" alt=""><span><strong>${esc(d.title)}</strong><small>${esc(hint)}</small></span>${icon('chev')}</button>`;
      })
      .join('');
  }
  function openFlights(groupId) {
    const dlg = $('flights');
    $('flightGroups').innerHTML = Object.entries(flights)
      .map(([key, group]) => {
        const rows = group.legs
          .map((f) => {
            const nextDay = f.arrivalDate !== f.departureDate;
            return `<div class="flight-leg" data-flight="${f.number}"><div class="flight-code">${esc(f.number)}</div><div class="flight-end"><span>${esc(f.departureDate)} 出发</span><strong>${esc(f.departureTime)}</strong><b>${esc(f.from)}</b></div><span class="airline-rule">${icon('arrow')}</span><div class="flight-end"><span>${esc(f.arrivalDate)} 抵达${nextDay ? '<i>次日</i>' : ''}</span><strong>${esc(f.arrivalTime)}</strong><b>${esc(f.to)}</b></div></div>`;
          })
          .join('');
        return `<section class="flight-group${key === groupId ? ' highlighted' : ''}" data-group="${key}"><h3>${icon(group.icon)}${esc(group.title)}</h3>${rows}</section>`;
      })
      .join('');
    openDialog(dlg);
    if (groupId)
      requestAnimationFrame(() =>
        dlg
          .querySelector(`[data-group="${groupId}"]`)
          .scrollIntoView({ block: 'nearest', behavior: 'instant' }),
      );
    else dlg.scrollTop = 0;
  }
  function openOverview() {
    renderOverview();
    openDialog(overview);
  }
  function openMap() {
    map.closePopup();
    $('largeMapSlot').append($('atlas'));
    openDialog(mapDialog);
    map.scrollWheelZoom.enable();
    requestAnimationFrame(fitMap);
  }
  function renderCredits() {
    $('creditBody').innerHTML =
      `<p class="credit-intro">地图使用 ${a('https://openfreemap.org/', 'OpenFreeMap')} 的 ${a('https://openmaptiles.org/', 'OpenMapTiles')} 数据，地理信息 © ${a('https://www.openstreetmap.org/copyright', 'OpenStreetMap 贡献者')}（ODbL）。沿岸步行线由 ${a('https://routing.openstreetmap.de/about.html', 'FOSSGIS / OSRM')} 生成。${a('https://www.openstreetmap.org/fixthemap', '反馈地图问题')}。地图控件使用 Leaflet。照片均为当地实景，已缩放并转换为 WebP。可点摄影者查看原作。</p>` +
      Object.values(photos)
        .map(
          (p) =>
            `<div class="credit-item"><div><b>${esc(p.en)}</b><br><span>${a(p.source, p.credit)}</span></div>${a(p.licenseUrl, p.license)}</div>`,
        )
        .join('');
  }
  document.querySelectorAll('dialog').forEach((dlg) => {
    dlg.querySelector('[data-close]')?.addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => {
      if (e.target !== dlg) return;
      const b = dlg.getBoundingClientRect();
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
        dlg.close();
    });
    dlg.addEventListener('close', () => {
      if (dlg === mapDialog) {
        $('mapSlot').prepend($('atlas'));
        map.scrollWheelZoom.disable();
        requestAnimationFrame(fitMap);
        $('mapExpand').focus({ preventScroll: true });
      }
      if (!document.querySelector('dialog[open]')) document.body.classList.remove('has-modal');
    });
  });
  $('dayTabs').addEventListener('click', (e) => {
    const el = e.target.closest('[data-day]');
    if (!el) return;
    const i = Number(el.dataset.day);
    if (i !== dayIndex) {
      changeDay(i);
      $('dayTabs').children[i].focus({ preventScroll: true });
    }
  });
  $('prevDay').onclick = () => changeDay(dayIndex - 1);
  $('nextDay').onclick = () => changeDay(dayIndex + 1);
  $('bottomPrev').onclick = () => changeDay(dayIndex - 1, { scroll: true });
  $('bottomNext').onclick = () =>
    dayIndex < 6 ? changeDay(dayIndex + 1, { scroll: true }) : openOverview();
  $('showOverview').onclick = openOverview;
  $('showFlights').onclick = () => openFlights();
  $('ticketSpot').addEventListener('click', (e) => {
    const button = e.target.closest('[data-flight-group]');
    if (button) openFlights(button.dataset.flightGroup);
  });
  $('overviewRows').addEventListener('click', (e) => {
    const button = e.target.closest('[data-day]');
    if (button) {
      overview.close();
      changeDay(Number(button.dataset.day), { scroll: true });
    }
  });
  $('planSelect').addEventListener('click', (e) => {
    const button = e.target.closest('[data-plan]');
    if (button && button.dataset.plan !== planKey) {
      changeDay(dayIndex, { plan: button.dataset.plan, animate: false });
      renderOverview();
      $('planSelect').querySelector('[aria-pressed=true]').focus({ preventScroll: true });
    }
  });
  $('routeOptions').addEventListener('click', (e) => {
    const el = e.target.closest('[data-variant]');
    if (el && choiceFor() !== el.dataset.variant) {
      changeDay(dayIndex, { variant: el.dataset.variant, animate: false });
      $('routeOptions').querySelector('[aria-pressed=true]').focus({ preventScroll: true });
    }
  });
  $('stops').addEventListener('click', (e) => {
    const el = e.target.closest('[data-locate]');
    if (el) showStopOnMap(el.dataset.locate);
  });
  $('map').addEventListener('click', (e) => {
    const el = e.target.closest('[data-popup-photo]');
    if (!el) return;
    const idx = gallery.indexOf(places[el.dataset.popupPhoto].photo);
    if (idx >= 0) {
      photoIndex = idx;
      updateGallery();
      openPhoto();
    }
  });
  $('mapScopes').addEventListener('click', (e) => {
    if (!e.target.dataset.scope) return;
    scope = e.target.dataset.scope;
    map.closePopup();
    scopeButtons();
    fitMap();
  });
  $('mapReset').onclick = () => {
    map.closePopup();
    fitMap();
  };
  $('zoomIn').onclick = () => map.zoomIn();
  $('zoomOut').onclick = () => map.zoomOut();
  $('mapExpand').onclick = openMap;
  $('photoOpen').onclick = () => openPhoto();
  $('coverPhoto').onclick = () => openPhoto(true);
  $('prevPhoto').onclick = () => movePhoto(-1);
  $('nextPhoto').onclick = () => movePhoto(1);
  $('lightPrev').onclick = () => movePhoto(-1);
  $('lightNext').onclick = () => movePhoto(1);
  $('creditsOpen').onclick = () => {
    renderCredits();
    openDialog(credits);
  };
  document.querySelectorAll('a[href="#chapter"],a[href="#cover"]').forEach((link) =>
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      target.scrollIntoView({ behavior: motion(), block: 'start' });
      if (link.classList.contains('skip')) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    }),
  );
  window.addEventListener('popstate', () => {
    const state = stateFromHash() || { index: 0, plan: 'main', variant: 'default' };
    if (state.index !== dayIndex || state.plan !== planKey || state.variant !== choiceFor())
      changeDay(state.index, { plan: state.plan, variant: state.variant, fromHistory: true });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const delta = e.key === 'ArrowRight' ? 1 : -1;
    if (lightbox.open) {
      if (!coverOnly) {
        e.preventDefault();
        movePhoto(delta);
      }
      return;
    }
    if (
      document.querySelector('dialog[open]') ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      e.target.closest('input,textarea,select,.atlas,details') ||
      e.defaultPrevented
    )
      return;
    e.preventDefault();
    if (e.target.closest('.album')) movePhoto(delta);
    else {
      const wasTab = e.target.closest('.day-tab');
      changeDay(dayIndex + delta);
      if (wasTab) $('dayTabs').children[dayIndex].focus({ preventScroll: true });
    }
  });
  let swipe;
  chapter.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1 || e.target.closest('.atlas,.album,button,a,details')) {
        swipe = null;
        return;
      }
      swipe = [e.touches[0].clientX, e.touches[0].clientY];
    },
    { passive: true },
  );
  chapter.addEventListener(
    'touchend',
    (e) => {
      if (!swipe || !e.changedTouches.length) return;
      const last = e.changedTouches[0],
        dx = last.clientX - swipe[0],
        dy = last.clientY - swipe[1];
      swipe = null;
      if (Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 2.4)
        changeDay(dayIndex + (dx < 0 ? 1 : -1));
    },
    { passive: true },
  );
  chapter.addEventListener(
    'touchcancel',
    () => {
      swipe = null;
    },
    { passive: true },
  );
  let resizeTimer,
    lastWidth = innerWidth;
  window.addEventListener('resize', () => {
    if (innerWidth === lastWidth) return;
    lastWidth = innerWidth;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      centerTab(false);
      fitMap();
    }, 100);
  });
  const start = stateFromHash();
  if (start) {
    dayIndex = start.index;
    planKey = start.plan;
    if (plans[planKey][dayIndex].alternatives?.[start.variant])
      selections.set(`${planKey}-${dayIndex}`, start.variant);
  }
  renderPage();
  if (start)
    requestAnimationFrame(() => chapter.scrollIntoView({ behavior: 'instant', block: 'start' }));
})();
