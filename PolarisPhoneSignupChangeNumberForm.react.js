__d("PolarisPhoneSignupChangeNumberForm.react", ["fbt", "IGDSBox.react", "PolarisGenericStrings", "PolarisIGCoreButton.react", "PolarisSlimTextInput.react", "isStringNullOrEmpty", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useEffect,
        m = c.useRef,
        p = c.useState,
        _ = "phoneSignupConfirmErrorAlert",
        f = s._( /*BTDS*/ "New phone number");

    function g(e) {
        var t = o("react-compiler-runtime").c(35),
            n = e.errorMessage,
            a = e.initialPhoneNumber,
            i = e.onGoBackClick,
            l = e.onSubmit,
            c = e.requestInFlight,
            g = m(null),
            h = p(""),
            y = h[0],
            C = h[1],
            b, v;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (b = function() {
            var e;
            (e = g.current) == null || e.focus()
        }, v = [], t[0] = b, t[1] = v) : (b = t[0], v = t[1]), d(b, v);
        var S;
        t[2] !== y || t[3] !== l ? (S = function(t) {
            t.preventDefault(), l(y)
        }, t[2] = y, t[3] = l, t[4] = S) : S = t[4];
        var R = S,
            L;
        t[5] === Symbol.for("react.memo_cache_sentinel") ? (L = function(t) {
            C(t.target.value)
        }, t[5] = L) : L = t[5];
        var E = L,
            k, I, T, D, x, $;
        t[6] === Symbol.for("react.memo_cache_sentinel") ? (I = {
            className: "x889kno xyri2b x1a8lsjc x1c1uobl"
        }, T = u.jsx("h2", {
            className: "x972fbf x10w94by x1qhh985 x14e42zd x1lliihq xln7xf2 x1jchvi3 x1s688f xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x2b8uid x11njtxf",
            children: s._( /*BTDS*/ "Change phone number")
        }), D = {
            className: "x972fbf x10w94by x1qhh985 x14e42zd x1lliihq xln7xf2 x1f6kntn x1fcty0u xd4r4e8 xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x2b8uid x11njtxf"
        }, x = u.jsx("span", {
            className: "x972fbf x10w94by x1qhh985 x14e42zd x5n08af xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf",
            children: s._( /*BTDS*/ "Current phone number:")
        }), $ = u.jsx("br", {}), k = {
            className: "x972fbf x10w94by x1qhh985 x14e42zd x1roi4f4 xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf"
        }, t[6] = k, t[7] = I, t[8] = T, t[9] = D, t[10] = x, t[11] = $) : (k = t[6], I = t[7], T = t[8], D = t[9], x = t[10], $ = t[11]);
        var P;
        t[12] !== a ? (P = u.jsxs("p", babelHelpers.extends({}, D, {
            children: [x, $, u.jsx("span", babelHelpers.extends({}, k, {
                children: a
            }))]
        })), t[12] = a, t[13] = P) : P = t[13];
        var N;
        t[14] === Symbol.for("react.memo_cache_sentinel") ? (N = {
            className: "x972fbf x10w94by x1qhh985 x14e42zd x78zum5 xdt5ytf xln7xf2 xk390pu xdj266r x14z9mp x1lziwak x1yztbdb xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf"
        }, t[14] = N) : N = t[14];
        var M;
        t[15] === Symbol.for("react.memo_cache_sentinel") ? (M = "xdj266r x11gldyt x1iymm2a x11hdunq", t[15] = M) : M = t[15];
        var w;
        t[16] !== y ? (w = u.jsx(r("PolarisSlimTextInput.react"), {
            "aria-label": f,
            "aria-required": "true",
            autoCapitalize: "off",
            autoCorrect: "off",
            className: M,
            name: "newPhoneNumber",
            onChange: E,
            placeholder: f,
            ref: g,
            type: "tel",
            value: y
        }), t[16] = y, t[17] = w) : w = t[17];
        var A;
        t[18] === Symbol.for("react.memo_cache_sentinel") ? (A = s._( /*BTDS*/ "Change"), t[18] = A) : A = t[18];
        var F;
        t[19] !== R || t[20] !== c ? (F = u.jsx(r("IGDSBox.react"), {
            marginBottom: 4,
            marginEnd: 10,
            marginStart: 10,
            position: "relative",
            children: u.jsx(r("PolarisIGCoreButton.react"), {
                loading: c,
                onClick: R,
                children: A
            })
        }), t[19] = R, t[20] = c, t[21] = F) : F = t[21];
        var O;
        t[22] !== R || t[23] !== w || t[24] !== F ? (O = u.jsxs("form", babelHelpers.extends({}, N, {
            method: "POST",
            onSubmit: R,
            children: [w, F]
        })), t[22] = R, t[23] = w, t[24] = F, t[25] = O) : O = t[25];
        var B;
        t[26] !== n ? (B = !r("isStringNullOrEmpty")(n) && u.jsx("div", {
            className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 xkmlbd1 x78zum5 xdt5ytf x2lah0s xln7xf2 x1f6kntn xd4r4e8 xdj266r x11gldyt xyorhqc x11hdunq xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x2b8uid x11njtxf",
            children: u.jsx("p", {
                "aria-atomic": "true",
                id: _,
                role: "alert",
                children: n
            })
        }), t[26] = n, t[27] = B) : B = t[27];
        var W;
        t[28] !== i ? (W = u.jsx(r("PolarisIGCoreButton.react"), {
            borderless: !0,
            onClick: i,
            children: o("PolarisGenericStrings").GO_BACK
        }), t[28] = i, t[29] = W) : W = t[29];
        var q;
        return t[30] !== P || t[31] !== O || t[32] !== B || t[33] !== W ? (q = u.jsxs("div", babelHelpers.extends({}, I, {
            children: [T, P, O, B, W]
        })), t[30] = P, t[31] = O, t[32] = B, t[33] = W, t[34] = q) : q = t[34], q
    }
    l.default = g
}), 226)