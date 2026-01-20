__d("LSDeleteThenInsertContact", ["LSBase64Decode.nop", "LSMinosVerifySingleEpoch.nop", "LSQplAnnotateString.nop", "LSQplMarkEnd.nop", "LSQplMarkPoint.nop", "LSQplStartTrace.nop", "LSSetThreadImageURL", "LSWriteMinosPublicKey.nop", "gkx"], (function(t, n, r, o, a, i, l) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            o = [],
            a = [];
        return t.sequence([function(a) {
            return t.sequence([function(r) {
                return e[50] !== void 0 ? t.sequence([function(r) {
                    return t.nativeOperation(n("LSBase64Decode.nop"), e[50]).then(function(e) {
                        var t;
                        return t = e, o[19] = t[0], t
                    })
                }, function(e) {
                    return o[0] = o[19]
                }]) : t.resolve(o[0] = void 0)
            }, function(r) {
                return e[52] !== void 0 ? t.sequence([function(r) {
                    return t.nativeOperation(n("LSBase64Decode.nop"), e[52]).then(function(e) {
                        var t;
                        return t = e, o[19] = t[0], t
                    })
                }, function(e) {
                    return o[1] = o[19]
                }]) : t.resolve(o[1] = void 0)
            }, function(r) {
                return e[53] !== void 0 ? t.sequence([function(r) {
                    return t.nativeOperation(n("LSBase64Decode.nop"), e[53]).then(function(e) {
                        var t;
                        return t = e, o[19] = t[0], t
                    })
                }, function(e) {
                    return o[2] = o[19]
                }]) : t.resolve(o[2] = void 0)
            }, function(r) {
                return e[55] !== void 0 ? t.sequence([function(r) {
                    return t.nativeOperation(n("LSBase64Decode.nop"), e[55]).then(function(e) {
                        var t;
                        return t = e, o[19] = t[0], t
                    })
                }, function(e) {
                    return o[3] = o[19]
                }]) : t.resolve(o[3] = void 0)
            }, function(r) {
                return e[56] !== void 0 ? t.sequence([function(r) {
                    return t.nativeOperation(n("LSBase64Decode.nop"), e[56]).then(function(e) {
                        var t;
                        return t = e, o[19] = t[0], t
                    })
                }, function(e) {
                    return o[4] = o[19]
                }]) : t.resolve(o[4] = void 0)
            }, function(r) {
                return e[57] !== void 0 ? t.sequence([function(r) {
                    return t.nativeOperation(n("LSBase64Decode.nop"), e[57]).then(function(e) {
                        var t;
                        return t = e, o[19] = t[0], t
                    })
                }, function(e) {
                    return o[5] = o[19]
                }]) : t.resolve(o[5] = void 0)
            }, function(r) {
                return e[58] !== void 0 ? t.sequence([function(r) {
                    return t.nativeOperation(n("LSBase64Decode.nop"), e[58]).then(function(e) {
                        var t;
                        return t = e, o[19] = t[0], t
                    })
                }, function(e) {
                    return o[6] = o[19]
                }]) : t.resolve(o[6] = void 0)
            }, function(e) {
                return o[18] = "LSContactDeleteThenInsertContactStoredProcedure", o[7] = t.i64.random(), o[8] = t.i64.to_string(o[7]), o[8] !== void 0 ? t.nativeOperation(n("LSQplStartTrace.nop"), t.i64.cast([0, 1021650676]), o[8], !0, void 0) : t.resolve()
            }, function(e) {
                return o[8] !== void 0 && o[18] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 1021650676]), o[8], "MinosPublicKeyClientUtils", o[18]) : t.resolve()
            }, function(a) {
                var i, l, s;
                return r("gkx")("20879") && r("gkx")("16269") ? t.sequence([function(r) {
                    return t.blobs.eq(o[2], void 0) && t.blobs.eq(o[1], void 0) && t.i64.eq(e[51], void 0) && t.i64.eq(e[54], void 0) && t.blobs.eq(o[3], void 0) && t.blobs.eq(o[4], void 0) && t.blobs.eq(o[5], void 0) && t.blobs.eq(o[0], void 0) ? t.sequence([function(e) {
                        return o[8] !== void 0 ? t.nativeOperation(n("LSQplMarkPoint.nop"), t.i64.cast([0, 1021650676]), o[8], "dasm_minos_epoch_verify_minos_keys_null") : t.resolve()
                    }, function(t) {
                        var n;
                        return n = [o[0], o[2], o[1], e[51], e[54], o[3], o[4], o[5], o[6]], o[19] = n[0], o[20] = n[1], o[21] = n[2], o[22] = n[3], o[23] = n[4], o[24] = n[5], o[25] = n[6], o[26] = n[7], o[27] = n[8], n
                    }]) : t.sequence([function(r) {
                        return t.blobs.neq(o[2], void 0) ? t.sequence([function(r) {
                            return t.blobs.neq(o[4], void 0) ? t.sequence([function(r) {
                                return t.blobs.neq(o[3], void 0) ? t.sequence([function(r) {
                                    return t.blobs.neq(o[0], void 0) ? t.sequence([function(r) {
                                        return t.blobs.neq(o[5], void 0) ? t.sequence([function(r) {
                                            return t.nativeOperation(n("LSMinosVerifySingleEpoch.nop"), o[2], e[0], o[3], o[0], o[4], o[6], o[5]).then(function(e) {
                                                var t;
                                                return t = e, o[42] = t[0], t
                                            })
                                        }, function(r) {
                                            return o[42] ? o[8] !== void 0 ? t.nativeOperation(n("LSQplMarkPoint.nop"), t.i64.cast([0, 1021650676]), o[8], "dasm_minos_epoch_verify_native_op_success") : t.resolve() : t.sequence([function(e) {
                                                return o[8] !== void 0 ? t.nativeOperation(n("LSQplMarkPoint.nop"), t.i64.cast([0, 1021650676]), o[8], "dasm_minos_epoch_verify_native_op_failure") : t.resolve()
                                            }, function(r) {
                                                return o[43] = ["MinosPublicKeyClientUtils", ".", ["Key verification failed for contact id: ", "", t.i64.to_string(e[0])].join("")].join(""), o[8] !== void 0 && o[43] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 1021650676]), o[8], "error", o[43]) : t.resolve()
                                            }, function(e) {
                                                return o[8] !== void 0 ? t.nativeOperation(n("LSQplMarkEnd.nop"), t.i64.cast([0, 1021650676]), o[8], !1) : t.resolve()
                                            }])
                                        }, function(e) {
                                            return o[41] = o[42]
                                        }]) : t.sequence([function(e) {
                                            return o[8] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 1021650676]), o[8], "dasm_error", "MinosPublicKeyClientUtils: Missing or Null Epoch Signature Self") : t.resolve()
                                        }, function(e) {
                                            return o[41] = !1
                                        }])
                                    }, function(e) {
                                        return o[40] = o[41]
                                    }]) : t.sequence([function(e) {
                                        return o[8] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 1021650676]), o[8], "dasm_error", "MinosPublicKeyClientUtils: Missing or Null Minos Encryption Public Key") : t.resolve()
                                    }, function(e) {
                                        return o[40] = !1
                                    }])
                                }, function(e) {
                                    return o[39] = o[40]
                                }]) : t.sequence([function(e) {
                                    return o[8] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 1021650676]), o[8], "dasm_error", "MinosPublicKeyClientUtils: Missing or Null Minos Signing Public Key") : t.resolve()
                                }, function(e) {
                                    return o[39] = !1
                                }])
                            }, function(e) {
                                return o[38] = o[39]
                            }]) : t.sequence([function(e) {
                                return o[8] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 1021650676]), o[8], "dasm_error", "MinosPublicKeyClientUtils: Missing or Null Minos Auth Public Key") : t.resolve()
                            }, function(e) {
                                return o[38] = !1
                            }])
                        }, function(e) {
                            return o[28] = o[38]
                        }]) : t.sequence([function(e) {
                            return o[8] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 1021650676]), o[8], "dasm_error", "MinosPublicKeyClientUtils: Missing or Null Minos Epoch Anon ID") : t.resolve()
                        }, function(e) {
                            return o[28] = !1
                        }])
                    }, function(r) {
                        var a;
                        return o[28] ? t.resolve((a = [o[0], o[2], o[1], e[51], e[54], o[3], o[4], o[5], o[6]], o[29] = a[0], o[30] = a[1], o[31] = a[2], o[32] = a[3], o[33] = a[4], o[34] = a[5], o[35] = a[6], o[36] = a[7], o[37] = a[8], a)) : t.sequence([function(e) {
                            return o[8] !== void 0 ? t.nativeOperation(n("LSQplMarkPoint.nop"), t.i64.cast([0, 1021650676]), o[8], "dasm_minos_epoch_verify_epoch_verify_return_existing_contact_minos_keys_due_to_failure") : t.resolve()
                        }, function(e) {
                            return o[8] !== void 0 ? t.nativeOperation(n("LSQplAnnotateString.nop"), t.i64.cast([0, 1021650676]), o[8], "dasm_error", "MinosPublicKeyClientUtils: verification failed") : t.resolve()
                        }, function(n) {
                            var r, a, i;
                            return o[38] = t.createArray(), o[51] = (o[38].push(e[0]), o[38]), o[39] = new t.Map, o[40] = o[39].get(e[0]), o[40] ? o[41] = !1 : o[41] = !0, o[41] ? (a = [void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0], o[42] = a[0], o[43] = a[1], o[44] = a[2], o[45] = a[3], o[46] = a[4], o[47] = a[5], o[48] = a[6], o[49] = a[7], o[50] = a[8]) : (o[51] = o[40].get("mailbox_encryption_public_key"), o[52] = o[40].get("epoch_anon_id"), o[53] = o[40].get("epoch_head"), o[54] = o[40].get("epoch_head_creation_time"), o[55] = o[40].get("minos_mailbox_public_keys_fbid"), r = [o[51], o[52], o[53], o[54], o[55], void 0, void 0, void 0, void 0], o[42] = r[0], o[43] = r[1], o[44] = r[2], o[45] = r[3], o[46] = r[4], o[47] = r[5], o[48] = r[6], o[49] = r[7], o[50] = r[8]), i = [o[42], o[43], o[44], o[45], o[46], o[47], o[48], o[49], o[50]], o[29] = i[0], o[30] = i[1], o[31] = i[2], o[32] = i[3], o[33] = i[4], o[34] = i[5], o[35] = i[6], o[36] = i[7], o[37] = i[8]
                        }])
                    }, function(e) {
                        var t;
                        return t = [o[29], o[30], o[31], o[32], o[33], o[34], o[35], o[36], o[37]], o[19] = t[0], o[20] = t[1], o[21] = t[2], o[22] = t[3], o[23] = t[4], o[24] = t[5], o[25] = t[6], o[26] = t[7], o[27] = t[8], t
                    }])
                }, function(e) {
                    var t;
                    return t = [o[19], o[20], o[21], o[22], o[23], o[24], o[25], o[26], o[27]], o[9] = t[0], o[10] = t[1], o[11] = t[2], o[12] = t[3], o[13] = t[4], o[14] = t[5], o[15] = t[6], o[16] = t[7], o[17] = t[8], t
                }]) : t.resolve((o[19] = t.createArray(), o[32] = (o[19].push(e[0]), o[19]), o[20] = new t.Map, o[21] = o[20].get(e[0]), o[21] ? o[22] = !1 : o[22] = !0, o[22] ? (l = [void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0], o[23] = l[0], o[24] = l[1], o[25] = l[2], o[26] = l[3], o[27] = l[4], o[28] = l[5], o[29] = l[6], o[30] = l[7], o[31] = l[8]) : (o[32] = o[21].get("mailbox_encryption_public_key"), o[33] = o[21].get("epoch_anon_id"), o[34] = o[21].get("epoch_head"), o[35] = o[21].get("epoch_head_creation_time"), o[36] = o[21].get("minos_mailbox_public_keys_fbid"), i = [o[32], o[33], o[34], o[35], o[36], void 0, void 0, void 0, void 0], o[23] = i[0], o[24] = i[1], o[25] = i[2], o[26] = i[3], o[27] = i[4], o[28] = i[5], o[29] = i[6], o[30] = i[7], o[31] = i[8]), s = [o[23], o[24], o[25], o[26], o[27], o[28], o[29], o[30], o[31]], o[9] = s[0], o[10] = s[1], o[11] = s[2], o[12] = s[3], o[13] = s[4], o[14] = s[5], o[15] = s[6], o[16] = s[7], o[17] = s[8]))
            }, function(a) {
                return r("gkx")("20879") && r("gkx")("16269"), r("gkx")("20879") && r("gkx")("16269") ? t.nativeOperation(n("LSWriteMinosPublicKey.nop"), e[0], o[10], o[12], o[9], o[11], o[13], o[16], o[15], o[14], o[17]) : t.resolve()
            }, function(e) {
                return o[8] !== void 0 ? t.nativeOperation(n("LSQplMarkEnd.nop"), t.i64.cast([0, 1021650676]), o[8], !0) : t.resolve()
            }, function(n) {
                return t.i64.eq(e[23], t.i64.cast([0, 39423])) ? o[19] = t.i64.cast([0, 1]) : (t.i64.eq(e[23], t.i64.cast([0, 14342874])) ? o[20] = t.i64.cast([0, 2]) : o[20] = void 0, o[19] = o[20]), t.filter(t.db.table(7).fetch([
                    [
                        [e[0]]
                    ]
                ]), function(n) {
                    return t.i64.eq(n.id, e[0]) && t.i64.eq(t.i64.cast([0, 1]), t.i64.cast([0, 1])) && t.i64.gt(n.authorityLevel, e[21])
                }).next().then(function(n) {
                    var r = n.done,
                        a = n.value;
                    return r ? t.db.table(7).put({
                        id: e[0],
                        profilePictureUrl: e[2],
                        profilePictureFallbackUrl: e[3],
                        profilePictureUrlExpirationTimestampMs: e[4],
                        profilePictureLargeUrl: e[5],
                        profilePictureLargeFallbackUrl: e[6],
                        profilePictureLargeUrlExpirationTimestampMs: e[7],
                        name: e[9],
                        secondaryName: e[41],
                        normalizedNameForSearch: e[10],
                        normalizedSearchTerms: e[33],
                        isMessengerUser: e[11],
                        isMemorialized: e[12],
                        isManagedByViewer: e[35],
                        blockedByViewerStatus: e[14],
                        rank: e[17],
                        firstName: e[18],
                        contactType: e[19],
                        contactTypeExact: e[20],
                        authorityLevel: e[21],
                        messengerCallLogThirdPartyId: e[22],
                        profileRingColor: e[23],
                        requiresMultiway: e[24],
                        blockedSinceTimestampMs: e[25],
                        fbUnblockedSinceTimestampMs: e[48],
                        canViewerMessage: e[26],
                        profileRingColorExpirationTimestampMs: e[27],
                        phoneNumber: e[28],
                        emailAddress: e[29],
                        workCompanyId: e[30],
                        workCompanyName: e[31],
                        workJobTitle: e[32],
                        deviceContactId: e[34],
                        workForeignEntityType: e[36],
                        capabilities: e[37],
                        capabilities2: e[38],
                        profileRingState: o[19],
                        contactViewerRelationship: e[39],
                        gender: e[40],
                        username: e[43],
                        contactReachabilityStatusType: e[44],
                        friendshipStatus: e[45],
                        restrictionType: e[46],
                        waConnectStatus: e[47],
                        isEmployee: !1,
                        pageType: e[49]
                    }) : 0
                })
            }, function(r) {
                return t.storedProcedure(n("LSSetThreadImageURL"), e[0], e[2], e[3], e[4], !1, !0)
            }])
        }, function(e) {
            return t.resolve(a)
        }])
    }
    e.__sproc_name__ = "LSContactDeleteThenInsertContactStoredProcedure", e.__tables__ = ["contacts"];
    var s = e;
    l.default = s
}), 98)