__d("PolarisShidFollowDialog.react", ["fbt", "IGDChatTabsStateTypes", "IGDSButton.react", "IGDSCheckFilledIcon.react", "IGDSTextVariants.react", "PolarisLoggedOutDialogV2Container", "PolarisShidFollow", "PolarisUA", "PolarisUserAvatar.react", "asyncToGeneratorRuntime", "gkx", "react", "react-compiler-runtime", "usePolarisDirectMessageClick", "usePolarisFollowUser"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useState,
        d = {
            followButton: {
                marginBottom: "xod5an3",
                marginTop: "xqui205",
                width: "xh8yej3",
                $$css: !0
            }
        };

    function m(e) {
        var t = o("react-compiler-runtime").c(9),
            n = e.mutualFollowers,
            r = n.additional_count,
            a = n.usernames,
            i = p,
            l;
        t[0] !== r || t[1] !== a[0] || t[2] !== a[1] || t[3] !== a.length ? (l = function() {
            switch (a.length) {
                case 1:
                    return s._( /*BTDS*/ "Followed by {username}", [s._param("username", i(a[0]))]);
                case 2:
                    return r > 0 ? s._( /*BTDS*/ "Followed by {username1}, {username2} + {count} more", [s._param("username1", i(a[0])), s._param("username2", i(a[1])), s._param("count", r)]) : s._( /*BTDS*/ "Followed by {username1} and {username2}", [s._param("username1", i(a[0])), s._param("username2", i(a[1]))]);
                default:
                    return null
            }
        }, t[0] = r, t[1] = a[0], t[2] = a[1], t[3] = a.length, t[4] = l) : l = t[4];
        var c = l,
            d;
        t[5] !== c ? (d = c(), t[5] = c, t[6] = d) : d = t[6];
        var m;
        return t[7] !== d ? (m = u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
            color: "secondaryText",
            zeroMargin: !0,
            children: d
        }), t[7] = d, t[8] = m) : m = t[8], m
    }

    function p(e) {
        return u.jsx("span", {
            className: "xr5sc7",
            children: e
        })
    }
    p.displayName = p.name + " [from " + i.id + "]";
    var _ = !1,
        f = function() {
            _ = !0
        };

    function g(e) {
        var t = e.handleDismiss,
            a = e.sharingInfo,
            i = a.is_user_following_viewer,
            l = a.mutual_followers,
            p = a.profile_img_url,
            _ = a.username,
            f = r("usePolarisFollowUser")(),
            g = c(!1),
            h = g[0],
            y = g[1],
            C = c(!1),
            b = C[0],
            v = C[1],
            S = r("usePolarisDirectMessageClick")(a.igid, _, o("IGDChatTabsStateTypes").IGDChatTabsMessagingInitiationSource.Profile),
            R = S[0],
            L = S[1],
            E = S[2],
            k = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                    y(!0);
                    try {
                        var e = yield f(a.igid, !0);
                        e === !0 && (o("PolarisUA").isMobile() ? v(!0) : (yield R(), t()))
                    } finally {
                        y(!1)
                    }
                });
                return function() {
                    return e.apply(this, arguments)
                }
            })(),
            I = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                    yield R(), t()
                });
                return function() {
                    return e.apply(this, arguments)
                }
            })(),
            T = u.jsxs("div", {
                className: "x6s0dn4 x78zum5 xdt5ytf x1p5oq8j x2b8uid",
                children: [u.jsx("div", {
                    className: "x1yztbdb",
                    children: u.jsx(r("IGDSCheckFilledIcon.react"), {
                        alt: s._( /*BTDS*/ "Success checkmark"),
                        color: "ig-primary-icon",
                        size: 88
                    })
                }), u.jsx("div", {
                    className: "x1hq5gj4",
                    children: u.jsx(o("IGDSTextVariants.react").IGDSTextHeadline2, {
                        color: "primaryText",
                        zeroMargin: !0,
                        children: s._( /*BTDS*/ "You're now following {username}!", [s._param("username", _)])
                    })
                }), o("PolarisUA").isMobile() && u.jsxs(u.Fragment, {
                    children: [u.jsx(r("IGDSButton.react"), {
                        fullWidth: !0,
                        isLoading: E,
                        label: s._( /*BTDS*/ "Chat with {username}", [s._param("username", _)]),
                        onClick: function() {
                            return void I()
                        },
                        size: "large",
                        variant: "primary",
                        xstyle: d.followButton
                    }), u.jsx(r("IGDSButton.react"), {
                        fullWidth: !0,
                        isDisabled: E,
                        label: s._( /*BTDS*/ "Not now"),
                        onClick: t,
                        size: "large",
                        variant: "secondary_link"
                    })]
                })]
            }),
            D = u.jsxs("div", {
                className: "x6s0dn4 x78zum5 xdt5ytf x1p5oq8j x2b8uid",
                children: [u.jsx(r("PolarisUserAvatar.react"), {
                    isLink: !1,
                    profilePictureUrl: p,
                    size: 88,
                    username: _
                }), u.jsx("div", {
                    className: "xw7yly9",
                    children: u.jsx(o("IGDSTextVariants.react").IGDSTextHeadline2, {
                        zeroMargin: !0,
                        children: s._( /*BTDS*/ "{username} shared this with you", [s._param("username", _)])
                    })
                }), u.jsx("div", {
                    className: "x1gslohp",
                    children: l != null ? u.jsx(m, {
                        mutualFollowers: l
                    }) : u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                        color: "secondaryText",
                        zeroMargin: !0,
                        children: s._( /*BTDS*/ "Stay up to date with {username} by following them", [s._param("username", _)])
                    })
                }), u.jsx(r("IGDSButton.react"), {
                    fullWidth: !0,
                    isLoading: h,
                    label: i ? s._( /*BTDS*/ "Follow back") : s._( /*BTDS*/ "Follow"),
                    onClick: function() {
                        return void k()
                    },
                    size: "large",
                    variant: "primary",
                    xstyle: d.followButton
                }), u.jsx(r("IGDSButton.react"), {
                    fullWidth: !0,
                    isDisabled: h,
                    label: s._( /*BTDS*/ "Not now"),
                    onClick: t,
                    size: "large",
                    variant: "secondary_link"
                })]
            });
        return u.jsx(r("PolarisLoggedOutDialogV2Container"), {
            closeButtonPosition: "hidden",
            disableClosingWithMask: !0,
            onDismiss: t,
            size: "default",
            children: b ? T : D
        })
    }
    g.displayName = g.name + " [from " + i.id + "]";

    function h() {
        var e = o("react-compiler-runtime").c(1),
            t = r("PolarisShidFollow").sharing_user_info,
            n = c(_),
            a = n[0],
            i = n[1];
        if (t == null || a || !r("gkx")("20040")) return null;
        var l;
        if (e[0] === Symbol.for("react.memo_cache_sentinel")) {
            var s = function() {
                i(!0), f()
            };
            l = u.jsx(g, {
                handleDismiss: s,
                sharingInfo: t
            }), e[0] = l
        } else l = e[0];
        return l
    }
    l.default = h
}), 226)