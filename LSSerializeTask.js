__d("LSSerializeTask", ["LSForceTaskExecutionImmediately", "LSLogMebClientEvent.nop", "LSTaskSerializerAcsIssueNextSync", "LSTaskSerializerDeleteChatHistory", "LSTaskSerializerE2eeMessageIntegrityCheckV2", "LSTaskSerializerE2eeMetadataThreadIntegrityCheck", "LSTaskSerializerEncryptedBackupAction", "LSTaskSerializerEncryptedBackupsLoopingUpload", "LSTaskSerializerEncryptedBackupsOpenUpload", "LSTaskSerializerEncryptedBackupsRestoreWithSerializer", "LSTaskSerializerEncryptedBackupsUpload", "LSTaskSerializerEncryptedBackupsUploadProtobufOnly", "LSTaskSerializerEncryptedBackupsUploadSenderBackup", "LSTaskSerializerMuteThreadV2", "LSTaskSerializerRemoveThread", "LSTaskSerializerSendMessageV2", "LSTaskSerializerSyncThreadCapabilities", "LSTaskSerializerUnauthenticatedTask", "LSTaskSerializerUpdateThreadName"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(o) {
                return e[1] === "46" ? t.sequence([function(o) {
                    return t.storedProcedure(n("LSTaskSerializerSendMessageV2"), e[0]).then(function(e) {
                        var t;
                        return t = e, r[8] = t[0], r[9] = t[1], t
                    })
                }, function(e) {
                    var n;
                    return n = [r[8], t.i64.to_string(r[9]), void 0, void 0], r[0] = n[0], r[1] = n[1], r[2] = n[2], r[3] = n[3], n
                }]) : t.sequence([function(o) {
                    return e[1] === "144" ? t.sequence([function(o) {
                        return t.storedProcedure(n("LSTaskSerializerMuteThreadV2"), e[0]).then(function(e) {
                            var t;
                            return t = e, r[12] = t[0], r[13] = t[1], t
                        })
                    }, function(e) {
                        var n;
                        return n = [r[12], t.i64.to_string(r[13]), void 0, void 0], r[8] = n[0], r[9] = n[1], r[10] = n[2], r[11] = n[3], n
                    }]) : t.sequence([function(o) {
                        return e[1] === "146" ? t.sequence([function(o) {
                            return t.storedProcedure(n("LSTaskSerializerRemoveThread"), e[0]).then(function(e) {
                                var t;
                                return t = e, r[16] = t[0], r[17] = t[1], t
                            })
                        }, function(e) {
                            var n;
                            return n = [r[16], t.i64.to_string(r[17]), void 0, void 0], r[12] = n[0], r[13] = n[1], r[14] = n[2], r[15] = n[3], n
                        }]) : t.sequence([function(o) {
                            return e[1] === "32" ? t.sequence([function(o) {
                                return t.storedProcedure(n("LSTaskSerializerUpdateThreadName"), e[0]).then(function(e) {
                                    var t;
                                    return t = e, r[20] = t[0], r[21] = t[1], r[22] = t[2], t
                                })
                            }, function(e) {
                                var n;
                                return n = [r[20], t.i64.to_string(r[21]), void 0, r[22]], r[16] = n[0], r[17] = n[1], r[18] = n[2], r[19] = n[3], n
                            }]) : t.sequence([function(o) {
                                return e[1] === "362" ? t.sequence([function(o) {
                                    return t.storedProcedure(n("LSTaskSerializerAcsIssueNextSync"), e[0]).then(function(e) {
                                        var t;
                                        return t = e, r[24] = t[0], r[25] = t[1], r[26] = t[2], t
                                    })
                                }, function(e) {
                                    var n;
                                    return n = [r[24], t.i64.to_string(r[25]), void 0, r[26]], r[20] = n[0], r[21] = n[1], r[22] = n[2], r[23] = n[3], n
                                }]) : t.sequence([function(o) {
                                    return e[1] === "50015" ? t.sequence([function(o) {
                                        return t.storedProcedure(n("LSTaskSerializerEncryptedBackupsRestoreWithSerializer"), e[0]).then(function(e) {
                                            var t;
                                            return t = e, r[28] = t[0], r[29] = t[1], r[30] = t[2], t
                                        })
                                    }, function(e) {
                                        var n;
                                        return n = [r[28], t.i64.to_string(r[29]), void 0, r[30]], r[24] = n[0], r[25] = n[1], r[26] = n[2], r[27] = n[3], n
                                    }]) : t.sequence([function(o) {
                                        return e[1] === "319" ? t.sequence([function(o) {
                                            return t.storedProcedure(n("LSTaskSerializerEncryptedBackupAction"), e[0]).then(function(e) {
                                                var t;
                                                return t = e, r[32] = t[0], r[33] = t[1], r[34] = t[2], t
                                            })
                                        }, function(e) {
                                            var n;
                                            return n = [r[32], t.i64.to_string(r[33]), void 0, r[34]], r[28] = n[0], r[29] = n[1], r[30] = n[2], r[31] = n[3], n
                                        }]) : t.sequence([function(o) {
                                            return e[1] === "50026" ? t.sequence([function(o) {
                                                return t.storedProcedure(n("LSTaskSerializerEncryptedBackupsUpload"), e[0]).then(function(e) {
                                                    var t;
                                                    return t = e, r[36] = t[0], r[37] = t[1], t
                                                })
                                            }, function(e) {
                                                var n;
                                                return n = [r[36], t.i64.to_string(r[37]), void 0, void 0], r[32] = n[0], r[33] = n[1], r[34] = n[2], r[35] = n[3], n
                                            }]) : t.sequence([function(o) {
                                                return e[1] === "50042" ? t.sequence([function(o) {
                                                    return t.storedProcedure(n("LSTaskSerializerEncryptedBackupsUploadProtobufOnly"), e[0]).then(function(e) {
                                                        var t;
                                                        return t = e, r[40] = t[0], r[41] = t[1], r[42] = t[2], t
                                                    })
                                                }, function(e) {
                                                    var n;
                                                    return n = [r[40], t.i64.to_string(r[41]), void 0, r[42]], r[36] = n[0], r[37] = n[1], r[38] = n[2], r[39] = n[3], n
                                                }]) : t.sequence([function(o) {
                                                    return e[1] === "700" ? t.sequence([function(o) {
                                                        return t.storedProcedure(n("LSTaskSerializerE2eeMetadataThreadIntegrityCheck"), e[0]).then(function(e) {
                                                            var t;
                                                            return t = e, r[44] = t[0], r[45] = t[1], r[46] = t[2], t
                                                        })
                                                    }, function(e) {
                                                        var n;
                                                        return n = [r[44], t.i64.to_string(r[45]), void 0, r[46]], r[40] = n[0], r[41] = n[1], r[42] = n[2], r[43] = n[3], n
                                                    }]) : t.sequence([function(o) {
                                                        return e[1] === "705" ? t.sequence([function(o) {
                                                            return t.storedProcedure(n("LSTaskSerializerE2eeMessageIntegrityCheckV2"), e[0]).then(function(e) {
                                                                var t;
                                                                return t = e, r[48] = t[0], r[49] = t[1], r[50] = t[2], t
                                                            })
                                                        }, function(e) {
                                                            var n;
                                                            return n = [r[48], t.i64.to_string(r[49]), void 0, r[50]], r[44] = n[0], r[45] = n[1], r[46] = n[2], r[47] = n[3], n
                                                        }]) : t.sequence([function(o) {
                                                            return e[1] === "50043" ? t.sequence([function(o) {
                                                                return t.storedProcedure(n("LSTaskSerializerEncryptedBackupsLoopingUpload"), e[0]).then(function(e) {
                                                                    var t;
                                                                    return t = e, r[52] = t[0], r[53] = t[1], r[54] = t[2], t
                                                                })
                                                            }, function(e) {
                                                                var n;
                                                                return n = [r[52], t.i64.to_string(r[53]), void 0, r[54]], r[48] = n[0], r[49] = n[1], r[50] = n[2], r[51] = n[3], n
                                                            }]) : t.sequence([function(o) {
                                                                return e[1] === "50048" ? t.sequence([function(o) {
                                                                    return t.storedProcedure(n("LSTaskSerializerEncryptedBackupsOpenUpload"), e[0]).then(function(e) {
                                                                        var t;
                                                                        return t = e, r[56] = t[0], r[57] = t[1], t
                                                                    })
                                                                }, function(e) {
                                                                    var n;
                                                                    return n = [r[56], t.i64.to_string(r[57]), void 0, void 0], r[52] = n[0], r[53] = n[1], r[54] = n[2], r[55] = n[3], n
                                                                }]) : t.sequence([function(o) {
                                                                    return e[1] === "160013" ? t.sequence([function(o) {
                                                                        return t.storedProcedure(n("LSTaskSerializerSyncThreadCapabilities"), e[0]).then(function(e) {
                                                                            var t;
                                                                            return t = e, r[60] = t[0], r[61] = t[1], r[62] = t[2], t
                                                                        })
                                                                    }, function(e) {
                                                                        var n;
                                                                        return n = [r[60], t.i64.to_string(r[61]), void 0, r[62]], r[56] = n[0], r[57] = n[1], r[58] = n[2], r[59] = n[3], n
                                                                    }]) : t.sequence([function(o) {
                                                                        return e[1] === "903" ? t.sequence([function(o) {
                                                                            return t.storedProcedure(n("LSTaskSerializerDeleteChatHistory"), e[0]).then(function(e) {
                                                                                var t;
                                                                                return t = e, r[64] = t[0], r[65] = t[1], r[66] = t[2], t
                                                                            })
                                                                        }, function(e) {
                                                                            var n;
                                                                            return n = [r[64], t.i64.to_string(r[65]), void 0, r[66]], r[60] = n[0], r[61] = n[1], r[62] = n[2], r[63] = n[3], n
                                                                        }]) : t.sequence([function(o) {
                                                                            var a;
                                                                            return e[1] === "50057" ? t.sequence([function(o) {
                                                                                return t.storedProcedure(n("LSTaskSerializerEncryptedBackupsUploadSenderBackup"), e[0]).then(function(e) {
                                                                                    var t;
                                                                                    return t = e, r[68] = t[0], r[69] = t[1], r[70] = t[2], t
                                                                                })
                                                                            }, function(e) {
                                                                                var n;
                                                                                return n = [r[68], t.i64.to_string(r[69]), void 0, r[70]], r[64] = n[0], r[65] = n[1], r[66] = n[2], r[67] = n[3], n
                                                                            }]) : t.resolve((a = [e[2], e[1], void 0, void 0], r[64] = a[0], r[65] = a[1], r[66] = a[2], r[67] = a[3], a))
                                                                        }, function(e) {
                                                                            var t;
                                                                            return t = [r[64], r[65], r[66], r[67]], r[60] = t[0], r[61] = t[1], r[62] = t[2], r[63] = t[3], t
                                                                        }])
                                                                    }, function(e) {
                                                                        var t;
                                                                        return t = [r[60], r[61], r[62], r[63]], r[56] = t[0], r[57] = t[1], r[58] = t[2], r[59] = t[3], t
                                                                    }])
                                                                }, function(e) {
                                                                    var t;
                                                                    return t = [r[56], r[57], r[58], r[59]], r[52] = t[0], r[53] = t[1], r[54] = t[2], r[55] = t[3], t
                                                                }])
                                                            }, function(e) {
                                                                var t;
                                                                return t = [r[52], r[53], r[54], r[55]], r[48] = t[0], r[49] = t[1], r[50] = t[2], r[51] = t[3], t
                                                            }])
                                                        }, function(e) {
                                                            var t;
                                                            return t = [r[48], r[49], r[50], r[51]], r[44] = t[0], r[45] = t[1], r[46] = t[2], r[47] = t[3], t
                                                        }])
                                                    }, function(e) {
                                                        var t;
                                                        return t = [r[44], r[45], r[46], r[47]], r[40] = t[0], r[41] = t[1], r[42] = t[2], r[43] = t[3], t
                                                    }])
                                                }, function(e) {
                                                    var t;
                                                    return t = [r[40], r[41], r[42], r[43]], r[36] = t[0], r[37] = t[1], r[38] = t[2], r[39] = t[3], t
                                                }])
                                            }, function(e) {
                                                var t;
                                                return t = [r[36], r[37], r[38], r[39]], r[32] = t[0], r[33] = t[1], r[34] = t[2], r[35] = t[3], t
                                            }])
                                        }, function(e) {
                                            var t;
                                            return t = [r[32], r[33], r[34], r[35]], r[28] = t[0], r[29] = t[1], r[30] = t[2], r[31] = t[3], t
                                        }])
                                    }, function(e) {
                                        var t;
                                        return t = [r[28], r[29], r[30], r[31]], r[24] = t[0], r[25] = t[1], r[26] = t[2], r[27] = t[3], t
                                    }])
                                }, function(e) {
                                    var t;
                                    return t = [r[24], r[25], r[26], r[27]], r[20] = t[0], r[21] = t[1], r[22] = t[2], r[23] = t[3], t
                                }])
                            }, function(e) {
                                var t;
                                return t = [r[20], r[21], r[22], r[23]], r[16] = t[0], r[17] = t[1], r[18] = t[2], r[19] = t[3], t
                            }])
                        }, function(e) {
                            var t;
                            return t = [r[16], r[17], r[18], r[19]], r[12] = t[0], r[13] = t[1], r[14] = t[2], r[15] = t[3], t
                        }])
                    }, function(e) {
                        var t;
                        return t = [r[12], r[13], r[14], r[15]], r[8] = t[0], r[9] = t[1], r[10] = t[2], r[11] = t[3], t
                    }])
                }, function(e) {
                    var t;
                    return t = [r[8], r[9], r[10], r[11]], r[0] = t[0], r[1] = t[1], r[2] = t[2], r[3] = t[3], t
                }])
            }, function(o) {
                return e[3] ? t.sequence([function(e) {
                    return r[9] = r[1] === "60009" || r[1] === "60006" || r[1] === "60008" || r[1] === "60011" || r[1] === "765" || r[1] === "1006" || r[1] === "160009" || r[1] === "761" || r[1] === "1018" || r[1] === "632" || r[1] === "384" || r[1] === "384", r[9] && r[1] !== void 0 ? (r[15] = ["Deidentified task is being executed through the 'identified' path. Canceling task with label: ", r[1]].join(""), (function(e) {
                        t.logger(e).mustfix(e)
                    })(["[EncryptedBackups][LSCoreSerializeTaskStoredProcedure] ", "", r[15]].join("")), r[14] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "LSCoreSerializeTaskStoredProcedure", r[15], r[14], t.i64.cast([0, 3]))) : t.resolve()
                }, function(e) {
                    return t.resolve(r[8] = !1)
                }, function(e) {
                    var t, n, o;
                    return r[9] || r[8] ? (t = [void 0, void 0, void 0, void 0], r[10] = t[0], r[11] = t[1], r[12] = t[2], r[13] = t[3]) : (n = [r[0], r[1], r[2], r[3]], r[10] = n[0], r[11] = n[1], r[12] = n[2], r[13] = n[3]), o = [r[10], r[11], r[12], r[13]], r[4] = o[0], r[5] = o[1], r[6] = o[2], r[7] = o[3]
                }]) : t.sequence([function(o) {
                    return t.storedProcedure(n("LSTaskSerializerUnauthenticatedTask"), e[0], r[1], r[0]).then(function(e) {
                        var t;
                        return t = e, r[8] = t[0], r[9] = t[1], r[10] = t[2], r[11] = t[3], t
                    })
                }, function(e) {
                    return t.i64.neq(r[11], void 0) ? t.storedProcedure(n("LSForceTaskExecutionImmediately"), r[11]) : t.resolve()
                }, function(e) {
                    var n;
                    return n = [r[8], t.i64.to_string(r[9]), void 0, r[10]], r[4] = n[0], r[5] = n[1], r[6] = n[2], r[7] = n[3], n
                }])
            }, function(e) {
                var t;
                return t = [r[4], r[5], r[6], r[7]], o[0] = t[0], o[1] = t[1], o[2] = t[2], o[3] = t[3], t
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSCoreSerializeTaskStoredProcedure", e.__tables__ = [], a.exports = e
}), null)