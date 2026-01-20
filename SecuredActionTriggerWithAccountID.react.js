__d("SecuredActionTriggerWithAccountID.react", ["CometRouteURL", "react", "useCometEntryPointDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef;

    function d(e) {
        var t = e.accountID,
            n = e.accountType,
            a = e.categoryName,
            i = e.entrypoint,
            l = e.onCancel,
            s = e.onExit,
            d = e.onFailure,
            m = e.onSuccess,
            p = e.reauthContentType,
            _ = e.sensitiveAction,
            f = o("CometRouteURL").useRouteURL(),
            g = r("useCometEntryPointDialog")(i, {
                account_id: t,
                account_type: n,
                category_name: a,
                reauth_content_type: p,
                return_uri: f,
                sensitive_action: _
            }),
            h = g[0],
            y = c(!0);
        u(function() {
            y.current && h({
                accountID: t,
                accountType: n,
                categoryName: a,
                onCancel: l,
                onExit: s,
                onFailure: d,
                onSuccess: m,
                reauthContentType: p,
                sensitiveAction: _
            }), y.current = !1
        }, [h, t, n, a, s, m, l, d, p, _])
    }
    l.default = d
}), 98)