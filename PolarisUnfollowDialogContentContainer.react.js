__d("PolarisUnfollowDialogContentContainer.react", ["PolarisConnectionsLogger", "PolarisReactRedux.react", "PolarisRelationshipActionUnfollowUser", "PolarisUnfollowDialogContent.react", "polarisUserSelectors", "react", "react-compiler-runtime", "usePolarisFollowUser"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useEffect;

    function m(e) {
        var t = o("react-compiler-runtime").c(27),
            n = e.analyticsContext,
            a = e.analyticsExtra,
            i = e.onClose,
            l = e.onUnfollowUser,
            u = e.size,
            c = e.userId,
            m = u === void 0 ? 90 : u,
            _ = o("PolarisReactRedux.react").useDispatch(),
            f = r("usePolarisFollowUser")(),
            g;
        t[0] !== c ? (g = function(t) {
            return o("polarisUserSelectors").getUserByIdOrThrows(t, c)
        }, t[0] = c, t[1] = g) : g = t[1];
        var h = o("PolarisReactRedux.react").useSelector(g),
            y = h.isPrivate,
            C = h.profilePictureUrl,
            b = h.username,
            v;
        t[2] !== n || t[3] !== c ? (v = function(t) {
            o("PolarisConnectionsLogger").logConnectionAction({
                containerModule: n,
                eventName: t,
                targetId: c
            })
        }, t[2] = n, t[3] = c, t[4] = v) : v = t[4];
        var S = v,
            R, L;
        t[5] !== S ? (R = function() {
            S("unfollow_dialog_impresssion")
        }, L = [S], t[5] = S, t[6] = R, t[7] = L) : (R = t[6], L = t[7]), d(R, L);
        var E;
        t[8] !== n || t[9] !== a || t[10] !== _ || t[11] !== S || t[12] !== i || t[13] !== f || t[14] !== l || t[15] !== c ? (E = function() {
            S("unfollow_dialog_confirmed"), l != null ? l(c, n, a) : (_(o("PolarisRelationshipActionUnfollowUser").unfollowUser(c, n, a)), f(c, !1).catch(p)), i(!0)
        }, t[8] = n, t[9] = a, t[10] = _, t[11] = S, t[12] = i, t[13] = f, t[14] = l, t[15] = c, t[16] = E) : E = t[16];
        var k = E,
            I;
        t[17] !== S || t[18] !== i ? (I = function() {
            S("unfollow_dialog_cancelled"), i(!1)
        }, t[17] = S, t[18] = i, t[19] = I) : I = t[19];
        var T = I,
            D;
        return t[20] !== T || t[21] !== k || t[22] !== y || t[23] !== C || t[24] !== m || t[25] !== b ? (D = s.jsx(r("PolarisUnfollowDialogContent.react"), {
            isUserPrivate: y,
            onCancel: T,
            onUnfollow: k,
            profilePictureSize: m,
            profilePictureUrl: C,
            username: b
        }), t[20] = T, t[21] = k, t[22] = y, t[23] = C, t[24] = m, t[25] = b, t[26] = D) : D = t[26], D
    }

    function p(e) {
        throw e
    }
    l.default = m
}), 98)