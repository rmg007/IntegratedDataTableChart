"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RTLSupport = void 0;
class RTLSupport {
    constructor(host) {
        this.host = host;
    }
    applyRTLToContainer(container) {
        // Apply RTL layout if needed
        const isRTL = this.host.locale && this.host.locale.indexOf('ar') === 0;
        if (isRTL) {
            container.style.direction = 'rtl';
        }
    }
}
exports.RTLSupport = RTLSupport;
//# sourceMappingURL=rtl-support.js.map