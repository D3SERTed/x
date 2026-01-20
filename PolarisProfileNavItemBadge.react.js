__d("PolarisProfileNavItemBadge.react", ["CometRelay", "PolarisProfileNavItemBadgeQuery.graphql", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react"));

    function c() {
        var t, r, a = o("react-compiler-runtime").c(1),
            i = o("CometRelay").useLazyLoadQuery(e !== void 0 ? e : e = n("PolarisProfileNavItemBadgeQuery.graphql"), {}, {
                fetchPolicy: "network-only"
            }),
            l = (t = (r = i.xdt_text_app_notification_badge_for_ig) == null ? void 0 : r.total_count) != null ? t : 0;
        if (l === 0) return null;
        var s;
        return a[0] === Symbol.for("react.memo_cache_sentinel") ? (s = u.jsx("div", {
            className: "x14vhib7 x1c9tyrk xeusxvb x1pahc9y x1ertn4p x10l6tqk x1g2r6go x19991ni xi2lk0m xqu0tyb xml7xvy x51ohtg x1hc1fzr"
        }), a[0] = s) : s = a[0], s
    }
    l.default = c
}), 98)