__d("usePasskeyUpsellEligibilityCheck", ["FXAccountsCenterPasskeyCreationUpsellRoot.entrypoint", "RelayHooks", "useCDSEntryPointDialog", "usePasskeyUpsellEligibilityCheckMutation.graphql"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e !== void 0 ? e : e = n("usePasskeyUpsellEligibilityCheckMutation.graphql");

    function u() {
        var e = o("RelayHooks").useMutation(s),
            t = e[0],
            n = r("useCDSEntryPointDialog")(r("FXAccountsCenterPasskeyCreationUpsellRoot.entrypoint"), {
                entrypoint: "post_reauth"
            }),
            a = n[0],
            i = n[1],
            l = n[2],
            u = n[3];
        return function(e, n) {
            t({
                onCompleted: function(t) {
                    t.xfb_upsell_passkey_post_reauth === !0 ? a({
                        next: null,
                        onSuccess: n,
                        variant: "dialog"
                    }, n) : n()
                },
                onError: function(t) {
                    n()
                },
                variables: {
                    encryptedContext: e
                }
            })
        }
    }
    l.default = u
}), 98)