__d("PolarisSlimSignupUsernameSuggestions.react", ["IGDSBox.react", "IGDSButton.react", "PolarisRegistrationLogger", "gkx", "isEmail", "polarisIsPhoneNumber", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useState,
        m = 38,
        p = 134;

    function _(e) {
        return e == null || e === "" ? null : r("isEmail")(e) ? "email" : r("polarisIsPhoneNumber")(e) ? "phone" : null
    }

    function f(e) {
        var t = o("react-compiler-runtime").c(28),
            n = e.emailOrPhone,
            a = e.onUsernameUpdate,
            i = e.pageIdentifier,
            l = e.shouldShowUsername,
            u = e.username,
            f = e.usernameSuggestions,
            h = l === void 0 ? !0 : l,
            y;
        t[0] !== f ? (y = f.filter(g), t[0] = f, t[1] = y) : y = t[1];
        var C = y,
            b = d(C),
            v = b[0],
            S = b[1],
            R = d(!1),
            L = R[0],
            E = R[1],
            k, I;
        t[2] !== C || t[3] !== i ? (k = function() {
            C.length > 0 && o("PolarisRegistrationLogger").logRegistrationEvent({
                containermodule: i,
                event_name: "username_suggestion_fetch_success"
            }), S(C)
        }, I = [C, i], t[2] = C, t[3] = i, t[4] = k, t[5] = I) : (k = t[4], I = t[5]), c(k, I);
        var T;
        t[6] !== C[0] || t[7] !== C.length || t[8] !== L || t[9] !== a || t[10] !== h || t[11] !== u ? (T = function() {
            if (!L) {
                if (u != null && u !== "") E(!0);
                else if (C.length > 0) {
                    var e, t = !h || ((e = r("gkx")("3317")) != null ? e : !1);
                    t && a(C[0]), E(!0)
                }
            }
        }, t[6] = C[0], t[7] = C.length, t[8] = L, t[9] = a, t[10] = h, t[11] = u, t[12] = T) : T = t[12];
        var D;
        if (t[13] !== C || t[14] !== L || t[15] !== a || t[16] !== h || t[17] !== u ? (D = [u, C, L, a, h], t[13] = C, t[14] = L, t[15] = a, t[16] = h, t[17] = u, t[18] = D) : D = t[18], c(T, D), C.length === 0 || !h) return null;
        var x;
        if (t[19] !== n || t[20] !== a || t[21] !== v) {
            var $;
            t[23] !== n || t[24] !== a ? ($ = function(t) {
                return s.jsx("div", {
                    className: "x13t61ll x1kchd1x x1u0fnx4 xbxn0j6 x6ikm8r x10wlt62 x1n2onr6",
                    style: {
                        height: m,
                        width: p
                    },
                    children: s.jsx(r("IGDSBox.react"), {
                        marginBottom: 2,
                        marginEnd: 1,
                        position: "relative",
                        children: s.jsx(r("IGDSButton.react"), {
                            label: t,
                            onClick: function() {
                                o("PolarisRegistrationLogger").logRegistrationEvent({
                                    contactpoint_type: _(n),
                                    event_name: "click_username_suggestions"
                                }), a(t)
                            },
                            variant: "secondary"
                        })
                    })
                }, t)
            }, t[23] = n, t[24] = a, t[25] = $) : $ = t[25], x = v.slice(0, 2).map($), t[19] = n, t[20] = a, t[21] = v, t[22] = x
        } else x = t[22];
        var P;
        return t[26] !== x ? (P = s.jsx(r("IGDSBox.react"), {
            direction: "row",
            height: m,
            marginEnd: 10,
            marginStart: 10,
            position: "relative",
            children: x
        }), t[26] = x, t[27] = P) : P = t[27], P
    }

    function g(e) {
        return e.length < 14
    }
    l.default = f
}), 98)