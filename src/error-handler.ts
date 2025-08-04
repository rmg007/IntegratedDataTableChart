/**
 * Enhanced error handling with translucent overlay
 */

export class ErrorHandler {
    private container: HTMLElement;
    private errorOverlay: HTMLDivElement | null = null;

    constructor(container: HTMLElement) {
        this.container = container;
    }

    public showError(message: string, details?: string): void {
        this.clearError();

        // Create translucent overlay
        this.errorOverlay = document.createElement('div');
        this.errorOverlay.className = 'error-overlay';
        this.errorOverlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(255, 255, 255, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            backdrop-filter: blur(2px);
        `;

        // Create error message container
        const errorContainer = document.createElement('div');
        errorContainer.className = 'error-message-container';
        errorContainer.style.cssText = `
            background-color: #fff;
            border: 2px solid #d13438;
            border-radius: 8px;
            padding: 20px;
            max-width: 400px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
            text-align: center;
            font-family: 'Segoe UI', Arial, sans-serif;
        `;

        // Error icon
        const errorIcon = document.createElement('div');
        errorIcon.textContent = '⚠️';
        errorIcon.style.cssText = `
            font-size: 32px;
            margin-bottom: 12px;
        `;

        // Error title
        const errorTitle = document.createElement('h3');
        errorTitle.textContent = 'Visual Error';
        errorTitle.style.cssText = `
            color: #d13438;
            margin: 0 0 12px 0;
            font-size: 18px;
            font-weight: 600;
        `;

        // Error message
        const errorMessage = document.createElement('p');
        errorMessage.textContent = message;
        errorMessage.style.cssText = `
            color: #333;
            margin: 0 0 12px 0;
            font-size: 14px;
            line-height: 1.4;
        `;

        // Error details (if provided)
        if (details) {
            const errorDetails = document.createElement('details');
            errorDetails.style.cssText = `
                margin-top: 12px;
                text-align: left;
            `;

            const summary = document.createElement('summary');
            summary.textContent = 'Technical Details';
            summary.style.cssText = `
                cursor: pointer;
                font-weight: 600;
                color: #666;
                font-size: 12px;
            `;

            const detailsText = document.createElement('pre');
            detailsText.textContent = details;
            detailsText.style.cssText = `
                background-color: #f5f5f5;
                padding: 8px;
                border-radius: 4px;
                font-size: 11px;
                color: #666;
                overflow-x: auto;
                white-space: pre-wrap;
                margin-top: 8px;
            `;

            errorDetails.appendChild(summary);
            errorDetails.appendChild(detailsText);
            errorContainer.appendChild(errorDetails);
        }

        // Retry button (optional)
        const retryButton = document.createElement('button');
        retryButton.textContent = 'Try Again';
        retryButton.style.cssText = `
            background-color: #0078d4;
            color: white;
            border: none;
            padding: 8px 16px;
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
            margin-top: 16px;
        `;

        retryButton.addEventListener('click', () => {
            this.clearError();
            // Trigger a refresh or retry mechanism
            window.location.reload();
        });

        // Assemble error container
        errorContainer.appendChild(errorIcon);
        errorContainer.appendChild(errorTitle);
        errorContainer.appendChild(errorMessage);
        errorContainer.appendChild(retryButton);

        this.errorOverlay.appendChild(errorContainer);
        
        // Position relative to container
        this.container.style.position = 'relative';
        this.container.appendChild(this.errorOverlay);

        // Add accessibility attributes
        this.errorOverlay.setAttribute('role', 'alert');
        this.errorOverlay.setAttribute('aria-live', 'assertive');
        errorMessage.setAttribute('aria-describedby', 'error-description');
    }

    public clearError(): void {
        if (this.errorOverlay) {
            this.errorOverlay.remove();
            this.errorOverlay = null;
        }
    }

    public hasError(): boolean {
        return this.errorOverlay !== null;
    }

    public static handleGlobalError(error: Error, visual: any): void {
        console.error('IntegratedDataTableChart Error:', error);
        
        if (visual && typeof visual.showError === 'function') {
            visual.showError(
                'An unexpected error occurred while rendering the visual.',
                error.stack || error.message
            );
        }
    }
}