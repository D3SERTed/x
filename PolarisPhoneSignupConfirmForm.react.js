__d("PolarisPhoneSignupConfirmForm.react", ["fbt", "IGDSBox.react", "IGDSButton.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisGenericStrings", "PolarisIGCoreButton.react", "PolarisLabeledTextInput.react", "PolarisMultiSignupConstants", "PolarisReactRedux.react", "PolarisRegistrationLogger", "PolarisSlimTextInput.react", "qex", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useCallback,
        m = c.useEffect,
        p = c.useRef,
        _ = c.useState,
        f = "phoneSignupConfirmErrorAlert",
        g = "confirmationCodeDescription",
        h = s._( /*BTDS*/ "Just one more step");

    function y(e) {
        return s._( /*BTDS*/ "Enter the 6-digit code we sent to: {phone number}", [s._param("phone number", e)])
    }

    function C(e) {
        return s._( /*BTDS*/ "Enter the 6-digit code we sent to {phone number}.", [s._param("phone number", e)])
    }
    var b = s._( /*BTDS*/ "Resend code"),
        v = s._( /*BTDS*/ "Change number"),
        S = s._( /*BTDS*/ "Confirmation code"),
        R = "######",
        L = s._( /*BTDS*/ "Confirm");

    function E(e, t) {
        return u.jsx("div", {
            className: t,
            children: u.jsx("p", {
                "aria-atomic": "true",
                id: f,
                role: "alert",
                children: e
            })
        })
    }
    E.displayName = E.name + " [from " + i.id + "]";

    function k(e) {
        var t = o("react-compiler-runtime").c(70),
            n = e.errorMessage,
            a = e.onChangeNumberClick,
            i = e.onResendClick,
            l = e.onSubmit,
            c = e.pageIdentifier,
            d = e.phoneNumber,
            f = e.requestInFlight,
            E = e.shouldShowRedesignedSignup,
            k = e.successMessage,
            x = E === void 0 ? !1 : E,
            $ = _(""),
            P = $[0],
            N = $[1],
            M = _(!1),
            w = M[0],
            A = M[1],
            F = p(null),
            O = _(!1),
            B = O[0],
            W = O[1],
            q, U;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (q = function() {
            (F == null ? void 0 : F.current) != null && F.current.focus()
        }, U = [], t[0] = q, t[1] = U) : (q = t[0], U = t[1]), m(q, U);
        var V = D,
            H = T,
            G = o("PolarisReactRedux.react").useSelector(I),
            z;
        t[2] !== P || t[3] !== l || t[4] !== G ? (z = function() {
            o("PolarisRegistrationLogger").logRegistrationEvent({
                contactpoint_type: "phone",
                event_name: "twofac_form_next_clicked"
            });
            var e = P.replace(/\s+/g, "");
            if ((G == null ? void 0 : G.fields) != null) {
                var t = Object.keys(G.fields).reduce(function(e, t) {
                    var n, r = (n = G.fields[t]) == null ? void 0 : n.value;
                    return r != null && t !== "optIntoOneTap" && (e[t] = r), e
                }, {});
                t.twofac = e, l(t)
            }
        }, t[2] = P, t[3] = l, t[4] = G, t[5] = z) : z = t[5];
        var j = z,
            K;
        t[6] === Symbol.for("react.memo_cache_sentinel") ? (K = function(t) {
            var e = t.target.value;
            e.match(/^[0-9 ]*$/) && N(e)
        }, t[6] = K) : K = t[6];
        var Q = K,
            X;
        t[7] !== P.length || t[8] !== j || t[9] !== w ? (X = function() {
            w || P.length === o("PolarisMultiSignupConstants").TWO_FAC_CODE_MIN_LENGTH && r("qex")._("2156") === !0 && (A(!0), j())
        }, t[7] = P.length, t[8] = j, t[9] = w, t[10] = X) : X = t[10];
        var Y;
        t[11] !== P || t[12] !== j || t[13] !== w ? (Y = [P, j, w], t[11] = P, t[12] = j, t[13] = w, t[14] = Y) : Y = t[14], m(X, Y);
        var J;
        t[15] === Symbol.for("react.memo_cache_sentinel") ? (J = {
            className: "x889kno xyri2b x1a8lsjc x1c1uobl"
        }, t[15] = J) : J = t[15];
        var Z;
        t[16] !== x ? (Z = u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginTop: 2,
            position: "relative",
            children: x ? u.jsx(r("IGDSText.react"), {
                color: "primaryText",
                size: "title",
                textAlign: "center",
                weight: "bold",
                children: h
            }) : u.jsx(r("IGDSText.react"), {
                size: "label",
                textAlign: "center",
                weight: "semibold",
                children: h
            })
        }), t[16] = x, t[17] = Z) : Z = t[17];
        var ee = x ? 1 : 4,
            te = x ? 2 : 4,
            ne;
        t[18] !== d || t[19] !== x ? (ne = x ? C(d) : y(d), t[18] = d, t[19] = x, t[20] = ne) : ne = t[20];
        var re;
        t[21] !== ne ? (re = u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
            textAlign: "center",
            children: ne
        }), t[21] = ne, t[22] = re) : re = t[22];
        var oe;
        t[23] !== ee || t[24] !== te || t[25] !== re ? (oe = u.jsx(r("IGDSBox.react"), {
            marginBottom: ee,
            marginTop: te,
            position: "relative",
            children: re
        }), t[23] = ee, t[24] = te, t[25] = re, t[26] = oe) : oe = t[26];
        var ae;
        t[27] !== i || t[28] !== x ? (ae = x === !0 && u.jsx(r("IGDSBox.react"), {
            display: "inlineBlock",
            marginBottom: 5,
            position: "relative",
            children: u.jsx(r("IGDSButton.react"), {
                display: "block",
                label: b,
                onClick: function(t) {
                    i(t)
                },
                variant: "primary_link"
            })
        }), t[27] = i, t[28] = x, t[29] = ae) : ae = t[29];
        var ie;
        t[30] !== oe || t[31] !== ae || t[32] !== Z ? (ie = u.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            id: g,
            paddingX: 7,
            position: "relative",
            children: [Z, oe, ae]
        }), t[30] = oe, t[31] = ae, t[32] = Z, t[33] = ie) : ie = t[33];
        var le;
        t[34] === Symbol.for("react.memo_cache_sentinel") ? (le = {
            className: "x972fbf x10w94by x1qhh985 x14e42zd x78zum5 xdt5ytf xln7xf2 xk390pu xdj266r x14z9mp x1lziwak x1yztbdb xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf"
        }, t[34] = le) : le = t[34];
        var se;
        t[35] !== j ? (se = function(t) {
            t.preventDefault(), j()
        }, t[35] = j, t[36] = se) : se = t[36];
        var ue;
        t[37] !== P || t[38] !== B || t[39] !== c || t[40] !== x ? (ue = x === !0 ? u.jsx(r("IGDSBox.react"), {
            marginBottom: 4,
            paddingX: 7,
            children: u.jsx("div", babelHelpers.extends({}, {
                0: {
                    className: "x6s0dn4 x7r02ix x1yvgwvq xjd31um x1ixjvfu xwt6s21 x1obq294 x5a5i1n xde0f50 x15x8krk x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x5n08af x78zum5 x1q0g3np xvs91rp x1n2onr6 xh8yej3"
                },
                1: {
                    className: "x6s0dn4 x7r02ix x1obq294 x5a5i1n xde0f50 x15x8krk x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x5n08af x78zum5 x1q0g3np xvs91rp x1n2onr6 xh8yej3 x19gtwsn xhpglom x1xp9za0 x1fqc88y"
                }
            } [!!B << 0], {
                children: u.jsx(r("PolarisLabeledTextInput.react"), {
                    "aria-label": S,
                    autoComplete: "off",
                    isRedesignedSignupFieldInput: !0,
                    maxLength: 8,
                    name: "phone_confirmation_code",
                    onBlur: function() {
                        return W(!1)
                    },
                    onChange: Q,
                    onFocus: function() {
                        W(!0), o("PolarisRegistrationLogger").logRegistrationEvent({
                            contactpoint_type: "phone",
                            containermodule: c,
                            event_name: "confirmation_interaction"
                        })
                    },
                    placeholder: S,
                    slimTextInputCol: !0,
                    type: "text",
                    value: P
                })
            }))
        }) : u.jsx(r("PolarisSlimTextInput.react"), {
            "aria-describedby": g,
            "aria-label": R,
            "aria-required": "true",
            autoCapitalize: "off",
            autoCorrect: "off",
            className: "xdj266r x11gldyt x1iymm2a x11hdunq",
            maxLength: 6,
            name: "confirmationCode",
            onChange: Q,
            onFocus: function() {
                o("PolarisRegistrationLogger").logRegistrationEvent({
                    contactpoint_type: "phone",
                    containermodule: c,
                    event_name: "confirmation_interaction"
                })
            },
            placeholder: R,
            ref: F,
            type: "tel",
            value: P
        }), t[37] = P, t[38] = B, t[39] = c, t[40] = x, t[41] = ue) : ue = t[41];
        var ce;
        t[42] !== P.length || t[43] !== n || t[44] !== j || t[45] !== a || t[46] !== f || t[47] !== x || t[48] !== k ? (ce = x === !0 ? u.jsxs(u.Fragment, {
            children: [u.jsx(r("IGDSBox.react"), {
                paddingX: 4,
                position: "relative",
                width: "100%",
                children: u.jsx(r("IGDSButton.react"), {
                    fullWidth: !0,
                    isDisabled: P.length < o("PolarisMultiSignupConstants").TWO_FAC_CODE_MIN_LENGTH || f,
                    isLoading: f,
                    label: o("PolarisGenericStrings").FINISH,
                    onClick: j
                })
            }), u.jsx(r("IGDSBox.react"), {
                marginTop: 2,
                paddingX: 4,
                position: "relative",
                width: "100%",
                children: u.jsx(r("PolarisIGCoreButton.react"), {
                    borderless: !1,
                    color: "ig-secondary-button",
                    fullWidth: !0,
                    onClick: a,
                    children: v
                })
            }), n != null && n !== "" && u.jsx(r("IGDSBox.react"), {
                marginTop: 4,
                position: "relative",
                children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                    color: "errorOrDestructive",
                    textAlign: "center",
                    children: n
                })
            }), k != null && k !== "" && u.jsx(r("IGDSBox.react"), {
                marginTop: 4,
                position: "relative",
                children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                    textAlign: "center",
                    children: k
                })
            })]
        }) : u.jsx(r("IGDSBox.react"), {
            marginBottom: 4,
            marginEnd: 10,
            marginStart: 10,
            position: "relative",
            children: u.jsx(r("PolarisIGCoreButton.react"), {
                loading: f,
                onClick: j,
                children: L
            })
        }), t[42] = P.length, t[43] = n, t[44] = j, t[45] = a, t[46] = f, t[47] = x, t[48] = k, t[49] = ce) : ce = t[49];
        var de;
        t[50] !== se || t[51] !== ue || t[52] !== ce ? (de = u.jsxs("form", babelHelpers.extends({}, le, {
            method: "POST",
            onSubmit: se,
            children: [ue, ce]
        })), t[50] = se, t[51] = ue, t[52] = ce, t[53] = de) : de = t[53];
        var me;
        t[54] !== n || t[55] !== x ? (me = !x && n != null && n !== "" && V(n), t[54] = n, t[55] = x, t[56] = me) : me = t[56];
        var pe;
        t[57] !== x || t[58] !== k ? (pe = !x && k != null && k !== "" && H(k), t[57] = x, t[58] = k, t[59] = pe) : pe = t[59];
        var _e;
        t[60] !== a || t[61] !== i || t[62] !== x ? (_e = !x && u.jsxs("div", {
            className: "x5n08af x1lliihq x1f6kntn x1fcty0u xd4r4e8 xdj266r x11gldyt x1yztbdb x11hdunq x2b8uid",
            children: [u.jsx(r("PolarisIGCoreButton.react"), {
                borderless: !0,
                onClick: a,
                children: s._( /*BTDS*/ "Change Number")
            }), " | ", u.jsx(r("PolarisIGCoreButton.react"), {
                borderless: !0,
                onClick: i,
                children: s._( /*BTDS*/ "Request New Code")
            })]
        }), t[60] = a, t[61] = i, t[62] = x, t[63] = _e) : _e = t[63];
        var fe;
        return t[64] !== ie || t[65] !== de || t[66] !== me || t[67] !== pe || t[68] !== _e ? (fe = u.jsxs("div", babelHelpers.extends({}, J, {
            children: [ie, de, me, pe, _e]
        })), t[64] = ie, t[65] = de, t[66] = me, t[67] = pe, t[68] = _e, t[69] = fe) : fe = t[69], fe
    }

    function I(e) {
        var t;
        return (t = e.auth.signup) == null ? void 0 : t.signupResult
    }

    function T(e) {
        return E(e, "x1f6kntn xd4r4e8 xdj266r x11gldyt xyorhqc x11hdunq x2b8uid x5n08af")
    }

    function D(e) {
        return E(e, "x1f6kntn xd4r4e8 xdj266r x11gldyt xyorhqc x11hdunq x2b8uid xkmlbd1")
    }
    l.default = k
}), 226)