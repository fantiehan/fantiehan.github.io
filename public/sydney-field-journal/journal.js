(() => {
  'use strict';
  const { places, sources, plans, weekdays, flights } = window.JOURNAL;
  const photos = window.JOURNAL_PHOTOS;
  const { entries, kits } = window.JOURNAL_GUIDE;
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
  const goTo = (place) => place.park ? sources.zooMap[1] : `https://maps.apple.com/?daddr=${place.ll[0]},${place.ll[1]}`;
  const navLabel = (place) => place.park ? '园区图' : '导航';
  const navDesc = (place) => place.park ? '查看动物园官方地图' : '在 Apple 地图中导航到' + place.zh;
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
  const choiceFor = (i = dayIndex, plan = planKey) => selections.get(plans[plan][i]) || 'default';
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
    gadigal: ['Gadigal', 'left'],
    martinMetro: ['Martin Place', 'left'],
    tarongaWharf: ['Taronga', 'left'],
    iceberg: ['Bondi Icebergs', 'right'],
    coogee: ['Coogee', 'left'],
    darling: ['达令港', 'right'],
    barangaroo: ['Barangaroo', 'left'],
    dawes: ['Dawes Point', 'right'],
    hall: ['ICC · 展览中心', 'left'],
    blowhole: ['Kiama', 'right'],
    gerringong: ['Gerringong', 'left'],
    werri: ['Werri Beach', 'right'],
    watsons: ['Watsons Bay', 'left'],
    hornby: ['Hornby', 'right'],
    opera: ['歌剧院', 'right'],
    nurses: ['护士巷', 'left'],
    playfair: ['老街', 'left'],
    market: ['夜市', 'right'],
    cove: ['坎贝尔湾', 'left'],
    hickson: ['桥边草坪', 'right'],
    strand: ['拱廊', 'right'],
    qvb: ['QVB', 'left'],
    point: ['麦考利夫人岬角', 'right'],
  };
  const abs = (id) => places[id].ll;

  function stateFromHash() {
    const found = location.hash.match(/^#day-0?([1-7])(?:\/(meeting|swap))?(?:~([a-z]+))?$/);
    return (
      found && { index: Number(found[1]) - 1, plan: found[2] || 'main', variant: found[3] || 'default' }
    );
  }
  function saveLocation() {
    const hash = `#day-${two(dayIndex + 1)}${planKey === 'main' ? '' : '/' + planKey}${choiceFor() === 'default' ? '' : '~' + choiceFor()}`;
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
        base,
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
    const condensed = scope === 'all' || (current().areas && !(scope === 'local' && current().busStand));
    const threshold = current().ticket?.zoo && scope !== '园内' ? 15.5 : 13.5;
    map.getContainer().classList.toggle('wide-route', scope !== '岩石区' && !!condensed && map.getZoom() < threshold);
  }
  function mapStops() {
    return current().stops.filter((s) => places[s.place].ll);
  }
  function scopeButtons() {
    const day = current();
    $('atlas').classList.toggle('rocks-view', scope === '岩石区');
    $('atlas').classList.toggle('town-map', Boolean(day.areas));
    $('atlas').classList.toggle('meeting-map', scope === '会合' || scope === '地铁站' || scope === '岩石区' || scope === '午后' || (scope === 'local' && !!day.busStand));
    $('mapRegion').textContent = scope === '园内' ? '③ 考拉 · ④ 长颈鹿 · ⑤ 飞鸟' : scope === '岩石区' && day.ticket?.rocks ? '空心图钉为可选港景' : day.region;
    $('mapScopes').innerHTML = day.focusName
      ? [
          ['local', day.focusName],
          ...Object.keys(day.areas || {}).map(name => [name, name]),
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
    const ids = scope === 'all' ? mapStops().map((s) => s.place) : day.areas?.[scope] || day.focus;
    const points = ids.map(abs);
    if (day.busStand && scope === '地铁站') points.push(day.busStand);
    if (day.stations?.[scope]) points.push(day.stations[scope]);
    if (!points.length) return;
    map.invalidateSize({ animate: false, pan: false });
    const dim = map.getSize();
    const horizontal = dim.x < 420 ? 32 : 55;
    map.fitBounds(L.latLngBounds(points), {
      paddingTopLeft: [horizontal, day.areas ? 75 : 52],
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
    if (current().areas) {
      scope = Object.entries(current().areas).find(([, ids]) => ids.includes(id))?.[0]
        || (current().focus.includes(id) ? 'local' : 'all');
      scopeButtons();
      fitMap();
    }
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
    fitMap();
    if (day.busStand) {
      L.marker(day.busStand, {
        title: '海德公园 A 站 · 333 往 North Bondi',
        icon: L.divIcon({
          className: 'station-pin detail-only',
          html: '333 · A 站', iconSize: [66, 25], iconAnchor: [0, 21],
        }),
      }).bindPopup(`<strong>Hyde Park, Elizabeth St, Stand A</strong>
        <p>搭 333 往 North Bondi，在 Campbell Pde opp South Bondi Beach 下车。</p>
        <div class="note-links">${sourceLink('hydeBus')}${sourceLink('earlyBus')}</div>`).addTo(layers);
    }
    for (const [name, position] of Object.entries(day.stations || {})) {
      L.marker(position, {
        title: name + ' 车站 · 步行导航',
        icon: L.divIcon({
          className: 'station-pin detail-only',
          html: icon('train') + '车站',
          iconSize: [47, 24],
          iconAnchor: [23, 12],
        }),
      }).bindPopup(sourceLink(name.toLowerCase() + 'Station')).addTo(layers);
    }
    day.routes.forEach((route) => {
      const className = day.areas?.岩石区 && ![window.JOURNAL_WALKS.lanes, window.JOURNAL_WALKS.waterfront].includes(route) ? 'other-area' : '';
      const points = route.map((point) => (typeof point === 'string' ? abs(point) : point));
      L.polyline(points, {
        className,
        weight: 4.8,
        color: '#fff9e6',
        opacity: 0.92,
        interactive: false,
        lineJoin: 'round',
      }).addTo(layers);
      L.polyline(points, {
        className,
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
      const detailClass = (day.overviewStops && !day.overviewStops.includes(s.place) ? ' detail-only' : '')
        + (day.areas?.岩石区 && !day.areas.岩石区.includes(s.place) ? ' other-area' : '');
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
      const tip = (day.ticket?.boarding || day.areas?.午后) && s.place === 'hall' ? ['ICC', 'left']
        : day.ticket?.boarding && s.place === 'central' ? ['Central', 'left']
        : namedPins[s.place];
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
      const popup = `<div class="popup-head">${thumb}<div><span class="popup-time">${esc(s.when)}</span><strong>${esc(s.title || p.zh)}</strong></div></div><p>${esc(s.body)}</p><div class="popup-actions"><button data-read-guide="${s.place}">看本站攻略</button><a href="${esc(goTo(p))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(navDesc(p))}">${navLabel(p)} ${icon('out')}</a></div>`;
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
  const checked = new Map();
  let canSave = true;
  function isPacked(key) {
    if (!checked.has(key) && canSave) {
      try {
        checked.set(key, localStorage.getItem(key) === '1');
      } catch {
        canSave = false;
      }
    }
    return checked.get(key);
  }
  function updateTally() {
    const total = $('packItems').children.length;
    const count = $('packItems').querySelectorAll('input:checked').length;
    $('packCount').textContent = count + '/' + total;
    $('packTally').textContent = count === total ? '已备齐 ✓' : count + ' / ' + total;
    $('packSave').textContent = canSave ? '勾选保存在当前浏览器' : '勾选仅在本次浏览有效';
  }
  function renderKit(day) {
    $('packItems').innerHTML = [...(day.extraKit || []), ...kits[day.kit]].map((item) => {
      const key = 'sydney-2026-kit-' + (dayIndex + 6) + '-' + item;
      return `<label><input type="checkbox" data-key="${esc(key)}" ${isPacked(key) ? 'checked' : ''}><span>${esc(item)}</span></label>`;
    }).join('');
    updateTally();
  }
  function renderGuide(s, open) {
    const guide = entries[s.guide || s.place];
    const photo = photos[places[s.place].photo];
    const tips = Object.entries(guide.tips).map(([label, body]) =>
      `<div><dt>${esc(label)}</dt><dd>${esc(body)}</dd></div>`).join('');
    const links = guide.links.length ? `<div class="note-links">${guide.links.map(sourceLink).join('')}</div>` : '';
    const picture = photo ? `<button class="guide-photo" data-popup-photo="${s.place}" aria-label="放大照片，${esc(photo.caption)}">
      <img loading="lazy" alt="${esc(photo.caption)}" src="${esc(photo.src)}">
      <span>${icon('camera')} ${esc(photo.en)} ${icon('expand')}</span></button>` : '';
    return `<details class="place-guide" ${open ? 'open' : ''}>
      <summary><span>${esc(guide.title)}</span><small>${esc(guide.stay)}</small>${icon('chev')}</summary>
      <div class="guide-body">${picture}<dl>${tips}</dl>${links}</div></details>`;
  }
  const guides = () => Array.from($('stops').querySelectorAll('.place-guide'));
  function updateGuideToggle() {
    $('toggleGuides').textContent = guides().every((g) => g.open) ? '全部收起' : '全部展开';
  }
  function renderStops() {
    const stops = current().stops;
    const featured = stops.find((s) => s.place === (current().ticket?.zoo ? 'giraffe' : 'gadigal'))
      || stops.find((s) => current().focus.includes(s.place) && photos[places[s.place].photo]) || stops[0];
    pinNumbers = new Map();
    stops.forEach((s) => {
      if (places[s.place].ll && !pinNumbers.has(s.place)) pinNumbers.set(s.place, pinNumbers.size + 1);
    });
    $('stopCount').textContent = `${stops.length} 站`;
    $('stops').innerHTML = stops
      .map((s) => {
        const p = places[s.place];
        const n = pinNumbers.get(s.place);
        const heading = esc(s.title || p.zh);
        const label = `在手记地图中查看${esc(p.zh)}`;
        const bullet = n
          ? `<button class="stop-bullet" data-locate="${s.place}" aria-label="${label}">${n}</button>`
          : `<span class="stop-bullet">${icon('bag')}</span>`;
        return `<li class="stop${s.fixed ? ' fixed' : ''}${s.optional ? ' optional' : ''}" data-place="${s.place}">${bullet}<div class="stop-time">${esc(s.when)}${s.optional ? '<i>备选</i>' : ''}</div><div class="stop-top">${n ? `<button class="stop-place" data-locate="${s.place}" title="${label}">${heading}</button>` : `<span class="stop-place">${heading}</span>`}${n ? `<a class="stop-direction" href="${esc(goTo(p))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(navDesc(p))}">${navLabel(p)}${icon('out')}</a>` : ''}</div><p>${esc(s.body)}</p>${renderGuide(s, s === featured)}</li>`;
      })
      .join('');
  }
  function renderOptions() {
    const base = plans[planKey][dayIndex];
    const options = $('routeOptions');
    let choices = base.alternatives ? [
      ['default', base.defaultVariant],
      ...Object.entries(base.alternatives).map(([key, v]) => [key, v.label]),
    ] : [];
    if (planKey !== 'meeting' && dayIndex === 4)
      choices = [
        ['default', '酒店出发', 'main'],
        [choiceFor() === 'later' ? 'later' : 'poster', '先贴海报', 'main'],
        ['default', '两天对调', 'swap'],
      ];
    if (planKey !== 'meeting' && dayIndex === 5)
      choices = [['default', '原定 · 海湾', 'main'], ['default', '对调 · 小镇', 'swap']];
    options.hidden = !choices.length;
    options.innerHTML = `<span>${icon('route')}今天的走法</span><div>` +
      choices.map(([key, label, plan = planKey]) =>
        `<button data-variant="${key}" data-schedule="${plan}" aria-pressed="${planKey === plan && choiceFor() === key}">${esc(label)}</button>`).join('') + '</div>';
  }
  function renderBoarding(ticket) {
    const t = ticket.boarding;
    const steps = [
      [t.leave, '离开展板'], [t.meet, '大厅会合'],
      [t.platformAt, '到站台'], [ticket.time, '列车出发'],
    ];
    return `<section class="boarding" aria-label="从 ICC 到 Central 的时间表">
      <div class="boarding-head">
        <b>${icon('train')}${esc(ticket.title)}</b>
        <span>直达 · ${esc(t.arrive)} 到站</span>
      </div>
      <ol>${steps.map(([time, label]) =>
        `<li><strong>${esc(time)}</strong><span>${esc(label)}</span></li>`).join('')}</ol>
      <p>在 Central 中央大厅（Grand Concourse）的列车信息屏前见。暂定 <b>${esc(t.platform)} 号站台</b>，当天看屏幕确认。</p>
      <div class="boarding-actions">
        ${sourceLink('centralWalk')}${sourceLink(t.source)}
        <button data-train="${esc(t.next)}" aria-label="${esc(t.switchLabel)}，查看对应的全天行程">${esc(t.switchLabel)} ${icon('chev')}</button>
      </div>
    </section>`;
  }
  function renderZooTicket(ticket) {
    const steps = [['09:12', 'F2 出发'], ['13:14', 'F2 返航'], ['16:00', '退房'], [ticket.time, '起飞']];
    return `<section class="boarding zoo-ticket" aria-label="动物园、退房与返程时间表">
      <div class="boarding-head"><b>${icon('ferry')}塔龙加动物园</b><span>${esc(ticket.title)}</span></div>
      <ol>${steps.map(([time, label]) =>
        `<li><strong>${esc(time)}</strong><span>${label}</span></li>`).join('')}</ol>
      <p><b>14:30 回房</b>整理行李，延迟退房提前与酒店确认。17:45–18:00 离店，目标 <b>19:00 到 T1</b>。</p>
      <div class="boarding-actions">
        ${['zooTickets', 'zooMap', 'zooBack'].map(sourceLink).join('')}
        <button data-flight-group="together">航班票夹 ${icon('chev')}</button>
      </div>
    </section>`;
  }
  function renderRocksTicket(ticket) {
    return `<section class="boarding rocks-ticket" aria-label="两个人的岩石区散步">
      <div class="boarding-head"><b>${icon('duo')}岩石区 · 两人散步</b><span>日落约 19:59</span></div>
      <ol>
        <li><strong>17:00</strong><span>护士巷</span></li>
        <li><strong>17:20</strong><span>老排屋</span></li>
        <li><strong>17:45</strong><span>夜市晚饭</span></li>
        <li><strong>19:15</strong><span>港边可选</span></li>
      </ol>
      <p>${ticket.rest ? '<b>15:00–16:40</b> 在万豪午休。' : ''}饭后想看海，再沿坎贝尔湾走到桥边草坪。</p>
      <div class="boarding-actions">
        ${sourceLink('market')}${sourceLink('sunset')}
        <button data-show-area="岩石区">看散步地图 ${icon('chev')}</button>
      </div>
    </section>`;
  }
  function renderPage() {
    const day = current();
    activePlace = null;
    makeTabs();
    const solo = dayIndex < 2;
    $('party').innerHTML = icon(solo ? 'solo' : 'duo') + esc(day.party || (solo ? '独自探路' : '两人同行'));
    renderOptions();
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
    $('ticketSpot').innerHTML = ticket?.rocks ? renderRocksTicket(ticket) : ticket?.zoo ? renderZooTicket(ticket) : ticket?.boarding ? renderBoarding(ticket) : ticket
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
    updateGuideToggle();
    renderKit(day);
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
      ['swap', '10、11 日对调'],
      ['meeting', '10 日全天参会'],
    ]
      .map(
        ([key, label]) =>
          `<button data-plan="${key}" aria-pressed="${key === planKey}">${label}</button>`,
      )
      .join('');
    $('planExplain').textContent =
      planKey === 'main'
        ? `6、7 日白天独自探路，7 日晚去 T1 接她，CZ301 于 ${flights.partner.legs[1].arrivalTime} 抵达。8 日一起看 Gadigal，再去 Bondi。9 日中文导览、午休后逛市区再去 ICC。11 日 17:00 一起重走岩石区，逛夜市、看港景。12 日上午去动物园，16:00 退房。`
        : planKey === 'swap'
          ? '10 日上午去 ICC，下午坐船去 Watsons Bay，傍晚一起逛岩石区老街和夜市。11 日早起去 Gerringong 和 Kiama，赶 14:55 回悉尼的火车。'
          : '8 日一起去南海岸，9 日上午去歌剧院听中文导览。10 日全天参会，11 日在 Bondi 和 Watsons Bay 中选一处，回城后去 Gadigal，傍晚一起逛岩石区。';
    $('overviewRows').innerHTML = plans[planKey]
      .map((_, i) => {
        const d = effectiveDay(i);
        const thumbnail = d.photos.map((key) => photos[key]).find(Boolean) || photos.heroDay;
        const hint = d.ticket?.rocks ? '17:00 岩石区 · 老巷、夜市与港边' : d.ticket ? `${d.ticket.time} ${d.ticket.title}` : d.region;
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
    const area = e.target.closest('[data-show-area]');
    if (area) {
      selectMapScope(area.dataset.showArea);
      jumpTo($('atlas'));
      return;
    }
    const train = e.target.closest('[data-train]');
    if (train) {
      changeDay(dayIndex, { variant: train.dataset.train, animate: false });
      $('ticketSpot').querySelector('[data-train]').focus({ preventScroll: true });
      return;
    }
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
    if (el && el.getAttribute('aria-pressed') === 'false') {
      changeDay(dayIndex, { plan: el.dataset.schedule, variant: el.dataset.variant, animate: false });
      $('routeOptions').querySelector('[aria-pressed=true]').focus({ preventScroll: true });
    }
  });
  $('stops').addEventListener('click', (e) => {
    const el = e.target.closest('[data-locate]');
    if (el) showStopOnMap(el.dataset.locate);
    openPlacePhoto(e);
  });
  function openPlacePhoto(e) {
    const el = e.target.closest('[data-popup-photo]');
    if (!el) return;
    const idx = gallery.indexOf(places[el.dataset.popupPhoto].photo);
    if (idx >= 0) {
      photoIndex = idx;
      updateGallery();
      openPhoto();
    }
  }
  function jumpTo(target) {
    if (!target.matches('button, summary')) target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: motion(), block: 'start' });
  }
  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.onclick = () => jumpTo($(btn.dataset.jump));
  });
  $('map').addEventListener('click', (e) => {
    const link = e.target.closest('[data-read-guide]');
    if (!link) return openPlacePhoto(e);
    const reveal = () => {
      const row = $('stops').querySelector(`[data-place="${link.dataset.readGuide}"]`);
      row.querySelector('details').open = true;
      map.closePopup();
      if (scope === '地铁站' || scope === '园内') fitMap();
      jumpTo(row);
    };
    if (mapDialog.open) {
      mapDialog.addEventListener('close', reveal, { once: true });
      mapDialog.close();
    } else reveal();
  });
  $('stops').addEventListener('toggle', updateGuideToggle, true);
  $('toggleGuides').onclick = () => {
    const boxes = guides(), expand = boxes.some((g) => !g.open);
    boxes.forEach((g) => { g.open = expand; });
    updateGuideToggle();
  };
  $('packItems').addEventListener('change', (e) => {
    const { key } = e.target.dataset;
    const value = e.target.checked;
    checked.set(key, value);
    try {
      if (value) localStorage.setItem(key, '1');
      else localStorage.removeItem(key);
    } catch {
      canSave = false;
    }
    updateTally();
  });
  function selectMapScope(name) {
    scope = name;
    map.closePopup();
    scopeButtons();
    fitMap();
    const featuredPlace = { 地铁站: 'gadigal', 岩石区: 'nurses', 午后: 'strand' }[name];
    if (featuredPlace) syncPlace(featuredPlace);
    else markActive(null);
  }
  $('mapScopes').addEventListener('click', (e) => {
    if (e.target.dataset.scope) selectMapScope(e.target.dataset.scope);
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
      selections.set(plans[planKey][dayIndex], start.variant);
  }
  renderPage();
  if (start)
    requestAnimationFrame(() => chapter.scrollIntoView({ behavior: 'instant', block: 'start' }));
})();
