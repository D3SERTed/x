__d("ZenonParentClientPerfQPLLogProcessor", ["Promise", "QuickPerformanceLogger", "ZenonClientPerfQPLConstants", "ZenonDismissReason", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (function() {
            function t(e) {
                var t = e.data,
                    n = e.isE2eeMandated;
                this.$1 = t.localCallID, this.$2 = t.serverInfoData, this.$3 = t.signalingID, this.$4 = n
            }
            var a = t.prototype;
            return a.processEvent = function(a) {
                var t = r("qpl")._(41156610, "2039");
                switch (a.name) {
                    case "inviteReceived":
                        this.$2 = a.serverInfoData, (s || (s = r("QuickPerformanceLogger"))).markerStartFromNavStart(t, +this.$3), (s || (s = r("QuickPerformanceLogger"))).markerAnnotate(t, {
                            bool: {
                                isE2eeMandated: this.$4
                            },
                            string: {
                                local_call_id: this.$1,
                                server_info_data: this.$2
                            }
                        }, {
                            instanceKey: +this.$3
                        });
                        break;
                    case "callEnded":
                        (s || (s = r("QuickPerformanceLogger"))).markerAnnotate(t, {
                            string: {
                                endCallReason: o("ZenonDismissReason").ZenonDismissReason.getName(a.endCallReason),
                                endCallSubreason: a.endCallSubreason
                            }
                        }, {
                            instanceKey: +this.$3
                        }), (s || (s = r("QuickPerformanceLogger"))).markerEnd(t, 4, +this.$3);
                        break;
                    case "popupOpened":
                        (s || (s = r("QuickPerformanceLogger"))).markerPoint(t, o("ZenonClientPerfQPLConstants").POINT_ZENON_POPUP_OPENED, {
                            instanceKey: +this.$3
                        });
                        break
                }
                return (e || (e = n("Promise"))).resolve()
            }, t
        })(),
        c = {
            LogProcessor: u
        };
    l.ZenonParentClientPerfQPLLogProcessor = u, l.ZenonParentClientPerfQPLLogProcessorConfig = c
}), 98)