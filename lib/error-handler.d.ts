export declare class ErrorHandler {
    private container;
    constructor(container: HTMLElement);
    showError(message: string, details?: string): void;
    clearError(): void;
}
