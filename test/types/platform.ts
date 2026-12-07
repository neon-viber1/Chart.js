import {BasicPlatform, Chart, DomPlatform} from '../../src/types.js';

const data = {labels: [], datasets: [{data: []}]};

// A platform class is instantiated for each chart
new Chart('id', {type: 'bar', data, platform: BasicPlatform});

// A platform instance is used as is and can be shared between charts
const platform = new DomPlatform();
new Chart('id1', {type: 'bar', data, platform});
new Chart('id2', {type: 'line', data, platform});

// @ts-expect-error a platform must be a class or an instance extending BasePlatform
new Chart('id3', {type: 'bar', data, platform: 42});
