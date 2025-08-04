"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseDataView = parseDataView;
exports.generateSampleData = generateSampleData;
exports.getDefaultSettings = getDefaultSettings;
exports.formatValue = formatValue;
function parseDataView(dataView, settings) {
    // Sample data structure similar to the Excel chart you showed
    return {
        categories: ['2023', '2024', '2025'],
        series: [
            { name: 'Q1', values: [659, 688, 688] },
            { name: 'Q2', values: [617, 583, 545] },
            { name: 'Q3', values: [521, 575, 534] },
            { name: 'Q4', values: [695, 740, 611] }
        ]
    };
}
function generateSampleData() {
    return {
        categories: ['Sample 1', 'Sample 2', 'Sample 3'],
        values: [100, 200, 150]
    };
}
function getDefaultSettings() {
    return {
        chartType: "Column",
        showDataTable: true,
        showDataLabels: false
    };
}
function formatValue(value, formatType) {
    return value.toLocaleString();
}
//# sourceMappingURL=utils.js.map