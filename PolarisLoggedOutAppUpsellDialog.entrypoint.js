__d("PolarisLoggedOutAppUpsellDialog.entrypoint", ["JSResourceForInteraction", "PolarisLoggedOutAppUpsellDialogQuery$Parameters"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function(t) {
            var e = t.triggeringUserId;
            return {
                queries: {
                    queryRef: {
                        parameters: r("PolarisLoggedOutAppUpsellDialogQuery$Parameters"),
                        variables: {
                            id: e,
                            skip_user: e == null
                        }
                    }
                }
            }
        },
        root: r("JSResourceForInteraction")("PolarisLoggedOutAppUpsellDialog.react").__setRef("PolarisLoggedOutAppUpsellDialog.entrypoint")
    };
    l.default = e
}), 98)