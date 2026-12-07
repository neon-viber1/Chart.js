# Platforms

A platform connects a chart to its environment: it acquires the rendering context, measures the available size and registers event listeners. Chart.js provides `DomPlatform` and `BasicPlatform`, and a custom platform can be created by extending `BasePlatform`. Unless `platform` is set, the platform is detected from the canvas.

The `platform` option of the chart configuration accepts either a class or an instance:

* A class is instantiated once for each chart.
* An instance is used as is. The same instance can be passed to many charts, which avoids creating a platform object per chart.

```js
import {Chart, BasicPlatform} from 'chart.js';

const platform = new BasicPlatform();

const chart1 = new Chart(ctx1, {type: 'bar', data, platform});
const chart2 = new Chart(ctx2, {type: 'line', data, platform});
```

The built-in platforms keep their per-chart state on the chart and on the canvas, so an instance of them can be shared between charts. Every method of a platform receives the chart, canvas or context it acts on as an argument, and `updateConfig` is called once for each chart with that chart's configuration. A custom platform can only be shared if it does not keep per-chart state on the platform object itself. A platform instance is not disposed of when a chart is destroyed, because other charts might still use it.
