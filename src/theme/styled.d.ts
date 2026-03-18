/**
 * Styled Components Type Declaration
 *
 * Extends the DefaultTheme interface so that styled-components
 * provides full autocomplete and type checking for theme tokens.
 */

import 'styled-components/native';
import { Theme } from './theme';

declare module 'styled-components/native' {
    // eslint-disable-next-line @typescript-eslint/no-empty-interface
    export interface DefaultTheme extends Theme { }
}
