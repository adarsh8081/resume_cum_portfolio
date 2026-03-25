import { create } from 'zustand';
import defaultProfile from '../data/defaultProfile';

const STORAGE_KEY = 'adarsh_profile_data';

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function deepMerge(base, override) {
  if (Array.isArray(base)) {
    return Array.isArray(override) ? override : base;
  }

  if (base && typeof base === 'object') {
    const output = { ...base };
    const source = override && typeof override === 'object' ? override : {};

    Object.keys(source).forEach((key) => {
      output[key] = key in base ? deepMerge(base[key], source[key]) : source[key];
    });

    return output;
  }

  return override ?? base;
}

function saveProfile(profile) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch (error) {
    console.warn('Unable to save profile data', error);
  }
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return deepClone(defaultProfile);

    const parsed = JSON.parse(raw);
    return deepMerge(deepClone(defaultProfile), parsed);
  } catch (error) {
    console.warn('Unable to load profile data', error);
    return deepClone(defaultProfile);
  }
}

function setAtPath(target, path, value) {
  const keys = Array.isArray(path) ? path : path.split('.');
  const root = Array.isArray(target) ? [...target] : { ...target };
  let cursor = root;

  keys.forEach((key, index) => {
    const isLast = index === keys.length - 1;

    if (isLast) {
      cursor[key] = value;
      return;
    }

    const nextValue = cursor[key];
    cursor[key] = Array.isArray(nextValue) ? [...nextValue] : { ...nextValue };
    cursor = cursor[key];
  });

  return root;
}

function moveItem(items, fromIndex, toIndex) {
  const next = [...items];
  const [item] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, item);
  return next;
}

const useProfileStore = create((set) => ({
  profile: loadFromStorage(),

  updateProfile: (updater) => {
    set((state) => {
      const profile = typeof updater === 'function' ? updater(state.profile) : updater;
      const merged = deepMerge(deepClone(defaultProfile), profile);
      saveProfile(merged);
      return { profile: merged };
    });
  },

  updateSection: (section, data) => {
    set((state) => {
      const updated = { ...state.profile, [section]: data };
      saveProfile(updated);
      return { profile: updated };
    });
  },

  updateField: (section, field, value) => {
    set((state) => {
      const updated = {
        ...state.profile,
        [section]: { ...state.profile[section], [field]: value },
      };
      saveProfile(updated);
      return { profile: updated };
    });
  },

  updatePath: (path, value) => {
    set((state) => {
      const updated = setAtPath(state.profile, path, value);
      saveProfile(updated);
      return { profile: updated };
    });
  },

  addArrayItem: (section, item) => {
    set((state) => {
      const current = Array.isArray(state.profile[section]) ? state.profile[section] : [];
      const updated = {
        ...state.profile,
        [section]: [...current, item],
      };
      saveProfile(updated);
      return { profile: updated };
    });
  },

  updateArrayItem: (section, itemId, patch) => {
    set((state) => {
      const current = Array.isArray(state.profile[section]) ? state.profile[section] : [];
      const updated = {
        ...state.profile,
        [section]: current.map((item) => (item.id === itemId ? { ...item, ...patch } : item)),
      };
      saveProfile(updated);
      return { profile: updated };
    });
  },

  deleteArrayItem: (section, itemId) => {
    set((state) => {
      const current = Array.isArray(state.profile[section]) ? state.profile[section] : [];
      const updated = {
        ...state.profile,
        [section]: current.filter((item) => item.id !== itemId),
      };
      saveProfile(updated);
      return { profile: updated };
    });
  },

  moveArrayItem: (section, itemId, direction) => {
    set((state) => {
      const current = Array.isArray(state.profile[section]) ? state.profile[section] : [];
      const fromIndex = current.findIndex((item) => item.id === itemId);
      if (fromIndex === -1) return state;

      const toIndex = direction === 'up' ? fromIndex - 1 : fromIndex + 1;
      if (toIndex < 0 || toIndex >= current.length) return state;

      const updated = {
        ...state.profile,
        [section]: moveItem(current, fromIndex, toIndex),
      };
      saveProfile(updated);
      return { profile: updated };
    });
  },

  replaceProfile: (nextProfile) => {
    set(() => {
      const merged = deepMerge(deepClone(defaultProfile), nextProfile);
      saveProfile(merged);
      return { profile: merged };
    });
  },

  resetToDefault: () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.warn('Unable to clear stored profile data', error);
    }

    set({ profile: deepClone(defaultProfile) });
  },
}));

export default useProfileStore;
