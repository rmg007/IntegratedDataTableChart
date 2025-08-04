import powerbi from "powerbi-visuals-api";
import IVisualHost = powerbi.extensibility.visual.IVisualHost;
export declare class RTLSupport {
    private host;
    private isRTL;
    constructor(host: IVisualHost);
    private detectRTL;
    getDirection(): string;
    isRTLMode(): boolean;
    applyRTLToContainer(container: HTMLElement): void;
    getTextAlign(): string;
    getFlexDirection(): string;
    getMarginStart(): string;
    getMarginEnd(): string;
    getPaddingStart(): string;
    getPaddingEnd(): string;
    adjustD3TextAnchor(defaultAnchor: string): string;
    adjustD3Transform(x: number, isText?: boolean): number;
}
