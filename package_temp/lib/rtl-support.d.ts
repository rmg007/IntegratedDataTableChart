/**
 * RTL (Right-to-Left) support utilities for IntegratedDataTableChart
 */
import powerbi from "powerbi-visuals-api";
import IVisualHost = powerbi.extensibility.visual.IVisualHost;
export declare class RTLSupport {
    private host;
    private isRTL;
    constructor(host: IVisualHost);
    private detectRTLDirection;
    isRightToLeft(): boolean;
    applyRTLToContainer(container: HTMLElement): void;
    applyRTLToTable(table: HTMLTableElement): void;
    flipDirection<T>(domain: T[]): T[];
    adjustChartForRTL(svg: d3.Selection<SVGSVGElement, unknown, null, undefined>): void;
    getRTLAwareTextAnchor(): string;
    getRTLAwareAlignment(): string;
}
