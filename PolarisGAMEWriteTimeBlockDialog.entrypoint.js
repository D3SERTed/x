__d("PolarisGAMEWriteTimeBlockDialog.entrypoint", ["JSResourceForInteraction", "PolarisGAMEWriteTimeBlockDialogQuery$Parameters"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function(t) {
            return {
                queries: {
                    PolarisGAMEWriteTimeBlockDialogQuery: {
                        parameters: r("PolarisGAMEWriteTimeBlockDialogQuery$Parameters"),
                        variables: {
                            enforcement_transparency_instance_identifier: t.routeParams.enforcement_transparency_instance_identifier
                        }
                    }
                }
            }
        },
        root: r("JSResourceForInteraction")("PolarisGAMEWriteTimeBlockDialog.react").__setRef("PolarisGAMEWriteTimeBlockDialog.entrypoint")
    };
    l.default = e
}), 98)