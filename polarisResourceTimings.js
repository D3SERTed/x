__d("polarisResourceTimings", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = /\/bundles\/([^.]+)(\.js)?\/(.+)\.js(\?control=.*)?$/,
        l = /^(\w+\/)?([a-z]{2}_[A-Z]{2})(\/.*)?$/,
        s = /^https:\/\/(.*\.)?((cdn)?instagram\.com|facebook\.(com|net))(:[0-9]*)?\//,
        u = new Map;

    function c(e) {
        var t = window && window.performance;
        if (t && t.getEntriesByType)
            for (var n of t.getEntriesByType("resource")) p(n) && u.set(n.name, _(n, e));
        t && t.clearResourceTimings && t.clearResourceTimings()
    }

    function d(e) {
        var t, n = (t = window) == null || (t = t.performance) == null ? void 0 : t.getEntriesByType;
        if (typeof n != "function") return [];
        var r = n.call(window.performance, "resource").filter(function(t) {
            return !e.type || t.initiatorType === e.type
        }).filter(p).map(function(t) {
            return _(t, e.pageId)
        });
        if (e.includeBuffered === !0)
            for (var o of u.values())(!e.type || o.resource_type === e.type) && r.push(o);
        return r
    }

    function m(e, t) {
        var n, r = (n = window) == null || (n = n.performance) == null ? void 0 : n.getEntriesByName;
        if (typeof r != "function") return null;
        var o = r.call(window.performance, e);
        for (var a of o)
            if (p(a)) {
                var i = _(a, t.pageId);
                if (i.resource_name === e) return i
            } if (t.includeBuffered === !0) {
            for (var l of u.values())
                if (e === l.resource_name && t.pageId === l.page_id) return l
        }
        return null
    }

    function p(e) {
        return ["img", "script", "link"].indexOf(e.initiatorType) >= 0 && e.name.match(s)
    }

    function _(t, n) {
        var r = {
            connect_start: Math.round(t.connectStart),
            connect_time: Math.round(t.connectEnd - t.connectStart),
            decoded_body_size: Math.round(t.decodedBodySize),
            domain_lookup_start: Math.round(t.domainLookupStart),
            domain_lookup_time: Math.round(t.domainLookupEnd - t.domainLookupStart),
            duration: Math.round(t.duration),
            encoded_body_size: Math.round(t.encodedBodySize),
            fetch_start: Math.round(t.fetchStart),
            from_cache: !t.transferSize,
            page_id: n != null && n !== "" ? n : null,
            redirect_start: Math.round(t.redirectStart),
            redirect_time: Math.round(t.redirectEnd - t.redirectStart),
            request_start: Math.round(t.requestStart),
            resource_name: t.name,
            resource_type: t.initiatorType,
            response_start: Math.round(t.responseStart),
            response_time: Math.round(t.responseEnd - t.responseStart),
            secure_connection_start: Math.round(t.secureConnectionStart),
            start_time: Math.round(t.startTime),
            transfer_size: Math.round(t.transferSize)
        };
        if (r.resource_type === "script") {
            var o = r.resource_name.match(e);
            if (o) {
                r.resource_hash = o[3], r.resource_name = o[1];
                var a = o[1].match(l);
                a != null && (r.resource_lang = a[2])
            }
        }
        return r
    }
    i.bufferResourceTimings = c, i.getResourceTimings = d, i.getResourceTimingByName = m
}), 66)