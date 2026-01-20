__d("PolarisFacebookAccountPicker.react", ["fbt", "IGDSBox.react", "IGDSButton.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisAuthStrings", "PolarisAuthTypeSwitcher.react", "PolarisIGCoreConstants", "PolarisIGCorePressable.react", "PolarisLoginLogger", "PolarisReactRedux.react", "PolarisUA", "PolarisUserAvatar.react", "emptyFunction", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.fbConnectedIgProfiles,
            a = e.onRequestFBLogin,
            i;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
            className: "x1qjc9v5 x1xp8e9x x5kv4kf xh05dso x13lttk3 x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xyri2b x18d9i69 x1c1uobl xz9dl7a x1n2onr6 x11njtxf"
        }, t[0] = i) : i = t[0];
        var l;
        t[1] !== n || t[2] !== a ? (l = u.jsx(r("IGDSBox.react"), {
            padding: 4,
            position: "relative",
            children: u.jsx("div", babelHelpers.extends({}, i, {
                children: u.jsx(d, {
                    fbConnectedIgProfiles: n,
                    onRequestFBLogin: a
                })
            }))
        }), t[1] = n, t[2] = a, t[3] = l) : l = t[3];
        var s;
        t[4] === Symbol.for("react.memo_cache_sentinel") ? (s = o("PolarisUA").isMobile() && u.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            position: "relative",
            children: u.jsx(r("PolarisAuthTypeSwitcher.react"), {
                primary: !0
            })
        }), t[4] = s) : s = t[4];
        var c;
        return t[5] !== l ? (c = u.jsxs("div", {
            children: [l, s]
        }), t[5] = l, t[6] = c) : c = t[6], c
    }

    function d(e) {
        var t = o("react-compiler-runtime").c(15),
            n = e.fbConnectedIgProfiles,
            a = e.onRequestFBLogin,
            i = o("PolarisReactRedux.react").useSelector(p),
            l = o("PolarisReactRedux.react").useSelector(m);
        if (!a || !n) return null;
        var s;
        t[0] !== i || t[1] !== l ? (s = function(t) {
            return i && t !== l
        }, t[0] = i, t[1] = l, t[2] = s) : s = t[2];
        var c = s,
            d;
        t[3] !== i || t[4] !== l ? (d = function(t) {
            return i && t === l
        }, t[3] = i, t[4] = l, t[5] = d) : d = t[5];
        var _ = d,
            f;
        if (t[6] !== n || t[7] !== c || t[8] !== _ || t[9] !== a) {
            var g;
            t[11] !== c || t[12] !== _ || t[13] !== a ? (g = function(t) {
                var e = t.username,
                    n = c(e),
                    i = _(e),
                    l = function() {
                        return a(e)
                    };
                return u.jsxs(r("PolarisIGCorePressable.react"), {
                    className: "x6s0dn4 x5n08af x1ypdohk x78zum5 x1q0g3np xwhw2v2 xsag5q8",
                    onPress: n ? r("emptyFunction") : l,
                    role: "button",
                    tabIndex: 0,
                    children: [u.jsx(r("IGDSBox.react"), {
                        marginEnd: 3,
                        position: "relative",
                        children: u.jsx(r("PolarisUserAvatar.react"), {
                            isLink: !1,
                            profilePictureUrl: t.profilePictureUrl,
                            size: r("PolarisIGCoreConstants").AVATAR_SIZES.small,
                            username: e
                        })
                    }), u.jsx(r("IGDSBox.react"), {
                        display: "block",
                        flex: "grow",
                        position: "relative",
                        children: u.jsx(r("IGDSText.react"), {
                            weight: "semibold",
                            children: e
                        })
                    }), u.jsx(r("IGDSBox.react"), {
                        position: "relative",
                        children: u.jsx(r("IGDSButton.react"), {
                            display: "block",
                            isDisabled: n,
                            isLoading: i,
                            label: o("PolarisAuthStrings").LOG_IN_BUTTON_TEXT,
                            onClick: l
                        })
                    })]
                }, e)
            }, t[11] = c, t[12] = _, t[13] = a, t[14] = g) : g = t[14], f = n.map(g), t[6] = n, t[7] = c, t[8] = _, t[9] = a, t[10] = f
        } else f = t[10];
        return f
    }

    function m(e) {
        return e.auth.login.igUsername
    }

    function p(e) {
        return e.auth.login.requestInFlight
    }

    function _(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.fbConnectedIgProfiles,
            a = e.onRequestFBLogin;
        o("PolarisLoginLogger").logLoginEvent({
            event_name: "account_picker_multi_linked_user_form_load"
        });
        var i;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = s._( /*BTDS*/ "You can log into these accounts because they're in your Accounts Center."), t[0] = i) : i = t[0];
        var l = i,
            d;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (d = u.jsx(r("IGDSBox.react"), {
            marginBottom: 4,
            marginTop: 2,
            paddingX: 3,
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "secondaryText",
                textAlign: "center",
                children: l
            })
        }), t[1] = d) : d = t[1];
        var m;
        return t[2] !== n || t[3] !== a ? (m = u.jsxs(r("IGDSBox.react"), {
            position: "relative",
            width: "350px",
            children: [d, u.jsx(c, {
                fbConnectedIgProfiles: n,
                onRequestFBLogin: a
            })]
        }), t[2] = n, t[3] = a, t[4] = m) : m = t[4], m
    }
    l.default = _
}), 226)