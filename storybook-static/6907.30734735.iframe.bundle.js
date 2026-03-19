(self.webpackChunkitads_yba=self.webpackChunkitads_yba||[]).push([[6907,9060],{"./src/components/Tabs/Tab.tsx"(__unused_webpack_module,exports,__webpack_require__){var _interopRequireDefault=__webpack_require__("./node_modules/@babel/runtime/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.Tab=void 0;var _slicedToArray2=_interopRequireDefault(__webpack_require__("./node_modules/@babel/runtime/helpers/slicedToArray.js")),_react=function _interopRequireWildcard(e,t){if("function"==typeof WeakMap)var r=new WeakMap,n=new WeakMap;return function _interopRequireWildcard(e,t){if(!t&&e&&e.__esModule)return e;var o,i,f={__proto__:null,default:e};if(null===e||"object"!=typeof e&&"function"!=typeof e)return f;if(o=t?n:r){if(o.has(e))return o.get(e);o.set(e,f)}for(var _t in e)"default"!==_t&&{}.hasOwnProperty.call(e,_t)&&((i=(o=Object.defineProperty)&&Object.getOwnPropertyDescriptor(e,_t))&&(i.get||i.set)?o(f,_t,i):f[_t]=e[_t]);return f}(e,t)}(__webpack_require__("./node_modules/react/index.js")),_Platform=_interopRequireDefault(__webpack_require__("./node_modules/react-native-web/dist/exports/Platform/index.js")),_Pressable=_interopRequireDefault(__webpack_require__("./node_modules/react-native-web/dist/exports/Pressable/index.js")),_native=_interopRequireDefault(__webpack_require__("./node_modules/styled-components/native/dist/styled-components.native.esm.js")),_jsxRuntime=__webpack_require__("./node_modules/react/jsx-runtime.js");var TabContainer=_native.default.View`
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 0 ${function(props){return props.theme.spacing.padding.s}}px;
    height: ${function(props){return"active"===props.$state?26:24}}px;
    
    border-bottom-width: ${function(props){return"active"===props.$state?props.theme.borders.size.m:props.theme.borders.size.s}}px;
    
    border-bottom-color: ${function(props){return"disable"===props.$state?props.theme.colors.content.disable:"active"===props.$state?props.theme.colors.content.secondary:"transparent"}};
    
    /* Extra default state border fallback if we want to match a full row track */
    ${function(props){return"default"===props.$state&&"\n        border-bottom-color: transparent; \n    "}}
`,TabText=_native.default.Text`
    font-family: ${function(props){return props.theme.typography.families.body}};
    font-size: ${function(props){return props.theme.typography.sizes.m}}px;
    font-weight: ${function(props){return"active"===props.$state?props.theme.typography.weights.medium:props.theme.typography.weights.regular}};
            
    color: ${function(props){return"disable"===props.$state?props.theme.colors.content.disable:props.theme.colors.content.dark}};
`,Overlay=_native.default.View`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.05); /* Slight hover effect */
    opacity: ${function(props){return props.$visible?1:0}};
    border-top-left-radius: 4px;
    border-top-right-radius: 4px;
`,Tab=exports.Tab=function Tab(_ref){var label=_ref.label,_ref$state=_ref.state,state=void 0===_ref$state?"default":_ref$state,onPress=_ref.onPress,isDisable="disable"===state,_useState=(0,_react.useState)(!1),_useState2=(0,_slicedToArray2.default)(_useState,2),isHovered=_useState2[0],setIsHovered=_useState2[1];return(0,_jsxRuntime.jsx)(_Pressable.default,Object.assign({disabled:isDisable,onPress},"web"!==_Platform.default.OS||isDisable?{}:{onHoverIn:function onHoverIn(){return setIsHovered(!0)},onHoverOut:function onHoverOut(){return setIsHovered(!1)}},{style:{alignSelf:"flex-start"},children:function children(_ref2){var pressed=_ref2.pressed;return(0,_jsxRuntime.jsxs)(TabContainer,{$state:state,children:[!isDisable&&(0,_jsxRuntime.jsx)(Overlay,{$visible:pressed||isHovered}),(0,_jsxRuntime.jsx)(TabText,{$state:state,children:label})]})}}))};try{Tab.displayName="Tab",Tab.__docgenInfo={description:"",displayName:"Tab",props:{label:{defaultValue:null,description:"Text label of the tab",name:"label",required:!0,type:{name:"string"}},state:{defaultValue:{value:"default"},description:"Current state of the tab",name:"state",required:!1,type:{name:'"default" | "active" | "disable"'}},onPress:{defaultValue:null,description:"Callback when pressed",name:"onPress",required:!1,type:{name:"() => void"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["src/components/Tabs/Tab.tsx#Tab"]={docgenInfo:Tab.__docgenInfo,name:"Tab",path:"src/components/Tabs/Tab.tsx#Tab"})}catch(__react_docgen_typescript_loader_error){}},"./src/components/Tabs/index.ts"(__unused_webpack_module,exports,__webpack_require__){Object.defineProperty(exports,"__esModule",{value:!0});var _Tab=__webpack_require__("./src/components/Tabs/Tab.tsx");Object.keys(_Tab).forEach(function(key){"default"!==key&&"__esModule"!==key&&(key in exports&&exports[key]===_Tab[key]||Object.defineProperty(exports,key,{enumerable:!0,get:function get(){return _Tab[key]}}))})}}]);
//# sourceMappingURL=6907.30734735.iframe.bundle.js.map