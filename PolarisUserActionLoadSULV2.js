__d("PolarisUserActionLoadSULV2", ["PolarisAPIGetAymlData", "PolarisAPIMarkDiscoverPageSeen", "interaction-tracing", "performanceNow", "polarisNormalizeSuggestions", "polarisTransformSuggestionEntities"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = 30;

    function u(t) {
        var n = t.isPaginatedCall,
            a = n === void 0 ? !0 : n,
            i = t.isDiscoverPage,
            l = i === void 0 ? !1 : i,
            u = t.maxNumberToDisplay,
            c = u === void 0 ? s : u;
        return function(t, n) {
            t({
                type: "SUL_REQUESTED"
            });
            var i = n().suggestedUsers.ids,
                s = (e || (e = r("performanceNow")))(),
                u = r("interaction-tracing").InteractionTracingCore.getPendingInteractions();
            u.forEach(function(e) {
                e.addMarkerPoint("loadSULV2_start", "AppTiming", s)
            });
            var m = o("PolarisAPIGetAymlData").getAymlData({
                max_id: "[" + i.join(",") + "]",
                max_number_to_display: c,
                module: "discover_people",
                paginate: a
            }).then(function(e) {
                t(d({
                    isDiscoverPage: l,
                    suggestedUsersResponse: e
                }))
            }).catch(function() {
                t({
                    type: "SUL_FAILED"
                })
            });

            function p() {
                var t = (e || (e = r("performanceNow")))();
                u.forEach(function(e) {
                    e.addMarkerPoint("loadSULV2_end", "AppTiming", t)
                })
            }
            return m.then(p, p), m
        }
    }
    var c = function(t) {
        return d({
            suggestedUsersResponse: t
        })
    };

    function d(e) {
        var t = e.isDiscoverPage,
            n = t === void 0 ? !1 : t,
            a = e.isPreloadedQuery,
            i = a === void 0 ? !1 : a,
            l = e.suggestedUsersResponse;
        return function(e) {
            var t, a, s = (t = l == null || (a = l.suggested_users) == null ? void 0 : a.suggestions) != null ? t : [];
            if (s.length > 0) {
                var u = o("polarisNormalizeSuggestions").normalizeSuggestions(s),
                    c = r("polarisTransformSuggestionEntities")(u),
                    d = c.followImpressionIds,
                    m = c.posts,
                    p = c.suggestions;
                if (p) {
                    var _;
                    e({
                        followImpressionIds: d,
                        hasMoreSuggestions: (_ = l.more_available) != null ? _ : !1,
                        suggestedUsersList: p,
                        suggestedUsersPosts: m,
                        type: "SUL_LOADED_V2"
                    }), p.length > 0 && n && o("PolarisAPIMarkDiscoverPageSeen").markDiscoverPageSeen()
                }
            } else i || e({
                type: "SUL_FAILED"
            })
        }
    }
    l.SUL_FETCH_SUGGESTED_COUNT_DEFAULT = s, l.loadSULV2 = u, l.onSuggestedUserListResponse = c, l.maybeDispatchSuggestedUsersResult = d
}), 98)