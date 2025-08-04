"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorHandler = void 0;
class ErrorHandler {
    constructor(container) {
        this.container = container;
    }
    showError(message, details) {
        const errorDiv = document.createElement('div');
        errorDiv.style.color = 'red';
        errorDiv.style.padding = '10px';
        errorDiv.textContent = message;
        this.container.appendChild(errorDiv);
    }
    clearError() {
        const errors = this.container.querySelectorAll('[style*="color: red"]');
        errors.forEach(error => error.remove());
    }
}
exports.ErrorHandler = ErrorHandler;
//# sourceMappingURL=error-handler.js.map