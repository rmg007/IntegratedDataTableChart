export class Chart {
    constructor(private container: HTMLElement) {}
    
    update(options: any): void {
        // Minimal chart implementation
    }
    
    getChartWidth(): number {
        return this.container.clientWidth;
    }
    
    getMargins(): { left: number; right: number; top: number; bottom: number } {
        return { left: 40, right: 20, top: 20, bottom: 40 };
    }
    
    getSeriesCount(): number {
        return 2;
    }
    
    clear(): void {
        while (this.container.firstChild) {
            this.container.removeChild(this.container.firstChild);
        }
    }
    
    destroy(): void {
        this.clear();
    }
}