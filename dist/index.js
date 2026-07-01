import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const W = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };
function MouseWaveTextHero(props) {
    const { rootRef, reducedMotion, pointer, heading = 'ride the wave', mode = 'pointer', amplitude = 36, spread = 4, autoSpeed = 1.0, textColor = '#ffffff', fontSize = 110, headingFontFamily = 'Inter', headingFontWeight = '700', transparentBackground = false, bgColor = '#0a0c14', } = props;
    const weight = W[String(headingFontWeight)] ?? '700';
    useHeroReady(props);
    React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit')
        return; try {
        loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] });
    }
    catch { /* */ } }, [headingFontFamily]);
    const letters = React.useMemo(() => Array.from(String(heading || '')), [heading]);
    const refs = React.useRef([]);
    const t = React.useRef(0);
    useHeroAnimationFrame(rootRef, ({ delta }) => {
        const N = letters.length;
        // One driver only. Previously the rAF tick blended live pointer
        // input with a time-based fallback that kicked in after 0.4s
        // idle — so the wave kept lurching on its own even while the
        // user was hovering and quietly observing. Now `mode` picks one.
        let focus;
        if (mode === 'auto' || reducedMotion) {
            t.current += delta * Math.max(0.05, autoSpeed);
            focus = 0.5 + Math.cos(t.current) * 0.45;
        }
        else {
            focus = pointer?.x ?? 0.5;
        }
        const focusIdx = focus * (N - 1);
        const sp = Math.max(0.5, spread);
        for (let i = 0; i < N; i++) {
            const el = refs.current[i];
            if (!el)
                continue;
            const d = (i - focusIdx) / sp;
            const v = Math.exp(-d * d);
            el.style.transform = `translateY(${-v * amplitude}px)`;
        }
    });
    const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsx("crazygl-content", { children: _jsx("div", { className: "crazygl-mwt-h", style: { fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(20, fontSize)}px`, color: textColor }, children: letters.map((ch, i) => (_jsx("span", { ref: (el) => { refs.current[i] = el; }, className: "crazygl-mwt-c", children: ch === ' ' ? ' ' : ch }, i))) }) })] }));
}
export default function MouseWaveText(props) { return _jsx(CrazyGLWrapper, { hero: MouseWaveTextHero, metadata: metadata, ...props }); }
export { metadata };
