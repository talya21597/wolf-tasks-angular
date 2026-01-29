import { signal, computed } from '@angular/core';
import { User } from '../models/user.model';

// מצב גלובלי של האפליקציה
interface AppState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  currentTeamId: number | null;
  currentProjectId: number | null;
}

// State ראשוני
const initialState: AppState = {
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  currentTeamId: null,
  currentProjectId: null,
};

// Signals גלובליים
export const appState = signal<AppState>(initialState);

// Computed Signals - ערכים מחושבים
export const currentUser = computed(() => appState().user);
export const isAuthenticated = computed(() => appState().isAuthenticated);
export const authToken = computed(() => appState().token);
export const currentTeamId = computed(() => appState().currentTeamId);
export const currentProjectId = computed(() => appState().currentProjectId);

// Actions - פעולות לעדכון ה-State
export const setUser = (user: User | null) => {
  appState.update(state => ({
    ...state,
    user,
    isAuthenticated: !!user
  }));
};

export const setToken = (token: string | null) => {
  if (token) {
    localStorage.setItem('token', token);
  } else {
    localStorage.removeItem('token');
  }
  
  appState.update(state => ({
    ...state,
    token,
    isAuthenticated: !!token
  }));
};

export const setCurrentTeam = (teamId: number | null) => {
  appState.update(state => ({
    ...state,
    currentTeamId: teamId
  }));
};

export const setCurrentProject = (projectId: number | null) => {
  appState.update(state => ({
    ...state,
    currentProjectId: projectId
  }));
};

export const logout = () => {
  localStorage.removeItem('token');
  appState.set({
    user: null,
    token: null,
    isAuthenticated: false,
    currentTeamId: null,
    currentProjectId: null
  });
};

// התחברות - שמירת משתמש וטוקן
export const login = (user: User, token: string) => {
  setToken(token);
  setUser(user);
};
