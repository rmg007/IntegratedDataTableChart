import { ChartData } from "./utils";
import { VisualSettings } from "./settings";
import { RTLSupport } from "./rtl-support";
export interface ChartOptions {
    data: ChartData;
    settings: VisualSettings;
    width: number;
    height: number;
    rtlSupport: RTLSupport;
}
export declare class Chart {
    private container;
    private svg;
    private width;
    private height;
    private margin;
    constructor(container: HTMLDivElement);
    render(options: ChartOptions): void;
    private setupDimensions;
    private createSVG;
    private renderColumnChart;
    private renderStackedColumnChart;
    private renderLineChart;
    private renderComboChart;
    private addAxes;
    private addDataLabels;
    private addLineDataLabels;
    private addTrendline;
    private calculateLinearRegression;
    private calculateStackedData;
    private renderNoDataMessage;
    private renderErrorMessage;
    private clearChart;
    destroy(): void;
}
