// SET - "Freeze": the ice-cream parlour kit (engine/kits/scenery/parlor.tsx) + floating explainer cards.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {ParlorSet} from '../../engine/kits/scenery/parlor';
import {Cards} from '../../engine/kits/airport/cdg';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'bf/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({tod}) => <ParlorSet tod={tod} />;
export const SetAfter: React.FC<P> = ({st}) => <Cards items={st.items} />;
