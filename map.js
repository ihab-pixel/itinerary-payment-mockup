/* The route map, drawn the way the arrival booklet draws it (arrivalBookletMap): Leaflet, numbered pins in the page's
   accent colour, a dashed line from stop to stop, the stop's name in a pop-up, zoom and pan.
   The booklet lays this over CARTO's map tiles, which need TCL's key and load only on TCL's own sites; an artifact page
   cannot load outside images at all. So here the land and the grey town names are drawn from Natural Earth
   (map-data.js), in CARTO's light and dark colours. A map is a <div class="lmap" data-leaflet='[{"id","n","lat","lon"}]'>;
   init(root) brings every such div under root to life, in the page or inside a shadow root. Colours come from the
   page's CSS: --map-pin and --map-pin-text for the pins and the line, --map-water, --map-land and --map-label. */
(function () {
  'use strict';
  const BOUNDS = [[26.3, -14.7], [38.5, 1.7]];   // the area map-data.js covers
  const ATTRIBUTION = 'Map: <a href="https://www.naturalearthdata.com">Natural Earth</a>';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function html(stops) {
    return '<div class="tripmap"><div class="lmap" aria-label="Map of the route: ' + esc(stops.map(s => s.n).join(', ')) +
      '" data-leaflet="' + esc(JSON.stringify(stops)) + '"></div></div>';
  }

  function init(root) {
    if (!window.L || !root) return;
    root.querySelectorAll('[data-leaflet]').forEach(el => {
      if (el.leafletMap || !el.isConnected) return;
      let stops;
      try { stops = JSON.parse(el.dataset.leaflet).filter(s => isFinite(s.lat) && isFinite(s.lon)); } catch (err) { return; }
      if (!stops.length) return;
      const map = L.map(el, { scrollWheelZoom: false, minZoom: 4.5, maxZoom: 9, maxBounds: BOUNDS, maxBoundsViscosity: 1, zoomSnap: 0.25 });
      el.leafletMap = map;
      map.attributionControl.setPrefix(false);   // as in the booklet: no Leaflet credit, the map data's credit stays
      map.attributionControl.addAttribution(ATTRIBUTION);
      const base = window.TRIP_BASEMAP;
      if (base) {
        L.polygon(base.land, { className: 'lland', interactive: false }).addTo(map);
        map.createPane('labels').style.zIndex = 450;   // above the land and the route line, below the pins
        base.cities.forEach(([name, lat, lon, always]) => L.marker([lat, lon], { pane: 'labels', interactive: false, keyboard: false,
          icon: L.divIcon({ className: '', iconSize: [0, 0], html: '<span class="lcity' + (always ? '' : ' minor') + '">' + esc(name) + '</span>' }) }).addTo(map));
        // smaller towns appear once zoomed in, as on the CARTO map
        const zoomed = () => el.classList.toggle('zoomed', map.getZoom() >= 6.5);
        map.on('zoomend', zoomed);
        map.whenReady(zoomed);
      }
      const points = stops.map(s => [s.lat, s.lon]);
      if (points.length > 1) L.polyline(points, { className: 'lroute', weight: 3, opacity: 0.7, dashArray: '6 6' }).addTo(map);
      stops.forEach((s, i) => {
        const label = document.createElement('b');   // text, never markup
        label.textContent = (i + 1) + '. ' + s.n;
        L.marker([s.lat, s.lon], {
          title: s.n,
          icon: L.divIcon({ className: '', html: '<span class="lpin" data-stop="' + esc(s.id || '') + '">' + (i + 1) + '</span>', iconSize: [28, 28], iconAnchor: [14, 14], popupAnchor: [0, -16] })
        }).addTo(map).bindPopup(label);
      });
      const fit = () => {
        map.invalidateSize();
        if (points.length > 1) map.fitBounds(points, { padding: [40, 40] }); else map.setView(points[0], 7);
      };
      let size = '';
      new ResizeObserver(() => { const now = el.clientWidth + 'x' + el.clientHeight; if (now !== size && el.clientWidth) { size = now; fit(); } }).observe(el);
    });
  }

  window.TripMap = { html, init };
})();
