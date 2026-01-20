__d("polarisUserSelectors", ["PolarisReactRedux.react", "nullthrows", "polarisCreateSelectorWithArg", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return s(e, t).isPrivate
    }

    function s(e, t) {
        return r("nullthrows")(u(e, t))
    }
    var u = r("polarisCreateSelectorWithArg")(function(e) {
        return e.users.users
    }, function(e) {
        return function(t) {
            return e.get(String(t)) || null
        }
    });

    function c(e) {
        for (var t = ["counts", "fullName", "isPrivate", "isUnpublished", "isVerified", "mutualFollowers", "profilePictureUrl", "username", "website", "websiteLinkshimmed"], n = 0; n < t.length; n++)
            if (!Object.prototype.hasOwnProperty.call(e, t[n])) return !1;
        return !0
    }
    var d = r("polarisCreateSelectorWithArg")(function(e) {
            return e
        }, function(e) {
            return function(t) {
                var n = u(e, t);
                return n != null && c(n)
            }
        }),
        m = r("polarisCreateSelectorWithArg")(function(e) {
            return e.users.users
        }, function(e) {
            return function(t) {
                return t == null ? null : t.map(function(t) {
                    return r("nullthrows")(e.get(t))
                })
            }
        });

    function p(e, t) {
        var n = r("nullthrows")(e.users.usernameToId.get(t));
        return r("nullthrows")(s(e, n))
    }

    function _(e) {
        var t, n = (t = e == null ? void 0 : e.users) != null ? t : {},
            o = n.users,
            a = n.viewerId;
        return a != null ? r("nullthrows")(o.get(a)) : null
    }

    function f(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = function(n) {
            var t;
            return e == null ? null : (t = n.users.users.get(String(e))) != null ? t : null
        }, t[0] = e, t[1] = n) : n = t[1], o("PolarisReactRedux.react").useSelector(n)
    }
    l.isPrivate = e, l.getUserByIdOrThrows = s, l.maybeGetUserById = u, l.hasUserInfoById = d, l.getUsersByIds = m, l.getUserByUsername = p, l.getViewer__DEPRECATED = _, l.useUser = f
}), 98)