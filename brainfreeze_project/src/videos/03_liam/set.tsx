// SET - "Liam": Paris CDG Terminal 1 + London Heathrow passport control (engine/kits/airport) + story props driven by stage fx.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Terminal, AirportProps} from '../../engine/kits/airport/cdg';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'liam/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, tod}) => (<><Terminal tod={tod} /><AirportProps fx={st.fx} f={f} /></>);
export const SetAfter: React.FC<P> = () => null;
