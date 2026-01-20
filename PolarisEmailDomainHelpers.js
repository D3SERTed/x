__d("PolarisEmailDomainHelpers", ["PolarisConfig", "memoize"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            "aol.com": {
                initialSuggestion: !1
            },
            "bk.ru": {
                countryCodeFilter: "RU",
                initialSuggestion: !1
            },
            "gmail.com": {
                initialSuggestion: !0
            },
            "gmx.de": {
                countryCodeFilter: "DE",
                initialSuggestion: !1
            },
            "hotmail.com": {
                initialSuggestion: !0
            },
            "icloud.com": {
                initialSuggestion: !1
            },
            "inbox.ru": {
                countryCodeFilter: "RU",
                initialSuggestion: !1
            },
            "list.ru": {
                countryCodeFilter: "RU",
                initialSuggestion: !1
            },
            "live.com": {
                initialSuggestion: !1
            },
            "mail.ru": {
                countryCodeFilter: "RU",
                initialSuggestion: !1
            },
            "msn.com": {
                initialSuggestion: !1
            },
            "naver.com": {
                initialSuggestion: !1
            },
            "onet.pl": {
                countryCodeFilter: "PL",
                initialSuggestion: !1
            },
            "outlook.com": {
                initialSuggestion: !0
            },
            "qq.com": {
                initialSuggestion: !1
            },
            "rambler.ru": {
                countryCodeFilter: "RU",
                initialSuggestion: !1
            },
            "web.de": {
                countryCodeFilter: "DE",
                initialSuggestion: !1
            },
            "yahoo.co.jp": {
                countryCodeFilter: "JP",
                initialSuggestion: !1
            },
            "yahoo.com": {
                initialSuggestion: !0
            },
            "yandex.com": {
                initialSuggestion: !1
            },
            "yandex.ru": {
                countryCodeFilter: "RU",
                initialSuggestion: !1
            }
        },
        s = r("memoize")(function() {
            return Object.keys(e).filter(function(t) {
                var n = e[t];
                return "countryCodeFilter" in n ? n.countryCodeFilter === o("PolarisConfig").getCountryCode() : !0
            })
        }),
        u = r("memoize")(function() {
            return s().reduce(function(t, n) {
                var r = e[n];
                return r.initialSuggestion ? [].concat(t, [n]) : t
            }, [])
        }),
        c = {
            "gail.com": "gmail.com",
            "gamel.com": "gmail.com",
            "gamil.com": "gmail.com",
            "gamli.com": "gmail.com",
            "gemil.com": "gmail.com",
            "gma.com": "gmail.com",
            "gmail.co": "gmail.com",
            "gmaile.com": "gmail.com",
            "gmali.com": "gmail.com",
            "gmall.com": "gmail.com",
            "gmel.com": "gmail.com",
            "gmeli.com": "gmail.com",
            "gmile.com": "gmail.com"
        };

    function d(e) {
        var t = e.split("@"),
            n = t[0],
            r = t[1];
        return r && Object.prototype.hasOwnProperty.call(c, r) ? n + "@" + c[r] : null
    }
    l.getPopularDomainList = s, l.getInitialSuggestedPopularDomains = u, l.getSuggestedEmail = d
}), 98)