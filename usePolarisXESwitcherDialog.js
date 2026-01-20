__d("usePolarisXESwitcherDialog", ["PolarisSwitchAccountsUtil", "PolarisXESwitcherDialog.entrypoint", "react", "react-compiler-runtime", "useCometEntryPointDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u() {
        var e = o("react-compiler-runtime").c(9),
            t = o("PolarisSwitchAccountsUtil").useXESwitcherIgAccounts(),
            n;
        e[0] !== t ? (n = t.map(c), e[0] = t, e[1] = n) : n = e[1];
        var a;
        e[2] !== n ? (a = {
            accounts: n
        }, e[2] = n, e[3] = a) : a = e[3];
        var i;
        e[4] === Symbol.for("react.memo_cache_sentinel") ? (i = {}, e[4] = i) : i = e[4];
        var l;
        e[5] !== a ? (l = {
            routeParams: a,
            routeProps: i
        }, e[5] = a, e[6] = l) : l = e[6];
        var s = r("useCometEntryPointDialog")(r("PolarisXESwitcherDialog.entrypoint"), l),
            u = s[0],
            d;
        return e[7] !== u ? (d = function() {
            return u({})
        }, e[7] = u, e[8] = d) : d = e[8], d
    }

    function c(e) {
        return {
            badge_count_message: e.badgeCountMessage,
            profile_pic_url: e.profilePicUrl,
            user_id: e.userId,
            username: e.username
        }
    }
    l.default = u
}), 98)