/**
 * Enhanced error handling with translucent overlay
 */
export declare class ErrorHandler {
    private container;
    private errorOverlay;
    constructor(container: HTMLElement);
    showError(message: string, details?: string): void;
    clearError(): void;
    hasError(): boolean;
    static handleGlobalError(error: Error, visual: any): void;
}
