__d("EBMinosQplFlow", ["QPLUserFlow", "Random", "gkx", "justknobx", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.threadId;
        return u({
            annotations: {
                string: {
                    threadId: t
                }
            },
            event: r("qpl")._(521473369, "2834")
        })
    }

    function s(e) {
        var t = e.threadId;
        return u({
            annotations: {
                string: {
                    threadId: t
                }
            },
            event: r("qpl")._(521485893, "2835")
        })
    }

    function u(e) {
        var t = e.annotations,
            n = e.event,
            a = o("Random").uint32();
        return r("QPLUserFlow").start(n, {
            annotations: babelHelpers.extends({}, t, {
                bool: babelHelpers.extends({}, t == null ? void 0 : t.bool, {
                    minos_rollout_enabled: r("gkx")("20911"),
                    occam_only_mailbox_users: r("gkx")("16674"),
                    use_minos_thread_id: !0
                }),
                int: babelHelpers.extends({}, t == null ? void 0 : t.int, {
                    instanceKey: a,
                    retryCount: 0
                })
            }),
            instanceKey: a,
            timeoutInMs: r("justknobx")._("1405")
        }), _(n, a)
    }

    function c() {
        return u({
            event: r("qpl")._(521473150, "2143")
        })
    }

    function d(e) {
        var t = e.entryPoint;
        return u({
            annotations: {
                string: {
                    entryPoint: t
                }
            },
            event: r("qpl")._(521482880, "16")
        })
    }

    function m() {
        return u({
            event: r("qpl")._(521479165, "3055")
        })
    }

    function p() {
        return u({
            event: r("qpl")._(521479667, "3154")
        })
    }

    function _(e, t) {
        return {
            addAnnotations: function(o) {
                r("QPLUserFlow").addAnnotations(e, o, {
                    instanceKey: t
                })
            },
            addPoint: function(o, a) {
                a && r("QPLUserFlow").addAnnotations(e, a, {
                    instanceKey: t
                }), r("QPLUserFlow").addPoint(e, o, {
                    instanceKey: t
                })
            },
            endFailWithError: function(o, a, i) {
                var n = babelHelpers.extends({}, i, {
                    string: babelHelpers.extends({}, i == null ? void 0 : i.string, {
                        failReason: a
                    })
                });
                r("QPLUserFlow").endFailure(e, o, {
                    annotations: n,
                    instanceKey: t
                })
            },
            endSuccess: function(o) {
                r("QPLUserFlow").endSuccess(e, {
                    annotations: o,
                    instanceKey: t
                })
            },
            getInstanceKey: function() {
                return t
            }
        }
    }
    l.startMinosMessageEnqueueQpl = e, l.startMinosMessageUploadQpl = s, l.startMinosWritePublicKeysQpl = c, l.startMinosVerifySingleEpochQpl = d, l.startMinosCreateEpochParamsQpl = m, l.startMinosMailboxKeyFetchQpl = p
}), 98)