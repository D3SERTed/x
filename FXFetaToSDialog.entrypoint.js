__d("FXFetaToSDialog.entrypoint", ["FXFetaToSDialogRootQuery$Parameters", "JSResourceForInteraction"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function(t) {
            return {
                queries: {
                    query: {
                        options: {
                            fetchPolicy: "store-and-network"
                        },
                        parameters: r("FXFetaToSDialogRootQuery$Parameters"),
                        variables: {}
                    }
                }
            }
        },
        root: r("JSResourceForInteraction")("FXFetaToSDialog.react").__setRef("FXFetaToSDialog.entrypoint")
    };
    l.default = e
}), 98)