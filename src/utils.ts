import powerbi from "powerbi-visuals-api";
import DataView = powerbi.DataView;

export function parseDataView(dataView: DataView, settings?: any): any {
    return {
        categories: ['Sample 1', 'Sample 2', 'Sample 3'],
        values: [100, 200, 150]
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