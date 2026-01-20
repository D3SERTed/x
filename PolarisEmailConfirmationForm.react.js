__d("PolarisEmailConfirmationForm.react", ["fbt", "ix", "IGCoreImage.react", "IGDSBox.react", "IGDSButton.react", "IGDSDialogFooter.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisAuthStrings", "PolarisGenericStrings", "PolarisIGCoreButton.react", "PolarisIGCoreTextInput.react", "PolarisLabeledTextInput.react", "PolarisReactRedux.react", "PolarisRegistrationLogger", "PolarisSignupActions", "qex", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react")),
        d = e,
        m = d.useCallback,
        p = d.useEffect,
        _ = d.useState,
        f = 6,
        g = s._( /*BTDS*/ "Email confirmation"),
        h = 350;

    function y(e) {
        var t, n, a = o("react-compiler-runtime").c(75),
            i = e.onSubmit,
            l = e.pageIdentifier,
            s = e.requestInFlight,
            d = e.shouldShowRedesignedSignup,
            m = e.signupNonSpecificError,
            y = e.style,
            b = d === void 0 ? !1 : d,
            v = y === void 0 ? "default" : y,
            S = o("PolarisReactRedux.react").useDispatch(),
            R = o("PolarisReactRedux.react").useSelector(C),
            L = (t = R == null || (n = R.fields.emailOrPhone) == null ? void 0 : n.value) != null ? t : "",
            E = _(""),
            k = E[0],
            I = E[1],
            T = _(!1),
            D = T[0],
            x = T[1],
            $ = _(!1),
            P = $[0],
            N = $[1],
            M = k.length < f || s,
            w = m;
        if (w == null && (R == null ? void 0 : R.fields) != null) {
            var A = R.fields,
                F = Object.keys(A).some(function(e) {
                    var t;
                    return ((t = A[e]) == null ? void 0 : t.error) != null
                });
            F && (w = o("PolarisAuthStrings").ERROR_SIGNUP_UNKNOWN)
        }
        var O;
        a[0] === Symbol.for("react.memo_cache_sentinel") ? (O = function(t) {
            I(t.target.value)
        }, a[0] = O) : O = a[0];
        var B = O,
            W;
        a[1] !== S ? (W = function() {
            S(o("PolarisSignupActions").returnToBaseSignupForm()), o("PolarisRegistrationLogger").logRegistrationEvent({
                contactpoint_type: "email",
                event_name: "back_button_clicked",
                step: "emailConfirmation"
            })
        }, a[1] = S, a[2] = W) : W = a[2];
        var q = W,
            U;
        a[3] !== S || a[4] !== L ? (U = function() {
            S(o("PolarisSignupActions").requestConfirmationEmailWithLogging(L, null, !0))
        }, a[3] = S, a[4] = L, a[5] = U) : U = a[5];
        var V = U,
            H;
        a[6] !== k || a[7] !== M || a[8] !== i || a[9] !== R ? (H = function() {
            if (!M && R != null) {
                var e = Object.keys(R.fields).reduce(function(e, t) {
                    var n, r = (n = R.fields[t]) == null ? void 0 : n.value;
                    return r != null && t !== "optIntoOneTap" && (e[t] = r), e
                }, {});
                e.emailConfirmationCode = k, i(e)
            }
        }, a[6] = k, a[7] = M, a[8] = i, a[9] = R, a[10] = H) : H = a[10];
        var G = H,
            z, j;
        a[11] !== l ? (z = function() {
            o("PolarisRegistrationLogger").logRegistrationEvent({
                contactpoint_type: "email",
                containermodule: l,
                event_name: "form_load",
                step: "emailConfirmation"
            })
        }, j = [l], a[11] = l, a[12] = z, a[13] = j) : (z = a[12], j = a[13]), p(z, j);
        var K;
        a[14] !== k.length || a[15] !== G || a[16] !== D ? (K = function() {
            D || k.length === f && r("qex")._("2155") === !0 && (x(!0), G())
        }, a[14] = k.length, a[15] = G, a[16] = D, a[17] = K) : K = a[17];
        var Q;
        a[18] !== k || a[19] !== G || a[20] !== D ? (Q = [k, G, D], a[18] = k, a[19] = G, a[20] = D, a[21] = Q) : Q = a[21], p(K, Q);
        var X;
        a[22] !== b ? (X = b !== !0 && c.jsx(r("IGCoreImage.react"), {
            alt: g,
            src: {
                dark: u("148908"),
                light: u("835354")
            }
        }), a[22] = b, a[23] = X) : X = a[23];
        var Y;
        a[24] !== b ? (Y = c.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginTop: 4,
            position: "relative",
            children: b === !0 ? c.jsx(r("IGDSText.react"), {
                color: "primaryText",
                size: "title",
                textAlign: "center",
                weight: "bold",
                children: o("PolarisAuthStrings").JUST_ONE_MORE_STEP_HEADER
            }) : c.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
                textAlign: "center",
                children: o("PolarisAuthStrings").EMAIL_CONFIRMATION_CODE_HEADER
            })
        }), a[24] = b, a[25] = Y) : Y = a[25];
        var J = b ? 2 : 4,
            Z;
        a[26] !== L ? (Z = o("PolarisAuthStrings").emailConfirmationCodeSubheader(L), a[26] = L, a[27] = Z) : Z = a[27];
        var ee;
        a[28] !== V ? (ee = c.jsx(r("IGDSButton.react"), {
            display: "block",
            label: o("PolarisAuthStrings").EMAIL_CONFIRMATION_RESEND_CODE,
            onClick: V,
            variant: "primary_link"
        }), a[28] = V, a[29] = ee) : ee = a[29];
        var te;
        a[30] !== Z || a[31] !== ee ? (te = c.jsxs(o("IGDSTextVariants.react").IGDSTextBody, {
            textAlign: "center",
            children: [Z, " ", ee]
        }), a[30] = Z, a[31] = ee, a[32] = te) : te = a[32];
        var ne;
        a[33] !== J || a[34] !== te ? (ne = c.jsx(r("IGDSBox.react"), {
            display: "inlineBlock",
            marginBottom: 4,
            marginTop: J,
            position: "relative",
            children: te
        }), a[33] = J, a[34] = te, a[35] = ne) : ne = a[35];
        var re;
        a[36] !== X || a[37] !== Y || a[38] !== ne ? (re = c.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            maxWidth: h,
            paddingX: 7,
            paddingY: 2,
            position: "relative",
            children: [X, Y, ne]
        }), a[36] = X, a[37] = Y, a[38] = ne, a[39] = re) : re = a[39];
        var oe;
        a[40] !== G ? (oe = function(t) {
            t.preventDefault(), G()
        }, a[40] = G, a[41] = oe) : oe = a[41];
        var ae;
        a[42] === Symbol.for("react.memo_cache_sentinel") ? (ae = c.jsx("input", {
            className: "x1s85apg",
            type: "submit"
        }), a[42] = ae) : ae = a[42];
        var ie = b ? 7 : 10,
            le;
        a[43] !== k || a[44] !== P || a[45] !== l || a[46] !== b ? (le = c.jsx(r("IGDSBox.react"), {
            position: "relative",
            width: "100%",
            children: b === !0 ? c.jsx("div", babelHelpers.extends({}, {
                0: {
                    className: "x6s0dn4 x7r02ix x1yvgwvq xjd31um x1ixjvfu xwt6s21 x1obq294 x5a5i1n xde0f50 x15x8krk x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x5n08af x78zum5 x1q0g3np xvs91rp x1n2onr6 xh8yej3"
                },
                1: {
                    className: "x6s0dn4 x7r02ix x1obq294 x5a5i1n xde0f50 x15x8krk x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x5n08af x78zum5 x1q0g3np xvs91rp x1n2onr6 xh8yej3 x19gtwsn xhpglom x1xp9za0 x1fqc88y"
                }
            } [!!P << 0], {
                children: c.jsx(r("PolarisLabeledTextInput.react"), {
                    "aria-label": o("PolarisAuthStrings").EMAIL_CONFIRMATION_CODE,
                    autoComplete: "off",
                    isRedesignedSignupFieldInput: !0,
                    maxLength: 8,
                    name: "email_confirmation_code",
                    onBlur: function() {
                        return N(!1)
                    },
                    onChange: B,
                    onFocus: function() {
                        N(!0), o("PolarisRegistrationLogger").logRegistrationEvent({
                            contactpoint_type: "email",
                            containermodule: l,
                            event_name: "confirmation_interaction"
                        })
                    },
                    placeholder: o("PolarisAuthStrings").EMAIL_CONFIRMATION_CODE,
                    slimTextInputCol: !0,
                    type: "text",
                    value: k
                })
            })) : c.jsx(r("PolarisIGCoreTextInput.react"), {
                "aria-label": o("PolarisAuthStrings").EMAIL_CONFIRMATION_CODE,
                autoComplete: "off",
                backgroundColor: "ig-secondary-background",
                maxLength: 8,
                name: "email_confirmation_code",
                onChange: B,
                onFocus: function() {
                    o("PolarisRegistrationLogger").logRegistrationEvent({
                        contactpoint_type: "email",
                        containermodule: l,
                        event_name: "confirmation_interaction"
                    })
                },
                placeholder: o("PolarisAuthStrings").EMAIL_CONFIRMATION_CODE,
                value: k
            })
        }), a[43] = k, a[44] = P, a[45] = l, a[46] = b, a[47] = le) : le = a[47];
        var se;
        a[48] !== M || a[49] !== q || a[50] !== G || a[51] !== s || a[52] !== b || a[53] !== v ? (se = v === "default" && c.jsxs(c.Fragment, {
            children: [c.jsx(r("IGDSBox.react"), {
                marginTop: 4,
                position: "relative",
                width: "100%",
                children: c.jsx(r("IGDSButton.react"), {
                    fullWidth: !0,
                    isDisabled: M,
                    isLoading: s,
                    label: b === !0 ? o("PolarisGenericStrings").FINISH : o("PolarisGenericStrings").NEXT,
                    onClick: G
                })
            }), b === !0 ? c.jsx(r("IGDSBox.react"), {
                marginTop: 2,
                position: "relative",
                width: "100%",
                children: c.jsx(r("PolarisIGCoreButton.react"), {
                    borderless: !1,
                    color: "ig-secondary-button",
                    fullWidth: !0,
                    onClick: q,
                    children: o("PolarisGenericStrings").BACK_TEXT
                })
            }) : c.jsx(r("IGDSBox.react"), {
                marginTop: 4,
                position: "relative",
                children: c.jsx(r("IGDSButton.react"), {
                    display: "block",
                    isDisabled: s,
                    label: o("PolarisGenericStrings").GO_BACK,
                    onClick: q,
                    variant: "primary_link"
                })
            })]
        }), a[48] = M, a[49] = q, a[50] = G, a[51] = s, a[52] = b, a[53] = v, a[54] = se) : se = a[54];
        var ue;
        a[55] !== w ? (ue = w != null && c.jsx(r("IGDSBox.react"), {
            marginTop: 4,
            position: "relative",
            children: c.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "errorOrDestructive",
                textAlign: "center",
                children: w
            })
        }), a[55] = w, a[56] = ue) : ue = a[56];
        var ce;
        a[57] !== ie || a[58] !== le || a[59] !== se || a[60] !== ue ? (ce = c.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            margin: "auto",
            marginBottom: 2,
            marginTop: 2,
            maxWidth: h,
            paddingX: ie,
            position: "relative",
            children: [le, se, ue]
        }), a[57] = ie, a[58] = le, a[59] = se, a[60] = ue, a[61] = ce) : ce = a[61];
        var de;
        a[62] !== M || a[63] !== q || a[64] !== G || a[65] !== s || a[66] !== v ? (de = v === "modal" && c.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            width: "100%",
            children: c.jsx(r("IGDSDialogFooter.react"), {
                endAdornment: c.jsx(r("IGDSButton.react"), {
                    display: "block",
                    isDisabled: M,
                    isLoading: s,
                    label: o("PolarisAuthStrings").CONTINUE,
                    onClick: G,
                    variant: "primary_link"
                }),
                startAdornment: c.jsx(r("IGDSButton.react"), {
                    display: "block",
                    label: o("PolarisGenericStrings").BACK_TEXT,
                    onClick: q,
                    variant: "primary_link"
                })
            })
        }), a[62] = M, a[63] = q, a[64] = G, a[65] = s, a[66] = v, a[67] = de) : de = a[67];
        var me;
        a[68] !== oe || a[69] !== ce || a[70] !== de ? (me = c.jsx(r("IGDSBox.react"), {
            position: "relative",
            width: "100%",
            children: c.jsxs("form", {
                method: "POST",
                noValidate: !1,
                onSubmit: oe,
                children: [ae, ce, de]
            })
        }), a[68] = oe, a[69] = ce, a[70] = de, a[71] = me) : me = a[71];
        var pe;
        return a[72] !== re || a[73] !== me ? (pe = c.jsxs(c.Fragment, {
            children: [re, me]
        }), a[72] = re, a[73] = me, a[74] = pe) : pe = a[74], pe
    }

    function C(e) {
        var t;
        return (t = e.auth.signup) == null ? void 0 : t.signupResult
    }
    l.default = y
}), 226)