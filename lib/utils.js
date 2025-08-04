"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseDataView = parseDataView;
exports.generateSampleData = generateSampleData;
exports.getDefaultSettings = getDefaultSettings;
exports.formatValue = formatValue;
function parseDataView(dataView, settings) {
    return {
        categories: ['Sample 1', 'Sample 2', 'Sample 3'],
        values: [100, 200, 150]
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