
import type { FirestorePermissionError } from './errors';

type ErrorListener = (error: FirestorePermissionError) => void;

class ErrorEventEmitter {
    private listeners: Record<string, ErrorListener[]> = {};

    on(event: 'permission-error', listener: ErrorListener): this {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        this.listeners[event].push(listener);
        return this;
    }

    emit(event: 'permission-error', error: FirestorePermissionError): boolean {
        if (!this.listeners[event]) {
            return false;
        }
        this.listeners[event].forEach(listener => listener(error));
        return true;
    }

    removeListener(event: 'permission-error', listener: ErrorListener): this {
        if (this.listeners[event]) {
            this.listeners[event] = this.listeners[event].filter(l => l !== listener);
        }
        return this;
    }
}

export const errorEmitter = new ErrorEventEmitter();
