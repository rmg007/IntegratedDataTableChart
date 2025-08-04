import powerbi from "powerbi-visuals-api";
import DataView = powerbi.DataView;

export function parseDataView(dataView: DataView, settings?: any): any {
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

export function generateSampleData(): any {
    return {
        categories: ['Sample 1', 'Sample 2', 'Sample 3'],
        values: [100, 200, 150]
    };
}

export function getDefaultSettings(): any {
    return {
        chartType: "Column",
        showDataTable: true,
        showDataLabels: false
    };
}

export function formatValue(value: number, formatType?: string): string {
    return value.toLocaleString();
}