(self.webpackChunkitads_yba=self.webpackChunkitads_yba||[]).push([[2109,2289],{"./src/components/QRCode/QRCode.tsx"(__unused_webpack_module,exports,__webpack_require__){var _interopRequireDefault=__webpack_require__("./node_modules/@babel/runtime/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.QRCode=void 0;_interopRequireDefault(__webpack_require__("./node_modules/react/index.js"));var _View=_interopRequireDefault(__webpack_require__("./node_modules/react-native-web/dist/exports/View/index.js")),_Image=_interopRequireDefault(__webpack_require__("./node_modules/react-native-web/dist/exports/Image/index.js")),_native=_interopRequireDefault(__webpack_require__("./node_modules/styled-components/native/dist/styled-components.native.esm.js")),_reactNativeQrcodeSvg=_interopRequireDefault(__webpack_require__("./node_modules/react-native-qrcode-svg/index.js")),_jsxRuntime=__webpack_require__("./node_modules/react/jsx-runtime.js"),Container=_native.default.View`
    width: 180px;
    height: 180px;
    background-color: ${function(props){return props.theme.colors.surface.standard}};
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
`,BackgroundBorder=(0,_native.default)(_Image.default)`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
`,QRCode=exports.QRCode=function QRCode(_ref){var value=_ref.value,_ref$size=_ref.size,size=void 0===_ref$size?157.5:_ref$size,testID=_ref.testID;return(0,_jsxRuntime.jsxs)(Container,{testID,children:[(0,_jsxRuntime.jsx)(BackgroundBorder,{source:{uri:"http://localhost:3845/assets/f666941324fe3b4ea6fde236485caeedaa827e20.svg"},resizeMode:"contain"}),(0,_jsxRuntime.jsx)(_View.default,{style:{zIndex:1},children:(0,_jsxRuntime.jsx)(_reactNativeQrcodeSvg.default,{value:value||" ",size,backgroundColor:"transparent"})})]})};try{QRCode.displayName="QRCode",QRCode.__docgenInfo={description:"QRCode component that generates a dynamic QR code based on the provided value.\nMatches the design system's specific border and size.",displayName:"QRCode",props:{}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["src/components/QRCode/QRCode.tsx#QRCode"]={docgenInfo:QRCode.__docgenInfo,name:"QRCode",path:"src/components/QRCode/QRCode.tsx#QRCode"})}catch(__react_docgen_typescript_loader_error){}},"./src/components/QRCode/index.ts"(__unused_webpack_module,exports,__webpack_require__){Object.defineProperty(exports,"__esModule",{value:!0});var _QRCode=__webpack_require__("./src/components/QRCode/QRCode.tsx");Object.keys(_QRCode).forEach(function(key){"default"!==key&&"__esModule"!==key&&(key in exports&&exports[key]===_QRCode[key]||Object.defineProperty(exports,key,{enumerable:!0,get:function get(){return _QRCode[key]}}))})}}]);
//# sourceMappingURL=2109.4fdb22f9.iframe.bundle.js.map