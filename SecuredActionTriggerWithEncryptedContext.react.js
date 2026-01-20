__d("SecuredActionTriggerWithEncryptedContext.react", ["XMDSDialogLoadingState.react", "Xfac_XFACAppealType", "getGraphQLEnumSafe", "nullthrows", "react", "useCometEntryPointDialog", "useIXTXfacUniversalTriggerCDSDialog", "usePasskeyUpsellEligibilityCheck"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useRef,
        m = function(t) {
            return s.jsx(r("XMDSDialogLoadingState.react"), {
                onClose: t,
                withCloseButton: !1
            })
        };

    function p(e, t) {
        var n = r("useIXTXfacUniversalTriggerCDSDialog")({
                security_token: e,
                trigger_event_type: "XFAC_UNIVERSAL_ENTRY_ORGANIC_SENSITIVE_ACTIONS",
                xfac_appeal_type: r("nullthrows")(r("getGraphQLEnumSafe")(r("Xfac_XFACAppealType"), 37)),
                xfac_config: t
            }, void 0, void 0, m),
            o = n[0],
            a = n[1];
        return o
    }

    function _(e) {
        var t = e.encryptedContext,
            n = e.entrypoint,
            o = e.flow,
            a = e.onExit,
            i = e.onSuccess,
            l = e.useXFAC,
            s = l === void 0 ? !1 : l,
            u = e.xfacConfig,
            m = p(t, u),
            _ = r("usePasskeyUpsellEligibilityCheck")(),
            f = r("useCometEntryPointDialog")(n, {
                encryptedContext: t,
                flow: o
            }),
            g = f[0],
            h = d(!0);
        c(function() {
            h.current && (s ? m({
                flowCallbacks: {
                    onClose: a,
                    onComplete: function() {
                        _(t, i)
                    }
                }
            }) : g({
                routeProps: {
                    encryptedContext: t,
                    flow: o,
                    onExit: a,
                    onSuccess: function() {
                        return _(t, i)
                    }
                }
            })), h.current = !1
        }, [g, t, o, a, i, m, s, _])
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = _
}), 98)