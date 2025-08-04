import powerbi from "powerbi-visuals-api";
import DataView = powerbi.DataView;
export declare class ChartSettings {
    chartType: string;
    showDataTable: boolean;
    showDataLabels: boolean;
}
export declare class LabelSettings {
    fontSize: number;
    fontColor: string;
}
export declare class TableSettings {
    fontSize: number;
    headerFill: string;
    zebraShading: boolean;
}
export declare class ValueFormat {
    formatType: string;
    decimalPlaces: number;
}
export declare class ColorPalette {
    private colors;
    getColor(index: number): string;
    setColor(index: number, color: string): void;
    getAllColors(): string[];
}
export declare class TrendlineSettings {
    style: string;
    color: string;
}
export declare class VisualSettings {
    chartSettings: ChartSettings;
    labelSettings: LabelSettings;
    tableSettings: TableSettings;
    valueFormat: ValueFormat;
    colorPalette: ColorPalette;
    trendlineSettings: TrendlineSettings;
    static getDefault(): VisualSettings;
    static parse(dataView: DataView): VisualSettings;
}
