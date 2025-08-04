import powerbi from "powerbi-visuals-api";
import DataView = powerbi.DataView;
import { FormatType } from "./enums";
export interface ChartData {
    categories: string[];
    series: SeriesData[];
}
export interface SeriesData {
    name: string;
    values: number[];
    color: string;
}
export declare function parseDataView(dataView: DataView, colorPalette: string[]): ChartData;
export declare function formatValue(value: number, formatType: FormatType): string;
export declare function validateData(data: ChartData): boolean;
export declare function generateSampleData(): ChartData;
