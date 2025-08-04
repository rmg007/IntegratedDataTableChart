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
                apiVersion: '4.7.0',
                create: function (options) {
                    return new visuals.IntegratedDataTableChart(options);
                },
                capabilities: {
                    "privileges": [
                        {
                            "name": "WebAccess",
                            "essential": false,
                            "parameters": []
                        }
                    ],
                    "dataRoles": [
                        {
                            "displayName": "Category (Axis)",
                            "name": "category",
                            "kind": "Grouping"
                        },
                        {
                            "displayName": "Values",
                            "name": "values",
                            "kind": "Measure"
                        }
                    ],
                    "dataViewMappings": [
                        {
                            "categorical": {
                                "categories": {
                                    "for": { "in": "category" },
                                    "dataReductionAlgorithm": { "top": {} }
                                },
                                "values": {
                                    "select": [{ "for": { "in": "values" } }],
                                    "dataReductionAlgorithm": { "top": {} }
                                }
                            }
                        }
                    ],
                    "objects": {
                        "chartSettings": {
                            "displayName": "Chart Settings",
                            "properties": {
                                "chartType": {
                                    "displayName": "Chart Type",
                                    "type": {
                                        "enumeration": [
                                            { "displayName": "Column", "value": "column" },
                                            { "displayName": "Line", "value": "line" }
                                        ]
                                    }
                                },
                                "showDataTable": {
                                    "displayName": "Show Data Table",
                                    "type": { "bool": true }
                                }
                            }
                        }
                    }
                }
            };
        })(plugins = visuals.plugins || (visuals.plugins = {}));
    })(visuals = powerbi.visuals || (powerbi.visuals = {}));
})(powerbi || (powerbi = {}));

var powerbi;
(function (powerbi) {
    var visuals;
    (function (visuals) {
        "use strict";
        
        var IntegratedDataTableChart = (function () {
            function IntegratedDataTableChart(options) {
                this.target = options.element;
                this.host = options.host;
                this.init();
            }
            
            IntegratedDataTableChart.prototype.init = function() {
                // Create main container
                var container = document.createElement('div');
                container.style.cssText = 'width: 100%; height: 100%; font-family: Segoe UI, Arial, sans-serif; padding: 20px; box-sizing: border-box; background: white;';
                container.className = 'visual-container';
                
                // Create chart area
                var chartDiv = document.createElement('div');
                chartDiv.className = 'chart-container';
                chartDiv.style.cssText = 'width: 100%; height: 60%; margin-bottom: 10px; border: 1px solid #ddd; display: flex; align-items: center; justify-content: center;';
                
                var chartPlaceholder = document.createElement('div');
                chartPlaceholder.textContent = 'Chart Area - Data will render here';
                chartPlaceholder.style.cssText = 'color: #666; font-size: 14px;';
                chartDiv.appendChild(chartPlaceholder);
                
                // Create table area
                var tableDiv = document.createElement('div');
                tableDiv.className = 'table-container';
                tableDiv.style.cssText = 'width: 100%; height: 35%; border: 1px solid #ddd; overflow: auto;';
                
                var table = document.createElement('table');
                table.className = 'data-table';
                table.style.cssText = 'width: 100%; border-collapse: collapse; font-size: 12px;';
                
                // Sample table structure
                var headerRow = document.createElement('tr');
                var th1 = document.createElement('th');
                th1.textContent = 'Category';
                th1.style.cssText = 'border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: left;';
                var th2 = document.createElement('th');
                th2.textContent = 'Value';
                th2.style.cssText = 'border: 1px solid #ddd; padding: 8px; background: #f5f5f5; text-align: right;';
                headerRow.appendChild(th1);
                headerRow.appendChild(th2);
                table.appendChild(headerRow);
                
                var dataRow = document.createElement('tr');
                var td1 = document.createElement('td');
                td1.textContent = 'Sample Data';
                td1.style.cssText = 'border: 1px solid #ddd; padding: 8px;';
                var td2 = document.createElement('td');
                td2.textContent = '100';
                td2.style.cssText = 'border: 1px solid #ddd; padding: 8px; text-align: right;';
                dataRow.appendChild(td1);
                dataRow.appendChild(td2);
                table.appendChild(dataRow);
                
                tableDiv.appendChild(table);
                container.appendChild(chartDiv);
                container.appendChild(tableDiv);
                this.target.appendChild(container);
            };
            
            IntegratedDataTableChart.prototype.update = function(options) {
                if (options.dataViews && options.dataViews[0]) {
                    var dataView = options.dataViews[0];
                    // Update with real data when available
                    var container = this.target.querySelector('.visual-container');
                    if (container) {
                        var status = container.querySelector('.status') || document.createElement('div');
                        status.className = 'status';
                        status.textContent = 'Data loaded: ' + (dataView.categorical ? 'Yes' : 'No');
                        status.style.cssText = 'position: absolute; top: 5px; right: 5px; font-size: 10px; color: #27ae60;';
                        if (!container.querySelector('.status')) {
                            container.appendChild(status);
                        }
                    }
                }
            };
            
            IntegratedDataTableChart.prototype.enumerateObjectInstances = function(options) {
                var instances = [];
                switch (options.objectName) {
                    case 'chartSettings':
                        instances.push({
                            objectName: 'chartSettings',
                            selector: null,
                            properties: {
                                chartType: 'column',
                                showDataTable: true
                            }
                        });
                        break;
                }
                return instances;
            };
            
            IntegratedDataTableChart.prototype.destroy = function() {
                // Cleanup
            };
            
            return IntegratedDataTableChart;
        }());
        
        visuals.IntegratedDataTableChart = IntegratedDataTableChart;
    })(visuals = powerbi.visuals || (powerbi.visuals = {}));
})(powerbi || (powerbi = {}));
