__d("WebBloksIGFollowButton", ["PolarisFollowButtonContainer.react", "PolarisIGCorePressable.react", "PolarisReactRedux.react", "WebBloksComponentContext", "WebBloksStyle", "polarisGetUserFromUserInfo", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useState;

    function m(e) {
        var t, n = e.externalStyle,
            a = e.node,
            i = o("WebBloksComponentContext").useWebBloksContext(),
            l = a.getValues(),
            u = o("WebBloksStyle").useStyle(a, n),
            m = u.style,
            p = u.wrapper,
            _ = u.wrapperProps,
            f = o("PolarisReactRedux.react").useDispatch(),
            g = d(!0),
            h = g[0],
            y = g[1],
            C = l.target_user && l.target_user.getValues();
        return c(function() {
            if (C) {
                var e = babelHelpers.extends({}, C);
                e.pk = String(e.pk);
                var t = e;
                f({
                    relationshipInfo: C.friendship_status || {},
                    targetUserId: String(C.pk),
                    type: "RELATIONSHIP_INFO_LOADED"
                }), f({
                    type: "USER_INFO_LOADED",
                    user: r("polarisGetUserFromUserInfo")(t)[String(C.pk)]
                }), y(!1)
            }
        }, [C, f]), !C || h ? null : p(s.jsx(r("PolarisIGCorePressable.react"), {
            onPress: function(t) {
                t.stopPropagation()
            },
            children: s.jsx("div", babelHelpers.extends({}, _, {
                className: o("WebBloksStyle").WebBloksStyles.container,
                style: m,
                children: s.jsx(r("PolarisFollowButtonContainer.react"), {
                    analyticsContext: "UNKNOWN__WEB_BLOKS_IG_FOLLOW_BUTTON",
                    onFollowUserCallback: function() {
                        var e = a.getExpression("on_follow_button_press");
                        e != null && i.executeCatch(a, e, [i])
                    },
                    onUnfollowUserCallback: function() {
                        var e = a.getExpression("on_follow_button_cancel");
                        e != null && i.executeCatch(a, e, [i])
                    },
                    userId: String(C.pk),
                    username: (t = C.username) != null ? t : ""
                })
            }))
        }))
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)