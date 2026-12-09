import { GalleryItem } from "@/types/project";

export const MIN_SCALE = 1; // hard floor — never zoom below 100%
export const MAX_SCALE = 3; // hard ceiling — max zoom 300%
export const SCALE_STEP = 0.5;
// Strip animation duration in ms — must match CSS transition below
export const STRIP_ANIM_MS = 320;
export const SLOT_STYLE = { width: "calc(100% / 3)" } as const;

export const emptySubscribe = () => () => {};

export function getGalleryItemKey(item: GalleryItem, index: number): string {
  if (typeof item === "string") return item;
  return `${item.light}-${item.dark}-${index}`;
}

export interface LightboxState {
  activeIdx: number;
  scale: number;
  position: { x: number; y: number };
  isInteracting: boolean;
  stripOffset: number;
  isStripAnimating: boolean;
  dismissY: number;
  dismissProgress: number;
}

export type LightboxAction =
  | { type: "RESET_ZOOM" }
  | { type: "SET_SCALE"; scale: number }
  | { type: "SET_ZOOM"; scale: number; position: { x: number; y: number } }
  | { type: "SET_POSITION"; position: { x: number; y: number } }
  | { type: "SET_INTERACTING"; isInteracting: boolean }
  | { type: "NAVIGATE_START"; stripOffset: number }
  | { type: "NAVIGATE_END"; newIdx: number }
  | { type: "SNAP_STRIP_START" }
  | { type: "SNAP_STRIP_END" }
  | { type: "SET_STRIP_OFFSET"; offset: number }
  | { type: "SET_DISMISS"; dismissY: number; dismissProgress: number }
  | { type: "RESET_DISMISS" };

export function createInitialLightboxState(initialIdx: number): LightboxState {
  return {
    activeIdx: initialIdx,
    scale: 1,
    position: { x: 0, y: 0 },
    isInteracting: false,
    stripOffset: 0,
    isStripAnimating: false,
    dismissY: 0,
    dismissProgress: 0,
  };
}

export function lightboxReducer(
  state: LightboxState,
  action: LightboxAction,
): LightboxState {
  switch (action.type) {
    case "RESET_ZOOM":
      return { ...state, scale: 1, position: { x: 0, y: 0 } };
    case "SET_SCALE":
      return { ...state, scale: action.scale };
    case "SET_ZOOM":
      return { ...state, scale: action.scale, position: action.position };
    case "SET_POSITION":
      return { ...state, position: action.position };
    case "SET_INTERACTING":
      return { ...state, isInteracting: action.isInteracting };
    case "NAVIGATE_START":
      return {
        ...state,
        isStripAnimating: true,
        stripOffset: action.stripOffset,
      };
    case "NAVIGATE_END":
      return {
        ...state,
        isStripAnimating: false,
        stripOffset: 0,
        activeIdx: action.newIdx,
        scale: 1,
        position: { x: 0, y: 0 },
      };
    case "SNAP_STRIP_START":
      return { ...state, isStripAnimating: true, stripOffset: 0 };
    case "SNAP_STRIP_END":
      return { ...state, isStripAnimating: false };
    case "SET_STRIP_OFFSET":
      return { ...state, stripOffset: action.offset };
    case "SET_DISMISS":
      return {
        ...state,
        dismissY: action.dismissY,
        dismissProgress: action.dismissProgress,
      };
    case "RESET_DISMISS":
      return { ...state, dismissY: 0, dismissProgress: 0 };
    default:
      return state;
  }
}
