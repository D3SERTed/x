__d("polarisGetProfilePostsFromGraphQLResponse", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = ["edge_user_to_photos_of_you", "edge_owner_to_timeline_media"];

    function l(t) {
        var n = 0,
            r = [];
        if (t) {
            var o, a = t.user,
                i = e.find(function(e) {
                    return a[e] != null
                }),
                l = i != null && ((o = a[i]) == null ? void 0 : o.edges) || [];
            n = l.length;
            var s = l.map(function(e) {
                return e.node
            });
            for (var u of s) u.id != null && r.push(u.id)
        }
        return {
            count: n,
            postIds: r
        }
    }
    i.default = l
}), 66)