// Goals-internal localStorage wrapper — copied from src/services/StorageService.js
// Use this instead of the global StorageService so Goals/ has no external service dep.

export const getLocalStorageItem = (name: string): string | null => localStorage.getItem(name);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const setLocalStorageItem = (name: string, value: any): void => {
	localStorage.setItem(name, value);
};

export const removeLocalStorageItem = (name: string): void => {
	localStorage.removeItem(name);
};

export const clearLocalStorage = (): void => {
	localStorage.clear();
};
