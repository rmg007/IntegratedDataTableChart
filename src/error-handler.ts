export class ErrorHandler {
    constructor(private container: HTMLElement) {}
    
    showError(message: string, details?: string): void {
        const errorDiv = document.createElement('div');
        errorDiv.style.color = 'red';
        errorDiv.style.padding = '10px';
        errorDiv.textContent = message;
        this.container.appendChild(errorDiv);
    }
    
    clearError(): void {
        const errors = this.container.querySelectorAll('[style*="color: red"]');
        errors.forEach(error => error.remove());
    }
}