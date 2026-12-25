import type { CSSProperties } from "react";
import type * as THREE from "three";

export type LanyardImageFit = "cover" | "contain";
export type LanyardOrientation = "portrait" | "landscape";
export type LanyardFinish = "glossy" | "matte" | "holographic" | "metallic";
export type LanyardAnchor = "left" | "center" | "right";
export type LanyardMetal = "graphite" | "silver" | "gold";

export interface LanyardProps {
  frontImage?: string;
  backImage?: string;
  imageFit?: LanyardImageFit;
  cardColor?: string;
  orientation?: LanyardOrientation;
  finish?: LanyardFinish;
  cornerRadius?: number;
  size?: number;
  anchor?: LanyardAnchor | number;
  strapLength?: number;
  strapImage?: string;
  strapColor?: string;
  strapWidth?: number;
  metal?: LanyardMetal;
  gravity?: number;
  damping?: number;
  elasticity?: number;
  breeze?: number;
  interactive?: boolean;
  intro?: boolean;
  className?: string;
  style?: CSSProperties;
}

export interface LanyardSettings {
  frontImage?: string;
  backImage?: string;
  imageFit: LanyardImageFit;
  cardColor: string;
  orientation: LanyardOrientation;
  finish: LanyardFinish;
  cornerRadius: number;
  size: number;
  anchor: LanyardAnchor | number;
  strapLength: number;
  strapImage?: string;
  strapColor: string;
  strapWidth: number;
  metal: LanyardMetal;
  gravity: number;
  damping: number;
  elasticity: number;
  breeze: number;
  interactive: boolean;
  intro: boolean;
}

export type RgbTuple = [number, number, number];

export interface FinishPreset {
  roughness: number;
  metalness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  foil: number;
  anisotropy: number;
}

export interface MetalPreset {
  color: string;
  roughness: number;
}

export interface CardSlot {
  width: number;
  height: number;
  y: number;
}

export interface CardLayout {
  width: number;
  height: number;
  radius: number;
  slot: CardSlot;
  ringY: number;
  hangY: number;
}

export interface BodyState {
  position: THREE.Vector3;
  previous: THREE.Vector3;
  velocity: THREE.Vector3;
  quaternion: THREE.Quaternion;
  previousQuaternion: THREE.Quaternion;
  angular: THREE.Vector3;
  mass: number;
  inverseInertia: THREE.Vector3;
  hang: THREE.Vector3;
}

export interface GrabState {
  local: THREE.Vector3;
  rotation: THREE.Quaternion;
  reach: number;
  from: THREE.Vector3;
  target: THREE.Vector3;
}

export interface SimState {
  nodes: THREE.Vector3[];
  previous: THREE.Vector3[];
  velocities: THREE.Vector3[];
  lengths: Float64Array;
  impulses: Float64Array;
  rest: number;
  anchor: THREE.Vector3;
  body: BodyState;
  grab: GrabState | null;
  turn: number;
  twist: number;
  twistRaw: number;
  calm: number;
}

export interface PhysicsConfig {
  gravity: number;
  hold: number;
  stiffness: number;
  spring: number;
  bandDamping: number;
  linearDrag: number;
  angularDrag: number;
  air: number;
  broadside: number;
  spinAir: number;
  nodeDrag: number;
  nodeAir: number;
  twist: number;
  twistDamping: number;
  grip: number;
  gripDamping: number;
  breeze: number;
}

export interface AppliedState {
  layoutKey?: string;
  framingKey?: string;
  imageKey?: string;
  faceKey?: string;
  strapColor?: string;
  strapScale?: number;
}
