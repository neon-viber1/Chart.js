describe('plugin.subtitle', function() {
  describe('auto', jasmine.fixture.specs('plugin.subtitle'));

  describe('config with other plugins', function() {
    function createConfig(options, plugins) {
      const config = {
        type: 'line',
        data: {labels: ['a', 'b', 'c'], datasets: [{label: 'ds', data: [1, 2, 3]}]},
        options: {
          animation: false,
          plugins: {
            title: {display: true, text: 'My title'},
            subtitle: {display: true, text: 'My subtitle'}
          }
        }
      };
      Object.assign(config.options.plugins, options);
      if (plugins) {
        config.plugins = plugins;
      }
      return config;
    }

    function expectLaidOut(chart, text) {
      const block = chart.boxes.find((b) => b.options && b.options.text === text);
      expect(chart.isPluginEnabled('subtitle')).toBe(true);
      expect(block).toBeDefined();
      expect(block.options.display).toBe(true);
      expect(block.height).toBeGreaterThan(0);
    }

    const text = 'My subtitle';

    it('should be laid out without other plugins', function() {
      expectLaidOut(window.acquireChart(createConfig()), text);
    });

    it('should be laid out with an inline plugin', function() {
      const chart = window.acquireChart(createConfig({}, [{id: 'customPlugin', afterDraw() {}}]));
      expectLaidOut(chart, text);
    });

    it('should be laid out with tooltip options', function() {
      const chart = window.acquireChart(createConfig({tooltip: {enabled: true, mode: 'index'}}));
      expectLaidOut(chart, text);
    });

    it('should be laid out with an inline plugin, tooltip options and plugin options', function() {
      let received;
      const chart = window.acquireChart(createConfig(
        {tooltip: {enabled: true, mode: 'index'}, customPlugin: {foo: 1}},
        [{id: 'customPlugin', afterDraw(c, args, options) {
          received = options;
        }}]
      ));
      expectLaidOut(chart, text);
      expect(received.foo).toBe(1);
    });

    it('should be laid out with an inline plugin that declares defaults', function() {
      let received;
      const chart = window.acquireChart(createConfig({}, [{id: 'customPlugin', defaults: {foo: 1}, afterDraw(c, args, options) {
        received = options;
      }}]));
      expectLaidOut(chart, text);
      expect(received.foo).toBe(1);
    });

    it('should be laid out with an inline plugin that only has an id', function() {
      expectLaidOut(window.acquireChart(createConfig({}, [{id: 'customPlugin'}])), text);
    });

    it('should pick up option changes after update', function() {
      const chart = window.acquireChart(createConfig(
        {tooltip: {enabled: true, mode: 'index'}, customPlugin: {foo: 1}},
        [{id: 'customPlugin', afterDraw() {}}]
      ));
      chart.options.plugins.subtitle.text = 'New text';
      chart.update();
      expectLaidOut(chart, 'New text');
    });
  });
});
