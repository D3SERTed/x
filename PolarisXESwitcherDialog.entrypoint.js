__d("PolarisXESwitcherDialog.entrypoint", ["JSResourceForInteraction", "PolarisXESwitcherDialogQuery$Parameters"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function(t) {
            return {
                queries: {
                    polarisXESwitcherDialogQuery: {
                        parameters: r("PolarisXESwitcherDialogQuery$Parameters"),
                        variables: {
                            accounts: t.routeParams.accounts
                        }
                    }
                }
            }
        },
        root: r("JSResourceForInteraction")("PolarisXESwitcherDialog.react").__setRef("PolarisXESwitcherDialog.entrypoint")
    };
    l.default = e
}), 98)