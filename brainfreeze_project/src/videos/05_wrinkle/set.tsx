// SET - "05_wrinkle": pool scenery kit (engine/kits/scenery/pool.tsx) + floating explainer cards (airport kit Cards).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {PoolSet} from '../../engine/kits/scenery/pool';
import {Cards} from '../../engine/kits/airport/cdg';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'umer2/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({tod}) => <PoolSet tod={tod} />;
export const SetAfter: React.FC<P> = ({st}) => <Cards items={st.items} />;
