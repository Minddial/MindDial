import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createState, restoreState, updateState } from "./model.mjs";
const KEY = "@minddial/preview/v1";
const Context = createContext(null);
export function MindDialProvider({ children }) {
  const [state, setState] = useState(createState);
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState("");
  const current = useRef(state);
  const queue = useRef(Promise.resolve());
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        const value = raw ? restoreState(JSON.parse(raw)) : createState();
        if (active) {
          current.current = value;
          setState(value);
        }
      } catch (e) {
        if (active) setLoadError(e.message || "기록을 불러오지 못했어요.");
      } finally {
        if (active) setReady(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);
  // Persist before publishing success. Serial writes prevent double-tap reward races.
  const act = (action) => {
    const operation = queue.current.then(async () => {
      if (!ready || loadError)
        throw new Error(loadError || "기록을 불러오는 중이에요.");
      const next = updateState(current.current, action);
      if (next !== current.current)
        await AsyncStorage.setItem(KEY, JSON.stringify(next));
      current.current = next;
      setState(next);
      return next;
    });
    queue.current = operation.catch(() => {});
    return operation;
  };
  return (
    <Context.Provider value={{ state, ready, loadError, act }}>
      {children}
    </Context.Provider>
  );
}
export const useMindDial = () => useContext(Context);
