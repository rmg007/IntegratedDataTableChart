export declare class Chart {
    private container;
    constructor(container: HTMLElement);
    update(options: any): void;
    getChartWidth(): number;
    getMargins(): {
        left: number;
        right: number;
        top: number;
        bottom: number;
    };
    getSeriesCount(): number;
    clear(): void;
    destroy(): void;
}
