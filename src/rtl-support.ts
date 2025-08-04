import powerbi from "powerbi-visuals-api";
import IVisualHost = powerbi.extensibility.visual.IVisualHost;

export class RTLSupport {
    private host: IVisualHost;
    private isRTL: boolean = false;

    constructor(host: IVisualHost) {
        this.host = host;
        this.detectRTL();
    }

    private detectRTL(): void {
        // Try to detect RTL from host locale
        try {
            const locale = this.host.locale;
            if (locale) {
                // Common RTL languages
                const rtlLanguages = ['ar', 'he', 'fa', 'ur', 'yi'];
                const languageCode = locale.split('-')[0].toLowerCase();
                this.isRTL = rtlLanguages.includes(languageCode);
            }
        } catch (error) {
            // Fallback to document direction
            this.isRTL = document.dir === 'rtl' || 
                        document.documentElement.dir === 'rtl' ||
                        getComputedStyle(document.body).direction === 'rtl';
        }
    }

    public getDirection(): string {
        return this.isRTL ? 'rtl' : 'ltr';
    }

    public isRTLMode(): boolean {
        return this.isRTL;
    }

    public applyRTLToContainer(container: HTMLElement): void {
        if (this.isRTL) {
            container.style.direction = 'rtl';
            container.setAttribute('dir', 'rtl');
        } else {
            container.style.direction = 'ltr';
            container.setAttribute('dir', 'ltr');
        }
    }

    public getTextAlign(): string {
        return this.isRTL ? 'right' : 'left';
    }

    public getFlexDirection(): string {
        return this.isRTL ? 'row-reverse' : 'row';
    }

    public getMarginStart(): string {
        return this.isRTL ? 'marginRight' : 'marginLeft';
    }

    public getMarginEnd(): string {
        return this.isRTL ? 'marginLeft' : 'marginRight';
    }

    public getPaddingStart(): string {
        return this.isRTL ? 'paddingRight' : 'paddingLeft';
    }

    public getPaddingEnd(): string {
        return this.isRTL ? 'paddingLeft' : 'paddingRight';
    }

    public adjustD3TextAnchor(defaultAnchor: string): string {
        if (!this.isRTL) return defaultAnchor;
        
        switch (defaultAnchor) {
            case 'start':
                return 'end';
            case 'end':
                return 'start';
            default:
                return defaultAnchor;
        }
    }

    public adjustD3Transform(x: number, isText: boolean = false): number {
        if (!this.isRTL || !isText) return x;
        // For RTL text, we might need to adjust positioning
        return x;
    }
}