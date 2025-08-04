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
        this.container.innerHTML = '';
    }
    destroy() {
        this.clear();
    }
}
exports.DataTable = DataTable;
//# sourceMappingURL=datatable.js.map