/**
 * RTL (Right-to-Left) support utilities for IntegratedDataTableChart
 */

import powerbi from "powerbi-visuals-api";
import IVisualHost = powerbi.extensibility.visual.IVisualHost;

export class RTLSupport {
    private host: IVisualHost;
    private isRTL: boolean = false;

    constructor(host: IVisualHost) {
        this.host = host;
        this.detectRTLDirection();
    }

    private detectRTLDirection(): void {
        // Check if host provides RTL information
        if (this.host && this.host.locale) {
            // Common RTL locales
            const rtlLocales = ['ar', 'he', 'fa', 'ur', 'ps', 'sd', 'ku', 'dv'];
            const currentLocale = this.host.locale.toLowerCase().substring(0, 2);
            this.isRTL = rtlLocales.includes(currentLocale);
        } else {
            // Fallback: check document direction
            this.isRTL = document.documentElement.dir === 'rtl' ||
                        document.body.dir === 'rtl';
        }
    }

    public isRightToLeft(): boolean {
        return this.isRTL;
    }

    public applyRTLToContainer(container: HTMLElement): void {
        if (this.isRTL) {
            container.setAttribute('dir', 'rtl');
            container.classList.add('rtl-layout');
        } else {
            container.setAttribute('dir', 'ltr');
            container.classList.remove('rtl-layout');
        }
    }

    public applyRTLToTable(table: HTMLTableElement): void {
        if (this.isRTL) {
            table.setAttribute('dir', 'rtl');
            table.style.direction = 'rtl';
            
            // Reverse column order visually
            const rows = table.querySelectorAll('tr');
            rows.forEach(row => {
                const cells = Array.from(row.children);
                cells.reverse().forEach(cell => {
                    row.appendChild(cell);
                });
            });
        }
    }

    public flipDirection<T>(domain: T[]): T[] {
        return this.isRTL ? [...domain].reverse() : domain;
    }

    public adjustChartForRTL(svg: d3.Selection<SVGSVGElement, unknown, null, undefined>): void {
        if (this.isRTL) {
            svg.attr('direction', 'rtl');
            
            // Apply RTL transformation if needed
            const chartGroup = svg.select('.chart-group');
            if (!chartGroup.empty()) {
                // You can add specific RTL transformations here
                chartGroup.classed('rtl-chart', true);
            }
        }
    }

    public getRTLAwareTextAnchor(): string {
        return this.isRTL ? 'end' : 'start';
    }

    public getRTLAwareAlignment(): string {
        return this.isRTL ? 'right' : 'left';
    }
}