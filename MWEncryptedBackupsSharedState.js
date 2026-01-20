__d("MWEncryptedBackupsSharedState", ["FBLogger", "ReQL", "ReQLSuspense", "WebStorage", "getMWEncryptedBackupsIsLocalStorageSupported", "promiseDone", "react", "useReStore"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = (u || (u = o("react"))).useCallback;

    function d(e) {
        var t = e.db,
            n = e.stateKey,
            r = e.stateValue,
            o = r === void 0 ? "true" : r;
        return t.runInTransaction(function(e) {
            return e.experiences_shared_state.upsert([n], {
                stateKey: n,
                stateValue: o
            })
        }, "readwrite", "background", void 0, i.id + ":38")
    }

    function m(t) {
        var n, a = t.db,
            i = t.stateKey;
        if (o("getMWEncryptedBackupsIsLocalStorageSupported").getMWEncryptedBackupsIsLocalStorageSupported()) {
            var l = (n = (e || (e = r("WebStorage"))).getLocalStorageForRead()) == null ? void 0 : n.getItem(i);
            if (l != null) {
                var s;
                (s = (e || (e = r("WebStorage"))).getLocalStorage()) == null || s.removeItem(i), r("promiseDone")(d({
                    db: a,
                    stateKey: i,
                    stateValue: l
                }))
            }
            return l
        }
    }

    function p(e) {
        var t = e.db,
            n = e.sharedStateTable,
            r = e.stateKey,
            o = n.filter(function(e) {
                return e.stateKey === r
            });
        if (o.length === 0) {
            var a = m({
                db: t,
                stateKey: r
            });
            return a != null
        }
        return !0
    }

    function _(e) {
        var t = e.db,
            n = e.sharedStateTable,
            r = e.stateKey,
            o = n.filter(function(e) {
                return e.stateKey === r
            }),
            a = o[0];
        return (a == null ? void 0 : a.stateValue) != null ? a.stateValue : m({
            db: t,
            stateKey: r
        })
    }

    function f(e) {
        var t = e.db,
            n = e.sharedStateRow,
            r = e.stateKey;
        return n == null ? m({
            db: t,
            stateKey: r
        }) : n.stateValue
    }

    function g(e) {
        var t = e.db,
            n = e.stateKey;
        return t.runInTransaction(function(e) {
            return e.experiences_shared_state.delete(n)
        }, "readwrite", "background", void 0, i.id + ":132")
    }

    function h(e) {
        var t, n = (s || (s = r("useReStore")))(),
            a = (t = o("ReQLSuspense").useFirst(function() {
                return o("ReQL").fromTableAscending(n.tables.experiences_shared_state).getKeyRange(e)
            }, [n.tables.experiences_shared_state, e], i.id + ":143")) == null ? void 0 : t.stateValue,
            l = c(function(t) {
                return d({
                    db: n,
                    stateKey: e,
                    stateValue: t
                })
            }, [n, e]);
        return [a, l]
    }

    function y(e) {
        var t = h(e),
            n = t[0],
            r = t[1],
            o = c(function() {
                r("true")
            }, [r]);
        return [n === "true", o]
    }

    function C(e, t) {
        var n, o = (n = t == null ? void 0 : t.timestampFormat) != null ? n : "seconds",
            a = h(e),
            i = a[0],
            l = a[1],
            s = i != null ? parseInt(i, 10) : void 0,
            u = s != null ? o === "seconds" ? new Date(s * 1e3) : o === "milliseconds" ? new Date(s) : (function() {
                throw Error("Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " + o)
            })() : void 0,
            d = c(function(t) {
                var n = o === "seconds" ? Math.round(t.getTime() / 1e3) : o === "milliseconds" ? t.getTime() : (function() {
                    throw Error("Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " + o)
                })();
                return l(n.toString()).catch(function(t) {
                    r("FBLogger")("messenger_web_trust").catching(t).warn("Failed to set timestamp in shared state for key %s", e)
                })
            }, [o, l, e]);
        return [u, d]
    }
    l.upsertEBSharedStateEntry = d, l.getEntryPresentInLocalStorage = m, l.getIsEntryPresentInSharedState = p, l.getEntryValueFromSharedState = _, l.getEntryValue = f, l.deleteEntry = g, l.useEBSharedStateEntry = h, l.useEBSharedStateEntryBoolean = y, l.useEBSharedStateEntryTimestamp = C
}), 98)