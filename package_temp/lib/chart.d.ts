import powerbi from "powerbi-visuals-api";
import IVisualHost = powerbi.extensibility.visual.IVisualHost;
import { VisualSettings } from "./settings";
import { ChartData } from "./utils";
export interface ChartUpdateOptions {
    data: ChartData;
    settings: VisualSettings;
    width: number;
    height: number;
    host: IVisualHost;
}
export declare class Chart {
    private container;
    private svg;
    private chartGroup;
    private margins;
    private chartWidth;
    private chartHeight;
    private data;
    private settings;
    constructor(container: HTMLElement);
    private initializeSVG;
    update(options: ChartUpdateOptions): void;
    private renderColumnChart;
    private renderStackedColumnChart;
    private renderLineChart;
    private renderComboChart;
    private renderTrendline;
    private calculateLinearTrend;
    private calculateStackedData;
    private drawAxes;
    private formatValue;
    getChartWidth(): number;
    getMargins(): {
        top: number;
        right: number;
        bottom: number;
        left: number;
    };
    getSeriesCount(): number;
    clear(): void;
    destroy(): void;
}
