"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataTable = void 0;
class DataTable {
    constructor(container) {
        this.container = container;
    }
    update(options) {
        // Minimal data table implementation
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
exports.DataTable = DataTable;
//# sourceMappingURL=datatable.js.map