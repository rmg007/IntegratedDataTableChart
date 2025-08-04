"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorHandler = void 0;
class ErrorHandler {
    constructor(container) {
        this.errorOverlay = null;
        this.retryButton = null;
        this.onRetryCallback = null;
        this.container = container;
    }
    showError(message, details, showRetry = false) {
        this.clearError();
        this.errorOverlay = document.createElement('div');
        this.errorOverlay.className = 'idtc-error-overlay';
        this.errorOverlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(255, 255, 255, 0.95);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            padding: 20px;
            box-sizing: border-box;
        `;
        const errorIcon = document.createElement('div');
        errorIcon.innerHTML = '⚠️';
        errorIcon.style.cssText = `
            font-size: 24px;
            margin-bottom: 10px;
        `;
        const errorTitle = document.createElement('h3');
        errorTitle.textContent = 'Visual Error';
        errorTitle.style.cssText = `
            color: #d73527;
            margin: 0 0 10px 0;
            font-size: 16px;
            text-align: center;
        `;
        const errorMessage = document.createElement('p');
        errorMessage.textContent = message;
        errorMessage.style.cssText = `
            color: #333;
            margin: 0 0 10px 0;
            font-size: 14px;
            text-align: center;
            max-width: 300px;
        `;
        this.errorOverlay.appendChild(errorIcon);
        this.errorOverlay.appendChild(errorTitle);
        this.errorOverlay.appendChild(errorMessage);
        if (details) {
            const errorDetails = document.createElement('details');
            errorDetails.style.cssText = `
                margin-top: 10px;
                max-width: 400px;
                font-size: 12px;
                color: #666;
            `;
            const summary = document.createElement('summary');
            summary.textContent = 'Technical Details';
            summary.style.cssText = `
                cursor: pointer;
                margin-bottom: 5px;
                font-weight: bold;
            `;
            const detailsText = document.createElement('pre');
            detailsText.textContent = details;
            detailsText.style.cssText = `
                white-space: pre-wrap;
                background: #f5f5f5;
                padding: 10px;
                border-radius: 4px;
                overflow: auto;
                max-height: 100px;
            `;
            errorDetails.appendChild(summary);
            errorDetails.appendChild(detailsText);
            this.errorOverlay.appendChild(errorDetails);
        }
        if (showRetry) {
            this.retryButton = document.createElement('button');
            this.retryButton.textContent = 'Retry';
            this.retryButton.style.cssText = `
                margin-top: 15px;
                padding: 8px 16px;
                background: #0078d4;
                color: white;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 14px;
            `;
            this.retryButton.addEventListener('click', () => {
                if (this.onRetryCallback) {
                    this.onRetryCallback();
                }
                this.clearError();
            });
            this.errorOverlay.appendChild(this.retryButton);
        }
        this.container.style.position = 'relative';
        this.container.appendChild(this.errorOverlay);
    }
    showDataError() {
        this.showError('No data available to display', 'Please ensure your data has the required fields:\n- Category (for chart axis)\n- Values (for chart data)', false);
    }
    showProcessingError(error) {
        this.showError('Unable to process data', `Error: ${error.message}\nStack: ${error.stack}`, true);
    }
    showRenderError(componentName, error) {
        this.showError(`Failed to render ${componentName}`, `Component: ${componentName}\nError: ${error.message}\nStack: ${error.stack}`, true);
    }
    clearError() {
        if (this.errorOverlay && this.errorOverlay.parentNode) {
            this.errorOverlay.parentNode.removeChild(this.errorOverlay);
        }
        this.errorOverlay = null;
        this.retryButton = null;
        this.onRetryCallback = null;
    }
    setRetryCallback(callback) {
        this.onRetryCallback = callback;
    }
    hasError() {
        return this.errorOverlay !== null;
    }
    static logError(context, error) {
        console.error(`[IntegratedDataTableChart] ${context}:`, {
            message: error.message,
            stack: error.stack,
            timestamp: new Date().toISOString()
        });
    }
}
exports.ErrorHandler = ErrorHandler;
//# sourceMappingURL=error-handler.js.map