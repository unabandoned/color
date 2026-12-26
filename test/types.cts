import {expectTypeOf} from 'expect-type';
import Color = require('../index.cjs');

expectTypeOf(Color('blue')).toEqualTypeOf<Color.ColorInstance>();
expectTypeOf(new Color('blue').hex()).toEqualTypeOf<string>();
