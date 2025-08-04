export declare class Chart {
    private container;
    private svg;
    private chartGroup;
    private width;
    private height;
    private margins;
    private colorScale;
    private chartData;
    constructor(container: HTMLElement);
    private initializeSVG;
    update(options: any): void;
    private renderChart;
    getChartWidth(): number;
    getMargins(): {
        left: number;
        right: number;
        top: number;
        bottom: number;
    };
    getSeriesCount(): number;
    getSeriesColors(): string[];
    clear(): void;
    destroy(): void;
}
