__d("polarisFrxWebReportReducer", ["PolarisFRXWebReportState", "PolarisFRXWebReportUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        currRenderStep: o("PolarisFRXWebReportState").FRX_WEB_REPORT_RENDER_STEP_STRS.DEFAULT,
        disableNotifyGuardianOption: !1,
        guardianUsername: "",
        pendingFRXScreenRequestID: null,
        reportedTagTitle: "",
        screenHistoryStack: []
    };

    function s(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "FRX_WEB_REPORT_REPORTING_MODAL_CLOSED":
                return e;
            case "FRX_WEB_REPORT_GO_BACK_ONE_SCREEN": {
                if (t.currRenderStep === o("PolarisFRXWebReportState").FRX_WEB_REPORT_RENDER_STEP_STRS.SUPPORT_HUB) return babelHelpers.extends({}, t, {
                    currRenderStep: o("PolarisFRXWebReportState").FRX_WEB_REPORT_RENDER_STEP_STRS.DEFAULT,
                    pendingFRXScreenRequestID: null
                });
                var r = t,
                    a = r.screenHistoryStack,
                    i;
                return a.length > 1 ? i = o("PolarisFRXWebReportUtils").removeCurrentScreenFromHistoryStack(a) : i = a, babelHelpers.extends({}, t, {
                    pendingFRXScreenRequestID: null,
                    screenHistoryStack: i
                })
            }
            case "FRX_WEB_REPORT_SCREEN_API_REQUESTED": {
                var l = n.frxScreenRequestID,
                    s = n.isInitScreen,
                    u = s === void 0 ? !1 : s;
                return babelHelpers.extends({}, u ? e : t, {
                    pendingFRXScreenRequestID: l
                })
            }
            case "FRX_WEB_REPORT_SCREEN_API_REQUEST_SUCCESS": {
                var c = n.frxScreenRequestID,
                    d = n.screenPayload,
                    m = t,
                    p = m.pendingFRXScreenRequestID,
                    _ = m.screenHistoryStack;
                if (c !== p) return t;
                var f = d ? o("PolarisFRXWebReportUtils").addNewScreenToHistoryStack(d, _) : _;
                return babelHelpers.extends({}, t, {
                    pendingFRXScreenRequestID: null,
                    screenHistoryStack: f
                })
            }
            case "FRX_WEB_REPORT_SCREEN_API_REQUEST_FAILED":
                return n.frxScreenRequestID !== t.pendingFRXScreenRequestID ? t : babelHelpers.extends({}, t, {
                    pendingFRXScreenRequestID: null
                });
            case "FRX_WEB_REPORT_START_UNFOLLOW_FOLLOWUP":
                return babelHelpers.extends({}, t, {
                    currRenderStep: o("PolarisFRXWebReportState").FRX_WEB_REPORT_RENDER_STEP_STRS.UNFOLLOW
                });
            case "FRX_WEB_REPORT_START_BLOCK_FOLLOWUP":
                return babelHelpers.extends({}, t, {
                    currRenderStep: o("PolarisFRXWebReportState").FRX_WEB_REPORT_RENDER_STEP_STRS.BLOCK
                });
            case "FRX_WEB_REPORT_START_NOTIFY_GUARDIAN_FOLLOWUP":
                return babelHelpers.extends({}, t, {
                    currRenderStep: o("PolarisFRXWebReportState").FRX_WEB_REPORT_RENDER_STEP_STRS.NOTIFY_GUARDIAN
                });
            case "FRX_WEB_NOTIFY_GUARDIAN_FOLLOWUP_MODAL_TO_CONFIMATION_MODAL":
                return babelHelpers.extends({}, t, {
                    currRenderStep: o("PolarisFRXWebReportState").FRX_WEB_REPORT_RENDER_STEP_STRS.NOTIFY_GUARDIAN_FOLLOWUP
                });
            case "FRX_WEB_REPORT_DISABLE_NOTIFY_GUARDIAN_OPTION":
                return babelHelpers.extends({}, t, {
                    disableNotifyGuardianOption: !0
                });
            case "FRX_WEB_REPORT_STORE_GUARDIAN_INFORMATION": {
                var g = n.guardian,
                    h = g.username;
                return babelHelpers.extends({}, t, {
                    guardianUsername: h != null ? h : ""
                })
            }
            case "FRX_WEB_REPORT_STORE_REPORTED_TAG_TITLE":
                return babelHelpers.extends({}, t, {
                    reportedTagTitle: n.reportedTagTitle
                });
            case "FRX_WEB_REPORT_SUPPORT_HUB_FOLLOWUP":
                return babelHelpers.extends({}, t, {
                    currRenderStep: o("PolarisFRXWebReportState").FRX_WEB_REPORT_RENDER_STEP_STRS.SUPPORT_HUB
                });
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.frxWebReportReducer = s
}), 98)