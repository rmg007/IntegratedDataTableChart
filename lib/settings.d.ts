import powerbi from "powerbi-visuals-api";
import IVisualHost = powerbi.extensibility.visual.IVisualHost;
export declare function getDefaultSettings(): any;
export declare class VisualSettings {
    chartSettings: {
        chartType: string;
        showDataTable: boolean;
        showDataLabels: boolean;
        seriesVisibility: {
            [key: string]: boolean;
        };
    };
    labelSettings: {
        fontSize: number;
        fontColor: string;
    };
    tableSettings: {
        fontSize: number;
        headerFill: string;
        zebraShading: boolean;
    };
    valueFormat: {
        formatType: string;
        decimalPlaces: number;
    };
    trendlineSettings: {
        style: string;
        color: string;
    };
    colorPalette: {
        getColor: (index: number) => string;
    };
    constructor();
    static getDefault(): VisualSettings;
    static parse(dataView?: any): VisualSettings | null;
}
export declare class ColorPalette {
    private host;
    constructor(host: IVisualHost);
    getColor(index: number): string;
}
