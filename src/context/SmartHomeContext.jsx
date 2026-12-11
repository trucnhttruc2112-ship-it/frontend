import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { INITIAL_DEVICES } from '../data/devices';
import { AUTOMATION_SCENES, applySceneToDevices } from '../data/scenes';
import { computeHomeMetrics } from '../utils/energyCalculator';
import { useToast } from './ToastContext';

const STORAGE_KEY = 'smart_living_state_v1';

const DEFAULT_PERSISTED_STATE = {
  devices: INITIAL_DEVICES,
  activeScene: null,
  exteriorTimeMode: 'night',
  ecoModeEnabled: false,
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED_STATE;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.devices) || parsed.devices.length === 0) {
      return DEFAULT_PERSISTED_STATE;
    }
    // Merge with INITIAL_DEVICES in case schema adds defaults
    const savedById = Object.fromEntries(parsed.devices.map((d) => [d.id, d]));
    const mergedDevices = INITIAL_DEVICES.map((def) =>
      savedById[def.id] ? { ...def, ...savedById[def.id] } : def
    );
    return {
      devices: mergedDevices,
      activeScene: parsed.activeScene ?? null,
      exteriorTimeMode: parsed.exteriorTimeMode === 'day' ? 'day' : 'night',
      ecoModeEnabled: Boolean(parsed.ecoModeEnabled),
    };
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

const SmartHomeContext = createContext(null);

export function SmartHomeProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const stateRef = useRef(state);
  stateRef.current = state;
  const { addToast } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  const toggleDevice = useCallback(
    (deviceId) => {
      const targetDevice = stateRef.current.devices.find((d) => d.id === deviceId);
      if (!targetDevice) return;
      const nextOn = !targetDevice.isOn;

      setState((prev) => ({
        ...prev,
        activeScene: null,
        devices: prev.devices.map((d) => {
          if (d.id !== deviceId) return d;
          const updated = { ...d, isOn: nextOn };
          if (d.type === 'light') {
            updated.brightness = nextOn ? (d.brightness > 0 ? d.brightness : 70) : 0;
          }
          if (d.type === 'curtain') {
            updated.openPercent = nextOn ? (d.openPercent > 0 ? d.openPercent : 80) : 0;
          }
          if (d.type === 'lock') {
            updated.locked = nextOn;
          }
          return updated;
        }),
      }));

      addToast({
        title: `${targetDevice.name}: ${nextOn ? 'Đã bật' : 'Đã tắt'}`,
        description: 'Trạng thái đã được đồng bộ trên toàn hệ thống.',
        variant: nextOn ? 'success' : 'info',
      });
    },
    [addToast]
  );

  const updateDevice = useCallback((deviceId, patch, toastTitle = null) => {
    setState((prev) => ({
      ...prev,
      activeScene: null,
      devices: prev.devices.map((d) => {
        if (d.id !== deviceId) return d;
        const next = { ...d, ...patch };
        if (d.type === 'light' && typeof patch.brightness === 'number') {
          next.isOn = patch.brightness > 0;
        }
        if (d.type === 'lock' && typeof patch.locked === 'boolean') {
          next.isOn = patch.locked;
        }
        return next;
      }),
    }));

    if (toastTitle) {
      addToast({ title: toastTitle, variant: 'info' });
    }
  }, [addToast]);

  const applyScene = useCallback(
    (sceneId) => {
      const scene = AUTOMATION_SCENES.find((s) => s.id === sceneId);
      if (!scene) return;

      setState((prev) => ({
        ...prev,
        activeScene: sceneId,
        ecoModeEnabled: sceneId === 'eco',
        exteriorTimeMode: sceneId === 'morning' ? 'day' : sceneId === 'sleep' || sceneId === 'movie' ? 'night' : prev.exteriorTimeMode,
        devices: applySceneToDevices(prev.devices, sceneId),
      }));

      addToast({
        title: `Đã kích hoạt ${scene.name}`,
        description: scene.description,
        variant: 'success',
      });
    },
    [addToast]
  );

  const toggleAllLights = useCallback(
    (turnOn) => {
      setState((prev) => ({
        ...prev,
        activeScene: null,
        devices: prev.devices.map((d) => {
          if (d.type !== 'light') return d;
          return {
            ...d,
            isOn: turnOn,
            brightness: turnOn ? (d.brightness > 0 ? d.brightness : 75) : 0,
          };
        }),
      }));
      addToast({
        title: turnOn ? 'Đã bật toàn bộ hệ thống đèn' : 'Đã tắt toàn bộ hệ thống đèn',
        variant: turnOn ? 'success' : 'info',
      });
    },
    [addToast]
  );

  const toggleAllLocks = useCallback(
    (lockAll) => {
      setState((prev) => ({
        ...prev,
        activeScene: null,
        devices: prev.devices.map((d) => {
          if (d.type !== 'lock') return d;
          return { ...d, isOn: lockAll, locked: lockAll };
        }),
      }));
      addToast({
        title: lockAll ? 'Đã khóa toàn bộ cửa & cổng' : 'Đã mở khóa cửa & cổng',
        variant: lockAll ? 'success' : 'warning',
      });
    },
    [addToast]
  );

  const toggleIrrigation = useCallback(() => {
    const irrigation = stateRef.current.devices.find((d) => d.id === 'gd-irrigation');
    const nextState = !irrigation?.isOn;
    setState((prev) => ({
      ...prev,
      devices: prev.devices.map((d) =>
        d.id === 'gd-irrigation' ? { ...d, isOn: nextState } : d
      ),
    }));
    addToast({
      title: nextState ? 'Đã bật hệ thống tưới sân vườn' : 'Đã tắt hệ thống tưới sân vườn',
      variant: nextState ? 'success' : 'info',
    });
  }, [addToast]);

  const setExteriorTimeMode = useCallback((mode) => {
    setState((prev) => ({
      ...prev,
      exteriorTimeMode: mode === 'day' ? 'day' : 'night',
    }));
  }, []);

  const resetDefaults = useCallback(() => {
    setState(DEFAULT_PERSISTED_STATE);
    addToast({
      title: 'Đã khôi phục trạng thái mặc định',
      description: 'Toàn bộ thiết bị đã trở về cấu hình ban đầu.',
      variant: 'info',
    });
  }, [addToast]);

  const metrics = useMemo(
    () => computeHomeMetrics(state.devices, state.ecoModeEnabled),
    [state.devices, state.ecoModeEnabled]
  );

  const value = useMemo(
    () => ({
      devices: state.devices,
      activeScene: state.activeScene,
      exteriorTimeMode: state.exteriorTimeMode,
      ecoModeEnabled: state.ecoModeEnabled,
      metrics,
      toggleDevice,
      updateDevice,
      applyScene,
      toggleAllLights,
      toggleAllLocks,
      toggleIrrigation,
      setExteriorTimeMode,
      resetDefaults,
    }),
    [
      state,
      metrics,
      toggleDevice,
      updateDevice,
      applyScene,
      toggleAllLights,
      toggleAllLocks,
      toggleIrrigation,
      setExteriorTimeMode,
      resetDefaults,
    ]
  );

  return <SmartHomeContext.Provider value={value}>{children}</SmartHomeContext.Provider>;
}

export function useSmartHome() {
  const ctx = useContext(SmartHomeContext);
  if (!ctx) {
    throw new Error('useSmartHome must be used within a SmartHomeProvider');
  }
  return ctx;
}
