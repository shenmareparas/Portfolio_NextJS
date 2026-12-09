export type CarouselState = {
  active: number;
  isPaused: boolean;
  dragOffset: number;
  mounted: boolean;
  forcedTheme: "light" | "dark" | null;
  interactionPause: boolean;
};

export type CarouselAction =
  | { type: "SET_ACTIVE"; payload: number }
  | { type: "SET_PAUSED"; payload: boolean }
  | { type: "SET_DRAG_OFFSET"; payload: number }
  | { type: "SET_MOUNTED" }
  | { type: "SET_FORCED_THEME"; payload: "light" | "dark" | null }
  | { type: "SET_INTERACTION_PAUSE"; payload: boolean }
  | { type: "NEXT_SLIDE"; total: number }
  | { type: "PREV_SLIDE"; total: number }
  | { type: "SNAP_SLIDE"; total: number };

export function carouselReducer(
  state: CarouselState,
  action: CarouselAction,
): CarouselState {
  switch (action.type) {
    case "SET_ACTIVE":
      return { ...state, active: action.payload };
    case "SET_PAUSED":
      return { ...state, isPaused: action.payload };
    case "SET_DRAG_OFFSET":
      return { ...state, dragOffset: action.payload };
    case "SET_MOUNTED":
      return { ...state, mounted: true };
    case "SET_FORCED_THEME":
      return { ...state, forcedTheme: action.payload };
    case "SET_INTERACTION_PAUSE":
      return { ...state, interactionPause: action.payload };
    case "NEXT_SLIDE":
      return { ...state, active: (state.active + 1) % action.total };
    case "PREV_SLIDE":
      return {
        ...state,
        active: (state.active - 1 + action.total) % action.total,
      };
    case "SNAP_SLIDE": {
      const snapped = Math.round(state.active + state.dragOffset);
      return { ...state, active: snapped, dragOffset: 0 };
    }
    default:
      return state;
  }
}
