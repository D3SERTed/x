__d("SentryBlockGAMEEnforcementDialog.react", ["IGDSDialogLegacy.react", "IGWebBloksApp", "InstagramWebBloksDialogContext.react", "PolarisNavigationUtils", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useMemo;

    function m(e) {
        var t = o("react-compiler-runtime").c(20),
            n = e.modal,
            a = e.onClose,
            i = p,
            l;
        t[0] !== a ? (l = {
            onClose: function(t) {
                a == null || a()
            }
        }, t[0] = a, t[1] = l) : l = t[1];
        var u = l,
            c = n == null ? void 0 : n.action,
            d = n == null ? void 0 : n.feedback_appeal_label,
            m = n == null ? void 0 : n.message,
            _ = n == null ? void 0 : n.title,
            f = n == null ? void 0 : n.restriction_enrollment_data,
            g;
        t[2] !== n ? (g = (n == null ? void 0 : n.feedback_ignore_label) != null && {
            feedback_ignore_label: n.feedback_ignore_label
        }, t[2] = n, t[3] = g) : g = t[3];
        var h;
        t[4] !== c || t[5] !== d || t[6] !== m || t[7] !== _ || t[8] !== f || t[9] !== g ? (h = babelHelpers.extends({
            feedback_action: c,
            feedback_appeal_label: d,
            feedback_message: m,
            feedback_title: _,
            restriction_enrollment_data: f
        }, g), t[4] = c, t[5] = d, t[6] = m, t[7] = _, t[8] = f, t[9] = g, t[10] = h) : h = t[10];
        var y = h,
            C;
        t[11] === Symbol.for("react.memo_cache_sentinel") ? (C = {
            "bk.action.navigation.OpenUrl": i,
            "bk.action.navigation.OpenUrlV2": i,
            "ig.action.navigation.OpenUrl": i,
            "ig.action.navigation.OpenUrlSupportsDfa": i
        }, t[11] = C) : C = t[11];
        var b;
        t[12] !== y ? (b = s.jsx(r("IGWebBloksApp"), {
            actionOverrides: C,
            appId: "com.bloks.www.instagram.igwb.exp.enforcement.dialog",
            params: y
        }), t[12] = y, t[13] = b) : b = t[13];
        var v;
        t[14] !== u || t[15] !== b ? (v = s.jsx(r("InstagramWebBloksDialogContext.react").Provider, {
            value: u,
            children: b
        }), t[14] = u, t[15] = b, t[16] = v) : v = t[16];
        var S;
        return t[17] !== a || t[18] !== v ? (S = s.jsx(r("IGDSDialogLegacy.react"), {
            onClose: a,
            children: v
        }), t[17] = a, t[18] = v, t[19] = S) : S = t[19], S
    }

    function p(e, t) {
        return o("PolarisNavigationUtils").openURLWithFullPageReload(t)
    }
    l.default = m
}), 98)