(function () {
  "use strict";

  var map = null;
  var groups = {};
  var buttons = [];
  var data = null;
  var currentDay = "all";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function init() {
    if (map) return;
    var el = document.getElementById("trip-map");
    if (!el || !window.L || !window.TRIP_MAP_DATA) return;
    data = window.TRIP_MAP_DATA;

    map = L.map(el, { scrollWheelZoom: false, minZoom: 9, maxZoom: 18 });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
    }).addTo(map);
    L.control.scale({ imperial: false }).addTo(map);

    var byId = {};
    data.stops.forEach(function (s) { byId[s.id] = s; });

    var markerLayer = L.layerGroup().addTo(map);
    data.stops.forEach(function (s) {
      var icon = L.divIcon({
        className: "trip-pin-wrap",
        html: '<span class="trip-pin' + (s.approx ? " trip-pin--approx" : "") + '" aria-hidden="true">' + esc(s.badge) + "</span>",
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -18]
      });
      var m = L.marker([s.lat, s.lng], { icon: icon, title: s.name }).addTo(markerLayer);
      m.bindTooltip(s.name, { direction: "top", offset: [0, -14], opacity: 0.95 });
      m.bindPopup(
        "<strong>" + esc(s.name) + "</strong><br>" + esc(s.note) +
        "<br><small>Day " + esc(s.days.join("／")) + (s.approx ? "｜位置約數／假設" : "") + "</small>"
      );
    });

    function latlngsFor(a, b) {
      var leg = data.legs[a + "->" + b];
      if (leg && leg.geometry) {
        return leg.geometry.map(function (p) { return [p[1], p[0]]; });
      }
      var rev = data.legs[b + "->" + a];
      if (rev && rev.geometry) {
        return rev.geometry.slice().reverse().map(function (p) { return [p[1], p[0]]; });
      }
      var sa = byId[a], sb = byId[b];
      return [[sa.lat, sa.lng], [sb.lat, sb.lng]];
    }

    data.days.forEach(function (day) {
      var layers = [];
      day.legs.forEach(function (pair) {
        var a = pair[0], b = pair[1];
        var known = !!(data.legs[a + "->" + b] || data.legs[b + "->" + a]);
        var poly = L.polyline(latlngsFor(a, b), {
          color: day.color,
          weight: 4,
          opacity: 0.88,
          dashArray: known ? null : "7 9",
          lineJoin: "round"
        });
        poly.bindTooltip(
          day.name + "：" + byId[a].name + " → " + byId[b].name +
          (known ? "" : "（場地待定，直線示意）"),
          { sticky: true }
        );
        layers.push(poly);
      });
      groups[day.day] = L.featureGroup(layers).addTo(map);
    });

    buttons = Array.prototype.slice.call(document.querySelectorAll("[data-map-day]"));

    function fitTo(day) {
      var bounds = L.latLngBounds([]);
      if (day === "all") {
        data.stops.forEach(function (s) { bounds.extend([s.lat, s.lng]); });
      } else {
        var d = parseInt(day, 10);
        data.stops.forEach(function (s) {
          if (s.days.indexOf(d) >= 0) bounds.extend([s.lat, s.lng]);
        });
      }
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [28, 28] });
      }
    }

    function showDay(day) {
      currentDay = String(day);
      buttons.forEach(function (b) {
        var active = b.getAttribute("data-map-day") === currentDay;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      data.days.forEach(function (d) {
        var g = groups[d.day];
        var show = currentDay === "all" || parseInt(currentDay, 10) === d.day;
        if (show) {
          if (!map.hasLayer(g)) g.addTo(map);
        } else if (map.hasLayer(g)) {
          map.removeLayer(g);
        }
      });
      fitTo(currentDay);
    }

    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        showDay(b.getAttribute("data-map-day"));
      });
    });

    showDay("all");
    setTimeout(function () { map.invalidateSize(); }, 80);
    window.__tripMap = { map: map, showDay: showDay, fitTo: fitTo };
  }

  window.TripMap = {
    ensure: function () {
      init();
      if (map) map.invalidateSize();
    },
    invalidate: function () {
      if (map) map.invalidateSize();
    }
  };
})();
