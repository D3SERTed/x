__d("FXFetaPreMigrationDialog.entrypoint", ["FXFetaPreMigrationDialogRootQuery$Parameters", "JSResourceForInteraction"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function(t) {
            return {
                queries: {
                    query: {
                        options: {
                            fetchPolicy: "store-and-network"
                        },
                        parameters: r("FXFetaPreMigrationDialogRootQuery$Parameters"),
                        variables: {}
                    }
                }
            }
        },
        root: r("JSResourceForInteraction")("FXFetaPreMigrationDialog.react").__setRef("FXFetaPreMigrationDialog.entrypoint")
    };
    l.default = e
}), 98)