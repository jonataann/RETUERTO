async function init() {
  await customElements.whenDefined('gmp-map');

  const map = document.querySelector('gmp-map');
  const marker = document.querySelector('gmp-advanced-marker');
  const infowindow = new google.maps.InfoWindow();

  const coordenadas = { lat: -11.936913966263685, lng:-77.06531775470319 };
  const titulo = "Av. Los Ángeles 602, Comas 15314";

  map.center = coordenadas;
  map.zoom = 17;

  marker.position = coordenadas;
  marker.title = titulo;

  marker.addEventListener('gmp-click', () => {
    infowindow.setContent(
      `<strong>${titulo}</strong>`
    );
    infowindow.open(map.innerMap, marker);
  });
}

document.addEventListener('DOMContentLoaded', init);