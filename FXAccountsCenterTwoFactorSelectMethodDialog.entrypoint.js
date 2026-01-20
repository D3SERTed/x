__d("FXAccountsCenterTwoFactorSelectMethodDialog.entrypoint", ["FXAccountsCenterTwoFactorSelectMethodDialogQuery$Parameters", "JSResourceForInteraction", "getFXClientInterfaceName.entrypoint"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            getPreloadProps: function(t) {
                return {
                    queries: {
                        query: {
                            options: {
                                fetchPolicy: "store-and-network"
                            },
                            parameters: r("FXAccountsCenterTwoFactorSelectMethodDialogQuery$Parameters"),
                            variables: {
                                account_id: t.accountID,
                                account_type: t.accountType,
                                interface: r("getFXClientInterfaceName.entrypoint")()
                            }
                        }
                    }
                }
            },
            root: r("JSResourceForInteraction")("FXAccountsCenterTwoFactorSelectMethodDialog.react").__setRef("FXAccountsCenterTwoFactorSelectMethodDialog.entrypoint")
        },
        s = e;
    l.default = s
}), 98)