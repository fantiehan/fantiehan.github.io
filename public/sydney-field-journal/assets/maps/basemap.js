/* Offline cartography for the Sydney field journal. Geometry: OpenStreetMap via
   OpenFreeMap / OpenMapTiles. Rendering and labels stay local to the journal. */
(function () {
  'use strict';
  const packedTiles = window.JOURNAL_OFFLINE_TILES;
  const assetRoot = packedTiles ? null : new URL('.', document.currentScript.src);
  const known = new Set([
    '6-57-37',
    '6-57-38',
    '6-57-39',
    '6-58-37',
    '6-58-38',
    '6-58-39',
    '6-59-37',
    '6-59-38',
    '6-59-39',
    '8-233-152',
    '8-233-153',
    '8-233-154',
    '8-233-155',
    '8-234-152',
    '8-234-153',
    '8-234-154',
    '8-234-155',
    '8-235-152',
    '8-235-153',
    '8-235-154',
    '8-235-155',
    '8-236-152',
    '8-236-153',
    '8-236-154',
    '8-236-155',
    '10-939-613',
    '10-939-614',
    '10-939-615',
    '10-939-616',
    '10-939-617',
    '10-939-618',
    '10-940-613',
    '10-940-614',
    '10-940-615',
    '10-940-616',
    '10-940-617',
    '10-940-618',
    '10-941-613',
    '10-941-614',
    '10-941-615',
    '10-941-616',
    '10-941-617',
    '10-941-618',
    '10-942-613',
    '10-942-614',
    '10-942-615',
    '10-942-616',
    '10-942-617',
    '10-942-618',
    '12-3762-2467',
    '12-3762-2468',
    '12-3762-2469',
    '12-3762-2470',
    '12-3763-2467',
    '12-3763-2468',
    '12-3763-2469',
    '12-3763-2470',
    '12-3764-2467',
    '12-3764-2468',
    '12-3764-2469',
    '12-3764-2470',
    '12-3765-2467',
    '12-3765-2468',
    '12-3765-2469',
    '12-3765-2470',
    '12-3766-2456',
    '12-3766-2457',
    '12-3766-2458',
    '12-3766-2459',
    '12-3766-2460',
    '12-3767-2456',
    '12-3767-2457',
    '12-3767-2458',
    '12-3767-2459',
    '12-3767-2460',
    '12-3768-2456',
    '12-3768-2457',
    '12-3768-2458',
    '12-3768-2459',
    '12-3768-2460',
    '12-3769-2456',
    '12-3769-2457',
    '12-3769-2458',
    '12-3769-2459',
    '12-3769-2460',
    '12-3770-2456',
    '12-3770-2457',
    '12-3770-2458',
    '12-3770-2459',
    '12-3770-2460',
    '14-15055-9877',
    '14-15055-9878',
    '14-15055-9879',
    '14-15055-9880',
    '14-15055-9881',
    '14-15056-9874',
    '14-15056-9875',
    '14-15056-9876',
    '14-15056-9877',
    '14-15056-9878',
    '14-15056-9879',
    '14-15056-9880',
    '14-15056-9881',
    '14-15057-9874',
    '14-15057-9875',
    '14-15057-9876',
    '14-15057-9877',
    '14-15057-9878',
    '14-15057-9879',
    '14-15057-9880',
    '14-15057-9881',
    '14-15058-9874',
    '14-15058-9875',
    '14-15058-9876',
    '14-15058-9877',
    '14-15058-9878',
    '14-15058-9879',
    '14-15058-9880',
    '14-15058-9881',
    '14-15059-9874',
    '14-15059-9875',
    '14-15059-9876',
    '14-15059-9877',
    '14-15070-9834',
    '14-15070-9835',
    '14-15070-9836',
    '14-15071-9829',
    '14-15071-9830',
    '14-15071-9831',
    '14-15071-9832',
    '14-15071-9833',
    '14-15071-9834',
    '14-15071-9835',
    '14-15071-9836',
    '14-15072-9829',
    '14-15072-9830',
    '14-15072-9831',
    '14-15072-9832',
    '14-15072-9833',
    '14-15072-9834',
    '14-15072-9835',
    '14-15072-9836',
    '14-15073-9829',
    '14-15073-9830',
    '14-15073-9831',
    '14-15073-9832',
    '14-15073-9833',
    '14-15073-9834',
    '14-15073-9835',
    '14-15073-9836',
    '14-15074-9829',
    '14-15074-9830',
    '14-15074-9831',
    '14-15074-9832',
    '14-15074-9833',
    '14-15074-9834',
    '14-15074-9835',
    '14-15074-9836',
    '14-15075-9829',
    '14-15075-9830',
    '14-15075-9831',
    '14-15075-9832',
    '14-15075-9833',
    '14-15075-9834',
    '14-15075-9835',
    '14-15075-9836',
    '14-15076-9829',
    '14-15076-9830',
    '14-15076-9831',
    '14-15076-9832',
    '14-15076-9833',
    '14-15076-9834',
    '14-15076-9835',
    '14-15076-9836',
    '14-15077-9829',
    '14-15077-9830',
    '14-15077-9831',
    '14-15077-9832',
    '14-15077-9833',
    '14-15077-9834',
    '14-15077-9835',
    '14-15077-9836',
  ]);
  const layers = new Set();
  const records = new Map();
  const projectedTileSize = 4096;
  const tileSize = 256;
  const attribution =
    '<a href="https://openfreemap.org/" target="_blank" rel="noopener">OpenFreeMap</a> · <a href="https://openmaptiles.org/" target="_blank" rel="noopener">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>';
  const areaClasses = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22]);

  function unpack(encoded) {
    const binary = atob(encoded);
    let pos = 0;
    function integer() {
      let result = 0,
        shift = 0,
        byte;
      do {
        byte = binary.charCodeAt(pos++);
        result |= (byte & 127) << shift;
        shift += 7;
      } while (byte & 128);
      return result;
    }
    function delta() {
      const value = integer();
      return (value >>> 1) ^ -(value & 1);
    }
    const groups = {};
    const count = integer();
    for (let group = 0; group < count; group++) {
      const type = integer();
      const parts = integer();
      const path = new Path2D();
      for (let part = 0; part < parts; part++) {
        const size = integer();
        let x = 0,
          y = 0;
        for (let i = 0; i < size; i++) {
          x += delta();
          y += delta();
          if (i === 0) path.moveTo(x, y);
          else path.lineTo(x, y);
        }
        if (areaClasses.has(type)) path.closePath();
      }
      groups[type] = path;
    }
    return groups;
  }

  function receive(key, encoded, labels) {
    let item = records.get(key);
    if (!item) {
      item = {};
      records.set(key, item);
    }
    item.groups = unpack(encoded);
    item.labels = labels;
    if (item.resolve) item.resolve(item);
    layers.forEach((layer) => layer.schedule());
  }

  function load(key) {
    const saved = records.get(key);
    if (saved) return saved.promise || Promise.resolve(saved);
    const item = {};
    item.promise = new Promise((resolve) => {
      item.resolve = resolve;
    });
    records.set(key, item);
    if (packedTiles) {
      const tile = packedTiles[key];
      if (tile) receive(key, tile[0], tile[1]);
      else item.resolve(null);
      return item.promise;
    }
    const script = document.createElement('script');
    script.async = true;
    script.src = new URL('tiles/' + key + '.js', assetRoot).href;
    script.onload = () => {
      script.remove();
    };
    script.onerror = () => {
      script.remove();
      records.delete(key);
      item.resolve(null);
    };
    document.head.append(script);
    return item.promise;
  }

  function sourceAt(z, x, y) {
    while (z >= 6) {
      const key = z + '-' + x + '-' + y;
      if (known.has(key)) return { key, z, x, y };
      z--;
      x = Math.floor(x / 2);
      y = Math.floor(y / 2);
    }
    return null;
  }

  function sources(z, x, y) {
    const base = sourceAt(z, x, y);
    let detailed = false;
    const quadrants = [];
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 2; col++) {
        const subX = x * 2 + col,
          subY = y * 2 + row;
        const key = z + 1 + '-' + subX + '-' + subY;
        const part = known.has(key) ? { key, z: z + 1, x: subX, y: subY } : base;
        if (part && part !== base) detailed = true;
        if (part) quadrants.push({ src: part, crop: [col * 128, row * 128, 128, 128] });
      }
    }
    return detailed ? quadrants : base ? [{ src: base, crop: null }] : [];
  }

  const colors = {
    paper: '#f2f0e7',
    urban: '#efede4',
    forest: '#bcdab9',
    grass: '#d3e5c7',
    pitch: '#c3dcbc',
    sand: '#f1e3b9',
    campus: '#eae6d9',
    industrial: '#e9e8e0',
    building: '#e0ddd4',
    water: '#b1dce7',
    waterEdge: '#a1cfd9',
    edge: '#d8d6c9',
    road: '#fffef8',
    minor: '#fffefb',
    artery: '#fff2cf',
    highway: '#f4deb0',
  };
  function paint(context, groups, nativeScale, zoom) {
    function fill(id, color) {
      if (!groups[id]) return;
      context.fillStyle = color;
      context.fill(groups[id]);
    }
    function line(id, color, width, dash) {
      if (!groups[id] || width <= 0) return;
      context.strokeStyle = color;
      context.lineWidth = width / nativeScale;
      context.setLineDash(dash ? dash.map((n) => n / nativeScale) : []);
      context.stroke(groups[id]);
    }
    fill(1, colors.urban);
    fill(7, colors.industrial);
    fill(6, colors.campus);
    fill(3, colors.grass);
    fill(2, colors.forest);
    fill(4, colors.pitch);
    fill(5, colors.sand);
    if (zoom >= 13) fill(8, colors.building);
    fill(9, colors.water);
    line(9, colors.waterEdge, 0.55);
    line(10, colors.water, Math.max(0.8, 0.55 + (zoom - 10) * 0.2));
    fill(11, '#e8e4d9');
    fill(22, '#eae6d9');
    line(20, '#e5e0d4', Math.max(1.8, (zoom - 10) * 0.74));
    if (zoom >= 12) line(19, '#85bdcd', 0.72, [2.1, 4]);
    line(21, '#ccc9bd', Math.max(1.2, (zoom - 8) * 0.7));
    if (zoom >= 15) line(12, '#d2c9b9', 0.85, [2, 2.4]);
    const d = Math.max(0, zoom - 10);
    const tertiary = 0.88 + d * 0.51;
    const primary = 1.22 + d * 0.67;
    const motorway = 1.5 + d * 0.69;
    const secondaryEdge = zoom >= 13 ? 1.15 : 0.6;
    const street = 0.65 + Math.max(0, zoom - 11) * 0.5;
    if (zoom >= 14) line(13, colors.minor, 0.82 + Math.max(0, zoom - 14) * 0.42);
    if (zoom >= 12) line(14, colors.edge, street + (zoom >= 14 ? 0.9 : 0.35));
    if (zoom >= 10) line(15, colors.edge, tertiary + secondaryEdge);
    line(16, '#d7ceaf', primary + secondaryEdge);
    line(17, '#d8c996', motorway + secondaryEdge);
    if (zoom >= 12) line(14, colors.minor, street);
    if (zoom >= 10) line(15, colors.road, tertiary);
    line(16, colors.artery, primary);
    line(17, colors.highway, motorway);
    if (zoom >= 11) line(18, '#c9c3b7', zoom >= 15 ? 1.15 : 0.78, [3.2, 2.8]);
  }

  const BaseLayer = L.GridLayer.extend({
    options: {
      minZoom: 6,
      maxZoom: 18,
      noWrap: true,
      tileSize,
      attribution,
      keepBuffer: 1,
      updateWhenIdle: true,
    },
    createTile: function (coords, done) {
      const canvas = document.createElement('canvas');
      const ratio = Math.max(1.65, Math.min(window.devicePixelRatio || 1, 2.5));
      canvas.width = Math.round(tileSize * ratio);
      canvas.height = canvas.width;
      const pixelRatio = canvas.width / tileSize;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = colors.paper;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const parts = sources(coords.z, coords.x, coords.y);
      Promise.all(
        parts.map(async function (part) {
          const record = await load(part.src.key);
          if (!record) return;
          const scaleFactor = 2 ** (coords.z - part.src.z);
          const scale = (scaleFactor * tileSize) / projectedTileSize;
          ctx.save();
          ctx.scale(pixelRatio, pixelRatio);
          if (part.crop) {
            ctx.beginPath();
            ctx.rect(...part.crop);
            ctx.clip();
          }
          ctx.translate(
            (part.src.x * scaleFactor - coords.x) * tileSize,
            (part.src.y * scaleFactor - coords.y) * tileSize,
          );
          ctx.scale(scale, scale);
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          paint(ctx, record.groups, scale, coords.z);
          ctx.restore();
        }),
      )
        .then(() => done(null, canvas))
        .catch((error) => done(error, canvas));
      return canvas;
    },
  });

  // A few water and park names have multiple valid label positions. These
  // anchors keep the harbour and coastal views legible at walking scale.
  const namedPlaces = [
    [-33.8507, 151.2217, 'w', 'Sydney Harbour', 12.0, 16.4],
    [-33.85955, 151.20762, 's', 'The Rocks', 12.6, 17.0],
    [-33.86955, 151.20643, 's', 'Sydney CBD', 13.6, 16.3],
    [-33.87087, 151.19392, 's', 'Pyrmont', 12.4, 16.9],
    [-33.85672, 151.2153, 'a', 'Opera House', 13.5, 17.4],
    [-33.85217, 151.21066, 'a', 'Harbour Bridge', 13.6, 17.0],
    [-33.84318, 151.24118, 'p', 'Taronga Zoo', 13.3, 17.4],
    [-33.86975, 151.19855, 'w', 'Darling Harbour', 13.0, 17.5],
    [-33.85865, 151.21735, 'w', 'Farm Cove', 14.0, 17.3],
    [-33.86352, 151.21685, 'p', 'Royal Botanic Garden', 13.0, 18.0],
    [-33.85925, 151.20215, 'p', 'Barangaroo Reserve', 14.4, 18.0],
    [-33.87381, 151.21021, 'p', 'Hyde Park', 13.2, 18.0],
    [-33.8695, 151.21665, 'p', 'The Domain', 14.1, 18.0],
    [-33.8937, 151.23615, 'p', 'Centennial Park', 12.5, 18.0],
    [-33.939, 151.1732, 'a', 'Sydney Airport', 10.7, 16.9],
    [-33.8574, 151.2603, 'w', 'Rose Bay', 12.7, 16.5],
    [-33.8454, 151.2758, 'w', 'Watsons Bay', 13.8, 16.8],
    [-33.8315, 151.2438, 'p', 'Sydney Harbour National Park', 13.9, 17.5],
    [-33.8448, 151.3009, 'w', 'Tasman Sea', 12.1, 16.9],
    [-33.9005, 151.2813, 'w', 'Tasman Sea', 12.1, 16.9],
    [-33.9186, 151.2672, 'w', 'Gordons Bay', 14.1, 17.5],
    [-34.7374, 150.8398, 'w', 'Werri Beach', 13.6, 16.9],
    [-34.7048, 150.8682, 'w', 'Tasman Sea', 11.3, 16.8],
    [-34.198, 151.254, 'w', 'Tasman Sea', 7.5, 10.7],
    [-34.133, 151.055, 'p', 'Royal National Park', 8.5, 13.1],
  ];
  const minZoom = { c: 6, t: 7.9, v: 9.5, s: 11.2, n: 13.8, w: 12.5, p: 13.5, r: 13.6 };
  const priority = { c: 5, t: 10, v: 22, s: 28, n: 42, w: 25, p: 30, r: 70, a: 26 };
  function typography(kind, z) {
    if (kind === 'c') return [z >= 10 ? 15 : 12, '#52656a', '600', false, 1.0];
    if (kind === 't') return [z >= 12 ? 13 : 11.5, '#596970', '600', false, 0.2];
    if (kind === 's') return [z >= 13.8 ? 11.2 : 10.5, '#6d7b78', '550', true, 0.6];
    if (kind === 'v' || kind === 'n') return [10.7, '#72817e', '500', true, 0.35];
    if (kind === 'w') return [z < 12 ? 11.2 : 11.7, '#48849b', 'italic 500', false, 0.2];
    if (kind === 'p') return [10.6, '#608569', '500', false, 0.12];
    if (kind === 'a') return [11.4, '#727972', '550', false, 0.1];
    return [z > 15 ? 10.3 : 9.0, '#85847c', '400', false, 0];
  }

  const Labels = L.Layer.extend({
    onAdd: function (map) {
      this.map = map;
      let pane = map.getPane('travelJournalLabels');
      if (!pane) {
        pane = map.createPane('travelJournalLabels');
        pane.style.zIndex = 275;
        pane.style.pointerEvents = 'none';
      }
      this.canvas = L.DomUtil.create('canvas', 'leaflet-zoom-hide', pane);
      this.canvas.style.position = 'absolute';
      this.canvas.setAttribute('aria-hidden', 'true');
      layers.add(this);
      map.on('move zoomend moveend resize viewreset', this.schedule, this);
      this.schedule();
    },
    onRemove: function (map) {
      map.off('move zoomend moveend resize viewreset', this.schedule, this);
      cancelAnimationFrame(this.frame);
      this.frame = null;
      layers.delete(this);
      this.canvas.remove();
    },
    schedule: function () {
      if (this.frame) return;
      this.frame = requestAnimationFrame(() => {
        this.frame = null;
        if (this.map.hasLayer(this)) this.draw();
      });
    },
    draw: function () {
      const map = this.map,
        z = map.getZoom();
      if (!(z >= 6)) return;
      const size = map.getSize(),
        pad = 38,
        w = size.x + 2 * pad,
        h = size.y + 2 * pad;
      const ratio = Math.max(1.65, Math.min(window.devicePixelRatio || 1, 2.5)),
        canvas = this.canvas;
      if (w <= 2 * pad || h <= 2 * pad) return;
      const cw = Math.round(w * ratio),
        ch = Math.round(h * ratio);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
      }
      L.DomUtil.setPosition(canvas, map.containerPointToLayerPoint([-pad, -pad]));
      const ctx = canvas.getContext('2d');
      ctx.setTransform(cw / w, 0, 0, ch / h, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const choices = [],
        keys = new Map(),
        sourceZoom = Math.round(z);
      const west = map
        .project(map.containerPointToLatLng([-pad, -pad]), sourceZoom)
        .divideBy(tileSize)
        .floor();
      const east = map
        .project(map.containerPointToLatLng([size.x + pad, size.y + pad]), sourceZoom)
        .divideBy(tileSize)
        .floor();
      for (let y = west.y; y <= east.y; y++)
        for (let x = west.x; x <= east.x; x++) {
          for (const part of sources(sourceZoom, x, y)) keys.set(part.src.key, part.src);
        }
      function place(latlng, kind, text, rank, angle, length) {
        const p = map.latLngToContainerPoint(latlng).add([pad, pad]);
        if (p.x < -55 || p.y < -12 || p.x > w + 55 || p.y > h + 12) return;
        choices.push({ x: p.x, y: p.y, kind, text, rank, angle: angle || 0, length });
      }
      namedPlaces.forEach(([a, b, k, t, lo, hi]) => {
        if (z >= lo && z <= hi) place([a, b], k, t, k === 'w' ? 7 : 11);
      });
      keys.forEach((src) => {
        const record = records.get(src.key);
        if (!record || !record.labels) return;
        const scale = (2 ** (z - src.z) * tileSize) / projectedTileSize;
        record.labels.forEach(function (lab) {
          const [x, y, kind, rank, t, angle, len] = lab;
          if (z < minZoom[kind] || (kind === 'c' && z > 14.1) || (kind === 's' && z < 12.4 && rank > 7))
            return;
          if (kind === 'r' && z < 14.5 && rank < 1) return;
          if (
            kind === 'w' &&
            z < 15.4 &&
            !/\b(bay|cove|harbou?r|ocean|sea|lagoon|river|strait|creek|port jackson|lake illawarra)\b/i.test(
              t,
            )
          )
            return;
          if (
            kind === 'p' &&
            (!/park|garden|reserve|common|oval|national|green|woodland|forest|cemetery/i.test(t) ||
              (t.length > 35 && z < 15.3))
          )
            return;
          const geo = map.unproject(
            [(src.x + x / projectedTileSize) * tileSize, (src.y + y / projectedTileSize) * tileSize],
            src.z,
          );
          place(
            geo,
            kind,
            t,
            priority[kind] + (kind === 'r' ? -rank : Math.min(rank, 10)),
            angle,
            len && len * scale,
          );
        });
      });
      choices.sort((a, b) => a.rank - b.rank || a.text.localeCompare(b.text));
      const occupied = [],
        seen = new Set();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      choices.forEach(function (item) {
        const key = item.text.toLowerCase();
        if (seen.has(key)) return;
        const [font, ink, weight, caps, spacing] = typography(item.kind, z);
        const text = caps ? item.text.toUpperCase() : item.text;
        ctx.font =
          weight +
          ' ' +
          font +
          'px -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif';
        if ('letterSpacing' in ctx) ctx.letterSpacing = spacing + 'px';
        const width = ctx.measureText(text).width;
        if (item.kind === 'r' && item.length && item.length < width * 0.77) return;
        const angle = (item.angle * Math.PI) / 180,
          co = Math.abs(Math.cos(angle)),
          si = Math.abs(Math.sin(angle));
        const gap = item.kind === 'r' ? 4 : 7;
        const dx = (width * co + font * si) / 2 + gap,
          dy = (width * si + font * co) / 2 + gap * 0.7;
        const box = [item.x - dx, item.y - dy, item.x + dx, item.y + dy];
        if (occupied.some((b) => b[0] < box[2] && b[2] > box[0] && b[1] < box[3] && b[3] > box[1]))
          return;
        seen.add(key);
        occupied.push(box);
        ctx.save();
        ctx.translate(item.x, item.y);
        ctx.rotate(angle);
        ctx.lineWidth = item.kind === 'r' ? 2.3 : 3.1;
        ctx.strokeStyle =
          item.kind === 'w'
            ? 'rgba(206,234,239,.9)'
            : item.kind === 'p'
              ? 'rgba(220,234,208,.95)'
              : 'rgba(247,246,237,.95)';
        ctx.strokeText(text, 0, 0);
        ctx.fillStyle = ink;
        ctx.fillText(text, 0, 0);
        ctx.restore();
      });
    },
  });

  window.JournalBasemap = {
    attribution,
    bounds: [
      [-35.15, 150.4],
      [-33.5, 151.55],
    ],
    receive,
    addTo: function (map) {
      const layer = L.layerGroup([new BaseLayer(), new Labels()]);
      return layer.addTo(map);
    },
  };
})();
