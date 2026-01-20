__d("PolarisUnfollowDialogContent.react", ["fbt", "IGCoreDialog.react", "IGDSTextVariants.react", "PolarisGenericStrings", "PolarisProfileStrings", "PolarisUserAvatar.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(23),
            n = e.isUserPrivate,
            a = e.onCancel,
            i = e.onUnfollow,
            l = e.profilePictureSize,
            s = e.profilePictureUrl,
            c = e.username,
            m;
        t[0] !== n || t[1] !== c ? (m = d(n, c), t[0] = n, t[1] = c, t[2] = m) : m = t[2];
        var p = m,
            _, f, g;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
            className: "x78zum5 xdt5ytf"
        }, f = {
            className: "x78zum5 xdt5ytf x1miatn0 xsfy40s x1gan7if x1mfogq2"
        }, g = {
            className: "xamitd3 x1iymm2a"
        }, t[3] = _, t[4] = f, t[5] = g) : (_ = t[3], f = t[4], g = t[5]);
        var h;
        t[6] !== l || t[7] !== s || t[8] !== c ? (h = u.jsx("div", babelHelpers.extends({}, g, {
            children: u.jsx(r("PolarisUserAvatar.react"), {
                isLink: !1,
                profilePictureUrl: s,
                size: l,
                username: c
            })
        })), t[6] = l, t[7] = s, t[8] = c, t[9] = h) : h = t[9];
        var y;
        t[10] !== p ? (y = u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
            textAlign: "center",
            children: p
        }), t[10] = p, t[11] = y) : y = t[11];
        var C;
        t[12] !== h || t[13] !== y ? (C = u.jsxs("div", babelHelpers.extends({}, f, {
            children: [h, y]
        })), t[12] = h, t[13] = y, t[14] = C) : C = t[14];
        var b;
        t[15] !== i ? (b = u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
            color: "ig-error-or-destructive",
            "data-testid": void 0,
            onClick: i,
            children: o("PolarisProfileStrings").UNFOLLOW_TEXT
        }), t[15] = i, t[16] = b) : b = t[16];
        var v;
        t[17] !== a ? (v = u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
            onClick: a,
            children: o("PolarisGenericStrings").CANCEL_TEXT
        }), t[17] = a, t[18] = v) : v = t[18];
        var S;
        return t[19] !== C || t[20] !== b || t[21] !== v ? (S = u.jsxs("div", babelHelpers.extends({}, _, {
            children: [C, b, v]
        })), t[19] = C, t[20] = b, t[21] = v, t[22] = S) : S = t[22], S
    }

    function d(e, t) {
        if (t == null) return null;
        if (e === !1) return s._( /*BTDS*/ "Unfollow \u0040{username}?", [s._param("username", t)]);
        if (e === !0) return s._( /*BTDS*/ "If you change your mind, you'll have to request to follow \u0040{username} again.", [s._param("username", t)])
    }
    l.default = c
}), 226)