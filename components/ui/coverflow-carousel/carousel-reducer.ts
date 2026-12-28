export type CarouselState = {
  active: number;
  isHovered: boolean;
  hasFocus: boolean;
  isHidden: boolean;
  isUserPaused: boolean;
  isDragging: boolean;
  dragOffset: number;
  forcedTheme: "light" | "dark" | null;
  interactionPause: boolean;
};

type CarouselAction =
  | { type: "SET_ACTIVE"; payload: number; total: number }
  | {
      type: "SET_PAUSED";
      reason: "isHovered" | "hasFocus" | "isHidden";
      payload: boolean;
    }
  | { type: "TOGGLE_USER_PAUSED" }
  | { type: "SET_DRAGGING"; payload: boolean }
  | { type: "SET_DRAG_OFFSET"; payload: number }
  | { type: "SET_FORCED_THEME"; payload: "light" | "dark" | null }
  | { type: "SET_INTERACTION_PAUSE"; payload: boolean }
  | { type: "NEXT_SLIDE"; total: number }
  | { type: "PREV_SLIDE"; total: number }
  | { type: "SNAP_SLIDE"; delta: number; total: number };

export function shouldAutoAdvance(
  state: CarouselState,
  total: number,
  reducedMotion: boolean,
) {
  return (
    total > 1 &&
    !reducedMotion &&
    !state.isUserPaused &&
    !state.isHovered &&
    !state.hasFocus &&
    !state.isHidden &&
    !state.isDragging &&
    !state.interactionPause
  );
}

export function wrapIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

export function carouselReducer(
  state: CarouselState,
  action: CarouselAction,
): CarouselState {
  switch (action.type) {
    case "SET_ACTIVE":
      return {
        ...state,
        active: wrapIndex(action.payload, action.total),
        dragOffset: 0,
      };
    case "SET_PAUSED":
      return { ...state, [action.reason]: action.payload };
    case "TOGGLE_USER_PAUSED":
      return { ...state, isUserPaused: !state.isUserPaused };
    case "SET_DRAGGING":
      return { ...state, isDragging: action.payload };
    case "SET_DRAG_OFFSET":
      return { ...state, dragOffset: action.payload };
    case "SET_FORCED_THEME":
      return { ...state, forcedTheme: action.payload };
    case "SET_INTERACTION_PAUSE":
      return { ...state, interactionPause: action.payload };
    case "NEXT_SLIDE":
      return {
        ...state,
        active: wrapIndex(state.active + 1, action.total),
        dragOffset: 0,
      };
    case "PREV_SLIDE":
      return {
        ...state,
        active: wrapIndex(state.active - 1, action.total),
        dragOffset: 0,
      };
    case "SNAP_SLIDE":
      return {
        ...state,
        active: wrapIndex(state.active + action.delta, action.total),
        isDragging: false,
        dragOffset: 0,
      };
    default:
      return state;
  }
}
