import powerbi from "powerbi-visuals-api";
import IVisualHost = powerbi.extensibility.visual.IVisualHost;

export function getDefaultSettings(): any {
    return {
        chartType: "Column",
        showDataTable: true,
        showDataLabels: false
    };
}

export class VisualSettings {
    public chartSettings: {
        chartType: string;
        showDataTable: boolean;
        showDataLabels: boolean;
        seriesVisibility: { [key: string]: boolean };
    };
    public labelSettings: {
        fontSize: number;
        fontColor: string;
    };
    public tableSettings: {
        fontSize: number;
        headerFill: string;
        zebraShading: boolean;
    };
    public valueFormat: {
        formatType: string;
        decimalPlaces: number;
    };
    public trendlineSettings: {
        style: string;
        color: string;
    };
    public colorPalette: {
        getColor: (index: number) => string;
    };

    constructor() {
        this.chartSettings = {
            chartType: "Column",
            showDataTable: true,
            showDataLabels: false,
            seriesVisibility: {}
        };
        this.labelSettings = {
            fontSize: 12,
            fontColor: "#333333"
        };
        this.tableSettings = {
            fontSize: 11,
            headerFill: "#f0f0f0",
            zebraShading: true
        };
        this.valueFormat = {
            formatType: "Auto",
            decimalPlaces: 2
        };
        this.trendlineSettings = {
            style: "solid",
            color: "#ff0000"
        };
        this.colorPalette = {
            getColor: (index: number) => {
                const colors = ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd'];
                return colors[index % colors.length];
            }
        };
    }

    static getDefault(): VisualSettings {
        return new VisualSettings();
    }

    static parse(dataView?: any): VisualSettings | null {
        return dataView ? new VisualSettings() : null;
    }
}

export class ColorPalette {
    constructor(private host: IVisualHost) {}
    
    getColor(index: number): string {
        const colors = ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd'];
        return colors[index % colors.length];
    }
}