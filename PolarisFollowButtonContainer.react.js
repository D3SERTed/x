__d("PolarisFollowButtonContainer.react", ["PolarisFollowButton.react", "PolarisReactRedux.react", "PolarisRelationshipActionFollowUser", "PolarisRelationshipActionUnfollowUser", "polarisRelationshipSelectors.react", "react", "react-compiler-runtime", "usePolarisLoggedOutIntentEntryPointDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e, t) {
        return {
            relationship: o("polarisRelationshipSelectors.react").getRelationship(e.relationships, t.userId)
        }
    }

    function c(e, t) {
        return {
            onFollowUser: function(r, a, i) {
                return t.onFollowUserCallback && t.onFollowUserCallback(), e(o("PolarisRelationshipActionFollowUser").followUser(r, a, i))
            },
            onUnfollowUser: function(r, a, i) {
                t.onUnfollowUserCallback && t.onUnfollowUserCallback(), e(o("PolarisRelationshipActionUnfollowUser").unfollowUser(r, a, i))
            }
        }
    }

    function d(e) {
        var t = o("react-compiler-runtime").c(8),
            n = r("usePolarisLoggedOutIntentEntryPointDialog")(),
            a = n[0],
            i = n[1],
            l;
        t[0] !== a ? (l = function(t, n) {
            a == null || a({
                nextUrl: t,
                source: n
            })
        }, t[0] = a, t[1] = l) : l = t[1];
        var u = l,
            c;
        t[2] !== i ? (c = function() {
            i == null || i()
        }, t[2] = i, t[3] = c) : c = t[3];
        var d = c,
            m;
        return t[4] !== u || t[5] !== d || t[6] !== e ? (m = s.jsx(r("PolarisFollowButton.react"), babelHelpers.extends({}, e, {
            onLoggedOutIntentClick: u,
            onLoggedOutIntentMouseEnter: d
        })), t[4] = u, t[5] = d, t[6] = e, t[7] = m) : m = t[7], m
    }
    var m = o("PolarisReactRedux.react").connect(u, c)(d);
    l.default = m
}), 98)