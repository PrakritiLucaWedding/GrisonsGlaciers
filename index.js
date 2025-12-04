// Creation carte
var mymap = L.map('map').setView([46.6296, 9.5773], 9);

// Limiter la carte aux Alpes
mymap.setMaxBounds([[46.034, 3.395], [47.472, 13.502]]);
mymap.setMinZoom(7);

// Frond de carte
var esriTopo = L.tileLayer(
  'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
    attribution: '&copy; <a href="http://www.esri.com">Esri</a>, HERE, Garmin, Intermap, increment P Corp., GEBCO, USGS, FAO, NPS, NRCAN, GeoBase, IGN, Kadaster NL, Ordnance Survey, Esri Japan, METI, Esri China (Hong Kong), (c) OpenStreetMap contributors, and the GIS User Community'
  }
);
esriTopo.addTo(mymap);

var style1 = {color: "#1f78b4", weight: 0, opacity: 1, fillOpacity: 0.6} //https://colorbrewer2.org/?type=qualitative&scheme=Paired&n=3
var style2 = {color: "#000000", weight: 1, opacity: 1, fillOpacity: 0}

var g1850 = L.geoJSON(glac1850all, style1);
var g1931 = L.geoJSON(glac1931all, style1);
var g1973 = L.geoJSON(glac1973all, style1);
var g2010 = L.geoJSON(glac2010all, style1);
var g2016 = L.geoJSON(glac2016all, style1);
var layerGroup = L.layerGroup([g1850, g1931, g1973, g2010, g2016]);
var IDs = [layerGroup.getLayerId(g1850), layerGroup.getLayerId(g1931), layerGroup.getLayerId(g1973), layerGroup.getLayerId(g2010), layerGroup.getLayerId(g2016)];

// Limites Grisons
var gris = L.geoJSON(grisons, style2);
gris.addTo(mymap)

//finction change_stats
function change_stats(s){
  var cercles = document.querySelectorAll('.timeline circle')
  for (var i=0; i < cercles.length; i++){
    cercles[i].setAttribute('class', 'st1')
  }
  var el = document.getElementById('s'+s)
  el.setAttribute('class', 'st3')
  var stat_annee = stats[s-1]
  document.querySelector('.stats-annees').innerHTML = stat_annee

  //changement données glaciers
  mymap.removeLayer(g1850);
  mymap.removeLayer(g1931);
  mymap.removeLayer(g1973);
  mymap.removeLayer(g2010);
  mymap.removeLayer(g2016);

  if (s != 100) {
    layerGroup.getLayer(IDs[s-1]).addTo(mymap);
  }
}











