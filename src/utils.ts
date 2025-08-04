import powerbi from "powerbi-visuals-api";
import DataView = powerbi.DataView;
import DataViewCategorical = powerbi.DataViewCategorical;
import { VisualSettings } from "./settings";

export interface SeriesData {
    name: string;
    values: number[];
}

export interface ChartData {
    categories: string[];
    series: SeriesData[];
}

export function parseDataView(dataView: DataView, settings: VisualSettings): ChartData | null {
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

function extractCategories(categorical: DataViewCategorical): string[] {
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

function extractSeries(categorical: DataViewCategorical, categoryCount: number): SeriesData[] {
    if (!categorical.values || categorical.values.length === 0) {
        return [];
    }

    const series: SeriesData[] = [];

    // Handle grouped series (when there's a series/legend field)
    if (categorical.values.grouped && categorical.values.grouped().length > 1) {
        categorical.values.grouped().forEach(group => {
            const seriesName = group.name?.toString() || `Series ${series.length + 1}`;
            const values: number[] = [];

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
    } else if (categorical.values && Array.isArray(categorical.values)) {
        // Handle single series or multiple measures without grouping
        categorical.values.forEach((valueColumn, index) => {
            const seriesName = valueColumn.source.displayName || `Series ${index + 1}`;
            const values: number[] = [];

            for (let i = 0; i < categoryCount; i++) {
                const value = valueColumn.values[i];
                values.push(typeof value === 'number' ? value : 0);
            }

            series.push({
                name: seriesName,
                values
            });
        });
    } else if ((categorical.values as any)?.grouped) {
        // Handle grouped structure from test data
        const grouped = (categorical.values as any).grouped();
        grouped.forEach((group: any, groupIndex: number) => {
            const seriesName = group.name || `Series ${groupIndex + 1}`;
            const values: number[] = [];
            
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

export function formatValue(value: number, formatType: string = "auto", decimalPlaces: number = 0): string {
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
            } else {
                return value.toLocaleString(undefined, { 
                    minimumFractionDigits: 0,
                    maximumFractionDigits: Math.min(decimalPlaces || 2, 2)
                });
            }
    }
}

export function validateChartData(data: ChartData): boolean {
    if (!data || !data.categories || !data.series) {
        return false;
    }

    if (data.categories.length === 0 || data.series.length === 0) {
        return false;
    }

    // Check that all series have the same number of values as categories
    return data.series.every(series => 
        series.values && series.values.length === data.categories.length
    );
}

export function calculatePercentageValues(data: ChartData): ChartData {
    const percentageData: ChartData = {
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

export function getHighContrastColors(): string[] {
    return [
        "#000000", "#FFFFFF", "#FF0000", "#00FF00", 
        "#0000FF", "#FFFF00", "#FF00FF", "#00FFFF"
    ];
}

export function isHighContrastMode(): boolean {
    return window.matchMedia('(prefers-contrast: high)').matches;
}
