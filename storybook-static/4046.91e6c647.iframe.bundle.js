(self.webpackChunkitads_yba=self.webpackChunkitads_yba||[]).push([[4046,6939],{"./src/components/BottomNavbar/BottomNavbar.tsx"(__unused_webpack_module,exports,__webpack_require__){var _interopRequireDefault=__webpack_require__("./node_modules/@babel/runtime/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.BottomNavbar=void 0;var _vectorIcons=__webpack_require__("./node_modules/@expo/vector-icons/build/Icons.js"),_native=(_interopRequireDefault(__webpack_require__("./node_modules/react/index.js")),_interopRequireDefault(__webpack_require__("./node_modules/styled-components/native/dist/styled-components.native.esm.js"))),_jsxRuntime=__webpack_require__("./node_modules/react/jsx-runtime.js"),OuterContainer=_native.default.View`
    width: 100%;
    max-width: 360px;
    height: 72px; /* Set to the max height to avoid clipping the active tab */
    flex-direction: row;
    align-items: flex-end;
    background-color: transparent;
`,TabItem=_native.default.Pressable`
    flex: 1;
    height: ${function(props){return props.$isActive?72:64}}px;
    background-color: ${function(props){return props.$isActive?props.theme.colors.surface.accent:props.theme.colors.surface.primary}};
    align-items: center;
    justify-content: center;
    border-top-left-radius: ${function(props){return props.$isActive?16:0}}px;
    border-top-right-radius: ${function(props){return props.$isActive?16:0}}px;
`;exports.BottomNavbar=function BottomNavbar(_ref){var _ref$activeTab=_ref.activeTab,activeTab=void 0===_ref$activeTab?"home":_ref$activeTab,onTabPress=_ref.onTabPress,testID=_ref.testID;return(0,_jsxRuntime.jsx)(OuterContainer,{testID,children:[{type:"home",icon:"home-outline"},{type:"nutrition",icon:"fruit-cherries"},{type:"receipt",icon:"receipt-outline"},{type:"business",icon:"storefront-outline"},{type:"settings",icon:"cog-outline"}].map(function(tab){var isActive=activeTab===tab.type;return(0,_jsxRuntime.jsx)(TabItem,{$isActive:isActive,onPress:function onPress(){return null==onTabPress?void 0:onTabPress(tab.type)},children:(0,_jsxRuntime.jsx)(_vectorIcons.MaterialCommunityIcons,{name:tab.icon,size:28,color:"#FFFFFF"})},tab.type)})})}},"./src/components/BottomNavbar/index.ts"(__unused_webpack_module,exports,__webpack_require__){Object.defineProperty(exports,"__esModule",{value:!0});var _BottomNavbar=__webpack_require__("./src/components/BottomNavbar/BottomNavbar.tsx");Object.keys(_BottomNavbar).forEach(function(key){"default"!==key&&"__esModule"!==key&&(key in exports&&exports[key]===_BottomNavbar[key]||Object.defineProperty(exports,key,{enumerable:!0,get:function get(){return _BottomNavbar[key]}}))})}}]);
//# sourceMappingURL=4046.91e6c647.iframe.bundle.js.map