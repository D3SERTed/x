__d("PolarisStopDeletionDialog.react", ["IGCoreDialog.react", "PolarisLoginLogger", "PolarisStopDeletionDialogStrings", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useEffect;

    function c(e) {
        var t = o("react-compiler-runtime").c(26),
            n = e.isFeta,
            r = e.onClose,
            a = e.onStopDeletion,
            i = e.stopDeletionDate,
            l = e.stopDeletionNonce,
            c = e.username,
            m = n === void 0 ? !1 : n,
            p;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (p = [], t[0] = p) : p = t[0], u(d, p);
        var _;
        t[1] !== m || t[2] !== i || t[3] !== c ? (_ = o("PolarisStopDeletionDialogStrings").getDeletionBodyText(c, i, m), t[1] = m, t[2] = i, t[3] = c, t[4] = _) : _ = t[4];
        var f;
        t[5] !== m || t[6] !== c ? (f = o("PolarisStopDeletionDialogStrings").getDeletionTitleText(c, m), t[5] = m, t[6] = c, t[7] = f) : f = t[7];
        var g;
        t[8] !== a || t[9] !== l ? (g = function() {
            return a(l)
        }, t[8] = a, t[9] = l, t[10] = g) : g = t[10];
        var h;
        t[11] !== m ? (h = o("PolarisStopDeletionDialogStrings").getDeletionKeepAccountText(m), t[11] = m, t[12] = h) : h = t[12];
        var y;
        t[13] !== g || t[14] !== h ? (y = s.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
            color: "ig-primary-button",
            onClick: g,
            children: h
        }), t[13] = g, t[14] = h, t[15] = y) : y = t[15];
        var C;
        t[16] !== m ? (C = o("PolarisStopDeletionDialogStrings").getDeletionBackToLoginText(m), t[16] = m, t[17] = C) : C = t[17];
        var b;
        t[18] !== r || t[19] !== C ? (b = s.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
            onClick: r,
            children: C
        }), t[18] = r, t[19] = C, t[20] = b) : b = t[20];
        var v;
        return t[21] !== _ || t[22] !== f || t[23] !== y || t[24] !== b ? (v = s.jsxs(o("IGCoreDialog.react").IGCoreDialog, {
            body: _,
            title: f,
            children: [y, b]
        }), t[21] = _, t[22] = f, t[23] = y, t[24] = b, t[25] = v) : v = t[25], v
    }

    function d() {
        o("PolarisLoginLogger").logLoginEvent({
            event_category: "stop_account_deletion_init",
            event_flow: "login_manual",
            event_name: "stop_account_deletion_dialog_shown",
            event_step: "stop_account_deletion"
        })
    }
    l.default = c
}), 98)