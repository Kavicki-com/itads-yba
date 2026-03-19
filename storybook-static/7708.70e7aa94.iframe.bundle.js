(self.webpackChunkitads_yba=self.webpackChunkitads_yba||[]).push([[195,3955,6600,7708,9110,9327],{"./src/components/Avatar/Avatar.tsx"(__unused_webpack_module,exports,__webpack_require__){var _interopRequireDefault=__webpack_require__("./node_modules/@babel/runtime/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.Avatar=void 0;_interopRequireDefault(__webpack_require__("./node_modules/react/index.js"));var _native=_interopRequireDefault(__webpack_require__("./node_modules/styled-components/native/dist/styled-components.native.esm.js")),_Text=__webpack_require__("./src/components/Text/index.ts"),_jsxRuntime=__webpack_require__("./node_modules/react/jsx-runtime.js"),Container=_native.default.View`
    flex-direction: ${function(props){return"Vertical"===props.$orientation?"column":"row"}};
    align-items: center;
    justify-content: center;
    gap: ${function(props){return props.theme.spacing.gap.xs||4}}px;
`,ImageContainer=_native.default.View`
    width: ${function(props){return"Large"===props.$size?56:40}}px;
    height: ${function(props){return"Large"===props.$size?56:40}}px;
    border-radius: ${function(props){return"Large"===props.$size?28:20}}px;
    overflow: hidden;
    background-color: ${function(props){return props.theme.colors.surface.grey}};
`,StyledImage=_native.default.Image`
    width: 100%;
    height: 100%;
`,Label=(0,_native.default)(_Text.Text)`
    color: ${function(props){return props.theme.colors.content.dark}};
    font-size: ${function(props){return props.theme.typography.sizes.m||14}}px;
`;exports.Avatar=function Avatar(_ref){var source=_ref.source,label=_ref.label,_ref$orientation=_ref.orientation,orientation=void 0===_ref$orientation?"Horizontal":_ref$orientation,_ref$showLabel=_ref.showLabel,showLabel=void 0===_ref$showLabel||_ref$showLabel,_ref$size=_ref.size,size=void 0===_ref$size?"Default":_ref$size,testID=_ref.testID;return(0,_jsxRuntime.jsxs)(Container,{$orientation:orientation,testID,children:[(0,_jsxRuntime.jsx)(ImageContainer,{$size:size,children:!!source&&(0,_jsxRuntime.jsx)(StyledImage,{source:{uri:source},resizeMode:"cover"})}),showLabel&&!!label&&(0,_jsxRuntime.jsx)(Label,{variant:"body/m",children:label})]})}},"./src/components/Avatar/index.ts"(__unused_webpack_module,exports,__webpack_require__){Object.defineProperty(exports,"__esModule",{value:!0});var _Avatar=__webpack_require__("./src/components/Avatar/Avatar.tsx");Object.keys(_Avatar).forEach(function(key){"default"!==key&&"__esModule"!==key&&(key in exports&&exports[key]===_Avatar[key]||Object.defineProperty(exports,key,{enumerable:!0,get:function get(){return _Avatar[key]}}))})},"./src/components/ChatMessage/ChatMessage.tsx"(__unused_webpack_module,exports,__webpack_require__){var _interopRequireDefault=__webpack_require__("./node_modules/@babel/runtime/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.ChatMessage=void 0;var _vectorIcons=__webpack_require__("./node_modules/@expo/vector-icons/build/Icons.js"),_native=(_interopRequireDefault(__webpack_require__("./node_modules/react/index.js")),_interopRequireDefault(__webpack_require__("./node_modules/styled-components/native/dist/styled-components.native.esm.js"))),_Avatar=__webpack_require__("./src/components/Avatar/index.ts"),_Text=__webpack_require__("./src/components/Text/index.ts"),_jsxRuntime=__webpack_require__("./node_modules/react/jsx-runtime.js"),Container=_native.default.View`
    flex-direction: row;
    align-items: flex-end;
    gap: ${function(props){return props.theme.spacing.gap.sm}}px;
    width: 100%;
    max-width: 328px;
    align-self: ${function(props){return props.$isLeft?"flex-start":"flex-end"}};
`,BubbleContainer=_native.default.View`
    flex: 1;
    background-color: ${function(props){return props.theme.colors.surface.standard}};
    border-width: 1px;
    border-color: ${function(props){return props.$isLeft?props.theme.colors.content["secondary-light"]:props.theme.colors.content["primary-light"]}};
    border-radius: 16px;
    padding-vertical: 12px;
    padding-left: ${function(props){return props.$isLeft?8:16}}px;
    padding-right: ${function(props){return props.$isLeft?16:8}}px;
    flex-direction: row;
    align-items: flex-start;
    gap: 8px;
    
    /* elevation-md shadow representation */
    elevation: 4;
    shadow-color: #1d1d1d;
    shadow-offset: 0px 4px;
    shadow-opacity: 0.12;
    shadow-radius: 12px;
`,MessageText=(0,_native.default)(_Text.Text)`
    flex: 1;
    color: ${function(props){return props.theme.colors.content.dark}};
`;exports.ChatMessage=function ChatMessage(_ref){var message=_ref.message,_ref$position=_ref.position,position=void 0===_ref$position?"left":_ref$position,avatarSource=_ref.avatarSource,testID=_ref.testID,isLeft="left"===position;return(0,_jsxRuntime.jsxs)(Container,{$isLeft:isLeft,testID,children:[isLeft&&(0,_jsxRuntime.jsx)(_Avatar.Avatar,{source:avatarSource,size:"Default",showLabel:!1}),(0,_jsxRuntime.jsxs)(BubbleContainer,{$isLeft:isLeft,children:[!isLeft&&(0,_jsxRuntime.jsx)(_vectorIcons.MaterialCommunityIcons,{name:"dots-vertical",size:16,color:"#1f1f1f"}),(0,_jsxRuntime.jsx)(MessageText,{variant:"body/m",children:message}),isLeft&&(0,_jsxRuntime.jsx)(_vectorIcons.MaterialCommunityIcons,{name:"dots-vertical",size:16,color:"#1f1f1f"})]}),!isLeft&&(0,_jsxRuntime.jsx)(_Avatar.Avatar,{source:avatarSource,size:"Default",showLabel:!1})]})}},"./src/components/ChatMessage/index.ts"(__unused_webpack_module,exports,__webpack_require__){Object.defineProperty(exports,"__esModule",{value:!0});var _ChatMessage=__webpack_require__("./src/components/ChatMessage/ChatMessage.tsx");Object.keys(_ChatMessage).forEach(function(key){"default"!==key&&"__esModule"!==key&&(key in exports&&exports[key]===_ChatMessage[key]||Object.defineProperty(exports,key,{enumerable:!0,get:function get(){return _ChatMessage[key]}}))})},"./src/components/Text/Text.tsx"(__unused_webpack_module,exports,__webpack_require__){var _interopRequireDefault=__webpack_require__("./node_modules/@babel/runtime/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.Text=void 0;var _objectWithoutProperties2=_interopRequireDefault(__webpack_require__("./node_modules/@babel/runtime/helpers/objectWithoutProperties.js")),_react=function _interopRequireWildcard(e,t){if("function"==typeof WeakMap)var r=new WeakMap,n=new WeakMap;return function _interopRequireWildcard(e,t){if(!t&&e&&e.__esModule)return e;var o,i,f={__proto__:null,default:e};if(null===e||"object"!=typeof e&&"function"!=typeof e)return f;if(o=t?n:r){if(o.has(e))return o.get(e);o.set(e,f)}for(var _t in e)"default"!==_t&&{}.hasOwnProperty.call(e,_t)&&((i=(o=Object.defineProperty)&&Object.getOwnPropertyDescriptor(e,_t))&&(i.get||i.set)?o(f,_t,i):f[_t]=e[_t]);return f}(e,t)}(__webpack_require__("./node_modules/react/index.js")),_Text=_interopRequireDefault(__webpack_require__("./node_modules/react-native-web/dist/exports/Text/index.js")),_StyleSheet=_interopRequireDefault(__webpack_require__("./node_modules/react-native-web/dist/exports/StyleSheet/index.js")),_native=__webpack_require__("./node_modules/styled-components/native/dist/styled-components.native.esm.js"),_textStyles=__webpack_require__("./src/theme/textStyles.ts"),_jsxRuntime=__webpack_require__("./node_modules/react/jsx-runtime.js"),_excluded=["variant","color","children","style"];exports.Text=function Text(_ref){var _ref$variant=_ref.variant,variant=void 0===_ref$variant?"body/m":_ref$variant,color=_ref.color,children=_ref.children,style=_ref.style,rest=(0,_objectWithoutProperties2.default)(_ref,_excluded),theme=(0,_native.useTheme)(),textStyle=(0,_react.useMemo)(function(){var styleDef=function getStyleVariant(variant){return _textStyles.textStyles[variant]||_textStyles.textStyles["body/m"]}(variant);return _StyleSheet.default.create({text:{fontFamily:styleDef.fontFamily,fontSize:styleDef.fontSize,fontWeight:styleDef.fontWeight,color:null!=color?color:theme.colors.content.dark,letterSpacing:0}})},[theme,variant,color]);return(0,_jsxRuntime.jsx)(_Text.default,Object.assign({style:[textStyle.text,style]},rest,{children}))}},"./src/components/Text/index.ts"(__unused_webpack_module,exports,__webpack_require__){Object.defineProperty(exports,"__esModule",{value:!0}),Object.defineProperty(exports,"Text",{enumerable:!0,get:function get(){return _Text.Text}});var _Text=__webpack_require__("./src/components/Text/Text.tsx")}}]);
//# sourceMappingURL=7708.70e7aa94.iframe.bundle.js.map