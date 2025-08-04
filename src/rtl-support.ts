import powerbi from "powerbi-visuals-api";
import IVisualHost = powerbi.extensibility.visual.IVisualHost;

export class RTLSupport {
    constructor(private host: IVisualHost) {}
    
    applyRTLToContainer(container: HTMLElement): void {
        // Apply RTL layout if needed
        const isRTL = this.host.locale && this.host.locale.indexOf('ar') === 0;
        if (isRTL) {
            container.style.direction = 'rtl';
        }
    }
}