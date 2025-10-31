import { makeAutoObservable } from "mobx";

export type ThemeMode = "light" | "dark";

class ThemeStore {
  mode: ThemeMode = "light";
  private readonly STORAGE_KEY = "themeMode";
  private _initialized = false;

  constructor() {
    makeAutoObservable(this);
  }

  // Initialize only on client side to prevent hydration mismatch
  initialize() {
    if (typeof window !== "undefined" && !this._initialized) {
      const savedMode = localStorage.getItem(this.STORAGE_KEY) as ThemeMode;
      if (savedMode === "light" || savedMode === "dark") {
        this.mode = savedMode;
      }
      this._initialized = true;
    }
  }

  toggleMode() {
    this.mode = this.mode === "light" ? "dark" : "light";
    if (typeof window !== "undefined") {
      localStorage.setItem(this.STORAGE_KEY, this.mode);
    }
  }

  setMode(mode: ThemeMode) {
    this.mode = mode;
    if (typeof window !== "undefined") {
      localStorage.setItem(this.STORAGE_KEY, this.mode);
    }
  }
}

export const themeStore = new ThemeStore();

