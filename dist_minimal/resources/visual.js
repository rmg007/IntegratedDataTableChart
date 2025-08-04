var powerbi;
(function (powerbi) {
    var visuals;
    (function (visuals) {
        var plugins;
        (function (plugins) {
            plugins.integratedDataTableChart = {
                name: 'integratedDataTableChart',
                displayName: 'Integrated Data Table Chart',
                class: 'Visual',
                version: '1.1.0.0',
                apiVersion: '4.7.0',
                create: function (options) {
                    return new visuals.IntegratedDataTableChart.Visual(options);
                },
                custom: true
            };
        })(plugins = visuals.plugins || (visuals.plugins = {}));
    })(visuals = powerbi.visuals || (powerbi.visuals = {}));
})(powerbi || (powerbi = {}));

var powerbi;
(function (powerbi) {
    var visuals;
    (function (visuals) {
        var IntegratedDataTableChart;
        (function (IntegratedDataTableChart) {
            "use strict";
            
            var Visual = (function () {
                function Visual(options) {
                    this.target = options.element;
                    this.host = options.host;
                    this.initialize();
                }
                
                Visual.prototype.initialize = function() {
                    this.container = document.createElement('div');
                    this.container.className = 'integrated-chart-container';
                    this.container.style.cssText = 'width: 100%; height: 100%; font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;';
                    
                    this.chartArea = document.createElement('div');
                    this.chartArea.className = 'chart-area';
                    this.chartArea.style.cssText = 'width: 100%; height: 60%; border: 1px solid #ddd; margin-bottom: 10px;';
                    this.chartArea.innerHTML = '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #666;">Chart will render here</div>';
                    
                    this.tableArea = document.createElement('div');
                    this.tableArea.className = 'table-area';
                    this.tableArea.style.cssText = 'width: 100%; height: 35%; border: 1px solid #ddd; overflow: auto;';
                    this.tableArea.innerHTML = '<table style="width: 100%; border-collapse: collapse;"><tr><th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5;">Category</th><th style="border: 1px solid #ddd; padding: 8px; background: #f5f5f5;">Value</th></tr><tr><td style="border: 1px solid #ddd; padding: 8px;">Ready for data</td><td style="border: 1px solid #ddd; padding: 8px;">-</td></tr></table>';
                    
                    this.container.appendChild(this.chartArea);
                    this.container.appendChild(this.tableArea);
                    this.target.appendChild(this.container);
                };
                
                Visual.prototype.update = function(options) {
                    // Handle data updates
                    return;
                };
                
                Visual.prototype.enumerateObjectInstances = function(options) {
                    return [];
                };
                
                Visual.prototype.destroy = function() {
                    if (this.container && this.container.parentNode) {
                        this.container.parentNode.removeChild(this.container);
                    }
                };
                
                return Visual;
            }());
            
            IntegratedDataTableChart.Visual = Visual;
        })(IntegratedDataTableChart = visuals.IntegratedDataTableChart || (visuals.IntegratedDataTableChart = {}));
    })(visuals = powerbi.visuals || (powerbi.visuals = {}));
})(powerbi || (powerbi = {}));
