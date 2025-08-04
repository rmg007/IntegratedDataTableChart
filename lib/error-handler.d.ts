export declare class ErrorHandler {
    private container;
    private errorOverlay;
    private retryButton;
    private onRetryCallback;
    constructor(container: HTMLElement);
    showError(message: string, details?: string, showRetry?: boolean): void;
    showDataError(): void;
    showProcessingError(error: Error): void;
    showRenderError(componentName: string, error: Error): void;
    clearError(): void;
    setRetryCallback(callback: () => void): void;
    hasError(): boolean;
    static logError(context: string, error: Error): void;
}
