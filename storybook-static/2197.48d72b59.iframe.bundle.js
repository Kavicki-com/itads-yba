(self.webpackChunkitads_yba=self.webpackChunkitads_yba||[]).push([[2197,5689],{"./src/components/Chip/Chip.tsx"(__unused_webpack_module,exports,__webpack_require__){var _interopRequireDefault=__webpack_require__("./node_modules/@babel/runtime/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.Chip=void 0;var _slicedToArray2=_interopRequireDefault(__webpack_require__("./node_modules/@babel/runtime/helpers/slicedToArray.js")),_react=function _interopRequireWildcard(e,t){if("function"==typeof WeakMap)var r=new WeakMap,n=new WeakMap;return function _interopRequireWildcard(e,t){if(!t&&e&&e.__esModule)return e;var o,i,f={__proto__:null,default:e};if(null===e||"object"!=typeof e&&"function"!=typeof e)return f;if(o=t?n:r){if(o.has(e))return o.get(e);o.set(e,f)}for(var _t in e)"default"!==_t&&{}.hasOwnProperty.call(e,_t)&&((i=(o=Object.defineProperty)&&Object.getOwnPropertyDescriptor(e,_t))&&(i.get||i.set)?o(f,_t,i):f[_t]=e[_t]);return f}(e,t)}(__webpack_require__("./node_modules/react/index.js")),_Platform=_interopRequireDefault(__webpack_require__("./node_modules/react-native-web/dist/exports/Platform/index.js")),_Pressable=_interopRequireDefault(__webpack_require__("./node_modules/react-native-web/dist/exports/Pressable/index.js")),_native=_interopRequireDefault(__webpack_require__("./node_modules/styled-components/native/dist/styled-components.native.esm.js")),_jsxRuntime=__webpack_require__("./node_modules/react/jsx-runtime.js");var ChipContainer=_native.default.View`
    flex-direction: row;
    align-items: center;
    justify-content: center;
    padding: ${function(props){return props.theme.spacing.padding.xs}}px ${function(props){return props.theme.spacing.padding.sm}}px;
    border-radius: ${function(props){return props.theme.borders.radius.l}}px; /* 16px */
    border-width: 1px;
    overflow: hidden;
    
    border-color: ${function(props){return"disable"===props.$state?props.theme.colors.content.disable:"filter"===props.$variant?"#2a613d":props.theme.colors.content.primary}};
    
    background-color: ${function(props){return"active"===props.$state?props.theme.colors.surface.infoExtraLight:"transparent"}};
`,ChipText=_native.default.Text`
    font-family: ${function(props){return props.theme.typography.families.body}};
    font-size: ${function(props){return props.theme.typography.sizes.sm}}px; /* 12px */
    font-weight: ${function(props){return props.theme.typography.weights.medium}}; /* 500 */
    color: ${function(props){return"disable"===props.$state?props.theme.colors.content.disable:"filter"===props.$variant?"#2a613d":props.theme.colors.content.primary}};
`,Overlay=_native.default.View`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.05);
    opacity: ${function(props){return props.$visible?1:0}};
`,Chip=exports.Chip=function Chip(_ref){var label=_ref.label,_ref$state=_ref.state,state=void 0===_ref$state?"default":_ref$state,_ref$variant=_ref.variant,variant=void 0===_ref$variant?"default":_ref$variant,onPress=_ref.onPress,isDisable="disable"===state,_useState=(0,_react.useState)(!1),_useState2=(0,_slicedToArray2.default)(_useState,2),isHovered=_useState2[0],setIsHovered=_useState2[1];return(0,_jsxRuntime.jsx)(_Pressable.default,Object.assign({disabled:isDisable,onPress},"web"!==_Platform.default.OS||isDisable?{}:{onHoverIn:function onHoverIn(){return setIsHovered(!0)},onHoverOut:function onHoverOut(){return setIsHovered(!1)}},{style:{alignSelf:"flex-start"},children:function children(_ref2){var pressed=_ref2.pressed;return(0,_jsxRuntime.jsxs)(ChipContainer,{$state:state,$variant:variant,children:[(0,_jsxRuntime.jsx)(ChipText,{$state:state,$variant:variant,children:label}),!isDisable&&(0,_jsxRuntime.jsx)(Overlay,{$visible:pressed||isHovered})]})}}))};try{Chip.displayName="Chip",Chip.__docgenInfo={description:"",displayName:"Chip",props:{label:{defaultValue:null,description:"The label text of the chip",name:"label",required:!0,type:{name:"string"}},state:{defaultValue:{value:"default"},description:"Current state of the chip",name:"state",required:!1,type:{name:'"default" | "active" | "disable"'}},variant:{defaultValue:{value:"default"},description:"Styling variant",name:"variant",required:!1,type:{name:'"default" | "filter"'}},onPress:{defaultValue:null,description:"Callback when the chip is pressed",name:"onPress",required:!1,type:{name:"() => void"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["src/components/Chip/Chip.tsx#Chip"]={docgenInfo:Chip.__docgenInfo,name:"Chip",path:"src/components/Chip/Chip.tsx#Chip"})}catch(__react_docgen_typescript_loader_error){}},"./src/components/Chip/index.ts"(__unused_webpack_module,exports,__webpack_require__){Object.defineProperty(exports,"__esModule",{value:!0});var _Chip=__webpack_require__("./src/components/Chip/Chip.tsx");Object.keys(_Chip).forEach(function(key){"default"!==key&&"__esModule"!==key&&(key in exports&&exports[key]===_Chip[key]||Object.defineProperty(exports,key,{enumerable:!0,get:function get(){return _Chip[key]}}))})}}]);
//# sourceMappingURL=2197.48d72b59.iframe.bundle.js.map