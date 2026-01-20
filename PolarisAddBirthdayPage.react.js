__d("PolarisAddBirthdayPage.react", ["ix", "IGCoreDialog.react", "IGCoreImage.react", "IGDSBox.react", "IGDSButton.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisAgeCollectionHelpers", "PolarisAuthStrings", "PolarisBirthdayConstants", "PolarisBirthdayFormInput.react", "PolarisBirthdayHelpers", "PolarisBirthdayStrings", "PolarisBirthdaysAdditionalInfoModal.react", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisChallengeStrings", "PolarisContentChallengeConstants", "PolarisDateHelpers", "PolarisDateStrings", "PolarisPageMetadata.react", "PolarisProfileEditStrings", "PolarisReactRedux.react", "PolarisUA", "nullthrows", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useEffect,
        m = c.useState,
        p = "addBirthdayPage";

    function _(e) {
        var t = o("react-compiler-runtime").c(72),
            n;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = o("PolarisDateHelpers").getOneYearAgoDateType(), t[0] = n) : n = t[0];
        var a = m(n),
            i = a[0],
            l = a[1],
            c = m(!1),
            _ = c[0],
            g = c[1],
            h = m(!1),
            y = h[0],
            C = h[1],
            b = m(!1),
            v = b[0],
            S = b[1],
            R = m(!1),
            L = R[0],
            E = R[1],
            k = m(!1),
            I = k[0],
            T = k[1],
            D = m(!1),
            x = D[0],
            $ = D[1],
            P = m(!1),
            N = P[0],
            M = P[1],
            w = m(!1),
            A = w[0],
            F = w[1],
            O;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (O = function(t) {
            o("PolarisBirthdayHelpers").logBirthdayAction(o("PolarisBirthdayConstants").StepTypes.INPUT_AGE, o("PolarisBirthdayConstants").EntrypointTypes.CHECKPOINT, t), l(t)
        }, t[1] = O) : O = t[1];
        var B = O,
            W = m(!1),
            q = W[0],
            U = W[1],
            V = e.dateJoinedTimestamp,
            H = e.errors,
            G = e.inUS,
            z = e.isAdsSpentAbove,
            j = e.isBusiness,
            K = e.requestInFlight,
            Q = e.step,
            X;
        t[2] !== q ? (X = function() {
            q || (o("PolarisBirthdayHelpers").logBirthdayAction(o("PolarisBirthdayConstants").StepTypes.SEE_PAGE, o("PolarisBirthdayConstants").EntrypointTypes.CHECKPOINT), U(!0))
        }, t[2] = q, t[3] = X) : X = t[3];
        var Y;
        t[4] !== q || t[5] !== e ? (Y = [q, U, e], t[4] = q, t[5] = e, t[6] = Y) : Y = t[6], d(X, Y);
        var J;
        t[7] !== i || t[8] !== e || t[9] !== Q ? (J = function() {
            e.onProceedChallenge(e.forwardUrl, Q, {
                birthday_day: i.day.toString(),
                birthday_month: i.month.toString(),
                birthday_year: i.year.toString()
            }), o("PolarisBirthdayHelpers").logBirthdayAction(o("PolarisBirthdayConstants").StepTypes.SUBMIT_AGE, o("PolarisBirthdayConstants").EntrypointTypes.CHECKPOINT, i)
        }, t[7] = i, t[8] = e, t[9] = Q, t[10] = J) : J = t[10];
        var Z = J,
            ee;
        t[11] !== i || t[12] !== V || t[13] !== G || t[14] !== z || t[15] !== j || t[16] !== K || t[17] !== A || t[18] !== x ? (ee = function() {
            return u.jsx(r("IGDSBox.react"), {
                position: "relative",
                width: "100%",
                children: u.jsx(r("IGDSBox.react"), {
                    margin: 4,
                    position: "relative",
                    children: u.jsx(r("IGDSButton.react"), {
                        display: "block",
                        isDisabled: K,
                        isLoading: K,
                        label: o("PolarisContentChallengeConstants").NEXT,
                        onClick: function() {
                            o("PolarisAgeCollectionHelpers").isStatedAgeLowerThanTenure(i, o("PolarisDateHelpers").pyTimestampToDateType(V)) ? T(!0) : o("PolarisAgeCollectionHelpers").isUserUnderAgeCheckpoint(i) ? G && x ? S(!0) : T(!0) : o("PolarisAgeCollectionHelpers").isUserUnderMinimumAge(i) && j ? S(!0) : o("PolarisAgeCollectionHelpers").isUserUnderMinimumAge(i) && z ? A ? E(!0) : M(!0) : C(!0), o("PolarisBirthdayHelpers").logBirthdayAction(o("PolarisBirthdayConstants").StepTypes.SEE_CONFIRMATION, o("PolarisBirthdayConstants").EntrypointTypes.CHECKPOINT, i)
                        },
                        size: "large"
                    })
                })
            })
        }, t[11] = i, t[12] = V, t[13] = G, t[14] = z, t[15] = j, t[16] = K, t[17] = A, t[18] = x, t[19] = ee) : ee = t[19];
        var te = ee,
            ne;
        t[20] !== e.message ? (ne = u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginTop: 2,
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
                color: "secondaryText",
                textAlign: "center",
                children: e.message
            })
        }), t[20] = e.message, t[21] = ne) : ne = t[21];
        var re;
        t[22] === Symbol.for("react.memo_cache_sentinel") ? (re = u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            position: "relative",
            children: u.jsx(r("IGDSButton.react"), {
                label: o("PolarisAuthStrings").BIRTHDAY_WHY_LINK_TEXT,
                onClick: function() {
                    return g(!0)
                },
                variant: "primary_link"
            })
        }), t[22] = re) : re = t[22];
        var oe;
        t[23] !== i ? (oe = o("PolarisDateHelpers").dateTypeToString(i), t[23] = i, t[24] = oe) : oe = t[24];
        var ae;
        t[25] !== oe ? (ae = u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginTop: 6,
            position: "relative",
            children: u.jsx(r("PolarisBirthdayFormInput.react"), {
                birthday: oe,
                onBirthdayChange: B
            })
        }), t[25] = oe, t[26] = ae) : ae = t[26];
        var ie;
        t[27] === Symbol.for("react.memo_cache_sentinel") ? (ie = u.jsx(r("IGDSBox.react"), {
            position: "relative",
            width: "100%",
            children: u.jsx(r("IGDSBox.react"), {
                marginBottom: 2,
                marginTop: 2,
                position: "relative",
                children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
                    color: "secondaryText",
                    textAlign: "center",
                    children: o("PolarisDateStrings").getBirthdayDisclaimerText()
                })
            })
        }), t[27] = ie) : ie = t[27];
        var le;
        t[28] !== ne || t[29] !== ae ? (le = u.jsxs(r("IGDSBox.react"), {
            marginEnd: 4,
            marginStart: 4,
            paddingY: 4,
            position: "relative",
            children: [ne, re, ae, ie]
        }), t[28] = ne, t[29] = ae, t[30] = le) : le = t[30];
        var se = le,
            ue;
        t[31] === Symbol.for("react.memo_cache_sentinel") ? (ue = u.jsx(r("IGCoreImage.react"), {
            alt: o("PolarisAgeCollectionHelpers").BIRTHDAY_ICON_ALT_TEXT,
            src: {
                dark: s("877412"),
                light: s("877413")
            }
        }), t[31] = ue) : ue = t[31];
        var ce;
        t[32] === Symbol.for("react.memo_cache_sentinel") ? (ce = u.jsx(r("IGDSBox.react"), {
            marginEnd: 4,
            marginStart: 4,
            marginTop: 4,
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextTitle, {
                textAlign: "center",
                children: o("PolarisAuthStrings").BIRTHDAY_HEADER_TEXT
            })
        }), t[32] = ce) : ce = t[32];
        var de;
        t[33] !== H ? (de = H && u.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                color: "errorOrDestructive",
                children: H[0]
            })
        }), t[33] = H, t[34] = de) : de = t[34];
        var me;
        t[35] !== te ? (me = o("PolarisUA").isMobile() && u.jsx(r("IGDSBox.react"), {
            position: "relative",
            width: "100%",
            children: te()
        }), t[35] = te, t[36] = me) : me = t[36];
        var pe;
        t[37] !== se || t[38] !== de || t[39] !== me ? (pe = u.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 4,
            marginTop: 8,
            paddingY: 12,
            position: "relative",
            children: [ue, ce, se, de, me]
        }), t[37] = se, t[38] = de, t[39] = me, t[40] = pe) : pe = t[40];
        var _e = pe,
            fe;
        t[41] !== te ? (fe = te(), t[41] = te, t[42] = fe) : fe = t[42];
        var ge = !e.removeLogoutEligible,
            he = !e.removeLogoutEligible,
            ye;
        t[43] === Symbol.for("react.memo_cache_sentinel") ? (ye = u.jsx(r("PolarisPageMetadata.react"), {
            id: p,
            title: o("PolarisAuthStrings").BIRTHDAY_HEADER_TEXT
        }), t[43] = ye) : ye = t[43];
        var Ce;
        t[44] !== _e || t[45] !== Q || t[46] !== fe || t[47] !== ge || t[48] !== he ? (Ce = u.jsxs(r("PolarisChallengeShell.react"), {
            customizedButton: fe,
            headerText: o("PolarisAuthStrings").BIRTHDAY_HEADER_TEXT,
            hideLanguageSwitcher: !0,
            hideSwitchAccountsButton: !0,
            onLogoutLogging: f,
            showDesktopNavLogoutLink: ge,
            showMobileLogoutButton: he,
            step: Q,
            children: [ye, _e]
        }), t[44] = _e, t[45] = Q, t[46] = fe, t[47] = ge, t[48] = he, t[49] = Ce) : Ce = t[49];
        var be;
        t[50] !== _ ? (be = _ && u.jsx(r("PolarisBirthdaysAdditionalInfoModal.react"), {
            helpLink: o("PolarisAgeCollectionHelpers").BIRTHDAY_WHY_LINK,
            onClose: function() {
                return g(!1)
            }
        }), t[50] = _, t[51] = be) : be = t[51];
        var ve;
        t[52] !== i || t[53] !== Z || t[54] !== y ? (ve = y && u.jsxs(o("IGCoreDialog.react").IGCoreDialog, {
            onModalClose: function() {
                return C(!1)
            },
            title: o("PolarisBirthdayStrings").getBirthdayConfirmationAgeText(i),
            children: [u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                color: "ig-primary-button",
                onClick: function() {
                    C(!1), Z()
                },
                children: o("PolarisProfileEditStrings").UNSAVED_CHANGES_YES_DEPRECATED
            }), u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                onClick: function() {
                    return C(!1)
                },
                children: o("PolarisChallengeStrings").GO_BACK_TEXT
            })]
        }), t[52] = i, t[53] = Z, t[54] = y, t[55] = ve) : ve = t[55];
        var Se;
        t[56] !== Z || t[57] !== v ? (Se = v && u.jsxs(o("IGCoreDialog.react").IGCoreDialog, {
            body: o("PolarisAuthStrings").CONFIRM_YOUR_BIRTHDAY_DIALOG_BUSINESS_ACCOUNT_TEXT,
            onModalClose: function() {
                return S(!1)
            },
            title: o("PolarisAuthStrings").CONFIRM_YOUR_BIRTHDAY_DIALOG_BUSINESS_ACCOUNT_TITLE,
            children: [u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                color: "ig-primary-button",
                onClick: function() {
                    S(!1)
                },
                children: o("PolarisAuthStrings").CONFIRM_YOUR_BIRTHDAY_DIALOG_BUSINESS_ACCOUNT_PRIMARY_BUTTON
            }), u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                onClick: function() {
                    S(!1), Z()
                },
                children: o("PolarisAuthStrings").CONFIRM_YOUR_BIRTHDAY_DIALOG_BUSINESS_ACCOUNT_SECONDARY_BUTTON
            })]
        }), t[56] = Z, t[57] = v, t[58] = Se) : Se = t[58];
        var Re;
        t[59] !== Z || t[60] !== L ? (Re = L && u.jsxs(o("IGCoreDialog.react").IGCoreDialog, {
            body: o("PolarisAuthStrings").CONFIRM_YOUR_BIRTHDAY_DIALOG_ADS_SPENT_ACCOUNT_TEXT,
            onModalClose: function() {
                return E(!1)
            },
            title: o("PolarisAuthStrings").CONFIRM_YOUR_BIRTHDAY_DIALOG_BUSINESS_ACCOUNT_TITLE,
            children: [u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                color: "ig-primary-button",
                onClick: function() {
                    E(!1)
                },
                children: o("PolarisAuthStrings").CONFIRM_YOUR_BIRTHDAY_DIALOG_BUSINESS_ACCOUNT_PRIMARY_BUTTON
            }), u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                onClick: function() {
                    E(!1), Z()
                },
                children: o("PolarisAuthStrings").CONFIRM_YOUR_BIRTHDAY_DIALOG_BUSINESS_ACCOUNT_SECONDARY_BUTTON
            })]
        }), t[59] = Z, t[60] = L, t[61] = Re) : Re = t[61];
        var Le;
        t[62] !== N || t[63] !== I ? (Le = (I || N) && u.jsx(o("IGCoreDialog.react").IGCoreDialog, {
            body: o("PolarisAuthStrings").ADD_BIRTHDAY_USE_OWN_BIRTHDAY,
            onModalClose: function() {
                I ? ($(!0), T(!1)) : N && (F(!0), M(!1))
            },
            title: o("PolarisAuthStrings").ADD_BIRTHDAY_ERROR_TITLE,
            children: u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                color: "ig-primary-button",
                onClick: function() {
                    I ? ($(!0), T(!1)) : N && (F(!0), M(!1))
                },
                children: o("PolarisChallengeStrings").OK
            })
        }), t[62] = N, t[63] = I, t[64] = Le) : Le = t[64];
        var Ee;
        return t[65] !== Ce || t[66] !== be || t[67] !== ve || t[68] !== Se || t[69] !== Re || t[70] !== Le ? (Ee = u.jsxs(u.Fragment, {
            children: [Ce, be, ve, Se, Re, Le]
        }), t[65] = Ce, t[66] = be, t[67] = ve, t[68] = Se, t[69] = Re, t[70] = Le, t[71] = Ee) : Ee = t[71], Ee
    }

    function f() {
        return o("PolarisBirthdayHelpers").logBirthdayAction(o("PolarisBirthdayConstants").StepTypes.LOG_OUT, o("PolarisBirthdayConstants").EntrypointTypes.CHECKPOINT)
    }

    function g(e) {
        var t, n, o, a, i, l, s, u, c, d = e.challenge.challenge;
        return {
            allowDismiss: !!(!(d == null || (t = d.fields) == null) && t.allow_dismiss),
            dateJoinedTimestamp: Number(d == null || (n = d.fields) == null ? void 0 : n.date_joined_timestamp),
            errors: d == null ? void 0 : d.errors,
            forwardUrl: r("nullthrows")(d == null || (o = d.navigation) == null ? void 0 : o.forward),
            inUS: !!(!(d == null || (a = d.fields) == null) && a.in_us),
            isAdsSpentAbove: !!(!(d == null || (i = d.fields) == null) && i.is_ads_spent_above),
            isBusiness: !!(!(d == null || (l = d.fields) == null) && l.is_business),
            message: r("nullthrows")(d == null || (s = d.fields) == null ? void 0 : s.birthday_message),
            removeLogoutEligible: !!(!(d == null || (u = d.fields) == null) && u.remove_logout_eligible),
            requestInFlight: !!(e != null && (c = e.challenge) != null && c.requestInFlight),
            step: r("nullthrows")(d == null ? void 0 : d.challengeType)
        }
    }
    var h = o("PolarisReactRedux.react").connect(g, {
        onProceedChallenge: o("PolarisChallengeActions").proceedChallenge
    })(_);
    l.default = h
}), 98)