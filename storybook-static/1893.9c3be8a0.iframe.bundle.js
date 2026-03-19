(self.webpackChunkitads_yba=self.webpackChunkitads_yba||[]).push([[71,1893,4319],{"./src/components/Select/Select.tsx"(__unused_webpack_module,exports,__webpack_require__){var _interopRequireDefault=__webpack_require__("./node_modules/@babel/runtime/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.Select=void 0;var _slicedToArray2=_interopRequireDefault(__webpack_require__("./node_modules/@babel/runtime/helpers/slicedToArray.js")),_react=_interopRequireWildcard(__webpack_require__("./node_modules/react/index.js")),_Platform=_interopRequireDefault(__webpack_require__("./node_modules/react-native-web/dist/exports/Platform/index.js")),_Pressable=_interopRequireDefault(__webpack_require__("./node_modules/react-native-web/dist/exports/Pressable/index.js")),_View=_interopRequireDefault(__webpack_require__("./node_modules/react-native-web/dist/exports/View/index.js")),_native=_interopRequireWildcard(__webpack_require__("./node_modules/styled-components/native/dist/styled-components.native.esm.js")),_Title=__webpack_require__("./src/components/Title/index.ts"),_jsxRuntime=__webpack_require__("./node_modules/react/jsx-runtime.js");function _interopRequireWildcard(e,t){if("function"==typeof WeakMap)var r=new WeakMap,n=new WeakMap;return(_interopRequireWildcard=function _interopRequireWildcard(e,t){if(!t&&e&&e.__esModule)return e;var o,i,f={__proto__:null,default:e};if(null===e||"object"!=typeof e&&"function"!=typeof e)return f;if(o=t?n:r){if(o.has(e))return o.get(e);o.set(e,f)}for(var _t in e)"default"!==_t&&{}.hasOwnProperty.call(e,_t)&&((i=(o=Object.defineProperty)&&Object.getOwnPropertyDescriptor(e,_t))&&(i.get||i.set)?o(f,_t,i):f[_t]=e[_t]);return f})(e,t)}var Container=(0,_native.default)(_View.default)`
    width: 100%;
    gap: ${function(props){return props.theme.spacing.gap.xs}}px;
    z-index: 10;
`,SelectTrigger=_native.default.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 0 ${function(props){return props.theme.spacing.padding.sm}}px;
    height: 48px;
    border-radius: ${function(props){return props.theme.borders.radius.m}}px;
    
    background-color: ${function(props){return props.$disabled?"transparent":props.$error?props.theme.colors.surface.errorExtraLight:props.theme.colors.surface.standard}};
    
    border-width: ${function(props){return props.$focused?props.theme.borders.size.m:props.theme.borders.size.s}}px;
    
    border-color: ${function(props){return props.$disabled?props.theme.colors.content.disable:props.$error?props.theme.colors.content.error:props.$focused?props.theme.colors.content.primary:(props.$hovered,props.theme.colors.content.dark)}};
    
    ${function(props){return props.$disabled&&"\n        opacity: 0.5;\n    "}}
`,TriggerText=_native.default.Text`
    flex: 1;
    font-family: ${function(props){return props.theme.typography.families.body}};
    font-size: ${function(props){return props.theme.typography.sizes.m}}px;
    color: ${function(props){return props.$disabled?props.theme.colors.content.disable:props.$hasValue?props.theme.colors.content.dark:"#7f7f7f"}};
`,DropdownContainer=_native.default.View`
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    margin-top: ${function(props){return props.theme.spacing.gap.xs}}px;
    
    background-color: ${function(props){return props.theme.colors.surface.standard}};
    border-width: 1px;
    border-color: ${function(props){return props.theme.colors.content.primary}};
    border-radius: ${function(props){return props.theme.borders.radius.xs}}px; /* 4px in figma */
    padding: ${function(props){return props.theme.spacing.padding.s}}px;
    z-index: 1000;
    elevation: 5;
    
    /* Shadow for iOS/Web */
    shadow-color: #000;
    shadow-offset: 0px 4px;
    shadow-opacity: 0.1;
    shadow-radius: 8px;
`,OptionContainer=_native.default.View`
    padding: 10px ${function(props){return props.theme.spacing.padding.s}}px;
    border-top-width: ${function(props){return props.$isFirst?0:1}}px;
    border-top-color: ${function(props){return props.theme.colors.content.medium}};
`,OptionText=_native.default.Text`
    font-family: ${function(props){return props.theme.typography.families.body}};
    font-size: ${function(props){return props.theme.typography.sizes.m}}px;
    color: ${function(props){return props.theme.colors.content.dark}};
`,OptionOverlay=_native.default.View`
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: ${function(props){return props.theme.colors.surface.hover}};
    opacity: ${function(props){return props.$visible?1:0}};
`,DescriptionText=(0,_native.default)(_Title.Title)`
    color: ${function(props){return props.$error?props.theme.colors.content.error:props.theme.colors.content.medium}};
    margin-top: ${function(props){return props.theme.spacing.gap.xs}}px;
`,ChevronDown=function ChevronDown(_ref){var color=_ref.color;return(0,_jsxRuntime.jsx)(_View.default,{style:{width:24,height:24,alignItems:"center",justifyContent:"center"},children:(0,_jsxRuntime.jsx)(_View.default,{style:{width:10,height:10,borderBottomWidth:2,borderRightWidth:2,borderColor:color,transform:[{rotate:"45deg"},{translateY:-2}]}})})},Select=exports.Select=function Select(_ref2){var label=_ref2.label,value=_ref2.value,_ref2$placeholder=_ref2.placeholder,placeholder=void 0===_ref2$placeholder?"Selecione...":_ref2$placeholder,_ref2$options=_ref2.options,options=void 0===_ref2$options?[]:_ref2$options,onSelect=_ref2.onSelect,_ref2$disabled=_ref2.disabled,disabled=void 0!==_ref2$disabled&&_ref2$disabled,_ref2$error=_ref2.error,error=void 0!==_ref2$error&&_ref2$error,description=_ref2.description,theme=(0,_native.useTheme)(),_useState=(0,_react.useState)(!1),_useState2=(0,_slicedToArray2.default)(_useState,2),isOpen=_useState2[0],setIsOpen=_useState2[1],_useState3=(0,_react.useState)(!1),_useState4=(0,_slicedToArray2.default)(_useState3,2),isHovered=_useState4[0],setIsHovered=_useState4[1],containerRef=(0,_react.useRef)(null),selectedOption=(options||[]).find(function(opt){return opt.value===value}),displayValue=selectedOption?selectedOption.label:placeholder,handleSelectOption=function handleSelectOption(optValue){setIsOpen(!1),null==onSelect||onSelect(optValue)},triggerIconColor=disabled?theme.colors.content.disable:theme.colors.content.dark;return(0,_jsxRuntime.jsxs)(Container,{ref:containerRef,children:[label&&(0,_jsxRuntime.jsx)(_Title.Title,{variant:"title/xs",color:"dark",children:label}),(0,_jsxRuntime.jsx)(_Pressable.default,Object.assign({disabled,onPress:function handleToggle(){disabled||setIsOpen(function(prev){return!prev})}},"web"!==_Platform.default.OS||disabled?{}:{onHoverIn:function onHoverIn(){return setIsHovered(!0)},onHoverOut:function onHoverOut(){return setIsHovered(!1)}},{children:(0,_jsxRuntime.jsxs)(SelectTrigger,{$focused:isOpen,$disabled:disabled,$error:error,$hovered:isHovered,children:[(0,_jsxRuntime.jsx)(TriggerText,{$hasValue:!!selectedOption,$disabled:disabled,children:displayValue}),(0,_jsxRuntime.jsx)(ChevronDown,{color:triggerIconColor})]})})),isOpen&&(0,_jsxRuntime.jsx)(DropdownContainer,{children:(options||[]).map(function(opt,index){return(0,_jsxRuntime.jsx)(OptionItem,{option:opt,isFirst:0===index,onSelect:function onSelect(){return handleSelectOption(opt.value)}},opt.value)})}),description&&!isOpen&&(0,_jsxRuntime.jsx)(DescriptionText,{variant:"caption/m",$error:error,children:description})]})},OptionItem=function OptionItem(_ref3){var option=_ref3.option,isFirst=_ref3.isFirst,onSelect=_ref3.onSelect,_useState5=(0,_react.useState)(!1),_useState6=(0,_slicedToArray2.default)(_useState5,2),isHovered=_useState6[0],setIsHovered=_useState6[1];return(0,_jsxRuntime.jsx)(_Pressable.default,Object.assign({onPress:onSelect},"web"===_Platform.default.OS?{onHoverIn:function onHoverIn(){return setIsHovered(!0)},onHoverOut:function onHoverOut(){return setIsHovered(!1)}}:{},{children:function children(_ref4){var pressed=_ref4.pressed;return(0,_jsxRuntime.jsxs)(OptionContainer,{$isFirst:isFirst,children:[(0,_jsxRuntime.jsx)(OptionOverlay,{$visible:pressed||isHovered}),(0,_jsxRuntime.jsx)(OptionText,{children:option.label})]})}}))};try{Select.displayName="Select",Select.__docgenInfo={description:"",displayName:"Select",props:{label:{defaultValue:null,description:"Label rendered above the select",name:"label",required:!1,type:{name:"string"}},value:{defaultValue:null,description:"Current selected value",name:"value",required:!1,type:{name:"string"}},placeholder:{defaultValue:{value:"Selecione..."},description:"Placeholder when no option is selected",name:"placeholder",required:!1,type:{name:"string"}},options:{defaultValue:{value:"[]"},description:"List of options to display",name:"options",required:!1,type:{name:"SelectOption[]"}},onSelect:{defaultValue:null,description:"Callback when an option is selected",name:"onSelect",required:!1,type:{name:"(value: string) => void"}},disabled:{defaultValue:{value:"false"},description:"Whether the select is disabled",name:"disabled",required:!1,type:{name:"boolean"}},error:{defaultValue:{value:"false"},description:"Indicates an error state",name:"error",required:!1,type:{name:"boolean"}},description:{defaultValue:null,description:"Supportive description or error message below the select",name:"description",required:!1,type:{name:"string"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["src/components/Select/Select.tsx#Select"]={docgenInfo:Select.__docgenInfo,name:"Select",path:"src/components/Select/Select.tsx#Select"})}catch(__react_docgen_typescript_loader_error){}},"./src/components/Title/Title.tsx"(__unused_webpack_module,exports,__webpack_require__){var _interopRequireDefault=__webpack_require__("./node_modules/@babel/runtime/helpers/interopRequireDefault.js");Object.defineProperty(exports,"__esModule",{value:!0}),exports.Title=void 0;var _objectWithoutProperties2=_interopRequireDefault(__webpack_require__("./node_modules/@babel/runtime/helpers/objectWithoutProperties.js")),_react=function _interopRequireWildcard(e,t){if("function"==typeof WeakMap)var r=new WeakMap,n=new WeakMap;return function _interopRequireWildcard(e,t){if(!t&&e&&e.__esModule)return e;var o,i,f={__proto__:null,default:e};if(null===e||"object"!=typeof e&&"function"!=typeof e)return f;if(o=t?n:r){if(o.has(e))return o.get(e);o.set(e,f)}for(var _t in e)"default"!==_t&&{}.hasOwnProperty.call(e,_t)&&((i=(o=Object.defineProperty)&&Object.getOwnPropertyDescriptor(e,_t))&&(i.get||i.set)?o(f,_t,i):f[_t]=e[_t]);return f}(e,t)}(__webpack_require__("./node_modules/react/index.js")),_Text=_interopRequireDefault(__webpack_require__("./node_modules/react-native-web/dist/exports/Text/index.js")),_StyleSheet=_interopRequireDefault(__webpack_require__("./node_modules/react-native-web/dist/exports/StyleSheet/index.js")),_native=__webpack_require__("./node_modules/styled-components/native/dist/styled-components.native.esm.js"),_textStyles=__webpack_require__("./src/theme/textStyles.ts"),_jsxRuntime=__webpack_require__("./node_modules/react/jsx-runtime.js"),_excluded=["variant","color","children","style"];exports.Title=function Title(_ref){var _ref$variant=_ref.variant,variant=void 0===_ref$variant?"title/m":_ref$variant,color=_ref.color,children=_ref.children,style=_ref.style,rest=(0,_objectWithoutProperties2.default)(_ref,_excluded),theme=(0,_native.useTheme)(),textStyle=(0,_react.useMemo)(function(){var styleDef=function getStyleVariant(variant){return _textStyles.textStyles[variant]||_textStyles.textStyles["title/m"]}(variant);return _StyleSheet.default.create({text:{fontFamily:styleDef.fontFamily,fontSize:styleDef.fontSize,fontWeight:styleDef.fontWeight,color:null!=color?color:theme.colors.content.dark,letterSpacing:0}})},[theme,variant,color]);return(0,_jsxRuntime.jsx)(_Text.default,Object.assign({style:[textStyle.text,style]},rest,{children}))}},"./src/components/Title/index.ts"(__unused_webpack_module,exports,__webpack_require__){Object.defineProperty(exports,"__esModule",{value:!0}),Object.defineProperty(exports,"Title",{enumerable:!0,get:function get(){return _Title.Title}});var _Title=__webpack_require__("./src/components/Title/Title.tsx")}}]);
//# sourceMappingURL=1893.9c3be8a0.iframe.bundle.js.map