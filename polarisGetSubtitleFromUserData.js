__d("polarisGetSubtitleFromUserData", ["fbt", "isStringNullOrEmpty"], (function(t, n, r, o, a, i, l, s) {
    "use strict";

    function e(e, t, n) {
        if (r("isStringNullOrEmpty")(n))
            if (r("isStringNullOrEmpty")(e)) {
                if (t != null && t > 0) {
                    var o = t === 1 ? s._( /*BTDS*/ "{number of new posts} new post", [s._param("number of new posts", t)]) : s._( /*BTDS*/ "{number of new posts} new posts", [s._param("number of new posts", t)]);
                    return o.toString()
                }
            } else return e;
        else return s._( /*BTDS*/ "AI by {ai persona owner username}", [s._param("ai persona owner username", n)]).toString()
    }
    l.default = e
}), 226)