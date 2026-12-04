import React, { useMemo, useState } from 'react';
import {
  Thermometer,
  Droplets,
  Plus,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ShieldCheck,
  XCircle,
  Link2,
  History,
  Building2,
  Calendar,
  FileText,
  Lock,
  ExternalLink,
  Search,
  Filter,
  Wrench,
} from 'lucide-react';
import {
  Client,
  ClientOperationalUnit,
  Instrument,
  CalibrationReport,
  ReferenceStandard,
  FieldEnvironmentalRecord,
  FieldEnvironmentalChecks,
  FieldEnvironmentalRecordScope,
  FieldRacMatchResult,
  EMPTY_FIELD_ENVIRONMENTAL_CHECKS,
  RAC_DEFAULT_INITIAL_TIME,
  RAC_DEFAULT_FINAL_TIME,
  RAC_TIMEZONE_DEFAULT,
  getCurrentBahiaDateIso,
  getCurrentBahiaTimeHHMM,
  normalizeOperationalUnitId,
  normalizeDateIsoOnly,
  resolveClientOperationalUnits,
  isThermoHygrometerStandard,
  validateThermoHygrometerForRac,
  computeFieldEnvironmentalAverages,
  evaluateFieldEnvironmentalRecordConditions,
  matchFieldEnvironmentalRecordForCalibration,
  computeFieldRacDemandIndicators,
  formatCertificateEnvironmentalConditions,
  isFieldCalibrationModality,
  CALIBRATION_LOCATION_FIELD,
  parseOptionalFiniteNumber,
} from '../types';
import {
  createFieldEnvironmentalRecordDoc,
  addComplementaryRacMeasurementDoc,
  completeFieldEnvironmentalRecordDoc,
  cancelFieldEnvironmentalRecordDoc,
  submitFieldEnvironmentalRecordAdminCorrection,
  updateClientOperationalUnitsDoc,
  FieldServiceRecord,
} from '../lib/firebase';

const formatBrDate = (iso?: string | null): string => {
  const clean = normalizeDateIsoOnly(iso);
  if (!clean) return '—';
  const [y, m, d] = clean.split('-');
  return `${d}/${m}/${y}`;
};

const formatNumPt = (val?: number | null, decimals = 1): string => {
  if (val === undefined || val === null || !Number.isFinite(Number(val))) return '—';
  const n = Number(val);
  return Number.isInteger(n) ? String(n) : n.toFixed(decimals).replace('.', ',');
};

// ============================================================================
// 1. COMPONENTE COMPLETO DO MÓDULO RAC (DENTRO DA ÁREA DE CALIBRAÇÃO)
// ============================================================================

export interface FieldEnvironmentalRecordModuleProps {
  clients: Client[];
  instruments: Instrument[];
  reports: CalibrationReport[];
  standards: ReferenceStandard[];
  fieldEnvironmentalRecords: FieldEnvironmentalRecord[];
  fieldServiceRecords?: FieldServiceRecord[];
  currentUserName: string;
  currentUsername: string;
  isAdmin: boolean;
  canEdit: boolean;
  initialPrefill?: {
    clientId?: string;
    unitId?: string;
    unitName?: string;
    serviceDate?: string;
  } | null;
  onClearPrefill?: () => void;
  onNotify?: (message: string, tone?: 'success' | 'error' | 'info') => void;
}

