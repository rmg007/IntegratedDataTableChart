var powerbi;
(function (powerbi) {
    var visuals;
    (function (visuals) {
        var plugins;
        (function (plugins) {
            plugins.IntegratedDataTableChart = {
                name: 'IntegratedDataTableChart',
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
        
        var IntegratedDataTableChart;
        (function (IntegratedDataTableChart) {
            "use strict";
            
            var Visual = (function () {
                function Visual(options) {
                    this.target = options.element;
                    this.host = options.host;
                    this.init();
                }
                
                Visual.prototype.init = function() {
                    var div = document.createElement('div');
                    div.style.cssText = 'width: 100%; height: 100%; background: white; font-family: "Segoe UI", sans-serif; padding: 10px; box-sizing: border-box;';
                    
                    div.innerHTML = '<div style="height: 60%; border: 1px solid #ccc; margin-bottom: 10px; display: flex; align-items: center; justify-content: center; color: #666;">Chart Area</div><div style="height: 35%; border: 1px solid #ccc; padding: 10px;"><table style="width: 100%; border-collapse: collapse;"><tr><th style="border: 1px solid #ddd; padding: 5px; background: #f5f5f5; text-align: left;">Category</th><th style="border: 1px solid #ddd; padding: 5px; background: #f5f5f5; text-align: right;">Value</th></tr><tr><td style="border: 1px solid #ddd; padding: 5px;">Sample</td><td style="border: 1px solid #ddd; padding: 5px; text-align: right;">100</td></tr></table></div>';
                    
                    this.target.appendChild(div);
                };
                
                Visual.prototype.update = function(options) {
                    return;
                };
                
                Visual.prototype.enumerateObjectInstances = function(options) {
                    return [];
                };
                
                Visual.prototype.destroy = function() {
                    return;
                };
                
                return Visual;
            }());
            
            IntegratedDataTableChart.Visual = Visual;
        })(IntegratedDataTableChart = visuals.IntegratedDataTableChart || (visuals.IntegratedDataTableChart = {}));
    })(visuals = powerbi.visuals || (powerbi.visuals = {}));
})(powerbi || (powerbi = {}));
