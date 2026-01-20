__d("ZenonLSCallSummary", ["ZenonCallFalcoEventUtils", "ZenonCallInfoManager", "ZenonDeviceInfoHelper", "ZenonDismissReason", "ZenonLoggingEventTypes", "ZenonPeerID", "asyncToGeneratorRuntime", "performanceNow", "promiseDone"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["deviceID"],
        s, u = (function(t) {
            function a(e) {
                var n, a;
                return a = t.call(this, e) || this, a.$ZenonLSCallSummary$p_1 = {
                    call_answered_time: "-1",
                    call_connected_time: "-1",
                    call_created_time: "-1",
                    call_ended_time: "-1",
                    last_updated_time: "-1"
                }, a.$ZenonLSCallSummary$p_2 = !1, a.$ZenonLSCallSummary$p_3 = null, a.$ZenonLSCallSummary$p_6 = null, a.$ZenonLSCallSummary$p_8 = null, a.$ZenonLSCallSummary$p_9 = null, a.$ZenonLSCallSummary$p_10 = null, a.$ZenonLSCallSummary$p_11 = null, a.$ZenonLSCallSummary$p_15 = null, a.$ZenonLSCallSummary$p_19 = !1, a.$ZenonLSCallSummary$p_12 = e.callTrigger, a.$ZenonLSCallSummary$p_7 = e.isVideo, a.$ZenonLSCallSummary$p_4 = 0, a.$ZenonLSCallSummary$p_14 = (n = e.joinMode) != null ? n : o("ZenonLoggingEventTypes").ZenonJoinMode.Primary, a.$ZenonLSCallSummary$p_5 = (s || (s = r("performanceNow")))(), a.setTimestamp("call_created_time"), a.updateLastUpdatedTime(), r("promiseDone")(a.updateBatteryStart()), a
            }
            babelHelpers.inheritsLoose(a, t);
            var i = a.prototype;
            return i.setTimestamp = function(t) {
                this.$ZenonLSCallSummary$p_1[t] === "-1" && (this.$ZenonLSCallSummary$p_1[t] = String(this.$ZenonLSCallSummary$p_20()))
            }, i.getTimestamps = function() {
                return this.$ZenonLSCallSummary$p_1
            }, i.getExtraInfo = function() {
                var e = {};
                return this.$ZenonLSCallSummary$p_9 != null && !isNaN(this.$ZenonLSCallSummary$p_9) && (e.battery_end_level = String(this.$ZenonLSCallSummary$p_9)), this.$ZenonLSCallSummary$p_8 != null && !isNaN(this.$ZenonLSCallSummary$p_8) && (e.battery_start_level = String(this.$ZenonLSCallSummary$p_8)), this.$ZenonLSCallSummary$p_10 != null && (e.was_device_charged = this.$ZenonLSCallSummary$p_10), this.$ZenonLSCallSummary$p_11 != null && (e.max_concurrent_connected_participant = this.$ZenonLSCallSummary$p_11), e
            }, i.getVideoStats = function() {
                var e = {};
                if (this.$ZenonLSCallSummary$p_6 != null) {
                    var t;
                    if (isNaN(this.$ZenonLSCallSummary$p_6.ld) || (e.local_video_duration = String(this.$ZenonLSCallSummary$p_6.ld)), !isNaN((t = this.$ZenonLSCallSummary$p_6) == null ? void 0 : t.rd)) {
                        var n, r;
                        e.remote_video_duration = String((n = (r = this.$ZenonLSCallSummary$p_6) == null ? void 0 : r.rd) != null ? n : 0)
                    }
                }
                return e
            }, i.getEndCallStats = function() {
                var e = {};
                if (this.$ZenonLSCallSummary$p_16 != null && (e.end_call_reason = o("ZenonDismissReason").dismissToEndCallReason(this.$ZenonLSCallSummary$p_16)), this.$ZenonLSCallSummary$p_17 != null && (e.end_call_subreason = this.$ZenonLSCallSummary$p_17), this.$ZenonLSCallSummary$p_19 != null && (e.remote_ended = this.$ZenonLSCallSummary$p_19), this.$ZenonLSCallSummary$p_3 != null) {
                    var t;
                    e.is_connected_end = (t = this.$ZenonLSCallSummary$p_21()) != null ? t : !1
                }
                return e
            }, i.getLoggingArgs = function() {
                var e, t = this.getCallInfo(),
                    n = t.deviceID,
                    r = t.peerID,
                    a = t.serverInfoData,
                    i = t.signalingID;
                return {
                    call_id: i,
                    conf_name: (e = this.$ZenonLSCallSummary$p_13) != null ? e : "",
                    peer_id: o("ZenonPeerID").convertPeerIDForLogging(r),
                    serv_info: a != null ? a : "",
                    web_device_id: n
                }
            }, i.getSummaryLoggingInfo = function() {
                var e, t = this.getCallInfo(),
                    n = t.deviceID,
                    r = t.isCaller,
                    a = t.localCallID,
                    i = t.peerID,
                    l = t.serverInfoData,
                    s = t.signalingID;
                return babelHelpers.extends({}, this.getTimestamps(), this.getExtraInfo(), this.getVideoStats(), this.getEndCallStats(), l != null && {
                    shared_call_id: l
                }, {
                    call_trigger: (e = this.$ZenonLSCallSummary$p_12) != null ? e : "",
                    client_session_id: s == null ? null : String(s),
                    invite_requested_video: this.$ZenonLSCallSummary$p_7,
                    is_caller: r,
                    join_mode: String(this.$ZenonLSCallSummary$p_14),
                    local_call_id: a,
                    peer_id: o("ZenonPeerID").convertPeerIDForLogging(i),
                    rtc_actor_id: this.$ZenonLSCallSummary$p_15,
                    steady_time: o("ZenonCallFalcoEventUtils").performanceNowParsed(),
                    system_time: String(Date.now()),
                    web_device_id: n
                })
            }, i.onCallEscalated = function() {
                this.updateLastUpdatedTime()
            }, i.onCallAccepted = function(t) {
                this.$ZenonLSCallSummary$p_12 = t, this.setTimestamp("call_answered_time"), this.updateLastUpdatedTime()
            }, i.onCallConnected = function() {
                this.setTimestamp("call_connected_time"), this.updateLastUpdatedTime()
            }, i.setMediaStats = function(t) {
                this.$ZenonLSCallSummary$p_6 = t.video, this.updateLastUpdatedTime()
            }, i.setMaxConnectedParticipants = function(t) {
                this.$ZenonLSCallSummary$p_11 = o("ZenonCallFalcoEventUtils").nonNullIntNumber(t), this.updateLastUpdatedTime()
            }, i.setRtcActorID = function(t) {
                this.$ZenonLSCallSummary$p_15 = t
            }, i.unsetEndCallFields = function() {
                this.$ZenonLSCallSummary$p_18 === !0 && (this.$ZenonLSCallSummary$p_16 = null, this.$ZenonLSCallSummary$p_17 = null, this.$ZenonLSCallSummary$p_19 = null, this.$ZenonLSCallSummary$p_3 = null, this.$ZenonLSCallSummary$p_1.call_ended_time = "-1", this.$ZenonLSCallSummary$p_5 = 0, this.$ZenonLSCallSummary$p_18 = null)
            }, i.onCallEnded = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n, r) {
                    this.$ZenonLSCallSummary$p_16 = e, this.$ZenonLSCallSummary$p_17 = r, this.$ZenonLSCallSummary$p_18 = n, this.$ZenonLSCallSummary$p_19 = t, this.$ZenonLSCallSummary$p_3 == null && (this.$ZenonLSCallSummary$p_3 = this.$ZenonLSCallSummary$p_22()), yield this.updateBatteryEnd(), this.setTimestamp("call_ended_time"), this.updateLastUpdatedTime()
                });

                function t(t, n, r, o) {
                    return e.apply(this, arguments)
                }
                return t
            })(), i.onPCStateChange = function(t) {
                this.$ZenonLSCallSummary$p_2 = t, this.updateLastUpdatedTime()
            }, i.updateBatteryStart = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                    var e = yield r("ZenonDeviceInfoHelper").getBatteryStats(), t = e.level, n = e.placeholder;
                    n !== !0 && (this.$ZenonLSCallSummary$p_8 = parseInt(t, 10))
                });

                function t() {
                    return e.apply(this, arguments)
                }
                return t
            })(), i.updateBatteryEnd = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                    var e = yield r("ZenonDeviceInfoHelper").getBatteryStats(), t = e.level, n = e.placeholder, o = e.wasCharged;
                    n !== !0 && (this.$ZenonLSCallSummary$p_9 = parseInt(t, 10), this.setDeviceCharged(o))
                });

                function t() {
                    return e.apply(this, arguments)
                }
                return t
            })(), i.setDeviceCharged = function(t) {
                this.$ZenonLSCallSummary$p_10 !== !0 && (this.$ZenonLSCallSummary$p_10 = t)
            }, i.setConferenceName = function(t) {
                this.$ZenonLSCallSummary$p_13 = t, this.updateLastUpdatedTime()
            }, i.getDeviceCharged = function() {
                return this.$ZenonLSCallSummary$p_10
            }, a.fromJsonString = function(n) {
                var t, r;
                try {
                    r = JSON.parse(n)
                } catch (e) {
                    return null
                }
                var o = r.callInfo,
                    i = o.deviceID,
                    l = babelHelpers.objectWithoutPropertiesLoose(o, e),
                    s = new a(l);
                return s.setDeviceID(i), s.$ZenonLSCallSummary$p_1 = r.timestamps, s.$ZenonLSCallSummary$p_2 = r.pcIsConnected, s.$ZenonLSCallSummary$p_3 = r.endIsConnected, s.$ZenonLSCallSummary$p_16 = r.endCallReason, s.$ZenonLSCallSummary$p_17 = r.endCallSubreason, s.$ZenonLSCallSummary$p_19 = r.isRemoteEnded, s.$ZenonLSCallSummary$p_7 = r.isVideo, s.$ZenonLSCallSummary$p_15 = (t = r.rtcActorID) != null ? t : null, s.$ZenonLSCallSummary$p_6 = {
                    ld: parseInt(r.videoStats.local_video_duration, 10),
                    rd: parseInt(r.videoStats.remote_video_duration, 10)
                }, s.$ZenonLSCallSummary$p_8 = parseInt(r.extraInfo.battery_start_level, 10), s.$ZenonLSCallSummary$p_9 = parseInt(r.extraInfo.battery_end_level, 10), r.extraInfo.was_device_charged != null && (s.$ZenonLSCallSummary$p_10 = r.extraInfo.was_device_charged), r.extraInfo.max_concurrent_connected_participant != null && (s.$ZenonLSCallSummary$p_11 = r.extraInfo.max_concurrent_connected_participant), r.unsetOnRetrieve != null && (s.$ZenonLSCallSummary$p_18 = r.unsetOnRetrieve), r.accumulatedCallTime != null && (s.$ZenonLSCallSummary$p_4 = r.accumulatedCallTime), r.conferenceName != null && (s.$ZenonLSCallSummary$p_13 = r.conferenceName), s
            }, i.toJsonString = function() {
                var e = {
                    accumulatedCallTime: this.$ZenonLSCallSummary$p_20(),
                    callInfo: this.getCallInfo(),
                    conferenceName: this.$ZenonLSCallSummary$p_13,
                    endCallReason: this.$ZenonLSCallSummary$p_16,
                    endCallSubreason: this.$ZenonLSCallSummary$p_17,
                    endIsConnected: this.$ZenonLSCallSummary$p_21(),
                    extraInfo: this.getExtraInfo(),
                    isRemoteEnded: this.$ZenonLSCallSummary$p_19,
                    isVideo: this.$ZenonLSCallSummary$p_7,
                    joinMode: this.$ZenonLSCallSummary$p_14,
                    pcIsConnected: this.$ZenonLSCallSummary$p_22(),
                    rtcActorID: this.$ZenonLSCallSummary$p_15,
                    timestamps: this.getTimestamps(),
                    unsetOnRetrieve: this.$ZenonLSCallSummary$p_18,
                    videoStats: this.getVideoStats()
                };
                return JSON.stringify(e)
            }, i.$ZenonLSCallSummary$p_20 = function() {
                var e = (s || (s = r("performanceNow")))() - this.$ZenonLSCallSummary$p_5;
                return Math.floor(this.$ZenonLSCallSummary$p_4 + e)
            }, i.$ZenonLSCallSummary$p_21 = function() {
                return this.$ZenonLSCallSummary$p_3 == null ? null : this.$ZenonLSCallSummary$p_3 && Number(this.$ZenonLSCallSummary$p_11) > 1
            }, i.$ZenonLSCallSummary$p_22 = function() {
                return this.$ZenonLSCallSummary$p_2 && Number(this.$ZenonLSCallSummary$p_11) > 1
            }, i.updateLastUpdatedTime = function() {
                this.$ZenonLSCallSummary$p_1.last_updated_time = String(this.$ZenonLSCallSummary$p_20())
            }, i.save = function(t) {
                var e = this.getCallInfo(),
                    n = e.peerID,
                    r = e.signalingID;
                t.storeCallSummary(n, r, this)
            }, i.remove = function(t) {
                var e = this.getCallInfo(),
                    n = e.peerID,
                    r = e.signalingID;
                t.removeLocalStorageObjects([{
                    peerID: n,
                    signalingID: r
                }])
            }, a
        })(r("ZenonCallInfoManager"));
    l.default = u
}), 98)