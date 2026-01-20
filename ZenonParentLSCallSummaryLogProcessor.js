__d("ZenonParentLSCallSummaryLogProcessor", ["ODS", "ZenonDismissReason", "ZenonInfraActionsLogger", "ZenonLSCallStartEventManager", "ZenonLSCallStartEventStore", "ZenonLSCallSummary", "ZenonLSCallSummaryStore", "ZenonLSE2EEStatsManager", "ZenonLSE2EEStore", "ZenonLSPeerConnectionSummary", "ZenonLSPeerConnectionSummaryStore", "ZenonLSStarRatingsManager", "ZenonLSStarRatingsStore", "ZenonPeerID", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (function() {
            function t(e) {
                var t = e.data;
                t.peerID = o("ZenonPeerID").ZenonMWPeerID, this.$6 = t.protocol, this.$1 = new(r("ZenonLSCallSummary"))(t), this.$2 = new(r("ZenonLSPeerConnectionSummary"))(t), this.$3 = new(r("ZenonLSCallStartEventManager"))(t), this.$4 = new(r("ZenonLSE2EEStatsManager"))(t), this.$5 = new(r("ZenonLSStarRatingsManager"))(t), r("ZenonInfraActionsLogger").logCheckpointEmployeesTestUsersOnly({
                    checkpoint: "NSL - created call summaries in parent window"
                })
            }
            var a = t.prototype;
            return a.processEvent = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                    switch (e.name) {
                        case "callAccepted":
                            this.$1.onCallAccepted(e.trigger), this.$1.save(o("ZenonLSCallSummaryStore").ZenonLSCallSummaryStoreInstance), this.$2.save(o("ZenonLSPeerConnectionSummaryStore").ZenonLSPeerConnectionSummaryStoreInstance), this.$3.save(o("ZenonLSCallStartEventStore").ZenonLSCallStartEventStoreInstance), this.$4.save(o("ZenonLSE2EEStore").ZenonLSE2EEStoreInstance), this.$5.save(o("ZenonLSStarRatingsStore").ZenonLSStarRatingsStoreInstance);
                            break;
                        case "callEnded":
                            yield this.$7(e);
                            break;
                        case "inviteReceived":
                            this.$8(e);
                            break;
                        case "popupOpened":
                            yield this.$9(e), this.$1.save(o("ZenonLSCallSummaryStore").ZenonLSCallSummaryStoreInstance), this.$2.save(o("ZenonLSPeerConnectionSummaryStore").ZenonLSPeerConnectionSummaryStoreInstance), this.$3.save(o("ZenonLSCallStartEventStore").ZenonLSCallStartEventStoreInstance), this.$4.save(o("ZenonLSE2EEStore").ZenonLSE2EEStoreInstance), this.$5.save(o("ZenonLSStarRatingsStore").ZenonLSStarRatingsStoreInstance);
                            break
                    }
                });

                function t(t) {
                    return e.apply(this, arguments)
                }
                return t
            })(), a.$8 = function(t) {
                var e = t.serverInfoData;
                e != null && (this.$1.setSharedCallId(e), this.$2.setSharedCallId(e), this.$3.setSharedCallId(e), this.$4.setSharedCallId(e))
            }, a.$9 = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                    yield this.$1.onCallEnded(o("ZenonDismissReason").ZenonDismissReason.ClientError, !1, !0, e.isPopupBlocked ? "PopupBlocked" : "PopupPending"), this.$1.save(o("ZenonLSCallSummaryStore").ZenonLSCallSummaryStoreInstance)
                });

                function t(t) {
                    return e.apply(this, arguments)
                }
                return t
            })(), a.$7 = (function() {
                var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t) {
                    if (!t.isRemoteEnded) {
                        var n = t.endCallReason,
                            r = t.endCallSubreason,
                            a = t.isRemoteEnded;
                        n === o("ZenonDismissReason").ZenonDismissReason.OtherInstanceHandled && a || (n === o("ZenonDismissReason").ZenonDismissReason.ClientError && (e || (e = o("ODS"))).bumpEntityKey(4083, "zenon_client_crashes", "zenon_client_error_end_call_reason"), yield this.$1.onCallEnded(n, a, !1, r), this.$1.save(o("ZenonLSCallSummaryStore").ZenonLSCallSummaryStoreInstance), this.$2.save(o("ZenonLSPeerConnectionSummaryStore").ZenonLSPeerConnectionSummaryStoreInstance), this.$3.save(o("ZenonLSCallStartEventStore").ZenonLSCallStartEventStoreInstance), this.$4.save(o("ZenonLSE2EEStore").ZenonLSE2EEStoreInstance), this.$5.save(o("ZenonLSStarRatingsStore").ZenonLSStarRatingsStoreInstance))
                    }
                });

                function r(e) {
                    return t.apply(this, arguments)
                }
                return r
            })(), t
        })(),
        u = {
            LogProcessor: s
        };
    l.ZenonParentLSCallSummaryLogProcessor = s, l.ZenonParentLSCallSummaryLogProcessorConfig = u
}), 98)