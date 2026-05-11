// Membuat map Indonesia
const map = L.map('map').setView([-2.5, 118], 5);

// Basemap OpenStreetMap
L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{
    attribution:'© OpenStreetMap'
}
).addTo(map);

// =========================
// WMS Layer Indonesia
// =========================

const wmsLayer = L.tileLayer.wms(
'https://ahocevar.com/geoserver/wms',
{
    layers:'ne:ne_10m_admin_0_countries',
    format:'image/png',
    transparent:true
}
).addTo(map);

// =========================
// WFS Layer Indonesia
// =========================

let wfsLayer;

fetch(
'https://ahocevar.com/geoserver/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=ne:ne_10m_admin_0_countries&outputFormat=application/json'
)
.then(response => response.json())
.then(data => {

    // Filter hanya Indonesia
    const indonesia = {
        type:"FeatureCollection",
        features:data.features.filter(
            f => f.properties.NAME === "Indonesia"
        )
    };

    wfsLayer = L.geoJSON(indonesia, {

        style:{
            color:'red',
            weight:2,
            fillColor:'orange',
            fillOpacity:0.3
        },

        onEachFeature:function(feature, layer){

            layer.bindPopup(
                "<b>Negara:</b> " +
                feature.properties.NAME
            );

        }

    }).addTo(map);

});

// =========================
// Toggle Layer
// =========================

document.getElementById("wmsCheck")
.addEventListener("change", function(){

    if(this.checked){
        map.addLayer(wmsLayer);
    }else{
        map.removeLayer(wmsLayer);
    }

});

document.getElementById("wfsCheck")
.addEventListener("change", function(){

    if(this.checked){
        map.addLayer(wfsLayer);
    }else{
        map.removeLayer(wfsLayer);
    }

});