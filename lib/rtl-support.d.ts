import powerbi from "powerbi-visuals-api";
import IVisualHost = powerbi.extensibility.visual.IVisualHost;
export declare class RTLSupport {
    private host;
    constructor(host: IVisualHost);
    applyRTLToContainer(container: HTMLElement): void;
}
