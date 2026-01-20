__d("ZenonParentQPLLogProcessor", ["Promise", "QPLUserFlow", "ZenonDismissReason", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (function() {
            function t(e) {
                var t = e.data,
                    n = e.isE2eeMandated;
                this.$1 = t.localCallID, this.$2 = t.serverInfoData, this.$3 = t.signalingID, this.$4 = n
            }
            var a = t.prototype;
            return a.processEvent = function(a) {
                switch (a.name) {
                    case "inviteReceived":
                        r("QPLUserFlow").start(r("qpl")._(64225282, "3408"), {
                            annotations: {
                                bool: {
                                    isE2eeMandated: this.$4
                                }
                            },
                            instanceKey: +this.$3
                        }), r("QPLUserFlow").start(r("qpl")._(398997251, "1544"), {
                            annotations: {
                                bool: {
                                    isE2eeMandated: this.$4
                                },
                                string: {
                                    localCallID: this.$1,
                                    serverInfoData: this.$2
                                }
                            },
                            instanceKey: +this.$3
                        }), r("QPLUserFlow").addPoint(r("qpl")._(398997251, "1544"), "invite_received", {
                            instanceKey: +this.$3
                        });
                        break;
                    case "callEnded":
                        if (r("QPLUserFlow").endCancel(r("qpl")._(398997251, "1544"), {
                                annotations: {
                                    string: {
                                        endCallReason: o("ZenonDismissReason").ZenonDismissReason.getName(a.endCallReason),
                                        endCallSubreason: a.endCallSubreason
                                    }
                                },
                                instanceKey: +this.$3
                            }), a.isRemoteEnded) return (e || (e = n("Promise"))).resolve();
                        r("QPLUserFlow").endCancel(r("qpl")._(64225282, "3408"), {
                            instanceKey: +this.$3
                        });
                        break;
                    case "callAccepted":
                        r("QPLUserFlow").addPoint(r("qpl")._(64225282, "3408"), "call_accepted", {
                            instanceKey: +this.$3
                        }), r("QPLUserFlow").addPoint(r("qpl")._(398997251, "1544"), "call_accepted", {
                            instanceKey: +this.$3
                        });
                        break;
                    case "dismissRecv":
                        r("QPLUserFlow").addPoint(r("qpl")._(64225282, "3408"), "dismiss_recv", {
                            instanceKey: +this.$3
                        }), r("QPLUserFlow").addPoint(r("qpl")._(398997251, "1544"), "dismiss_recv", {
                            instanceKey: +this.$3
                        });
                        break;
                    case "inviteResponded":
                        r("QPLUserFlow").addPoint(r("qpl")._(64225282, "3408"), "invite_responded", {
                            instanceKey: +this.$3
                        }), r("QPLUserFlow").addPoint(r("qpl")._(398997251, "1544"), "invite_responded", {
                            instanceKey: +this.$3
                        });
                        break;
                    case "popupOpened":
                        r("QPLUserFlow").endSuccess(r("qpl")._(64225282, "3408"), {
                            instanceKey: +this.$3
                        }), r("QPLUserFlow").addPoint(r("qpl")._(398997251, "1544"), "popup_opened", {
                            instanceKey: +this.$3
                        });
                        break
                }
                return (e || (e = n("Promise"))).resolve()
            }, t
        })(),
        u = {
            LogProcessor: s
        };
    l.ZenonParentQPLLogProcessor = s, l.ZenonParentQPLLogProcessorConfig = u
}), 98)