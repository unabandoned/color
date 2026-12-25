import {expectTypeOf} from 'expect-type';
import Color, {
	type ColorInstance, type ColorJson, type ColorObject,
} from '../index.js';

// String constructor
expectTypeOf(Color('rgb(255, 255, 255)')).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color('hsl(194, 53%, 79%)')).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color('hsl(194, 53%, 79%, 0.5)')).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color('#FF0000')).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color('#FF000033')).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color('lightblue')).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color('purple')).toEqualTypeOf<ColorInstance>();
// RGB
expectTypeOf(Color({r: 255, g: 255, b: 255})).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color({
	r: 255, g: 255, b: 255, alpha: 0.5,
})).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.rgb(255, 255, 255)).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.rgb(255, 255, 255, 0.5)).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.rgb(0xFF, 0x00, 0x00, 0.5)).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.rgb([255, 255, 255])).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.rgb([0xFF, 0x00, 0x00, 0.5])).toEqualTypeOf<ColorInstance>();
// HSL
expectTypeOf(Color({h: 194, s: 53, l: 79})).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color({
	h: 194, s: 53, l: 79, alpha: 0.5,
})).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.hsl(194, 53, 79)).toEqualTypeOf<ColorInstance>();
// HSV
expectTypeOf(Color({h: 195, s: 25, v: 99})).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color({
	h: 195, s: 25, v: 99, alpha: 0.5,
})).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.hsv(195, 25, 99)).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.hsv([195, 25, 99])).toEqualTypeOf<ColorInstance>();
// CMYK
expectTypeOf(Color({
	c: 0, m: 100, y: 100, k: 0,
})).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color({
	c: 0, m: 100, y: 100, k: 0, alpha: 0.5,
})).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.cmyk(0, 100, 100, 0)).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.cmyk(0, 100, 100, 0, 0.5)).toEqualTypeOf<ColorInstance>();
// Hwb
expectTypeOf(Color({h: 180, w: 0, b: 0})).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.hwb(180, 0, 0)).toEqualTypeOf<ColorInstance>();
// Lch
expectTypeOf(Color({l: 53, c: 105, h: 40})).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.lch(53, 105, 40)).toEqualTypeOf<ColorInstance>();
// Lab
expectTypeOf(Color({l: 53, a: 80, b: 67})).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.lab(53, 80, 67)).toEqualTypeOf<ColorInstance>();
// Hcg
expectTypeOf(Color({h: 0, c: 100, g: 0})).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.hcg(0, 100, 0)).toEqualTypeOf<ColorInstance>();
// Ansi16
expectTypeOf(Color.ansi16(91)).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.ansi16(91, 0.5)).toEqualTypeOf<ColorInstance>();
// Ansi256
expectTypeOf(Color.ansi256(196)).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.ansi256(196, 0.5)).toEqualTypeOf<ColorInstance>();
// Apple
expectTypeOf(Color.apple(65535, 65535, 65535)).toEqualTypeOf<ColorInstance>();
expectTypeOf(Color.apple([65535, 65535, 65535])).toEqualTypeOf<ColorInstance>();

// Getters
const color = Color('#00ccff');
expectTypeOf(color.hsl()).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.toJSON()).toEqualTypeOf<ColorJson>();
expectTypeOf(color.object()).toEqualTypeOf<ColorObject>();
expectTypeOf(color.rgb().array()).toEqualTypeOf<number[]>();
expectTypeOf(color.rgbNumber()).toEqualTypeOf<number>();
expectTypeOf(color.hex()).toEqualTypeOf<string>();
expectTypeOf(color.hex('#00ccff')).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.red()).toEqualTypeOf<number>();
expectTypeOf(color.red(255)).toEqualTypeOf<ColorInstance>();

// CSS strings
expectTypeOf(color.hsl().string()).toEqualTypeOf<string>();

// Luminosity
expectTypeOf(color.luminosity()).toEqualTypeOf<number>();
expectTypeOf(color.contrast(Color('blue'))).toEqualTypeOf<number>();
expectTypeOf(color.isLight()).toEqualTypeOf<boolean>();
expectTypeOf(color.isDark()).toEqualTypeOf<boolean>();

// Manipulation
expectTypeOf(color.negate()).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.lighten(0.5)).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.lighten(0.5)).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.darken(0.5)).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.darken(0.5)).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.lightness(50)).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.saturate(0.5)).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.desaturate(0.5)).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.grayscale()).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.whiten(0.5)).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.blacken(0.5)).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.fade(0.5)).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.opaquer(0.5)).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.rotate(180)).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.rotate(-90)).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.mix(Color('yellow'))).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.mix(Color('yellow'), 0.3)).toEqualTypeOf<ColorInstance>();

// Chaining
expectTypeOf(color.green(100).grayscale().lighten(0.6)).toEqualTypeOf<ColorInstance>();
expectTypeOf(color.hsl().rgb().hex()).toEqualTypeOf<string>();
expectTypeOf(color.hsl().rgb().gray()).toEqualTypeOf<number>();
