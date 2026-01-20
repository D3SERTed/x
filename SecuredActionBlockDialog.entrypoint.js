__d("SecuredActionBlockDialog.entrypoint", ["JSResourceForInteraction", "SecuredActionBlockDialogQuery$Parameters", "XFBSensitiveAction.facebook"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function(t) {
            var e = t.sensitive_action,
                n = null;
            return e != null && (n = r("XFBSensitiveAction.facebook").cast(e.toUpperCase())), {
                queries: {
                    query: {
                        options: {
                            fetchPolicy: "store-and-network"
                        },
                        parameters: r("SecuredActionBlockDialogQuery$Parameters"),
                        variables: {
                            accountType: "FACEBOOK",
                            sensitiveAction: n
                        }
                    }
                }
            }
        },
        root: r("JSResourceForInteraction")("SecuredActionBlockDialog.react").__setRef("SecuredActionBlockDialog.entrypoint")
    };
    l.default = e
}), 98)