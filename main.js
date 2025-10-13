import Map from 'ol/Map.js';
import View from 'ol/View.js';
import ImageLayer from 'ol/layer/Image.js';
import TileLayer from 'ol/layer/Tile.js';
import ImageWMS from 'ol/source/ImageWMS.js';
import OSM from 'ol/source/OSM.js';

const layers = [
  new TileLayer({
    source: new OSM(),
  }),
  new ImageLayer({
    extent: [3228700, -1381359, 4567834, -162868],
    source: new ImageWMS({
      url: 'http://195.148.31.156/geoserver/wms',
      params: {'LAYERS': 'tanzania:tanzania_forest_reserves_2020'},
      ratio: 1,
      serverType: 'geoserver',
    }),
  }),
];
const map = new Map({
  layers: layers,
  target: 'map',
  view: new View({
    center: [3862074, -732904],
    zoom: 6,
  }),
});