export const FieldEnvironmentalRecordModule: React.FC<FieldEnvironmentalRecordModuleProps> = ({
  clients,
  instruments,
  reports,
  standards,
  fieldEnvironmentalRecords,
  fieldServiceRecords = [],
  currentUserName,
  currentUsername,
  isAdmin,
  canEdit,
  initialPrefill,
  onClearPrefill,
  onNotify,
}) => {
  const notify = (msg: string, tone: 'success' | 'error' | 'info' = 'info') => {
    if (onNotify) onNotify(msg, tone);
  };

  // Filtros
  const [filterClientId, setFilterClientId] = useState<string>(initialPrefill?.clientId || '');
  const [filterUnitId, setFilterUnitId] = useState<string>(initialPrefill?.unitId || '');
  const [filterDate, setFilterDate] = useState<string>(initialPrefill?.serviceDate || '');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterSearch, setFilterSearch] = useState<string>('');
  const [onlyPending, setOnlyPending] = useState<boolean>(false);

  // Modais
  const [showNewModal, setShowNewModal] = useState<boolean>(false);
  const [closingRac, setClosingRac] = useState<FieldEnvironmentalRecord | null>(null);
  const [compMeasRac, setCompMeasRac] = useState<FieldEnvironmentalRecord | null>(null);
  const [cancellingRac, setCancellingRac] = useState<FieldEnvironmentalRecord | null>(null);
  const [linkedModalRac, setLinkedModalRac] = useState<FieldEnvironmentalRecord | null>(null);
  const [historyModalRac, setHistoryModalRac] = useState<FieldEnvironmentalRecord | null>(null);
  const [adminCorrRac, setAdminCorrRac] = useState<FieldEnvironmentalRecord | null>(null);
  const [showUnitsModal, setShowUnitsModal] = useState<boolean>(false);

  // Form Novo RAC (Etapa 1 — 08:00)
  const [newClientId, setNewClientId] = useState<string>(initialPrefill?.clientId || '');
  const [newUnitId, setNewUnitId] = useState<string>(initialPrefill?.unitId || '');
  const [newCustomUnitName, setNewCustomUnitName] = useState<string>('');
  const [newServiceDate, setNewServiceDate] = useState<string>(
    initialPrefill?.serviceDate || getCurrentBahiaDateIso(),
  );
  const [newScope, setNewScope] = useState<FieldEnvironmentalRecordScope>('primary');
  const [newPeriodStart, setNewPeriodStart] = useState<string>(RAC_DEFAULT_INITIAL_TIME);
  const [newPeriodEnd, setNewPeriodEnd] = useState<string>(RAC_DEFAULT_FINAL_TIME);
  const [newThermoId, setNewThermoId] = useState<string>('');
  const [newInitTime, setNewInitTime] = useState<string>(RAC_DEFAULT_INITIAL_TIME);
  const [newInitTemp, setNewInitTemp] = useState<string>('');
  const [newInitHum, setNewInitHum] = useState<string>('');
  const [newLocationNote, setNewLocationNote] = useState<string>('');
  const [newObservations, setNewObservations] = useState<string>('');
  const [savingAction, setSavingAction] = useState<boolean>(false);
  const [modalError, setModalError] = useState<string>('');

  // Form Fechamento (Etapa 3 — 14:00)
  const [finalTime, setFinalTime] = useState<string>(RAC_DEFAULT_FINAL_TIME);
  const [finalTemp, setFinalTemp] = useState<string>('');
  const [finalHum, setFinalHum] = useState<string>('');
  const [finalLocationNote, setFinalLocationNote] = useState<string>('');
  const [finalObs, setFinalObs] = useState<string>('');
  const [finalChecks, setFinalChecks] = useState<FieldEnvironmentalChecks>({
    ...EMPTY_FIELD_ENVIRONMENTAL_CHECKS,
  });

  // Form Medição Complementar
  const [compTime, setCompTime] = useState<string>(getCurrentBahiaTimeHHMM());
  const [compTemp, setCompTemp] = useState<string>('');
  const [compHum, setCompHum] = useState<string>('');
  const [compNote, setCompNote] = useState<string>('');

  // Form Cancelamento
  const [cancelReason, setCancelReason] = useState<string>('');

  // Form Correção Administrativa
  const [corrPassword, setCorrPassword] = useState<string>('');
  const [corrReason, setCorrReason] = useState<string>('');
  const [corrEvidence, setCorrEvidence] = useState<string>('');
  const [corrInitTime, setCorrInitTime] = useState<string>('');
  const [corrInitTemp, setCorrInitTemp] = useState<string>('');
  const [corrInitHum, setCorrInitHum] = useState<string>('');
  const [corrFinalTime, setCorrFinalTime] = useState<string>('');
  const [corrFinalTemp, setCorrFinalTemp] = useState<string>('');
  const [corrFinalHum, setCorrFinalHum] = useState<string>('');
  const [corrThermoId, setCorrThermoId] = useState<string>('');
  const [corrChecks, setCorrChecks] = useState<FieldEnvironmentalChecks>({
    ...EMPTY_FIELD_ENVIRONMENTAL_CHECKS,
  });
  const [corrApproveTechReview, setCorrApproveTechReview] = useState<boolean>(false);
  const [corrTechJustification, setCorrTechJustification] = useState<string>('');
  const [corrResultBanner, setCorrResultBanner] = useState<{
    revision: number;
    unissuedCount: number;
    issuedCerts: string[];
  } | null>(null);

  // Form Unidades Operacionais por Cliente
  const [unitsModalClientId, setUnitsModalClientId] = useState<string>('');
  const [newUnitCodeInput, setNewUnitCodeInput] = useState<string>('');
  const [newUnitNameInput, setNewUnitNameInput] = useState<string>('');

  const activeClients = useMemo(
    () =>
      [...(clients || [])].sort((a, b) =>
        String(a.name || '').localeCompare(String(b.name || ''), 'pt-BR'),
      ),
    [clients],
  );

  const thermoHygrometers = useMemo(
    () => (standards || []).filter((s) => isThermoHygrometerStandard(s)),
    [standards],
  );

  const filterSelectedClient = useMemo(
    () => activeClients.find((c) => c.id === filterClientId) || null,
    [activeClients, filterClientId],
  );

  const filterUnits = useMemo(
    () =>
      filterSelectedClient
        ? resolveClientOperationalUnits(filterSelectedClient, {
            fieldServiceRecords,
            existingRacs: fieldEnvironmentalRecords,
            existingInstruments: instruments,
          })
        : [],
    [filterSelectedClient, fieldServiceRecords, fieldEnvironmentalRecords, instruments],
  );

  const newSelectedClient = useMemo(
    () => activeClients.find((c) => c.id === newClientId) || null,
    [activeClients, newClientId],
  );

  const newClientUnits = useMemo(
    () =>
      newSelectedClient
        ? resolveClientOperationalUnits(newSelectedClient, {
            fieldServiceRecords,
            existingRacs: fieldEnvironmentalRecords,
            existingInstruments: instruments,
          })
        : [],
    [newSelectedClient, fieldServiceRecords, fieldEnvironmentalRecords, instruments],
  );

  const demandIndicators = useMemo(
    () =>
      computeFieldRacDemandIndicators({
        instruments,
        reports,
        fieldEnvironmentalRecords,
        clients,
        fieldServiceRecords,
      }),
    [instruments, reports, fieldEnvironmentalRecords, clients, fieldServiceRecords],
  );

  const getLinkedItemsForRac = (rac: FieldEnvironmentalRecord) => {
    const unitNorm = normalizeOperationalUnitId(rac.unitId || rac.unitName);
    const dateNorm = normalizeDateIsoOnly(rac.serviceDate);
    const activeReports = (reports || []).filter((r) => r && !r.isDeleted);
    const items: Array<{
      instrument: Instrument;
      report: CalibrationReport | null;
      isIssued: boolean;
    }> = [];

    for (const inst of instruments || []) {
      if (!inst || inst.isDeleted) continue;
      const instReports = activeReports
        .filter((r) => r.instrumentId === inst.id)
        .sort((a, b) =>
          String(b.updatedAt || b.date || '').localeCompare(String(a.updatedAt || a.date || '')),
        );
      const latestRep = instReports[0] || null;
      if (!isFieldCalibrationModality(latestRep?.calibrationLocation || inst.calibrationLocation)) {
        continue;
      }
      const matchesById =
        latestRep?.fieldEnvironmentalRecordId === rac.id ||
        inst.fieldEnvironmentalRecordId === rac.id;
      const repClientId = latestRep?.clientId || inst.clientId;
      const repUnit = normalizeOperationalUnitId(
        latestRep?.operationalUnitId ||
          latestRep?.operationalUnitName ||
          inst.operationalUnitId ||
          inst.operationalUnitName,
      );
      const repDate = normalizeDateIsoOnly(latestRep?.date || inst.lastCalibrationDate);
      const matchesByKey = repClientId === rac.clientId && repUnit === unitNorm && repDate === dateNorm;

      if (matchesById || matchesByKey) {
        items.push({
          instrument: inst,
          report: latestRep,
          isIssued: Boolean(latestRep?.certificateIssuedAt),
        });
      }
    }
    return items;
  };

  const filteredRecords = useMemo(() => {
    return (fieldEnvironmentalRecords || []).filter((r) => {
      if (!r || r.isDeleted) return false;
      if (filterClientId && r.clientId !== filterClientId) return false;
      if (filterUnitId && normalizeOperationalUnitId(r.unitId || r.unitName) !== filterUnitId) {
        return false;
      }
      if (filterDate && normalizeDateIsoOnly(r.serviceDate) !== filterDate) return false;
      if (filterStatus !== 'all') {
        if (filterStatus === 'review') {
          if (r.environmentalEvaluationStatus !== 'requires_technical_review') return false;
        } else if (r.status !== filterStatus) {
          return false;
        }
      }
      if (onlyPending) {
        const isPendingRec =
          r.status === 'open' || r.environmentalEvaluationStatus === 'requires_technical_review';
        if (!isPendingRec) return false;
      }
      if (filterSearch.trim()) {
        const q = filterSearch.trim().toLowerCase();
        const hay = `${r.racCode} ${r.clientName} ${r.unitName} ${r.responsibleTechnicianName} ${r.thermoHygrometerTag} ${r.thermoHygrometerCertificate}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    fieldEnvironmentalRecords,
    filterClientId,
    filterUnitId,
    filterDate,
    filterStatus,
    onlyPending,
    filterSearch,
  ]);

  const openNewRacModal = (prefill?: {
    clientId?: string;
    unitId?: string;
    unitName?: string;
    serviceDate?: string;
  }) => {
    setModalError('');
    setNewClientId(prefill?.clientId || filterClientId || '');
    setNewUnitId(prefill?.unitId || '');
    setNewCustomUnitName('');
    setNewServiceDate(prefill?.serviceDate || filterDate || getCurrentBahiaDateIso());
    setNewScope('primary');
    setNewPeriodStart(RAC_DEFAULT_INITIAL_TIME);
    setNewPeriodEnd(RAC_DEFAULT_FINAL_TIME);
    const defaultValidTh = thermoHygrometers.find(
      (th) => validateThermoHygrometerForRac(th, prefill?.serviceDate || getCurrentBahiaDateIso()).valid,
    );
    setNewThermoId(defaultValidTh?.id || thermoHygrometers[0]?.id || '');
    setNewInitTime(RAC_DEFAULT_INITIAL_TIME);
    setNewInitTemp('');
    setNewInitHum('');
    setNewLocationNote('');
    setNewObservations('');
    setShowNewModal(true);
  };

  const handleCreateRac = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError('');
    if (!newSelectedClient) {
      setModalError('Selecione o cliente.');
      return;
    }
    const chosenUnit = newClientUnits.find((u) => u.id === newUnitId);
    const effectiveUnitName =
      newUnitId === '__custom__'
        ? newCustomUnitName.trim()
        : chosenUnit?.name || newCustomUnitName.trim();
    const effectiveUnitId = normalizeOperationalUnitId(effectiveUnitName);
    if (!effectiveUnitId || !effectiveUnitName) {
      setModalError('Selecione ou informe a unidade operacional pertencente a este cliente.');
      return;
    }
    const chosenThermo = thermoHygrometers.find((s) => s.id === newThermoId);
    if (!chosenThermo) {
      setModalError(
        'Selecione um termohigrômetro calibrado do cadastro de Padrões de Referência. Caso ainda não esteja cadastrado, cadastre-o em Padrões RBC com tipo "Termohigrômetro".',
      );
      return;
    }

    setSavingAction(true);
    try {
      // Se o colaborador adicionou uma nova unidade para este cliente, persiste no cadastro do cliente (isolado ao clientId)
      if (newUnitId === '__custom__' && effectiveUnitName) {
        const existingUnits = Array.isArray(newSelectedClient.operationalUnits)
          ? newSelectedClient.operationalUnits
          : [];
        if (!existingUnits.some((u) => normalizeOperationalUnitId(u.id || u.name) === effectiveUnitId)) {
          await updateClientOperationalUnitsDoc(newSelectedClient.id, [
            ...existingUnits,
            { id: effectiveUnitId, code: effectiveUnitName, name: effectiveUnitName, active: true },
          ]).catch(() => {});
        }
      }

      const created = await createFieldEnvironmentalRecordDoc({
        client: newSelectedClient,
        unitId: effectiveUnitId,
        unitName: effectiveUnitName,
        serviceDate: newServiceDate,
        scope: newScope,
        periodStart: newPeriodStart,
        periodEnd: newPeriodEnd,
        thermoHygrometer: chosenThermo,
        initialTime: newInitTime,
        initialTemperatureC: newInitTemp,
        initialHumidityPct: newInitHum,
        locationNote: newLocationNote,
        observations: newObservations,
        existingRecords: fieldEnvironmentalRecords,
        actorName: currentUserName,
      });
      setShowNewModal(false);
      onClearPrefill?.();
      notify(
        `RAC ${created.racCode} aberto para ${created.clientName} — ${created.unitName} (${formatBrDate(created.serviceDate)}). Registre a medição final às 14:00 para liberar os certificados do período.`,
        'success',
      );
    } catch (err: any) {
      setModalError(err?.message || 'Erro ao criar Registro Ambiental de Campo.');
    } finally {
      setSavingAction(false);
    }
  };

  const openCloseModal = (rac: FieldEnvironmentalRecord) => {
    setModalError('');
    setClosingRac(rac);
    setFinalTime(rac.periodEnd || RAC_DEFAULT_FINAL_TIME);
    setFinalTemp('');
    setFinalHum('');
    setFinalLocationNote('');
    setFinalObs(rac.observations || '');
    // REGRA OBRIGATÓRIA: os 5 checks de representatividade nascem SEMPRE desmarcados!
    setFinalChecks({ ...EMPTY_FIELD_ENVIRONMENTAL_CHECKS });
  };

  const closingPreview = useMemo(() => {
    if (!closingRac) return null;
    const t = parseOptionalFiniteNumber(finalTemp);
    const h = parseOptionalFiniteNumber(finalHum);
    if (t === undefined || h === undefined || h < 0 || h > 100) return null;
    return computeFieldEnvironmentalAverages(
      closingRac.initialMeasurement,
      {
        time: finalTime || RAC_DEFAULT_FINAL_TIME,
        recordedAt: new Date().toISOString(),
        temperatureC: t,
        relativeHumidityPct: h,
      },
      closingRac.additionalMeasurements,
    );
  }, [closingRac, finalTemp, finalHum, finalTime]);

  const handleCompleteRac = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!closingRac) return;
    setModalError('');
    setSavingAction(true);
    try {
      const result = await completeFieldEnvironmentalRecordDoc(closingRac, {
        finalTime,
        finalTemperatureC: finalTemp,
        finalHumidityPct: finalHum,
        periodEnd: finalTime,
        locationNote: finalLocationNote,
        checks: finalChecks,
        observations: finalObs,
        actorName: currentUserName,
        reports,
        instruments,
      });
      setClosingRac(null);
      const syncMsg =
        result.syncedUnissuedReportIds.length > 0
          ? ` ${result.syncedUnissuedReportIds.length} ficha(s) pendente(s) vinculada(s) automaticamente.`
          : '';
      const reviewMsg =
        result.record.environmentalEvaluationStatus === 'requires_technical_review'
          ? ' Atenção: marcado para Revisão Técnica.'
          : '';
      notify(
        `RAC ${result.record.racCode} concluído! Média: ${formatNumPt(result.record.averageTemperatureC)} ºC / ${formatNumPt(result.record.averageRelativeHumidityPct)}% UR.${syncMsg}${reviewMsg}`,
        result.record.environmentalEvaluationStatus === 'requires_technical_review' ? 'info' : 'success',
      );
    } catch (err: any) {
      setModalError(err?.message || 'Erro ao concluir RAC.');
    } finally {
      setSavingAction(false);
    }
  };

  const handleAddCompMeasurement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!compMeasRac) return;
    setModalError('');
    setSavingAction(true);
    try {
      await addComplementaryRacMeasurementDoc(compMeasRac, {
        time: compTime,
        temperatureC: compTemp,
        relativeHumidityPct: compHum,
        locationNote: compNote,
        actorName: currentUserName,
      });
      setCompMeasRac(null);
      notify(`Medição complementar registrada no RAC ${compMeasRac.racCode}.`, 'success');
    } catch (err: any) {
      setModalError(err?.message || 'Erro ao registrar medição complementar.');
    } finally {
      setSavingAction(false);
    }
  };

  const handleCancelRac = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cancellingRac) return;
    setModalError('');
    setSavingAction(true);
    try {
      await cancelFieldEnvironmentalRecordDoc(cancellingRac, cancelReason, currentUserName);
      setCancellingRac(null);
      setCancelReason('');
      notify(`RAC ${cancellingRac.racCode} cancelado.`, 'info');
    } catch (err: any) {
      setModalError(err?.message || 'Erro ao cancelar RAC.');
    } finally {
      setSavingAction(false);
    }
  };

  const openAdminCorrectionModal = (rac: FieldEnvironmentalRecord) => {
    setModalError('');
    setCorrResultBanner(null);
    setAdminCorrRac(rac);
    setCorrPassword('');
    setCorrReason('');
    setCorrEvidence('');
    setCorrInitTime(rac.initialMeasurement?.time || RAC_DEFAULT_INITIAL_TIME);
    setCorrInitTemp(String(rac.initialMeasurement?.temperatureC ?? ''));
    setCorrInitHum(String(rac.initialMeasurement?.relativeHumidityPct ?? ''));
    setCorrFinalTime(rac.finalMeasurement?.time || RAC_DEFAULT_FINAL_TIME);
    setCorrFinalTemp(
      rac.finalMeasurement?.temperatureC !== undefined
        ? String(rac.finalMeasurement.temperatureC)
        : '',
    );
    setCorrFinalHum(
      rac.finalMeasurement?.relativeHumidityPct !== undefined
        ? String(rac.finalMeasurement.relativeHumidityPct)
        : '',
    );
    setCorrThermoId(rac.thermoHygrometerId || '');
    setCorrChecks({ ...EMPTY_FIELD_ENVIRONMENTAL_CHECKS, ...(rac.checks || {}) });
    setCorrApproveTechReview(rac.environmentalEvaluationStatus === 'requires_technical_review');
    setCorrTechJustification(rac.technicalReviewJustification || '');
  };

  const handleAdminCorrectionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminCorrRac) return;
    setModalError('');
    setSavingAction(true);
    try {
      const res = await submitFieldEnvironmentalRecordAdminCorrection({
        recordId: adminCorrRac.id,
        username: currentUsername,
        password: corrPassword,
        reason: corrReason,
        evidence: corrEvidence,
        changes: {
          initialTime: corrInitTime,
          initialTemperatureC: corrInitTemp,
          initialHumidityPct: corrInitHum,
          ...(corrFinalTemp !== '' || corrFinalHum !== ''
            ? {
                finalTime: corrFinalTime,
                finalTemperatureC: corrFinalTemp,
                finalHumidityPct: corrFinalHum,
              }
            : {}),
          thermoHygrometerId: corrThermoId || undefined,
          checks: corrChecks,
          approveTechnicalReview: corrApproveTechReview,
          technicalReviewJustification: corrTechJustification || undefined,
        },
      });
      setCorrResultBanner({
        revision: res.revision,
        unissuedCount: res.affectedUnissuedReportIds.length,
        issuedCerts: res.affectedIssuedCertificateNumbers,
      });
      setCorrPassword('');
      notify(
        `Correção administrativa aplicada ao RAC ${adminCorrRac.racCode} (Revisão ${res.revision}).`,
        'success',
      );
    } catch (err: any) {
      setModalError(err?.message || 'Erro ao aplicar correção administrativa.');
    } finally {
      setSavingAction(false);
    }
  };

  const selectedUnitsClient = useMemo(
    () => activeClients.find((c) => c.id === unitsModalClientId) || null,
    [activeClients, unitsModalClientId],
  );

  const selectedClientManagedUnits = useMemo(
    () =>
      selectedUnitsClient
        ? resolveClientOperationalUnits(selectedUnitsClient, {
            fieldServiceRecords,
            existingRacs: fieldEnvironmentalRecords,
            existingInstruments: instruments,
            includeInactive: true,
          })
        : [],
    [selectedUnitsClient, fieldServiceRecords, fieldEnvironmentalRecords, instruments],
  );

  const handleAddUnitToClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUnitsClient) return;
    const code = newUnitCodeInput.trim();
    const name = newUnitNameInput.trim() || code;
    const uid = normalizeOperationalUnitId(code || name);
    if (!uid || !name) {
      setModalError('Informe o código/nome da unidade operacional.');
      return;
    }
    setSavingAction(true);
    setModalError('');
    try {
      const baseList: ClientOperationalUnit[] = selectedClientManagedUnits.filter(
        (u) => normalizeOperationalUnitId(u.id || u.name) !== uid,
      );
      baseList.push({ id: uid, code: code || name, name, active: true });
      await updateClientOperationalUnitsDoc(selectedUnitsClient.id, baseList);
      setNewUnitCodeInput('');
      setNewUnitNameInput('');
      notify(`Unidade "${name}" adicionada ao cliente ${selectedUnitsClient.name}.`, 'success');
    } catch (err: any) {
      setModalError(err?.message || 'Erro ao salvar unidade operacional.');
    } finally {
      setSavingAction(false);
    }
  };

  const handleToggleUnitActive = async (unit: ClientOperationalUnit) => {
    if (!selectedUnitsClient) return;
    setSavingAction(true);
    try {
      const updated = selectedClientManagedUnits.map((u) =>
        u.id === unit.id ? { ...u, active: u.active === false } : u,
      );
      await updateClientOperationalUnitsDoc(selectedUnitsClient.id, updated);
    } catch (err: any) {
      setModalError(err?.message || 'Erro ao atualizar status da unidade.');
    } finally {
      setSavingAction(false);
    }
  };

  const selectedThermoValidation = useMemo(() => {
    const th = thermoHygrometers.find((s) => s.id === newThermoId);
    if (!th) return null;
    return validateThermoHygrometerForRac(th, newServiceDate);
  }, [thermoHygrometers, newThermoId, newServiceDate]);

  const allChecksMarked =
    finalChecks.sameOperationalUnit &&
    finalChecks.noSuddenWeatherShift &&
    finalChecks.noDirectHeatOrSunExposure &&
    finalChecks.noCondensationOrRain &&
    finalChecks.representativeForAllCalibrationsInPeriod;

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-700">
                <Thermometer className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  Registro Ambiental de Campo (RAC)
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  Controle ambiental diário por cliente, unidade operacional e data efetiva de calibração em campo (ABNT NBR ISO/IEC 17025:2017 / PR-MET-BRK-003).
                </p>
              </div>
            </div>
            <div className="mt-3 inline-flex items-center gap-2 text-xs text-teal-800 bg-teal-50/80 border border-teal-200/80 rounded-lg px-3 py-1.5">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                <strong>Regra sob demanda:</strong> o RAC é exigido apenas nos dias e unidades em que houver calibração em campo. Dias sem calibração (finais de semana, feriados, manutenção ou serviços cancelados) não geram pendência.
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {canEdit && (
              <button
                type="button"
                onClick={() => {
                  setModalError('');
                  setUnitsModalClientId(filterClientId || activeClients[0]?.id || '');
                  setShowUnitsModal(true);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition"
              >
                <Building2 className="w-4 h-4" />
                Unidades por Cliente
              </button>
            )}
            {canEdit && (
              <button
                type="button"
                onClick={() => openNewRacModal()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 shadow-sm transition"
              >
                <Plus className="w-4 h-4" />
                Novo RAC (Medição Inicial 08:00)
              </button>
            )}
          </div>
        </div>

        {/* KPIs sob demanda */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
            <div className="text-xs font-medium text-emerald-700">Vinculadas a RAC Concluído</div>
            <div className="text-2xl font-bold text-emerald-900 mt-1">
              {demandIndicators.linkedCompletedCount}
            </div>
            <div className="text-[11px] text-emerald-700/80 mt-0.5">
              De {demandIndicators.totalFieldCalibrationsInScope} calibração(ões) em campo na vigência
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5">
            <div className="text-xs font-medium text-amber-800">Aguardando Fechamento (14:00)</div>
            <div className="text-2xl font-bold text-amber-900 mt-1">
              {fieldEnvironmentalRecords.filter((r) => !r.isDeleted && r.status === 'open').length}
            </div>
            <div className="text-[11px] text-amber-700/80 mt-0.5">
              {demandIndicators.openRacInstrumentCount} ficha(s) aguardando fechamento para emitir
            </div>
          </div>

          <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5">
            <div className="text-xs font-medium text-rose-800">Pendências Reais de RAC</div>
            <div className="text-2xl font-bold text-rose-900 mt-1">
              {demandIndicators.missingRacInstrumentCount}
            </div>
            <div className="text-[11px] text-rose-700/80 mt-0.5">
              {demandIndicators.pendingGroups.length} frente(s) com calibração sem RAC fechado
            </div>
          </div>

          <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3.5">
            <div className="text-xs font-medium text-indigo-800">Em Revisão Técnica</div>
            <div className="text-2xl font-bold text-indigo-900 mt-1">
              {fieldEnvironmentalRecords.filter(
                (r) =>
                  !r.isDeleted &&
                  r.environmentalEvaluationStatus === 'requires_technical_review',
              ).length}
            </div>
            <div className="text-[11px] text-indigo-700/80 mt-0.5">
              {demandIndicators.reviewRequiredInstrumentCount} ficha(s) aguardando análise técnica
            </div>
          </div>
        </div>
      </div>

      {/* Alerta de Demandas Reais Pendentes (aparece SOMENTE quando há calibrações em campo efetivas sem RAC concluído) */}
      {demandIndicators.pendingGroups.length > 0 && (
        <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-amber-900 font-semibold text-sm">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>
              Demandas reais de calibração em campo aguardando RAC ({demandIndicators.pendingGroups.length})
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {demandIndicators.pendingGroups.map((grp) => (
              <div
                key={grp.key}
                className="bg-white border border-amber-200 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="text-xs space-y-0.5">
                  <div className="font-semibold text-slate-900">
                    {grp.clientName} — {grp.unitName} ({formatBrDate(grp.serviceDate)})
                  </div>
                  <div className="text-slate-600">
                    {grp.instrumentCount} instrumento(s): {grp.instrumentTags.slice(0, 5).join(', ')}
                    {grp.instrumentTags.length > 5 ? ` +${grp.instrumentTags.length - 5}` : ''}
                  </div>
                  <div className="text-amber-700">{grp.message}</div>
                </div>
                {canEdit && grp.status === 'rac_not_found' && (
                  <button
                    type="button"
                    onClick={() =>
                      openNewRacModal({
                        clientId: grp.clientId,
                        unitId: grp.unitId,
                        unitName: grp.unitName,
                        serviceDate: grp.serviceDate,
                      })
                    }
                    className="shrink-0 px-3 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700"
                  >
                    Abrir RAC
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Barra de Filtros */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 mb-3">
          <Filter className="w-3.5 h-3.5" />
          Filtros de Consulta
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1">Cliente</label>
            <select
              value={filterClientId}
              onChange={(e) => {
                setFilterClientId(e.target.value);
                setFilterUnitId('');
              }}
              className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs bg-white"
            >
              <option value="">Todos os clientes</option>
              {activeClients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              Unidade Operacional
            </label>
            <select
              value={filterUnitId}
              onChange={(e) => setFilterUnitId(e.target.value)}
              disabled={!filterClientId}
              className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs bg-white disabled:bg-slate-100 disabled:text-slate-400"
            >
              <option value="">
                {filterClientId ? 'Todas as unidades do cliente' : 'Selecione um cliente'}
              </option>
              {filterUnits.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              Data Efetiva do Serviço
            </label>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1">Situação</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs bg-white"
            >
              <option value="all">Todas</option>
              <option value="open">Aberto (aguardando 14:00)</option>
              <option value="completed">Concluído</option>
              <option value="review">Revisão Técnica</option>
              <option value="cancelled">Cancelado</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              Busca (RAC, Técnico, Termohigrômetro)
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={filterSearch}
                onChange={(e) => setFilterSearch(e.target.value)}
                placeholder="Ex.: RAC-2026, TH-01..."
                className="w-full rounded-lg border border-slate-300 pl-8 pr-2.5 py-2 text-xs"
              />
            </div>
          </div>

          <div className="flex flex-col justify-end gap-1.5">
            <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none py-2">
              <input
                type="checkbox"
                checked={onlyPending}
                onChange={(e) => setOnlyPending(e.target.checked)}
                className="rounded border-slate-300 text-teal-600"
              />
              Somente pendentes
            </label>
          </div>
        </div>
      </div>

      {/* Lista de RACs */}
      <div className="space-y-3">
        {filteredRecords.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <Thermometer className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-700">
              Nenhum Registro Ambiental de Campo encontrado para os filtros aplicados.
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Registre um novo RAC apenas nos dias em que houver calibração em campo.
            </p>
          </div>
        ) : (
          filteredRecords.map((rac) => {
            const linkedItems = getLinkedItemsForRac(rac);
            const evalRes = evaluateFieldEnvironmentalRecordConditions(rac);
            const isOpen = rac.status === 'open';
            const isCancelled = rac.status === 'cancelled';
            const isReview = evalRes.status === 'requires_technical_review';

            return (
              <div
                key={rac.id}
                className={`bg-white rounded-2xl border p-5 shadow-sm transition ${
                  isOpen
                    ? 'border-amber-300'
                    : isReview
                      ? 'border-indigo-300'
                      : isCancelled
                        ? 'border-slate-200 opacity-75'
                        : 'border-slate-200'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-bold text-slate-900">
                        {rac.racCode}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                        Rev. {rac.revision || 1}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${
                          isOpen
                            ? 'bg-amber-50 text-amber-800 border-amber-300'
                            : isCancelled
                              ? 'bg-slate-100 text-slate-600 border-slate-300'
                              : isReview
                                ? 'bg-indigo-50 text-indigo-800 border-indigo-300'
                                : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        }`}
                      >
                        {isOpen
                          ? 'Aberto — Aguardando 14:00'
                          : isCancelled
                            ? 'Cancelado'
                            : isReview
                              ? 'Concluído — Revisão Técnica'
                              : 'Concluído e Válido'}
                      </span>
                      {rac.scope === 'complementary' && (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-cyan-50 text-cyan-800 border border-cyan-200">
                          Complementar
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-700">
                      <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" />
                        {rac.clientName} — <span className="text-teal-700">{rac.unitName}</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        Data efetiva: <strong>{formatBrDate(rac.serviceDate)}</strong>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        Período: <strong>{rac.periodStart}–{rac.periodEnd}</strong> ({rac.timezone || RAC_TIMEZONE_DEFAULT})
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
                      <span>
                        Termohigrômetro: <strong className="text-slate-700">{rac.thermoHygrometerTag}</strong> (Cert.{' '}
                        {rac.thermoHygrometerCertificate} — Val. {formatBrDate(rac.thermoHygrometerExpirationDate)})
                      </span>
                      <span>
                        Responsável: <strong className="text-slate-700">{rac.responsibleTechnicianName}</strong>
                      </span>
                    </div>

                    {/* Grid de Medições e Médias */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                      <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2">
                        <div className="text-[10px] font-semibold uppercase text-slate-500">
                          Medição Inicial ({rac.initialMeasurement?.time || '08:00'})
                        </div>
                        <div className="text-xs font-bold text-slate-800 mt-0.5">
                          {formatNumPt(rac.initialMeasurement?.temperatureC)} ºC &nbsp;|&nbsp;{' '}
                          {formatNumPt(rac.initialMeasurement?.relativeHumidityPct)}% UR
                        </div>
                      </div>

                      <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2">
                        <div className="text-[10px] font-semibold uppercase text-slate-500">
                          Medição Final ({rac.finalMeasurement?.time || '14:00'})
                        </div>
                        <div className="text-xs font-bold text-slate-800 mt-0.5">
                          {rac.finalMeasurement ? (
                            <>
                              {formatNumPt(rac.finalMeasurement.temperatureC)} ºC &nbsp;|&nbsp;{' '}
                              {formatNumPt(rac.finalMeasurement.relativeHumidityPct)}% UR
                            </>
                          ) : (
                            <span className="text-amber-700 font-medium">Pendente de registro</span>
                          )}
                        </div>
                      </div>

                      <div className="rounded-xl bg-teal-50/70 border border-teal-200 px-3 py-2">
                        <div className="text-[10px] font-semibold uppercase text-teal-800">
                          Média para Certificado (Item 4)
                        </div>
                        <div className="text-xs font-bold text-teal-900 mt-0.5">
                          {rac.status === 'completed' ? (
                            <>
                              {formatNumPt(rac.averageTemperatureC)} ºC &nbsp;|&nbsp;{' '}
                              {formatNumPt(rac.averageRelativeHumidityPct)}% UR
                            </>
                          ) : (
                            <span className="text-slate-500 font-normal">Calculada ao concluir</span>
                          )}
                        </div>
                        {rac.status === 'completed' && (
                          <div className="text-[10px] text-teal-700 mt-0.5">
                            Extremos: {formatNumPt(rac.temperatureMinC)}–{formatNumPt(rac.temperatureMaxC)} ºC |{' '}
                            {formatNumPt(rac.humidityMinPct)}–{formatNumPt(rac.humidityMaxPct)}% UR
                            {Array.isArray(rac.additionalMeasurements) && rac.additionalMeasurements.length > 0
                              ? ` (+${rac.additionalMeasurements.length} compl.)`
                              : ''}
                          </div>
                        )}
                      </div>
                    </div>

                    {isReview && (
                      <div className="rounded-lg bg-indigo-50 border border-indigo-200 px-3 py-2 text-xs text-indigo-900">
                        <strong>Revisão Técnica:</strong> {evalRes.notes}
                      </div>
                    )}
                    {isCancelled && rac.cancellationReason && (
                      <div className="rounded-lg bg-slate-100 border border-slate-200 px-3 py-2 text-xs text-slate-600">
                        <strong>Motivo do cancelamento:</strong> {rac.cancellationReason}
                      </div>
                    )}
                  </div>

                  {/* Ações */}
                  <div className="flex flex-wrap lg:flex-col gap-2 shrink-0 lg:w-52">
                    {canEdit && isOpen && (
                      <>
                        <button
                          type="button"
                          onClick={() => openCloseModal(rac)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Medição Final (14:00)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setModalError('');
                            setCompMeasRac(rac);
                            setCompTime(getCurrentBahiaTimeHHMM());
                            setCompTemp('');
                            setCompHum('');
                            setCompNote('');
                          }}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-medium hover:bg-slate-50"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Medição Complementar
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setModalError('');
                            setCancellingRac(rac);
                            setCancelReason('');
                          }}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-medium hover:bg-rose-100"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Cancelar RAC
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() => setLinkedModalRac(rac)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-medium hover:bg-slate-50"
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      Instrumentos ({linkedItems.length})
                    </button>

                    {isAdmin && rac.status === 'completed' && (
                      <button
                        type="button"
                        onClick={() => openAdminCorrectionModal(rac)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-indigo-300 bg-indigo-50 text-indigo-800 text-xs font-semibold hover:bg-indigo-100"
                      >
                        <Wrench className="w-3.5 h-3.5" />
                        Correção Admin
                      </button>
                    )}

                    {Array.isArray(rac.revisionHistory) && rac.revisionHistory.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setHistoryModalRac(rac)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs font-medium hover:bg-slate-100"
                      >
                        <History className="w-3.5 h-3.5" />
                        Revisões ({rac.revisionHistory.length})
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* MODAL 1: NOVO RAC (MEDIÇÃO INICIAL 08:00) */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleCreateRac}
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-4 my-8"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Novo Registro Ambiental de Campo (RAC — Medição Inicial)
                </h2>
                <p className="text-xs text-slate-500">
                  Abra o RAC no início do serviço em campo (padrão 08:00). Os instrumentos calibrados nesta unidade/data serão vinculados automaticamente.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="text-slate-400 hover:text-slate-600 text-xl font-bold px-2"
              >
                ×
              </button>
            </div>

            {modalError && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800">
                {modalError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Cliente *</label>
                <select
                  required
                  value={newClientId}
                  onChange={(e) => {
                    setNewClientId(e.target.value);
                    setNewUnitId('');
                    setNewCustomUnitName('');
                  }}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                >
                  <option value="">Selecione o cliente</option>
                  {activeClients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Unidade Operacional (exclusiva do cliente) *
                </label>
                <select
                  required
                  value={newUnitId}
                  onChange={(e) => setNewUnitId(e.target.value)}
                  disabled={!newClientId}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white disabled:bg-slate-100"
                >
                  <option value="">
                    {newClientId ? 'Selecione a unidade operacional' : 'Escolha o cliente primeiro'}
                  </option>
                  {newClientUnits.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
                  {newClientId && <option value="__custom__">+ Cadastrar nova unidade para este cliente...</option>}
                </select>
                {newUnitId === '__custom__' && (
                  <input
                    type="text"
                    required
                    value={newCustomUnitName}
                    onChange={(e) => setNewCustomUnitName(e.target.value)}
                    placeholder="Ex.: RLAM, Unidade 02, U-10..."
                    className="w-full mt-2 rounded-lg border border-teal-400 px-3 py-2 text-xs"
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Data Efetiva do Serviço em Campo *
                </label>
                <input
                  type="date"
                  required
                  value={newServiceDate}
                  onChange={(e) => setNewServiceDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Escopo do RAC</label>
                <select
                  value={newScope}
                  onChange={(e) => setNewScope(e.target.value as FieldEnvironmentalRecordScope)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                >
                  <option value="primary">RAC Principal (1 por unidade/dia)</option>
                  <option value="complementary">RAC Complementar (outro turno / mudança de condição)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Janela Prevista (Início / Fim)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="time"
                    value={newPeriodStart}
                    onChange={(e) => {
                      setNewPeriodStart(e.target.value);
                      setNewInitTime(e.target.value);
                    }}
                    className="rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                  />
                  <input
                    type="time"
                    value={newPeriodEnd}
                    onChange={(e) => setNewPeriodEnd(e.target.value)}
                    className="rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Termohigrômetro (Cadastro de Padrões) *
                </label>
                <select
                  required
                  value={newThermoId}
                  onChange={(e) => setNewThermoId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                >
                  <option value="">Selecione o termohigrômetro</option>
                  {thermoHygrometers.map((th) => {
                    const val = validateThermoHygrometerForRac(th, newServiceDate);
                    return (
                      <option key={th.id} value={th.id}>
                        {th.identification || th.id} — Cert. {th.certificateNumber} (Val.{' '}
                        {formatBrDate(th.expirationDate)}){!val.valid ? ' [INVÁLIDO/VENCIDO]' : ''}
                      </option>
                    );
                  })}
                </select>
                {thermoHygrometers.length === 0 && (
                  <p className="text-[11px] text-rose-700 mt-1">
                    Nenhum termohigrômetro encontrado no cadastro de Padrões RBC. Cadastre o termohigrômetro da COMANINS na aba Padrões RBC.
                  </p>
                )}
                {selectedThermoValidation && !selectedThermoValidation.valid && (
                  <p className="text-[11px] text-rose-700 mt-1">
                    {selectedThermoValidation.issues.join(' ')}
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4 space-y-3">
              <div className="text-xs font-bold text-teal-900">
                Medição Inicial (Padrão 08:00 — Fuso {RAC_TIMEZONE_DEFAULT})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Horário *
                  </label>
                  <input
                    type="time"
                    required
                    value={newInitTime}
                    onChange={(e) => setNewInitTime(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Temperatura (ºC) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={newInitTemp}
                    onChange={(e) => setNewInitTemp(e.target.value)}
                    placeholder="Ex.: 28.0"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Umidade Relativa (% UR) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    required
                    value={newInitHum}
                    onChange={(e) => setNewInitHum(e.target.value)}
                    placeholder="Ex.: 68"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
                  />
                </div>
              </div>
              <input
                type="text"
                value={newLocationNote}
                onChange={(e) => setNewLocationNote(e.target.value)}
                placeholder="Referência do local da medição (opcional, ex.: Área de calibração PE-1, bancada portátil)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Observações Gerais (opcional)
              </label>
              <textarea
                rows={2}
                value={newObservations}
                onChange={(e) => setNewObservations(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={savingAction || (selectedThermoValidation ? !selectedThermoValidation.valid : false)}
                className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700 disabled:opacity-50"
              >
                {savingAction ? 'Salvando...' : 'Abrir RAC (Medição Inicial)'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 2: FECHAMENTO DO RAC (MEDIÇÃO FINAL 14:00 + 5 CHECKS DESMARCADOS POR PADRÃO) */}
      {closingRac && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleCompleteRac}
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-4 my-8"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Concluir RAC {closingRac.racCode} — Medição Final (14:00)
                </h2>
                <p className="text-xs text-slate-500">
                  {closingRac.clientName} — {closingRac.unitName} ({formatBrDate(closingRac.serviceDate)}) | Inicial (
                  {closingRac.initialMeasurement.time}): {formatNumPt(closingRac.initialMeasurement.temperatureC)} ºC /{' '}
                  {formatNumPt(closingRac.initialMeasurement.relativeHumidityPct)}% UR
                </p>
              </div>
              <button
                type="button"
                onClick={() => setClosingRac(null)}
                className="text-slate-400 hover:text-slate-600 text-xl font-bold px-2"
              >
                ×
              </button>
            </div>

            {modalError && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800">
                {modalError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Horário Final *
                </label>
                <input
                  type="time"
                  required
                  value={finalTime}
                  onChange={(e) => setFinalTime(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Temperatura Final (ºC) *
                </label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={finalTemp}
                  onChange={(e) => setFinalTemp(e.target.value)}
                  placeholder="Ex.: 33.0"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Umidade Final (% UR) *
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  required
                  value={finalHum}
                  onChange={(e) => setFinalHum(e.target.value)}
                  placeholder="Ex.: 54"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
            </div>

            {closingPreview && (
              <div className="rounded-xl bg-teal-50 border border-teal-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div>
                  <div className="font-bold text-teal-900">
                    Prévia da Média para o Certificado (Item 4):{' '}
                    {formatNumPt(closingPreview.averageTemperatureC)} ºC &nbsp;|&nbsp;{' '}
                    {formatNumPt(closingPreview.averageRelativeHumidityPct)}% UR
                  </div>
                  <div className="text-[11px] text-teal-700 mt-0.5">
                    Extremos reais observados: {formatNumPt(closingPreview.temperatureMinC)} a{' '}
                    {formatNumPt(closingPreview.temperatureMaxC)} ºC | {formatNumPt(closingPreview.humidityMinPct)} a{' '}
                    {formatNumPt(closingPreview.humidityMaxPct)}% UR
                  </div>
                </div>
              </div>
            )}

            {/* 5 Checks de Representatividade (NUNCA pré-marcados!) */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
              <div className="text-xs font-bold text-slate-800">
                Confirmação de Representatividade Ambiental (verifique e marque manualmente)
              </div>
              {[
                {
                  key: 'sameOperationalUnit' as const,
                  label: 'As calibrações ocorreram na mesma unidade operacional coberta por este RAC.',
                },
                {
                  key: 'noSuddenWeatherShift' as const,
                  label: 'Não houve mudança climática brusca que invalide a representatividade entre o início e o fim.',
                },
                {
                  key: 'noDirectHeatOrSunExposure' as const,
                  label: 'Os padrões e instrumentos não ficaram expostos a fonte térmica direta ou radiação solar direta.',
                },
                {
                  key: 'noCondensationOrRain' as const,
                  label: 'Não houve condensação, chuva direta ou umidade crítica comprometendo os ensaios.',
                },
                {
                  key: 'representativeForAllCalibrationsInPeriod' as const,
                  label: 'Confirmo que as medições são representativas para todas as calibrações realizadas no período.',
                },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={finalChecks[item.key]}
                    onChange={(e) =>
                      setFinalChecks((prev) => ({ ...prev, [item.key]: e.target.checked }))
                    }
                    className="mt-0.5 rounded border-slate-300 text-teal-600"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
              {!allChecksMarked && (
                <div className="text-[11px] text-indigo-800 bg-indigo-50 border border-indigo-200 rounded-lg p-2">
                  Se algum critério não puder ser confirmado, o RAC será concluído com status{' '}
                  <strong>Revisão Técnica</strong> e os certificados aguardarão validação técnica administrativa (sem perda das leituras).
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Observações do Fechamento (opcional)
              </label>
              <textarea
                rows={2}
                value={finalObs}
                onChange={(e) => setFinalObs(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setClosingRac(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-medium text-slate-700"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={savingAction}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 disabled:opacity-50"
              >
                {savingAction ? 'Concluindo...' : 'Concluir RAC e Vincular Fichas'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 3: MEDIÇÃO COMPLEMENTAR */}
      {compMeasRac && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleAddCompMeasurement}
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4"
          >
            <h2 className="text-base font-bold text-slate-900">
              Medição Complementar — {compMeasRac.racCode}
            </h2>
            {modalError && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-2.5 text-xs text-rose-800">
                {modalError}
              </div>
            )}
            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Horário *</label>
                <input
                  type="time"
                  required
                  value={compTime}
                  onChange={(e) => setCompTime(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Temp (ºC) *</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={compTemp}
                  onChange={(e) => setCompTemp(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">UR (%) *</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  required
                  value={compHum}
                  onChange={(e) => setCompHum(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                />
              </div>
            </div>
            <input
              type="text"
              value={compNote}
              onChange={(e) => setCompNote(e.target.value)}
              placeholder="Observação / ponto da medição complementar (opcional)"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setCompMeasRac(null)}
                className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-medium"
              >
                Fechar
              </button>
              <button
                type="submit"
                disabled={savingAction}
                className="px-3.5 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold"
              >
                {savingAction ? 'Salvando...' : 'Registrar Medição'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 4: CANCELAR RAC ABERTO */}
      {cancellingRac && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleCancelRac}
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4"
          >
            <h2 className="text-base font-bold text-slate-900">
              Cancelar RAC {cancellingRac.racCode}
            </h2>
            <p className="text-xs text-slate-600">
              Caso o serviço de campo tenha sido cancelado ou convertido apenas em manutenção sem calibrações, o cancelamento deste RAC não gerará pendência.
            </p>
            {modalError && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-2.5 text-xs text-rose-800">
                {modalError}
              </div>
            )}
            <textarea
              required
              minLength={5}
              rows={3}
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder="Motivo do cancelamento (ex.: Parada operacional adiada pelo cliente, nenhuma calibração realizada)..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setCancellingRac(null)}
                className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-medium"
              >
                Voltar
              </button>
              <button
                type="submit"
                disabled={savingAction}
                className="px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold"
              >
                {savingAction ? 'Cancelando...' : 'Confirmar Cancelamento'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 5: INSTRUMENTOS E CERTIFICADOS VINCULADOS AUTOMATICAMENTE */}
      {linkedModalRac && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-3xl w-full p-6 space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Instrumentos Vinculados Automaticamente — {linkedModalRac.racCode}
                </h2>
                <p className="text-xs text-slate-500">
                  {linkedModalRac.clientName} — {linkedModalRac.unitName} ({formatBrDate(linkedModalRac.serviceDate)})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLinkedModalRac(null)}
                className="text-slate-400 hover:text-slate-600 text-xl font-bold px-2"
              >
                ×
              </button>
            </div>

            {(() => {
              const items = getLinkedItemsForRac(linkedModalRac);
              if (items.length === 0) {
                return (
                  <div className="text-center py-8 text-xs text-slate-500">
                    Nenhum instrumento de calibração em campo encontrado para esta unidade e data até o momento.
                  </div>
                );
              }
              return (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-y border-slate-200 text-left text-slate-600">
                        <th className="py-2 px-3">TAG</th>
                        <th className="py-2 px-3">Certificado</th>
                        <th className="py-2 px-3">Tipo</th>
                        <th className="py-2 px-3">Item 4 (Prévia)</th>
                        <th className="py-2 px-3">Situação</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {items.map(({ instrument, report, isIssued }) => {
                        const envDisp = formatCertificateEnvironmentalConditions({
                          report,
                          instrument,
                          matchedRac: linkedModalRac,
                        });
                        return (
                          <tr key={instrument.id}>
                            <td className="py-2 px-3 font-semibold text-slate-900">{instrument.tag}</td>
                            <td className="py-2 px-3 font-mono">{report?.certNumber || instrument.certificateNumber}</td>
                            <td className="py-2 px-3 capitalize">{instrument.typeSpec || instrument.description}</td>
                            <td className="py-2 px-3 text-slate-700">
                              {envDisp.temperatureMain} / {envDisp.humidityMain}
                            </td>
                            <td className="py-2 px-3">
                              {isIssued ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-medium">
                                  <Lock className="w-3 h-3" />
                                  Emitido (Snapshot imutável)
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-medium">
                                  Não emitido
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* MODAL 6: HISTÓRICO DE REVISÕES */}
      {historyModalRac && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="text-base font-bold text-slate-900">
                Histórico de Revisões — {historyModalRac.racCode}
              </h2>
              <button
                type="button"
                onClick={() => setHistoryModalRac(null)}
                className="text-slate-400 hover:text-slate-600 text-xl font-bold px-2"
              >
                ×
              </button>
            </div>
            <div className="space-y-3 max-h-[60vh] overflow-y-auto">
              {(historyModalRac.revisionHistory || []).map((rev) => (
                <div key={rev.revision} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">Revisão {rev.revision}</span>
                    <span className="text-slate-500">
                      {new Date(rev.correctedAt).toLocaleString('pt-BR')} — {rev.correctedByName}
                    </span>
                  </div>
                  <div><strong>Motivo:</strong> {rev.reason}</div>
                  <div><strong>Evidência:</strong> {rev.evidence}</div>
                  {Array.isArray(rev.affectedUnissuedReportIds) && rev.affectedUnissuedReportIds.length > 0 && (
                    <div className="text-teal-800">
                      Fichas não emitidas atualizadas: {rev.affectedUnissuedReportIds.length}
                    </div>
                  )}
                  {Array.isArray(rev.affectedIssuedCertificateNumbers) && rev.affectedIssuedCertificateNumbers.length > 0 && (
                    <div className="text-amber-800">
                      Certificados já emitidos preservados (avaliar revisão formal se aplicável):{' '}
                      {rev.affectedIssuedCertificateNumbers.join(', ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 7: CORREÇÃO ADMINISTRATIVA DO RAC (ADMIN ONLY + REAUTENTICAÇÃO) */}
      {adminCorrRac && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleAdminCorrectionSubmit}
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-4 my-8"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Correção Administrativa / Revisão Técnica — {adminCorrRac.racCode}
                </h2>
                <p className="text-xs text-slate-500">
                  Operação auditada em servidor. Atualiza fichas ainda não emitidas e lista certificados já emitidos sem jamais sobrescrevê-los silenciosamente.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAdminCorrRac(null)}
                className="text-slate-400 hover:text-slate-600 text-xl font-bold px-2"
              >
                ×
              </button>
            </div>

            {modalError && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800">
                {modalError}
              </div>
            )}

            {corrResultBanner && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900 space-y-1">
                <div className="font-bold">
                  Correção registrada com sucesso — Revisão {corrResultBanner.revision}
                </div>
                <div>Fichas não emitidas sincronizadas: {corrResultBanner.unissuedCount}</div>
                {corrResultBanner.issuedCerts.length > 0 && (
                  <div className="text-amber-800 font-medium">
                    Certificados JÁ emitidos (preservados com snapshot original — avalie se requerem revisão documental):{' '}
                    {corrResultBanner.issuedCerts.join(', ')}
                  </div>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Hora Inicial</label>
                <input
                  type="time"
                  value={corrInitTime}
                  onChange={(e) => setCorrInitTime(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Temp Inicial (ºC)</label>
                <input
                  type="number"
                  step="0.1"
                  value={corrInitTemp}
                  onChange={(e) => setCorrInitTemp(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">UR Inicial (%)</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  value={corrInitHum}
                  onChange={(e) => setCorrInitHum(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Hora Final</label>
                <input
                  type="time"
                  value={corrFinalTime}
                  onChange={(e) => setCorrFinalTime(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Temp Final (ºC)</label>
                <input
                  type="number"
                  step="0.1"
                  value={corrFinalTemp}
                  onChange={(e) => setCorrFinalTemp(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">UR Final (%)</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  value={corrFinalHum}
                  onChange={(e) => setCorrFinalHum(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                />
              </div>
            </div>

            <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3 space-y-2">
              <label className="flex items-center gap-2 text-xs font-semibold text-indigo-900 cursor-pointer">
                <input
                  type="checkbox"
                  checked={corrApproveTechReview}
                  onChange={(e) => setCorrApproveTechReview(e.target.checked)}
                  className="rounded border-indigo-300 text-indigo-600"
                />
                Aprovar Revisão Técnica (liberar emissão de certificados após avaliação metrológica)
              </label>
              {corrApproveTechReview && (
                <input
                  type="text"
                  value={corrTechJustification}
                  onChange={(e) => setCorrTechJustification(e.target.value)}
                  placeholder="Parecer técnico da liberação (opcional — usa a justificativa abaixo se vazio)"
                  className="w-full rounded-lg border border-indigo-300 px-3 py-1.5 text-xs bg-white"
                />
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Justificativa da Correção *
                </label>
                <input
                  type="text"
                  required
                  minLength={5}
                  value={corrReason}
                  onChange={(e) => setCorrReason(e.target.value)}
                  placeholder="Ex.: Erro de digitação na leitura das 14:00"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Evidência Documental *
                </label>
                <input
                  type="text"
                  required
                  minLength={3}
                  value={corrEvidence}
                  onChange={(e) => setCorrEvidence(e.target.value)}
                  placeholder="Ex.: Foto do visor do termohigrômetro / folha de campo"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Confirme sua senha de Administrador *
              </label>
              <input
                type="password"
                required
                value={corrPassword}
                onChange={(e) => setCorrPassword(e.target.value)}
                placeholder="Digite sua senha atual para assinar a auditoria"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setAdminCorrRac(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-medium"
              >
                Fechar
              </button>
              <button
                type="submit"
                disabled={savingAction}
                className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 disabled:opacity-50"
              >
                {savingAction ? 'Aplicando...' : 'Aplicar Correção Auditada'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 8: GERENCIAR UNIDADES OPERACIONAIS POR CLIENTE */}
      {showUnitsModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-xl w-full p-6 space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Unidades Operacionais por Cliente
                </h2>
                <p className="text-xs text-slate-500">
                  Cada unidade pertence exclusivamente ao cliente selecionado (isolamento total entre clientes).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowUnitsModal(false)}
                className="text-slate-400 hover:text-slate-600 text-xl font-bold px-2"
              >
                ×
              </button>
            </div>

            {modalError && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-2.5 text-xs text-rose-800">
                {modalError}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Cliente</label>
              <select
                value={unitsModalClientId}
                onChange={(e) => setUnitsModalClientId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
              >
                {activeClients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <form onSubmit={handleAddUnitToClient} className="flex gap-2">
              <input
                type="text"
                value={newUnitCodeInput}
                onChange={(e) => setNewUnitCodeInput(e.target.value)}
                placeholder="Código/Nome da Unidade (ex.: PE-1, RLAM, U-04)"
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <button
                type="submit"
                disabled={savingAction}
                className="px-3.5 py-2 rounded-lg bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700"
              >
                Adicionar
              </button>
            </form>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl max-h-60 overflow-y-auto">
              {selectedClientManagedUnits.length === 0 ? (
                <div className="p-4 text-center text-xs text-slate-500">
                  Nenhuma unidade cadastrada para este cliente ainda.
                </div>
              ) : (
                selectedClientManagedUnits.map((u) => (
                  <div key={u.id} className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                    <div>
                      <span className="font-semibold text-slate-900">{u.name}</span>
                      <span className="text-[11px] text-slate-400 ml-2 font-mono">{u.id}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggleUnitActive(u)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium border ${
                        u.active === false
                          ? 'bg-slate-100 text-slate-500 border-slate-300'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}
                    >
                      {u.active === false ? 'Inativa' : 'Ativa'}
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 2. PAINEL DE CONSULTA SOMENTE-LEITURA DO RAC NA BANCADA DE CALIBRAÇÃO (CAMPO)
// ============================================================================

export interface FieldCalibrationRacBenchPanelProps {
  client?: Client | null;
  instrument: Instrument;
  serviceDate: string;
  operationalUnitId: string;
  operationalUnitName: string;
  onChangeUnit: (unitId: string, unitName: string) => void;
  periodStart: string;
  periodEnd: string;
  onChangePeriod: (start: string, end: string) => void;
  selectedRacId: string;
  onSelectRacId: (racId: string) => void;
  fieldEnvironmentalRecords: FieldEnvironmentalRecord[];
  fieldServiceRecords?: FieldServiceRecord[];
  environmentalConditionStatus: 'measured' | 'not_required' | 'pending_review';
  environmentalConditionJustification: string;
  onChangeDispensation: (dispensed: boolean, justification: string) => void;
  onOpenRacModule: (prefill: {
    clientId?: string;
    unitId?: string;
    unitName?: string;
    serviceDate?: string;
  }) => void;
}

export const FieldCalibrationRacBenchPanel: React.FC<FieldCalibrationRacBenchPanelProps> = ({
  client,
  instrument,
  serviceDate,
  operationalUnitId,
  operationalUnitName,
  onChangeUnit,
  periodStart,
  periodEnd,
  onChangePeriod,
  selectedRacId,
  onSelectRacId,
  fieldEnvironmentalRecords,
  fieldServiceRecords = [],
  environmentalConditionStatus,
  environmentalConditionJustification,
  onChangeDispensation,
  onOpenRacModule,
}) => {
  const [customUnitText, setCustomUnitText] = useState<string>('');
  const [showCustomInput, setShowCustomInput] = useState<boolean>(false);

  const clientUnits = useMemo(
    () =>
      resolveClientOperationalUnits(client, {
        fieldServiceRecords,
        existingRacs: fieldEnvironmentalRecords,
        existingInstruments: [instrument],
      }),
    [client, fieldServiceRecords, fieldEnvironmentalRecords, instrument],
  );

  const racMatch: FieldRacMatchResult = useMemo(
    () =>
      matchFieldEnvironmentalRecordForCalibration({
        instrument,
        fieldEnvironmentalRecords,
        client,
        fieldServiceRecords,
        explicitServiceDate: serviceDate,
        explicitUnitId: operationalUnitId,
        explicitUnitName: operationalUnitName,
        explicitPeriodStart: periodStart,
        explicitPeriodEnd: periodEnd,
        explicitRacId: selectedRacId,
        explicitCalibrationLocation: CALIBRATION_LOCATION_FIELD,
        ignoreInstrumentLastDateFallback: true,
      }),
    [
      instrument,
      fieldEnvironmentalRecords,
      client,
      fieldServiceRecords,
      serviceDate,
      operationalUnitId,
      operationalUnitName,
      periodStart,
      periodEnd,
      selectedRacId,
    ],
  );

  const isDispensed = environmentalConditionStatus === 'not_required';

  return (
    <div className="space-y-3 rounded-xl border border-teal-200 bg-teal-50/40 p-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Thermometer className="w-4 h-4 text-teal-700" />
          <span className="text-xs font-bold text-teal-900">
            Condições Ambientais em Campo — Vinculação Automática ao RAC
          </span>
        </div>
        <button
          type="button"
          onClick={() =>
            onOpenRacModule({
              clientId: client?.id || instrument.clientId,
              unitId: operationalUnitId,
              unitName: operationalUnitName,
              serviceDate: normalizeDateIsoOnly(serviceDate) || getCurrentBahiaDateIso(),
            })
          }
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-teal-800 bg-white border border-teal-300 rounded-lg px-2.5 py-1 hover:bg-teal-50"
        >
          <ExternalLink className="w-3 h-3" />
          Abrir Módulo RAC
        </button>
      </div>

      {/* Seleção de Unidade Operacional (isolada ao cliente do instrumento) e Janela */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-[11px] font-semibold text-slate-700 mb-1">
            Unidade Operacional ({client?.name || 'Cliente'}) *
          </label>
          <select
            value={showCustomInput ? '__custom__' : operationalUnitId}
            onChange={(e) => {
              const v = e.target.value;
              if (v === '__custom__') {
                setShowCustomInput(true);
                return;
              }
              setShowCustomInput(false);
              const found = clientUnits.find((u) => u.id === v);
              onChangeUnit(v, found?.name || v);
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs"
          >
            <option value="">Selecione a unidade do cliente...</option>
            {clientUnits.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
            <option value="__custom__">+ Informar outra unidade deste cliente...</option>
          </select>
          {showCustomInput && (
            <div className="flex gap-1.5 mt-1.5">
              <input
                type="text"
                value={customUnitText}
                onChange={(e) => setCustomUnitText(e.target.value)}
                placeholder="Nome da unidade"
                className="flex-1 rounded-lg border border-teal-400 px-2 py-1 text-xs bg-white"
              />
              <button
                type="button"
                onClick={() => {
                  const clean = customUnitText.trim();
                  if (clean) {
                    onChangeUnit(normalizeOperationalUnitId(clean), clean);
                    setShowCustomInput(false);
                  }
                }}
                className="px-2.5 py-1 rounded-lg bg-teal-600 text-white text-[11px] font-semibold"
              >
                OK
              </button>
            </div>
          )}
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-700 mb-1">
            Início da Execução
          </label>
          <input
            type="time"
            value={periodStart || RAC_DEFAULT_INITIAL_TIME}
            onChange={(e) => onChangePeriod(e.target.value, periodEnd || RAC_DEFAULT_FINAL_TIME)}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-700 mb-1">
            Fim da Execução
          </label>
          <input
            type="time"
            value={periodEnd || RAC_DEFAULT_FINAL_TIME}
            onChange={(e) => onChangePeriod(periodStart || RAC_DEFAULT_INITIAL_TIME, e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs"
          />
        </div>
      </div>

      {/* Status Automático do RAC (Somente Leitura na Ficha!) */}
      {!isDispensed && (
        <div
          className={`rounded-xl border p-3 text-xs space-y-2 ${
            racMatch.status === 'rac_completed' || racMatch.status === 'snapshot_preserved'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : racMatch.status === 'rac_open'
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : racMatch.status === 'historical_pre_rac'
                  ? 'bg-slate-50 border-slate-300 text-slate-700'
                  : 'bg-rose-50 border-rose-300 text-rose-900'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="font-semibold flex items-center gap-1.5">
              {racMatch.status === 'rac_completed' || racMatch.status === 'snapshot_preserved' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : racMatch.status === 'rac_open' ? (
                <Clock className="w-4 h-4 text-amber-600 shrink-0" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <span>
                {racMatch.status === 'rac_completed'
                  ? `RAC Vinculado: ${racMatch.rac?.racCode} (Rev. ${racMatch.rac?.revision || 1})`
                  : racMatch.status === 'rac_open'
                    ? `RAC Aberto: ${racMatch.rac?.racCode} (aguardando medição final 14:00)`
                    : racMatch.status === 'conflict_requires_selection'
                      ? 'Múltiplos RACs encontrados — selecione abaixo'
                      : racMatch.status === 'historical_pre_rac'
                        ? 'Data histórica anterior à vigência do RAC'
                        : 'RAC Pendente / Não Localizado'}
              </span>
            </div>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-white/80 border border-current/20">
              Somente leitura na ficha
            </span>
          </div>

          <p className="text-[11px] leading-relaxed">{racMatch.message}</p>

          {racMatch.snapshot && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              <div className="bg-white/90 rounded-lg px-2.5 py-1.5 border border-emerald-200">
                <div className="text-[10px] text-slate-500">Temperatura Média</div>
                <div className="font-bold text-emerald-900">
                  {formatNumPt(racMatch.snapshot.averageTemperatureC)} ºC
                </div>
              </div>
              <div className="bg-white/90 rounded-lg px-2.5 py-1.5 border border-emerald-200">
                <div className="text-[10px] text-slate-500">Umidade Média</div>
                <div className="font-bold text-emerald-900">
                  {formatNumPt(racMatch.snapshot.averageRelativeHumidityPct)}% UR
                </div>
              </div>
              <div className="bg-white/90 rounded-lg px-2.5 py-1.5 border border-emerald-200">
                <div className="text-[10px] text-slate-500">Extremos Observados</div>
                <div className="font-semibold text-slate-800 text-[11px]">
                  {formatNumPt(racMatch.snapshot.temperatureMinC)}–{formatNumPt(racMatch.snapshot.temperatureMaxC)} ºC
                </div>
              </div>
              <div className="bg-white/90 rounded-lg px-2.5 py-1.5 border border-emerald-200">
                <div className="text-[10px] text-slate-500">Termohigrômetro</div>
                <div className="font-semibold text-slate-800 text-[11px] truncate">
                  {racMatch.snapshot.thermoHygrometerTag}
                </div>
              </div>
            </div>
          )}

          {racMatch.status === 'conflict_requires_selection' &&
            Array.isArray(racMatch.candidates) &&
            racMatch.candidates.length > 0 && (
              <div className="space-y-1.5 pt-1">
                {racMatch.candidates.map((cand) => (
                  <label
                    key={cand.id}
                    className="flex items-center gap-2 bg-white rounded-lg p-2 border border-rose-200 cursor-pointer text-[11px]"
                  >
                    <input
                      type="radio"
                      name="rac_conflict_select"
                      checked={selectedRacId === cand.id}
                      onChange={() => onSelectRacId(cand.id)}
                    />
                    <span className="font-semibold">{cand.racCode}</span>
                    <span>
                      ({cand.periodStart}–{cand.periodEnd} | {cand.scope === 'complementary' ? 'Complementar' : 'Principal'} |{' '}
                      {cand.status === 'completed'
                        ? `Média ${formatNumPt(cand.averageTemperatureC)} ºC / ${formatNumPt(cand.averageRelativeHumidityPct)}% UR`
                        : 'Aberto'}
                      )
                    </span>
                  </label>
                ))}
              </div>
            )}

          {racMatch.status !== 'rac_completed' && racMatch.status !== 'historical_pre_rac' && (
            <div className="text-[11px] text-slate-700 bg-white/70 rounded-lg px-2.5 py-1.5 border border-slate-200/70">
              Você pode salvar as leituras metrológicas desta ficha normalmente. A emissão do certificado será liberada assim que o RAC correspondente estiver concluído e válido.
            </div>
          )}
        </div>
      )}

      {/* Exceção documentada (somente se procedimento dispensar explicitamente) */}
      <div className="pt-1 border-t border-teal-200/70">
        <label className="inline-flex items-center gap-2 text-[11px] text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            checked={isDispensed}
            onChange={(e) => onChangeDispensation(e.target.checked, environmentalConditionJustification)}
            className="rounded border-slate-300 text-teal-600"
          />
          Dispensa ambiental técnica documentada (somente quando o procedimento dispensar medição em campo)
        </label>
        {isDispensed && (
          <input
            type="text"
            value={environmentalConditionJustification}
            onChange={(e) => onChangeDispensation(true, e.target.value)}
            placeholder="Informe a justificativa técnica / referência do procedimento (mín. 10 caracteres)..."
            className="w-full mt-2 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs"
          />
        )}
      </div>
    </div>
  );
};
