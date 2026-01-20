__d("CometIXTInstagramCDSXfacUniversalTriggerEntryPoint.entrypoint", ["CometIXTInstagramCDSXfacUniversalTriggerRootQuery$Parameters", "JSResourceForInteraction", "WebPixelRatio", "react", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = r("react")),
        u = {
            getPreloadProps: function(t) {
                return {
                    queries: {
                        reference: {
                            parameters: r("CometIXTInstagramCDSXfacUniversalTriggerRootQuery$Parameters"),
                            variables: {
                                input: babelHelpers.extends({}, t, {
                                    trigger_session_id: r("uuidv4")()
                                }),
                                scale: o("WebPixelRatio").get()
                            }
                        }
                    }
                }
            },
            root: r("JSResourceForInteraction")("CometIXTInstagramCDSXfacUniversalTriggerRoot.react").__setRef("CometIXTInstagramCDSXfacUniversalTriggerEntryPoint.entrypoint")
        },
        c = u;
    l.default = c
}), 98)