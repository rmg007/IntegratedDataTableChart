"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseDataView = parseDataView;
exports.formatValue = formatValue;
exports.validateChartData = validateChartData;
exports.calculatePercentageValues = calculatePercentageValues;
exports.getHighContrastColors = getHighContrastColors;
exports.isHighContrastMode = isHighContrastMode;
function parseDataView(dataView, settings) {
    if (!dataView || !dataView.categorical) {
        return null;
    }
    const categorical = dataView.categorical;
    // Extract categories
    const categories = extractCategories(categorical);
    if (categories.length === 0) {
        return null;
    }
    // Extract series data
    const series = extractSeries(categorical, categories.length);
    if (series.length === 0) {
        return null;
    }
    return {
        categories,
        series
    };
}
function extractCategories(categorical) {
    if (!categorical.categories || categorical.categories.length === 0) {
        return [];
    }
    const categoryColumn = categorical.categories[0];
    return categoryColumn.values.map(value => {
        if (value instanceof Date) {
            return value.toLocaleDateString();
        }
        return value?.toString() || '';
    });
}
function extractSeries(categorical, categoryCount) {
    if (!categorical.values || categorical.values.length === 0) {
        return [];
    }
    const series = [];
    // Handle grouped series (when there's a series/legend field)
    if (categorical.values.grouped && categorical.values.grouped().length > 1) {
        categorical.values.grouped().forEach(group => {
            const seriesName = group.name?.toString() || `Series ${series.length + 1}`;
            const values = [];
            if (group.values && group.values.length > 0) {
                const valueColumn = group.values[0];
                for (let i = 0; i < categoryCount; i++) {
                    const value = valueColumn.values[i];
                    values.push(typeof value === 'number' ? value : 0);
                }
            }
            series.push({
                name: seriesName,
                values
            });
        });
    }
    else if (categorical.values && Array.isArray(categorical.values)) {
        // Handle single series or multiple measures without grouping
        categorical.values.forEach((valueColumn, index) => {
            const seriesName = valueColumn.source.displayName || `Series ${index + 1}`;
            const values = [];
            for (let i = 0; i < categoryCount; i++) {
                const value = valueColumn.values[i];
                values.push(typeof value === 'number' ? value : 0);
            }
            series.push({
                name: seriesName,
                values
            });
        });
    }
    else if (categorical.values?.grouped) {
        // Handle grouped structure from test data
        const grouped = categorical.values.grouped();
        grouped.forEach((group, groupIndex) => {
            const seriesName = group.name || `Series ${groupIndex + 1}`;
            const values = [];
            if (group.values && group.values[0] && group.values[0].values) {
                for (let i = 0; i < categoryCount; i++) {
                    const value = group.values[0].values[i];
                    values.push(typeof value === 'number' ? value : 0);
                }
            }
            series.push({ name: seriesName, values });
        });
    }
    return series;
}
function formatValue(value, formatType = "auto", decimalPlaces = 0) {
    switch (formatType) {
        case "percent":
            return `${(value * 100).toFixed(decimalPlaces)}%`;
        case "number":
            return value.toLocaleString(undefined, {
                minimumFractionDigits: decimalPlaces,
                maximumFractionDigits: decimalPlaces
            });
        case "auto":
        default:
            if (value % 1 === 0) {
                return value.toLocaleString();
            }
            else {
                return value.toLocaleString(undefined, {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: Math.min(decimalPlaces || 2, 2)
                });
            }
    }
}
function validateChartData(data) {
    if (!data || !data.categories || !data.series) {
        return false;
    }
    if (data.categories.length === 0 || data.series.length === 0) {
        return false;
    }
    // Check that all series have the same number of values as categories
    return data.series.every(series => series.values && series.values.length === data.categories.length);
}
function calculatePercentageValues(data) {
    const percentageData = {
        categories: [...data.categories],
        series: []
    };
    // Calculate category totals
    const categoryTotals = data.categories.map((_, categoryIndex) => {
        return data.series.reduce((total, series) => {
            return total + (series.values[categoryIndex] || 0);
        }, 0);
    });
    // Convert to percentages
    percentageData.series = data.series.map(series => ({
        name: series.name,
        values: series.values.map((value, index) => {
            const total = categoryTotals[index];
            return total > 0 ? value / total : 0;
        })
    }));
    return percentageData;
}
function getHighContrastColors() {
    return [
        "#000000", "#FFFFFF", "#FF0000", "#00FF00",
        "#0000FF", "#FFFF00", "#FF00FF", "#00FFFF"
    ];
}
function isHighContrastMode() {
    return window.matchMedia('(prefers-contrast: high)').matches;
}
//# sourceMappingURL=utils.js.map