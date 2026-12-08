import { useSyncExternalStore } from 'react';

const empty = () => '';
const subscribeToMount = () => () => {};

export function useClientReady() {
  return useSyncExternalStore(subscribeToMount, () => true, () => false);
}

function subscribeToLocation(update) {
  window.addEventListener('hashchange', update);
  window.addEventListener('popstate', update);
  return () => {
    window.removeEventListener('hashchange', update);
    window.removeEventListener('popstate', update);
  };
}

export function useLocationSearch() {
  return useSyncExternalStore(subscribeToLocation, () => location.search, empty);
}

export function useLocationHash() {
  return useSyncExternalStore(subscribeToLocation, () => location.hash, empty);
}

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

function subscribeToMotion(update) {
  const media = matchMedia(reducedMotionQuery);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribeToMotion, () => matchMedia(reducedMotionQuery).matches, () => true);
}
