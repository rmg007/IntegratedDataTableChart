import powerbi from "powerbi-visuals-api";
import DataView = powerbi.DataView;
import DataViewCategorical = powerbi.DataViewCategorical;
import { FormatType, Constants } from "./enums";

export interface ChartData {
    categories: string[];
    series: SeriesData[];
}

export interface SeriesData {
    name: string;
    values: number[];
    color: string;
}

export function parseDataView(dataView: DataView, colorPalette: string[]): ChartData {
    if (!dataView || !dataView.categorical) {
        return {
            categories: ["No Data"],
            series: [{
                name: "No Data",
                values: [0],
                color: colorPalette[0] || "#cccccc"
            }]
        };
    }

    const categorical = dataView.categorical;
    const categories = extractCategories(categorical);
    const series = extractSeries(categorical, colorPalette);

    return {
        categories: categories.slice(0, Constants.MAX_CATEGORIES),
        series: series.slice(0, Constants.MAX_SERIES)
    };
}

function extractCategories(categorical: DataViewCategorical): string[] {
    if (!categorical.categories || categorical.categories.length === 0) {
        return ["Category"];
    }

    const categoryValues = categorical.categories[0].values;
    return categoryValues.map((value, index) => {
        if (value === null || value === undefined) {
            return `Category ${index + 1}`;
        }
        return value.toString();
    });
}

function extractSeries(categorical: DataViewCategorical, colorPalette: string[]): SeriesData[] {
    if (!categorical.values || categorical.values.length === 0) {
        return [{
            name: "Values",
            values: [0],
            color: colorPalette[0] || "#1f77b4"
        }];
    }

    const categoryCount = categorical.categories ? categorical.categories[0].values.length : 1;
    
    return categorical.values.map((valueColumn, seriesIndex) => {
        const seriesName = valueColumn.source.displayName || `Series ${seriesIndex + 1}`;
        const color = colorPalette[seriesIndex % colorPalette.length];
        
        const values: number[] = [];
        for (let i = 0; i < categoryCount; i++) {
            const value = valueColumn.values[i];
            values.push(typeof value === 'number' && !isNaN(value) ? value : 0);
        }

        return {
            name: seriesName,
            values,
            color
        };
    });
}

export function formatValue(value: number, formatType: FormatType): string {
    if (value === null || value === undefined || isNaN(value)) {
        return "—";
    }

    switch (formatType) {
        case FormatType.Percent:
            return `${(value * 100).toFixed(1)}%`;
        case FormatType.Number:
            return value.toLocaleString();
        case FormatType.Auto:
        default:
            if (Math.abs(value) >= 1000000) {
                return `${(value / 1000000).toFixed(1)}M`;
            } else if (Math.abs(value) >= 1000) {
                return `${(value / 1000).toFixed(1)}K`;
            } else {
                return value.toLocaleString();
            }
    }
}

export function validateData(data: ChartData): boolean {
    if (!data || !data.categories || !data.series) {
        return false;
    }

    if (data.categories.length === 0 || data.series.length === 0) {
        return false;
    }

    // Check if all series have the same length as categories
    return data.series.every(series => 
        series.values && series.values.length === data.categories.length
    );
}

export function generateSampleData(): ChartData {
    return {
        categories: ["Q1 2023", "Q2 2023", "Q3 2023", "Q4 2023"],
        series: [
            {
                name: "Permits Issued",
                values: [659, 712, 634, 587],
                color: "#1f77b4"
            },
            {
                name: "Permits Approved", 
                values: [623, 678, 601, 559],
                color: "#ff7f0e"
            }
        ]
    };
}