import powerbi from "powerbi-visuals-api";
import DataView = powerbi.DataView;
import { VisualSettings } from "./settings";
export interface SeriesData {
    name: string;
    values: number[];
}
export interface ChartData {
    categories: string[];
    series: SeriesData[];
}
export declare function parseDataView(dataView: DataView, settings: VisualSettings): ChartData | null;
export declare function formatValue(value: number, formatType?: string, decimalPlaces?: number): string;
export declare function validateChartData(data: ChartData): boolean;
export declare function calculatePercentageValues(data: ChartData): ChartData;
export declare function getHighContrastColors(): string[];
export declare function isHighContrastMode(): boolean;
