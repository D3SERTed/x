__d("polarisGetSponsorItemsFromSponsorTagsDict", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        var t = e.reduce(function(e, t) {
            var n = l(t);
            return n != null && e.push(n), e
        }, []);
        return t.length > 0 ? t : void 0
    }

    function l(e) {
        var t = e.is_pending,
            n = e.sponsor;
        if (n == null || t !== !1) return null;
        var r = n.full_name,
            o = n.is_unpublished,
            a = n.pk,
            i = n.profile_pic_url,
            l = n.username;
        return a == null || l == null ? null : {
            full_name: r,
            id: a,
            is_unpublished: o,
            profile_pic_url: i,
            username: l
        }
    }
    i.default = e
}), 66)