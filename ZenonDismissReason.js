__d("ZenonDismissReason", ["$InternalEnum", "FBLogger", "ZenonIncomingRingSDKTypes", "ZenonMWMessageTypes", "ZenonMediaError"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = n("$InternalEnum")({
        IgnoreCall: 0,
        HangupCall: 1,
        InAnotherCall: 2,
        AcceptAfterHangUp: 3,
        NoAnswerTimeout: 4,
        IncomingTimeout: 5,
        OtherInstanceHandled: 6,
        SignalingMessageFailed: 7,
        ConnectionDropped: 8,
        ClientInterrupted: 9,
        WebRTCError: 10,
        ClientError: 11,
        NoPermission: 12,
        OtherNotCapable: 13,
        NoUIShown: 14,
        VersionUnsupported: 15,
        CallerNotVisible: 16,
        CarrierBlocked: 17,
        OtherCarrierBlocked: 18,
        ClientEncryptionError: 19,
        MicrophonePermissionDenied: 20,
        CameraPermissionDenied: 21,
        SessionMigrated: 22,
        RingMuted: 23,
        JoinApprovalDenied: 24,
        RejectedByCallee: 25,
        CallEndedByProduct: 26,
        CallEnded: 27,
        AnsweredOnAnotherDevice: 28,
        RejectedOnAnotherDevice: 29,
        CallCollision: 30,
        MaxAllowedParticipantsReached: 31,
        UnexpectedEndOfCall: 32,
        TxAckTimeout: 33,
        EndToEndEncryptionInvariantViolated: 34,
        ProductServerDefinedEndReason: 35,
        RemovedByParticipant: 39,
        AnsweredByOtherUser: 40,
        CallerHasAppealableCallingRestriction: 41
    });

    function c(e) {
        switch (e) {
            case "BreakoutSessionSwitchRoom":
                return u.HangupCall;
            case "CallEndAcceptAfterHangUp":
                return u.AcceptAfterHangUp;
            case "CallerNotVisible":
                return u.CallerNotVisible;
            case "CarrierBlocked":
                return u.CarrierBlocked;
            case "ClientEncryptionError":
                return u.ClientEncryptionError;
            case "ClientError":
                return u.ClientError;
            case "ClientInterrupted":
                return u.ClientInterrupted;
            case "ConnectionDropped":
                return u.ConnectionDropped;
            case "HangupCall":
                return u.HangupCall;
            case "IgnoreCall":
                return u.IgnoreCall;
            case "InAnotherCall":
                return u.InAnotherCall;
            case "EndToEndEncryptionInvariantViolated":
                return u.EndToEndEncryptionInvariantViolated;
            case "InactiveTimeout":
                return u.CallEnded;
            case "IncomingTimeout":
                return u.IncomingTimeout;
            case "MaxAllowedParticipantsReached":
                return u.MaxAllowedParticipantsReached;
            case "NoAnswerTimeout":
                return u.NoAnswerTimeout;
            case "NoPermission":
                return u.NoPermission;
            case "NoUIShown":
                return u.NoUIShown;
            case "OtherCarrierBlocked":
                return u.OtherCarrierBlocked;
            case "OtherInstanceHandled":
                return u.OtherInstanceHandled;
            case "OtherNotCapable":
                return u.OtherNotCapable;
            case "SignalingMessageFailed":
                return u.SignalingMessageFailed;
            case "UnexpectedEndOfCall":
                return u.UnexpectedEndOfCall;
            case "Unknown":
                return u.CallEnded;
            case "VersionUnsupported":
                return u.VersionUnsupported;
            case "WebRTCError":
                return u.WebRTCError;
            case "MicrophonePermissionDenied":
                return u.MicrophonePermissionDenied;
            case "CameraPermissionDenied":
                return u.CameraPermissionDenied;
            case "SessionMigrated":
                return u.SessionMigrated;
            case "RingMuted":
                return u.RingMuted;
            case "TxAckTimeout":
                return u.TxAckTimeout;
            case "ProductServerDefinedEndReason":
                return u.ProductServerDefinedEndReason;
            case "RemovedByParticipant":
                return u.RemovedByParticipant;
            case "CallerHasAppealableCallingRestriction":
                return u.CallerHasAppealableCallingRestriction
        }
    }

    function d(e) {
        switch (e) {
            case u.CallEnded:
            case u.CallEndedByProduct:
            case u.HangupCall:
                return "HangupCall";
            case u.IgnoreCall:
            case u.JoinApprovalDenied:
            case u.RejectedByCallee:
                return "IgnoreCall";
            case u.InAnotherCall:
                return "InAnotherCall";
            case u.AcceptAfterHangUp:
                return "CallEndAcceptAfterHangUp";
            case u.NoAnswerTimeout:
                return "NoAnswerTimeout";
            case u.IncomingTimeout:
                return "IncomingTimeout";
            case u.AnsweredOnAnotherDevice:
            case u.CallCollision:
            case u.RejectedOnAnotherDevice:
            case u.OtherInstanceHandled:
            case u.AnsweredByOtherUser:
                return "OtherInstanceHandled";
            case u.SignalingMessageFailed:
                return "SignalingMessageFailed";
            case u.ConnectionDropped:
                return "ConnectionDropped";
            case u.ClientInterrupted:
                return "ClientInterrupted";
            case u.WebRTCError:
                return "WebRTCError";
            case u.ClientError:
                return "ClientError";
            case u.NoPermission:
                return "NoPermission";
            case u.OtherNotCapable:
                return "OtherNotCapable";
            case u.NoUIShown:
                return "NoUIShown";
            case u.VersionUnsupported:
                return "VersionUnsupported";
            case u.CallerNotVisible:
                return "CallerNotVisible";
            case u.CarrierBlocked:
                return "CarrierBlocked";
            case u.OtherCarrierBlocked:
                return "OtherCarrierBlocked";
            case u.ClientEncryptionError:
                return "ClientEncryptionError";
            case u.UnexpectedEndOfCall:
                return "UnexpectedEndOfCall";
            case u.MaxAllowedParticipantsReached:
                return "MaxAllowedParticipantsReached";
            case u.MicrophonePermissionDenied:
                return "MicrophonePermissionDenied";
            case u.CameraPermissionDenied:
                return "CameraPermissionDenied";
            case u.SessionMigrated:
                return "SessionMigrated";
            case u.RingMuted:
                return "RingMuted";
            case u.TxAckTimeout:
                return "TxAckTimeout";
            case u.EndToEndEncryptionInvariantViolated:
                return "EndToEndEncryptionInvariantViolated";
            case u.ProductServerDefinedEndReason:
                return "ProductServerDefinedEndReason";
            case u.RemovedByParticipant:
                return "RemovedByParticipant";
            case u.CallerHasAppealableCallingRestriction:
                return "CallerHasAppealableCallingRestriction"
        }
        return r("FBLogger")("rtc_www").mustfix("Unknown dismiss reason: %s", e), "Unknown"
    }

    function m(e) {
        switch (e) {
            case u.OtherInstanceHandled:
            case u.AnsweredOnAnotherDevice:
            case u.AnsweredByOtherUser:
            case u.RejectedOnAnotherDevice:
                return o("ZenonIncomingRingSDKTypes").ZenonCancelReason.OtherDismiss;
            default:
                return o("ZenonIncomingRingSDKTypes").ZenonCancelReason.Hangup
        }
    }

    function p(e) {
        switch (e) {
            case o("ZenonMediaError").ZenonMediaError.IceDisconnected:
                return u.ConnectionDropped;
            case o("ZenonMediaError").ZenonMediaError.ConnectionClosed:
                return u.HangupCall;
            case o("ZenonMediaError").ZenonMediaError.IceFailure:
            case o("ZenonMediaError").ZenonMediaError.SetLocalSdpFailed:
            case o("ZenonMediaError").ZenonMediaError.SetRemoteSdpFailed:
            case o("ZenonMediaError").ZenonMediaError.RollbackSdpFailed:
                return u.WebRTCError;
            case o("ZenonMediaError").ZenonMediaError.UnknownError:
                return u.UnexpectedEndOfCall
        }
    }

    function _(e) {
        return f[e]
    }
    var f = Object.freeze((e = {}, e[(s = o("ZenonMWMessageTypes")).ZenonMWDismissReason.CALL_ENDED] = u.CallEnded, e[s.ZenonMWDismissReason.ANSWERED_ON_ANOTHER_DEVICE] = u.AnsweredOnAnotherDevice, e[s.ZenonMWDismissReason.ANSWERED_BY_OTHER_USER] = u.AnsweredByOtherUser, e[s.ZenonMWDismissReason.IN_ANOTHER_CALL] = u.InAnotherCall, e[s.ZenonMWDismissReason.CONNECTION_DROPPED] = u.ConnectionDropped, e[s.ZenonMWDismissReason.REJECTED_ON_ANOTHER_DEVICE] = u.RejectedOnAnotherDevice, e[s.ZenonMWDismissReason.REJECTED_BY_CALLEE] = u.RejectedByCallee, e[s.ZenonMWDismissReason.CALL_ENDED_BY_PRODUCT] = u.CallEndedByProduct, e[s.ZenonMWDismissReason.INTERNAL_ERROR] = u.SignalingMessageFailed, e[s.ZenonMWDismissReason.REMOVED_BY_PARTICIPANT] = u.RemovedByParticipant, e[s.ZenonMWDismissReason.TX_ACK_TIMEDOUT] = u.TxAckTimeout, e));
    l.ZenonDismissReason = u, l.endCallToDismissReason = c, l.dismissToEndCallReason = d, l.dismissReasonToCancelReason = m, l.mediaErrorToDismissReason = p, l.mwDismissToDmissReason = _
}), 98)