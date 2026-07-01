<sub>*Hero made by [@ybouane](https://x.com/ybouane).*</sub>
<p align="center">
  <img src="https://crazygl.com/heroes/hero-mousewavetext/banner-full.png" alt="Mouse Wave Text" width="640">
</p>

# @crazygl/hero-mousewavetext

A wave travels along the heading following the cursor — each letter pops up as the wave passes, then settles back. Switch to auto mode for a hands-off demo.

## Demo
[Mouse Wave Text](https://crazygl.com/hero/mousewavetext)

## Install

```bash
npm install @crazygl/hero-mousewavetext
```

## Usage

```tsx
import MouseWaveText from '@crazygl/hero-mousewavetext';

export default function App() {
	return (
		<MouseWaveText
			heading="ride the wave"
			mode="pointer"
			amplitude={36}
			textColor="#ffffff"
		/>
	);
}
```

## Customise

- **Content** — `heading`, the text rendered one span per letter.
- **Driver** — `mode`: `pointer` (the wave follows the cursor) or `auto` (it oscillates on its own).
- **Wave** — `amplitude` (peak letter rise in px), `spread` (how many characters the wave covers), `autoSpeed` (oscillation rate in auto mode).
- **Typography** — `textColor`, `fontSize`, `headingFontFamily` (any Google font), `headingFontWeight`.
- **Backdrop** — `transparentBackground` toggle, or a solid `bgColor`.

## Best for

- Playful SaaS and product landing headlines.
- Portfolios and personal sites wanting a single interactive flourish.
- Event / launch pages where the headline is the hero.



This hero is part of [CrazyGL](https://crazygl.com), a collection of production-ready WebGL, canvas, 3D, and typography effects. Every CrazyGL hero ships with an agent-ready `SKILL.md` file that helps developers and coding agents adapt the effect into custom landing pages and interactive experiences.
