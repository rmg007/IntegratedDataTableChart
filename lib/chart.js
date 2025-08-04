"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Chart = void 0;
class Chart {
    constructor(container) {
        this.container = container;
    }
    update(options) {
        // Minimal chart implementation
    }
    getChartWidth() {
        return this.container.clientWidth;
    }
    getMargins() {
        return { left: 40, right: 20, top: 20, bottom: 40 };
    }
    getSeriesCount() {
        return 2;
    }
    clear() {
        while (this.container.firstChild) {
            this.container.removeChild(this.container.firstChild);
        }
    }
    destroy() {
        this.clear();
    }
}
exports.Chart = Chart;
//# sourceMappingURL=chart.js.map