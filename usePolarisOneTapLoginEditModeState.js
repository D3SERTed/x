__d("usePolarisOneTapLoginEditModeState", ["CometRelay", "PolarisLoginLogger", "react", "react-compiler-runtime", "usePolarisOneTapLoginEditModeStateQuery.graphql"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (s || (s = o("react"))).useCallback;

    function c() {
        var t, r, a = o("react-compiler-runtime").c(7),
            i = o("CometRelay").useRelayEnvironment(),
            l, s;
        a[0] === Symbol.for("react.memo_cache_sentinel") ? (l = e !== void 0 ? e : e = n("usePolarisOneTapLoginEditModeStateQuery.graphql"), s = {}, a[0] = l, a[1] = s) : (l = a[0], s = a[1]);
        var u = o("CometRelay").useClientQuery(l, s),
            c;
        a[2] !== i ? (c = function(t) {
            o("CometRelay").commitLocalUpdate(i, function(e) {
                e.getRoot().getOrCreateLinkedRecord("xdt_viewer", "XDTViewer").getOrCreateLinkedRecord("one_tap_login", "PolarisOneTapLogin").setValue(t, "edit_mode")
            }), o("PolarisLoginLogger").logLoginEvent({
                event_name: t ? "one_tap_login_done_editing_click" : "one_tap_login_manage_accounts_click",
                login_type: "device_based_login"
            })
        }, a[2] = i, a[3] = c) : c = a[3];
        var d = c,
            m = (t = u == null || (r = u.xdt_viewer) == null || (r = r.one_tap_login) == null ? void 0 : r.edit_mode) != null ? t : !1,
            p;
        return a[4] !== m || a[5] !== d ? (p = [m, d], a[4] = m, a[5] = d, a[6] = p) : p = a[6], p
    }
    l.default = c
}), 98)