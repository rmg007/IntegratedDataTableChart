"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RTLSupport = void 0;
class RTLSupport {
    constructor(host) {
        this.isRTL = false;
        this.host = host;
        this.detectRTL();
    }
    detectRTL() {
        // Try to detect RTL from host locale
        try {
            const locale = this.host.locale;
            if (locale) {
                // Common RTL languages
                const rtlLanguages = ['ar', 'he', 'fa', 'ur', 'yi'];
                const languageCode = locale.split('-')[0].toLowerCase();
                this.isRTL = rtlLanguages.includes(languageCode);
            }
        }
        catch (error) {
            // Fallback to document direction
            this.isRTL = document.dir === 'rtl' ||
                document.documentElement.dir === 'rtl' ||
                getComputedStyle(document.body).direction === 'rtl';
        }
    }
    getDirection() {
        return this.isRTL ? 'rtl' : 'ltr';
    }
    isRTLMode() {
        return this.isRTL;
    }
    applyRTLToContainer(container) {
        if (this.isRTL) {
            container.style.direction = 'rtl';
            container.setAttribute('dir', 'rtl');
        }
        else {
            container.style.direction = 'ltr';
            container.setAttribute('dir', 'ltr');
        }
    }
    getTextAlign() {
        return this.isRTL ? 'right' : 'left';
    }
    getFlexDirection() {
        return this.isRTL ? 'row-reverse' : 'row';
    }
    getMarginStart() {
        return this.isRTL ? 'marginRight' : 'marginLeft';
    }
    getMarginEnd() {
        return this.isRTL ? 'marginLeft' : 'marginRight';
    }
    getPaddingStart() {
        return this.isRTL ? 'paddingRight' : 'paddingLeft';
    }
    getPaddingEnd() {
        return this.isRTL ? 'paddingLeft' : 'paddingRight';
    }
    adjustD3TextAnchor(defaultAnchor) {
        if (!this.isRTL)
            return defaultAnchor;
        switch (defaultAnchor) {
            case 'start':
                return 'end';
            case 'end':
                return 'start';
            default:
                return defaultAnchor;
        }
    }
    adjustD3Transform(x, isText = false) {
        if (!this.isRTL || !isText)
            return x;
        // For RTL text, we might need to adjust positioning
        return x;
    }
}
exports.RTLSupport = RTLSupport;
//# sourceMappingURL=rtl-support.js.map