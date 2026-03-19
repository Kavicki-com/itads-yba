(self.webpackChunkitads_yba=self.webpackChunkitads_yba||[]).push([[5043],{"./src/components/StatusTag/StatusTag.tsx"(__unused_webpack_module,exports,__webpack_require__){var _interopRequireDefault=__webpack_require__("./node_modules/@babel/runtime/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.StatusTag=void 0;_interopRequireDefault(__webpack_require__("./node_modules/react/index.js"));var _native=_interopRequireDefault(__webpack_require__("./node_modules/styled-components/native/dist/styled-components.native.esm.js")),_jsxRuntime=__webpack_require__("./node_modules/react/jsx-runtime.js"),Container=_native.default.View`
    border-width: 1px;
    border-style: solid;
    align-items: center;
    justify-content: center;
    padding: ${function(props){return props.theme.spacing.padding.s||8}}px ${function(props){return props.theme.spacing.padding.m||16}}px;
    border-radius: ${function(props){return props.theme.borders.radius.s||8}}px;
    align-self: flex-start;

    ${function(_ref){var $status=_ref.$status,theme=_ref.theme;switch($status){case"accept":return`\n                    background-color: ${theme.colors.surface.successExtraLight||"#eefae9"};\n                    border-color: ${theme.colors.content.success||"#3eab2e"};\n                `;case"pending":return`\n                    background-color: ${theme.colors.surface.warningExtraLight||"#fdf2e0"};\n                    border-color: ${theme.colors.content.warning||"#ef8600"};\n                `;default:return`\n                    background-color: ${theme.colors.surface.errorExtraLight||"#feecee"};\n                    border-color: ${theme.colors.content.error||"#e5102e"};\n                `}}}
`,Label=_native.default.Text`
    font-family: ${function(props){return props.theme.typography.families.body||"Inter_700Bold"}};
    font-size: ${function(props){return props.theme.typography.sizes.sm||12}}px;
    font-weight: ${function(props){return props.theme.typography.weights.medium||"medium"}};
    line-height: normal;

    ${function(_ref2){var $status=_ref2.$status,theme=_ref2.theme;switch($status){case"accept":return`color: ${theme.colors.content.success||"#3eab2e"};`;case"pending":return`color: ${theme.colors.content.warning||"#ef8600"};`;default:return`color: ${theme.colors.content.error||"#e5102e"};`}}}
`,getLabel=function getLabel(status,customLabel){if(customLabel)return customLabel;switch(status){case"accept":return"Aceito";case"pending":return"Pendente";default:return"Cancelado"}},StatusTag=exports.StatusTag=function StatusTag(_ref3){var _ref3$status=_ref3.status,status=void 0===_ref3$status?"canceled":_ref3$status,label=_ref3.label;return(0,_jsxRuntime.jsx)(Container,{$status:status,children:(0,_jsxRuntime.jsx)(Label,{$status:status,children:getLabel(status,label)})})};try{StatusTag.displayName="StatusTag",StatusTag.__docgenInfo={description:"",displayName:"StatusTag",props:{status:{defaultValue:{value:"canceled"},description:"The status variant of the tag",name:"status",required:!1,type:{name:"StatusTagVariant"}},label:{defaultValue:null,description:"Optional custom label mapping",name:"label",required:!1,type:{name:"string"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["src/components/StatusTag/StatusTag.tsx#StatusTag"]={docgenInfo:StatusTag.__docgenInfo,name:"StatusTag",path:"src/components/StatusTag/StatusTag.tsx#StatusTag"})}catch(__react_docgen_typescript_loader_error){}}}]);
//# sourceMappingURL=5043.5f510b6d.iframe.bundle.js.map