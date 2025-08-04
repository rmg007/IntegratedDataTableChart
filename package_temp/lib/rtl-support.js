"use strict";
/**
 * RTL (Right-to-Left) support utilities for IntegratedDataTableChart
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.RTLSupport = void 0;
class RTLSupport {
    constructor(host) {
        this.isRTL = false;
        this.host = host;
        this.detectRTLDirection();
    }
    detectRTLDirection() {
        // Check if host provides RTL information
        if (this.host && this.host.locale) {
            // Common RTL locales
            const rtlLocales = ['ar', 'he', 'fa', 'ur', 'ps', 'sd', 'ku', 'dv'];
            const currentLocale = this.host.locale.toLowerCase().substring(0, 2);
            this.isRTL = rtlLocales.includes(currentLocale);
        }
        else {
            // Fallback: check document direction
            this.isRTL = document.documentElement.dir === 'rtl' ||
                document.body.dir === 'rtl';
        }
    }
    isRightToLeft() {
        return this.isRTL;
    }
    applyRTLToContainer(container) {
        if (this.isRTL) {
            container.setAttribute('dir', 'rtl');
            container.classList.add('rtl-layout');
        }
        else {
            container.setAttribute('dir', 'ltr');
            container.classList.remove('rtl-layout');
        }
    }
    applyRTLToTable(table) {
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
    flipDirection(domain) {
        return this.isRTL ? [...domain].reverse() : domain;
    }
    adjustChartForRTL(svg) {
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
    getRTLAwareTextAnchor() {
        return this.isRTL ? 'end' : 'start';
    }
    getRTLAwareAlignment() {
        return this.isRTL ? 'right' : 'left';
    }
}
exports.RTLSupport = RTLSupport;
//# sourceMappingURL=rtl-support.js.map