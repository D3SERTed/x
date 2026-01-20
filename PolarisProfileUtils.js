__d("PolarisProfileUtils", ["PolarisConnectionsLogger", "PolarisRelationshipTypes", "URI", "polarisRelationshipSelectors.react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, n, o) {
        var a = new(e || (e = r("URI")))(o).setQueryData(n).toString();
        return t === !0 ? a : o
    }

    function u(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.analyticsContext,
            r = e.isPrivateAccount,
            a = e.primaryCTAColor,
            i = e.relationship,
            l = e.secondaryCTAColor,
            s = e.viewerLoggedIn,
            u = a === void 0 ? "ig-primary-button" : a,
            c = l === void 0 ? "ig-secondary-button" : l,
            d = o("polarisRelationshipSelectors.react").isBlockedByViewer(i),
            m = o("polarisRelationshipSelectors.react").getFollowedByViewer(i);
        if (d) {
            var p;
            return t[0] !== u ? (p = {
                buttonColor: u
            }, t[0] = u, t[1] = p) : p = t[1], p
        }
        if (!s && n === o("PolarisConnectionsLogger").CONNECTIONS_CONTAINER_MODULES.profile) {
            if (r === !1) {
                var _;
                return t[2] !== u ? (_ = {
                    buttonColor: u
                }, t[2] = u, t[3] = _) : _ = t[3], _
            }
            var f;
            return t[4] !== c ? (f = {
                buttonColor: c
            }, t[4] = c, t[5] = f) : f = t[5], f
        }
        switch (m.state) {
            case o("PolarisRelationshipTypes").FOLLOW_STATUS_FOLLOWING: {
                var g;
                return t[6] !== c ? (g = {
                    buttonColor: c
                }, t[6] = c, t[7] = g) : g = t[7], g
            }
            case o("PolarisRelationshipTypes").FOLLOW_STATUS_PRIVATE_REQUESTED: {
                var h;
                return t[8] !== c ? (h = {
                    buttonColor: c
                }, t[8] = c, t[9] = h) : h = t[9], h
            }
            case o("PolarisRelationshipTypes").FOLLOW_STATUS_NOT_FOLLOWING:
            default: {
                var y;
                return t[10] !== u ? (y = {
                    buttonColor: u
                }, t[10] = u, t[11] = y) : y = t[11], y
            }
        }
    }
    l.getTabbedComponentLink = s, l.useFollowButtonColor = u
}), 98)