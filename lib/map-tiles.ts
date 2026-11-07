// Base map tiles for every Leaflet map on the site.
// CARTO Voyager needs an API key (NEXT_PUBLIC_CARTO_KEY). Without one,
// fall back to OpenStreetMap's standard tiles, which need no key.
const cartoKey = process.env.NEXT_PUBLIC_CARTO_KEY;

export const mapTiles = cartoKey
  ? {
      url: `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${cartoKey}`,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    }
  : {
      url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    };
