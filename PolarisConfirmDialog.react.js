__d("PolarisConfirmDialog.react", ["fbt", "IGCoreDialog.react", "IGDSBox.react", "IGDSSpinner.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useEffect;

    function d(e) {
        var t = o("react-compiler-runtime").c(22),
            n = e.body,
            a = e.cancelLabel,
            i = e.confirmLabel,
            l = e.destructiveConfirm,
            d = e.onClose,
            m = e.onComponentDidMount,
            p = e.onConfirm,
            _ = e.onModalClose,
            f = e.ref,
            g = e.requestInFlight,
            h = e.title,
            y;
        t[0] !== a ? (y = a === void 0 ? s._( /*BTDS*/ "Cancel") : a, t[0] = a, t[1] = y) : y = t[1];
        var C = y,
            b;
        t[2] !== i ? (b = i === void 0 ? s._( /*BTDS*/ "Okay") : i, t[2] = i, t[3] = b) : b = t[3];
        var v = b,
            S, R;
        t[4] !== m ? (S = function() {
            m && m()
        }, R = [m], t[4] = m, t[5] = S, t[6] = R) : (S = t[5], R = t[6]), c(S, R);
        var L = l === !0,
            E = _ || d,
            k;
        t[7] !== v || t[8] !== p || t[9] !== g || t[10] !== L ? (k = p && v !== void 0 && u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
            color: L ? "ig-error-or-destructive" : "ig-primary-button",
            "data-testid": void 0,
            onClick: g === !0 ? void 0 : p,
            children: g === !0 ? u.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                position: "relative",
                children: u.jsx(r("IGDSSpinner.react"), {
                    size: "small"
                })
            }) : v
        }), t[7] = v, t[8] = p, t[9] = g, t[10] = L, t[11] = k) : k = t[11];
        var I;
        t[12] !== C || t[13] !== d ? (I = d && C !== void 0 && u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
            onClick: d,
            children: C
        }), t[12] = C, t[13] = d, t[14] = I) : I = t[14];
        var T;
        return t[15] !== n || t[16] !== f || t[17] !== E || t[18] !== k || t[19] !== I || t[20] !== h ? (T = u.jsxs(o("IGCoreDialog.react").IGCoreDialog, {
            body: n,
            onModalClose: E,
            ref: f,
            title: h,
            children: [k, I]
        }), t[15] = n, t[16] = f, t[17] = E, t[18] = k, t[19] = I, t[20] = h, t[21] = T) : T = t[21], T
    }
    l.default = d
}), 226)