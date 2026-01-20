__d("OzSidneeABRManager", ["QualityScoreUtils", "SidneeAbrAlgorithm", "SidneeAbrConfigUtils", "oz-player/networks/OzBandwidthEstimator", "oz-player/networks/OzBandwidthUtils", "oz-player/utils/OzBufferingUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
        function e(e, t, n, r, a, i, l, s, u) {
            this.$11 = null, this.$1 = e, this.$4 = r, this.$5 = a, this.$7 = i, this.$8 = l, this.$9 = s, this.$10 = u, this.$2 = n, this.$13 = o("SidneeAbrConfigUtils").createSidneeAbrConfig(), this.$3 = this.$14(n, this.$8(), this.$13.useDpr), this.$1.getBool("enable_abr_logging") && this.$10.getOperationLogger("abr_initialized").setResult("success").setUserInfo({
                codecs: n.map(function(e) {
                    return e.getCodecs()
                }).join("|"),
                displayLabels: n.map(function(e) {
                    return e.getDisplayLabel()
                }).join(","),
                representationIds: n.map(function(e) {
                    return e.getID()
                }).join(",")
            }).setRepresentationID(t.getID()).setType("video").setInitiator("OzSidneeABRManager").log()
        }
        var t = e.prototype;
        return t.setSourceBuffer = function(t) {
            this.$6 = t
        }, t.updateRepresentations = function(t) {
            var e, n = this.$2;
            this.$2 = t, this.$3 = this.$14(t, this.$8(), this.$13.useDpr);
            var r = (e = this.$11) == null ? void 0 : e.chosenRepresentation,
                o = this.getBestRepresentation();
            if (this.$1.getBool("enable_abr_logging")) {
                var a;
                this.$10.getOperationLogger("abr_representations_updated").setResult("success").setReason((a = this.$11) == null ? void 0 : a.decisionReasonDetails).setRepresentationID(o.getID()).setPreviousRepresentationID(r == null ? void 0 : r.id).setUserInfo({
                    newCodecs: t.map(function(e) {
                        return e.getCodecs()
                    }).join("|"),
                    newDisplayLabels: t.map(function(e) {
                        return e.getDisplayLabel()
                    }).join(","),
                    previousRepresentationIds: n.map(function(e) {
                        return e.getID()
                    }).join(",")
                }).setType("video").setInitiator("OzSidneeABRManager").log()
            }
        }, t.getBestRepresentation = function() {
            var t, n, a, i, l = this.$5.getCurrentTime(),
                s = this.$5.getDuration(),
                u = isNaN(s) || !isFinite(s) ? this.$13.defaultVideoDurationMs : s * 1e3,
                c = o("oz-player/utils/OzBufferingUtils").getBufferAheadFromCurrentTime(l, (t = (n = this.$6) == null ? void 0 : n.getSourceBufferState().getBufferedRanges()) != null ? t : []) * 1e3,
                d = c + l * 1e3,
                m = this.$13.lookAheadMs - d,
                p = this.$15(d, l * 1e3, u, this.$13.lookAheadMs, m),
                _ = this.$1.getLegacyConfig().getBool("use_bandwidth_estimate_from_headers_in_abr", !1) ? r("oz-player/networks/OzBandwidthEstimator").getBandwidthDiagnosticsFromHeaders(this.$1.getLegacyConfig()) : r("oz-player/networks/OzBandwidthEstimator").getBandwidthDiagnostics(this.$1.getLegacyConfig()),
                f = o("SidneeAbrAlgorithm").sidneeAbrSelectQualityImpl(this.$3, this.$13, p, e.getBandwidthEstimateFn(_));
            if (this.$1.getBool("enable_abr_logging") && f.chosenRepresentation !== ((a = this.$11) == null ? void 0 : a.chosenRepresentation)) {
                var g, h = this.$12;
                this.$10.getOperationLogger("abr_best_representation_selected").setResult("success").setReason(f.decisionReasonDetails).setRepresentationID(f.chosenRepresentation.id).setPreviousRepresentationID((g = this.$11) == null || (g = g.chosenRepresentation) == null ? void 0 : g.id).setUserInfo({
                    bandwidthEstimate: String(_ == null ? void 0 : _.bandwidthEstimate),
                    qualityScoreType: h
                }).setType("video").setInitiator("OzSidneeABRManager").log()
            }
            return this.$11 = f, (i = this.$2.find(function(e) {
                return e.getID() === f.chosenRepresentation.id
            })) != null ? i : this.$2[0]
        }, t.getLastEvaluationReason = function() {
            var e;
            return (e = this.$11) == null ? void 0 : e.decisionReasonDetails
        }, t.$14 = function(t, n, r) {
            var e = t.every(function(e) {
                return e.getQualityScoreCurveString("csvqm") != null
            });
            return t.map(function(t) {
                var a = e ? t.getQualityScoreCurveString("csvqm") : t.getQualityScoreCurveString("mos"),
                    i = o("QualityScoreUtils").parseQualityScoreCurve(String(a)),
                    l = i != null ? o("QualityScoreUtils").calculateQualityScore(i, n, r) : 0;
                return {
                    bandwidth: t.getBandwidth(),
                    displayLabel: t.getDisplayLabel(),
                    height: t.getHeight(),
                    id: t.getID(),
                    qualityScore: l,
                    uploadQuality: 66,
                    width: t.getWidth()
                }
            })
        }, t.$15 = function(t, n, r, o, a) {
            return {
                isAudioTrack: !1,
                playbackDurationInfo: {
                    bufferDurationMs: t,
                    playbackPositionMs: n,
                    videoDurationMs: r
                },
                totalWindowDurationMs: o,
                unbufferedWindowDurationMs: a
            }
        }, e.getBandwidthEstimateFn = function(t) {
            return t == null ? function(e, t) {
                return 0
            } : function(e, n) {
                var r = o("oz-player/networks/OzBandwidthUtils").getEstimatedRequestTimeToLastByteMs(t, e, n);
                return e / r * 8e3
            }
        }, e
    })();
    l.default = e
}), 98)