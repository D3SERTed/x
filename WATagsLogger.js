__d("WATagsLogger", ["Promise", "WALoggerUtils", "WANullthrows", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = new(s || (s = n("Promise")))(function(e) {
        u = e
    });

    function d() {
        return m.apply(this, arguments)
    }

    function m() {
        return m = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
            yield c
        }), m.apply(this, arguments)
    }
    var p = null;

    function _(e) {
        p = e, u == null || u(), u = null
    }

    function f() {
        return r("WANullthrows")(p, "WALogger called before initialization")
    }

    function g(e) {
        return {
            TAGS: function(n) {
                return g([].concat(e, n))
            },
            COUNT: function(n) {
                for (var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) r[a - 1] = arguments[a];
                var i = o("WALoggerUtils").rebuildTemplate(n, r),
                    l = {
                        level: "COUNT",
                        template: n,
                        expressions: r,
                        logString: i
                    };
                return f().count(i, e, l), h(l)
            },
            DEV: function(n) {
                for (var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) r[a - 1] = arguments[a];
                var i = o("WALoggerUtils").rebuildTemplate(n, r),
                    l = {
                        level: "DEV",
                        template: n,
                        expressions: r,
                        logString: i
                    };
                return f().debug(i, e, l), h(l)
            },
            DEV_XMPP: function(n) {
                for (var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) r[a - 1] = arguments[a];
                var i = o("WALoggerUtils").rebuildTemplate(n, r),
                    l = {
                        level: "DEV_XMPP",
                        template: n,
                        expressions: r,
                        logString: i
                    };
                return f().logRestricted(i, e, l), h(l)
            },
            LOG: function(n) {
                for (var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) r[a - 1] = arguments[a];
                var i = o("WALoggerUtils").rebuildTemplate(n, r),
                    l = {
                        level: "LOG",
                        template: n,
                        expressions: r,
                        logString: i
                    };
                return f().info(i, e, l), h(l)
            },
            WARN: function(n) {
                for (var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) r[a - 1] = arguments[a];
                var i = o("WALoggerUtils").rebuildTemplate(n, r),
                    l = {
                        level: "WARN",
                        template: n,
                        expressions: r,
                        logString: i
                    };
                return f().warn(i, e, l), h(l)
            },
            ERROR: function(n) {
                for (var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) r[a - 1] = arguments[a];
                var i = o("WALoggerUtils").rebuildTemplate(n, r),
                    l = {
                        level: "ERROR",
                        template: n,
                        expressions: r,
                        logString: i
                    },
                    s = void 0;
                for (var u of r)
                    if (u instanceof Error) {
                        s = u;
                        break
                    } return s != null ? f().error(i, e, s, l) : f().error(i, e, void 0, l), h(l)
            },
            CATCHING: function(n) {
                for (var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) r[a - 1] = arguments[a];
                var i = o("WALoggerUtils").rebuildTemplate(n, r),
                    l = {
                        level: "CATCHING",
                        template: n,
                        expressions: r,
                        logString: i
                    };
                return f().error(i, e, void 0, l), h(l)
            },
            EXPECTED_ERROR: function(n) {
                for (var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) r[a - 1] = arguments[a];
                var i = o("WALoggerUtils").rebuildTemplate(n, r),
                    l = {
                        level: "ERROR",
                        template: n,
                        expressions: r,
                        logString: i,
                        tags: [].concat(e)
                    };
                return h(l)
            }
        }
    }

    function h(t) {
        return {
            verbose: function() {
                return t.verbose = !0, h(t)
            },
            color: function(n) {
                return t.color = n, h(t)
            },
            devConsole: function() {
                for (var e, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return (e = f()).devConsole.apply(e, [t.level, t.logString, []].concat(r)), h(t)
            },
            sendLogs: function(r, o) {
                if (f().sendLogs != null) {
                    var n, a;
                    t.sendLogs = {
                        reason: r,
                        sampling: o == null ? void 0 : o.sampling,
                        sendLogsType: o == null ? void 0 : o.sendLogsType,
                        separateEmployeeLog: o == null ? void 0 : o.separateEmployeeLog,
                        employeeSampling: o == null ? void 0 : o.employeeSampling
                    }, (n = (a = f()).sendLogs) == null || n.call(a, t)
                } else if (t.level !== "ERROR" && t.level !== "CATCHING") return g([]).ERROR(e || (e = babelHelpers.taggedTemplateLiteralLoose(["[", "] ", ""])), r, t.logString);
                return h(t)
            },
            tags: function() {
                for (var e = arguments.length, n = new Array(e), r = 0; r < e; r++) n[r] = arguments[r];
                if (t.tags = n, f().tags != null) {
                    var o, a;
                    (o = (a = f()).tags) == null || o.call(a, n)
                }
                return h(t)
            },
            expect: function(n) {
                var e, r, o, a, i, l;
                if (t.level !== "ERROR") return h(t);
                var s = void 0;
                for (var u of t.expressions)
                    if (u instanceof Error) {
                        s = u;
                        break
                    } var c = (e = (r = (o = s) == null ? void 0 : o.message) != null ? r : (a = s) == null ? void 0 : a.name) != null ? e : (i = s) == null ? void 0 : i.description;
                for (var d of n)
                    if (c != null && c.includes(d)) {
                        var m;
                        return f().error(t.logString, [].concat((m = t.tags) != null ? m : [], ["expected-error-log"]), s != null ? s : void 0, t), h(t)
                    } return f().error(t.logString, (l = t == null ? void 0 : t.tags) != null ? l : [], s != null ? s : void 0, t), h(t)
            }
        }
    }
    l.whenReady = d, l.initializeWaLogger = _, l.TAGS = g, l.getWaLoggerAdditionalOptions = h
}), 98)