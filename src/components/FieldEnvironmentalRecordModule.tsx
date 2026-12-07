import React, { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import {
  Thermometer,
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
  ExternalLink,
  Search,
  Filter,
  Wrench,
} from 'lucide-react';
import {
  Client,
  Instrument,
  CalibrationReport,
  ReferenceStandard,
  FieldEnvironmentalRecord,
  FieldRacMatchResult,
  RAC_DEFAULT_INITIAL_TIME,
  RAC_DEFAULT_FINAL_TIME,
  RAC_TIMEZONE_DEFAULT,
  getCurrentBahiaDateIso,
  normalizeOperationalUnitId,
  normalizeDateIsoOnly,
  resolveClientOperationalUnits,
  isThermoHygrometerStandard,
  evaluateFieldEnvironmentalRecordConditions,
  matchFieldEnvironmentalRecordForCalibration,
  computeFieldRacDemandIndicators,
  isFieldCalibrationModality,
  CALIBRATION_LOCATION_FIELD,
} from '../types';
import { FieldServiceRecord } from '../lib/firebase';
import {
  LinkedRacItem,
  RacPrefill,
  formatBrDate,
  formatNumPt,
  NewRacModal,
  CloseRacModal,
  CompMeasurementModal,
  CancelRacModal,
  LinkedInstrumentsModal,
  HistoryRacModal,
  AdminCorrectionRacModal,
  ClientUnitsModal,
} from './FieldEnvironmentalRecordModals';

// Referências estáveis para evitar invalidação de useMemo quando props opcionais não são fornecidas
const EMPTY_FIELD_SERVICE_RECORDS: FieldServiceRecord[] = [];
const EMPTY_LINKED_ITEMS: LinkedRacItem[] = [];
const RAC_PAGE_SIZE = 25;

// ============================================================================
// CARTÃO MEMOIZADO DE CADA RAC (EVITA RE-RENDER EM MASSA DA LISTA)
// ============================================================================

interface RacCardProps {
  rac: FieldEnvironmentalRecord;
  linkedCount: number;
  evalRes: ReturnType<typeof evaluateFieldEnvironmentalRecordConditions>;
  canEdit: boolean;
  isAdmin: boolean;
  onOpenClose: (rac: FieldEnvironmentalRecord) => void;
  onOpenComp: (rac: FieldEnvironmentalRecord) => void;
  onOpenCancel: (rac: FieldEnvironmentalRecord) => void;
  onOpenLinked: (rac: FieldEnvironmentalRecord) => void;
  onOpenAdminCorr: (rac: FieldEnvironmentalRecord) => void;
  onOpenHistory: (rac: FieldEnvironmentalRecord) => void;
}

const RacCard: React.FC<RacCardProps> = React.memo(
  ({
    rac,
    linkedCount,
    evalRes,
    canEdit,
    isAdmin,
    onOpenClose,
    onOpenComp,
    onOpenCancel,
    onOpenLinked,
    onOpenAdminCorr,
    onOpenHistory,
  }) => {
    const isOpen = rac.status === 'open';
    const isCancelled = rac.status === 'cancelled';
    const isReview = evalRes.status === 'requires_technical_review';

    return (
      <div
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
                  onClick={() => onOpenClose(rac)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Medição Final (14:00)
                </button>
                <button
                  type="button"
                  onClick={() => onOpenComp(rac)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-medium hover:bg-slate-50"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Medição Complementar
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCancel(rac)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-medium hover:bg-rose-100"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  Cancelar RAC
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => onOpenLinked(rac)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-medium hover:bg-slate-50"
            >
              <Link2 className="w-3.5 h-3.5" />
              Instrumentos ({linkedCount})
            </button>

            {isAdmin && rac.status === 'completed' && (
              <button
                type="button"
                onClick={() => onOpenAdminCorr(rac)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-indigo-300 bg-indigo-50 text-indigo-800 text-xs font-semibold hover:bg-indigo-100"
              >
                <Wrench className="w-3.5 h-3.5" />
                Correção Admin
              </button>
            )}

            {Array.isArray(rac.revisionHistory) && rac.revisionHistory.length > 0 && (
              <button
                type="button"
                onClick={() => onOpenHistory(rac)}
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
  },
);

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
  fieldServiceRecords = EMPTY_FIELD_SERVICE_RECORDS,
  currentUserName,
  currentUsername,
  isAdmin,
  canEdit,
  initialPrefill,
  onClearPrefill,
  onNotify,
}) => {
  const notify = useCallback(
    (msg: string, tone: 'success' | 'error' | 'info' = 'info') => {
      if (onNotify) onNotify(msg, tone);
    },
    [onNotify],
  );

  // Filtros
  const [filterClientId, setFilterClientId] = useState<string>(initialPrefill?.clientId || '');
  const [filterUnitId, setFilterUnitId] = useState<string>(initialPrefill?.unitId || '');
  const [filterDate, setFilterDate] = useState<string>(initialPrefill?.serviceDate || '');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterSearch, setFilterSearch] = useState<string>('');
  const deferredSearch = useDeferredValue(filterSearch);
  const [onlyPending, setOnlyPending] = useState<boolean>(false);
  const [visibleCount, setVisibleCount] = useState<number>(RAC_PAGE_SIZE);

  // Modais (cada modal mantém seu próprio estado local de formulário para digitação instantânea)
  const [newModalState, setNewModalState] = useState<{ open: boolean; prefill: RacPrefill | null }>({
    open: false,
    prefill: null,
  });
  const [closingRac, setClosingRac] = useState<FieldEnvironmentalRecord | null>(null);
  const [compMeasRac, setCompMeasRac] = useState<FieldEnvironmentalRecord | null>(null);
  const [cancellingRac, setCancellingRac] = useState<FieldEnvironmentalRecord | null>(null);
  const [linkedModalRac, setLinkedModalRac] = useState<FieldEnvironmentalRecord | null>(null);
  const [historyModalRac, setHistoryModalRac] = useState<FieldEnvironmentalRecord | null>(null);
  const [adminCorrRac, setAdminCorrRac] = useState<FieldEnvironmentalRecord | null>(null);
  const [unitsModalInitialClientId, setUnitsModalInitialClientId] = useState<string | null>(null);

  // Reinicia paginação quando os filtros mudam
  useEffect(() => {
    setVisibleCount(RAC_PAGE_SIZE);
  }, [filterClientId, filterUnitId, filterDate, filterStatus, deferredSearch, onlyPending]);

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

  // Índice O(P + R + I) de instrumentos vinculados por RAC — elimina O(R × I × P) a cada render/tecla
  const linkedItemsByRacId = useMemo(() => {
    const map = new Map<string, LinkedRacItem[]>();
    const activeRacIds = new Set<string>();
    const racIdsByKey = new Map<string, string[]>();

    for (const rac of fieldEnvironmentalRecords || []) {
      if (!rac || !rac.id) continue;
      activeRacIds.add(rac.id);
      const unitNorm = normalizeOperationalUnitId(rac.unitId || rac.unitName);
      const dateNorm = normalizeDateIsoOnly(rac.serviceDate);
      const key = `${rac.clientId}__${unitNorm}__${dateNorm}`;
      const list = racIdsByKey.get(key);
      if (list) list.push(rac.id);
      else racIdsByKey.set(key, [rac.id]);
    }

    if (activeRacIds.size === 0) return map;

    // 1 única passagem sobre reports para obter o laudo mais recente por instrumento
    const latestReportByInst = new Map<string, CalibrationReport>();
    const latestSortKeyByInst = new Map<string, string>();
    for (const r of reports || []) {
      if (!r || r.isDeleted || !r.instrumentId) continue;
      const sortKey = String(r.updatedAt || r.date || '');
      const prevKey = latestSortKeyByInst.get(r.instrumentId);
      if (prevKey === undefined || sortKey > prevKey) {
        latestSortKeyByInst.set(r.instrumentId, sortKey);
        latestReportByInst.set(r.instrumentId, r);
      }
    }

    // 1 única passagem sobre instruments de campo
    for (const inst of instruments || []) {
      if (!inst || inst.isDeleted) continue;
      const latestRep = latestReportByInst.get(inst.id) || null;
      if (!isFieldCalibrationModality(latestRep?.calibrationLocation || inst.calibrationLocation)) {
        continue;
      }

      const repClientId = latestRep?.clientId || inst.clientId;
      const repUnit = normalizeOperationalUnitId(
        latestRep?.operationalUnitId ||
          latestRep?.operationalUnitName ||
          inst.operationalUnitId ||
          inst.operationalUnitName,
      );
      const repDate = normalizeDateIsoOnly(latestRep?.date || inst.lastCalibrationDate);
      const keyMatches = racIdsByKey.get(`${repClientId}__${repUnit}__${repDate}`);

      const matchedRacIds = new Set<string>();
      if (latestRep?.fieldEnvironmentalRecordId && activeRacIds.has(latestRep.fieldEnvironmentalRecordId)) {
        matchedRacIds.add(latestRep.fieldEnvironmentalRecordId);
      }
      if (inst.fieldEnvironmentalRecordId && activeRacIds.has(inst.fieldEnvironmentalRecordId)) {
        matchedRacIds.add(inst.fieldEnvironmentalRecordId);
      }
      if (keyMatches) {
        for (const rid of keyMatches) matchedRacIds.add(rid);
      }

      if (matchedRacIds.size > 0) {
        const entry: LinkedRacItem = {
          instrument: inst,
          report: latestRep,
          isIssued: Boolean(latestRep?.certificateIssuedAt),
        };
        matchedRacIds.forEach((rid) => {
          const arr = map.get(rid);
          if (arr) arr.push(entry);
          else map.set(rid, [entry]);
        });
      }
    }

    return map;
  }, [instruments, reports, fieldEnvironmentalRecords]);

  // Pré-cálculo de avaliações e KPIs dos RACs (O(R) apenas quando fieldEnvironmentalRecords muda)
  const { evalByRacId, openRacCount, reviewRacCount } = useMemo(() => {
    const evalMap = new Map<string, ReturnType<typeof evaluateFieldEnvironmentalRecordConditions>>();
    let openCount = 0;
    let reviewCount = 0;
    for (const rac of fieldEnvironmentalRecords || []) {
      if (!rac || rac.isDeleted) continue;
      if (rac.status === 'open') openCount++;
      if (rac.environmentalEvaluationStatus === 'requires_technical_review') reviewCount++;
      evalMap.set(rac.id, evaluateFieldEnvironmentalRecordConditions(rac));
    }
    return { evalByRacId: evalMap, openRacCount: openCount, reviewRacCount: reviewCount };
  }, [fieldEnvironmentalRecords]);

  const filteredRecords = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();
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
      if (q) {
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
    deferredSearch,
  ]);

  const visibleRecords = useMemo(
    () => filteredRecords.slice(0, visibleCount),
    [filteredRecords, visibleCount],
  );

  // Handlers estáveis para cartões e modais
  const openNewRacModal = useCallback(
    (prefill?: RacPrefill) => {
      setNewModalState({
        open: true,
        prefill: {
          clientId: prefill?.clientId || filterClientId || '',
          unitId: prefill?.unitId || '',
          unitName: prefill?.unitName,
          serviceDate: prefill?.serviceDate || filterDate || getCurrentBahiaDateIso(),
        },
      });
    },
    [filterClientId, filterDate],
  );

  const handleCloseNewModal = useCallback(() => {
    setNewModalState({ open: false, prefill: null });
  }, []);

  const handleRacCreated = useCallback(
    (created: FieldEnvironmentalRecord) => {
      setNewModalState({ open: false, prefill: null });
      onClearPrefill?.();
      notify(
        `RAC ${created.racCode} aberto para ${created.clientName} — ${created.unitName} (${formatBrDate(created.serviceDate)}). Registre a medição final às 14:00 para liberar os certificados do período.`,
        'success',
      );
    },
    [notify, onClearPrefill],
  );

  const handleOpenCloseModal = useCallback((rac: FieldEnvironmentalRecord) => {
    setClosingRac(rac);
  }, []);

  const handleCloseRacCompleted = useCallback(
    (result: { record: FieldEnvironmentalRecord; syncedUnissuedReportIds: string[] }) => {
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
    },
    [notify],
  );

  const handleOpenCompModal = useCallback((rac: FieldEnvironmentalRecord) => {
    setCompMeasRac(rac);
  }, []);

  const handleCompSaved = useCallback(
    (racCode: string) => {
      setCompMeasRac(null);
      notify(`Medição complementar registrada no RAC ${racCode}.`, 'success');
    },
    [notify],
  );

  const handleOpenCancelModal = useCallback((rac: FieldEnvironmentalRecord) => {
    setCancellingRac(rac);
  }, []);

  const handleRacCancelled = useCallback(
    (racCode: string) => {
      setCancellingRac(null);
      notify(`RAC ${racCode} cancelado.`, 'info');
    },
    [notify],
  );

  const handleOpenLinkedModal = useCallback((rac: FieldEnvironmentalRecord) => {
    setLinkedModalRac(rac);
  }, []);

  const handleOpenAdminCorrModal = useCallback((rac: FieldEnvironmentalRecord) => {
    setAdminCorrRac(rac);
  }, []);

  const handleAdminCorrApplied = useCallback(
    (racCode: string, revision: number) => {
      notify(
        `Correção administrativa aplicada ao RAC ${racCode} (Revisão ${revision}).`,
        'success',
      );
    },
    [notify],
  );

  const handleOpenHistoryModal = useCallback((rac: FieldEnvironmentalRecord) => {
    setHistoryModalRac(rac);
  }, []);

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
                onClick={() => setUnitsModalInitialClientId(filterClientId || activeClients[0]?.id || '')}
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
              {openRacCount}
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
              {reviewRacCount}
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
          <>
            {visibleRecords.map((rac) => (
              <RacCard
                key={rac.id}
                rac={rac}
                linkedCount={(linkedItemsByRacId.get(rac.id) || EMPTY_LINKED_ITEMS).length}
                evalRes={
                  evalByRacId.get(rac.id) || evaluateFieldEnvironmentalRecordConditions(rac)
                }
                canEdit={canEdit}
                isAdmin={isAdmin}
                onOpenClose={handleOpenCloseModal}
                onOpenComp={handleOpenCompModal}
                onOpenCancel={handleOpenCancelModal}
                onOpenLinked={handleOpenLinkedModal}
                onOpenAdminCorr={handleOpenAdminCorrModal}
                onOpenHistory={handleOpenHistoryModal}
              />
            ))}
            {filteredRecords.length > visibleCount && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + RAC_PAGE_SIZE)}
                  className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-sm"
                >
                  Carregar mais RACs ({visibleRecords.length} de {filteredRecords.length})
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* MODAIS ISOLADOS COM ESTADO LOCAL (ZERO RE-RENDER DO MÓDULO AO DIGITAR) */}
      {newModalState.open && (
        <NewRacModal
          activeClients={activeClients}
          thermoHygrometers={thermoHygrometers}
          fieldEnvironmentalRecords={fieldEnvironmentalRecords}
          fieldServiceRecords={fieldServiceRecords}
          instruments={instruments}
          currentUserName={currentUserName}
          prefill={newModalState.prefill}
          onClose={handleCloseNewModal}
          onCreated={handleRacCreated}
        />
      )}

      {closingRac && (
        <CloseRacModal
          rac={closingRac}
          currentUserName={currentUserName}
          reports={reports}
          instruments={instruments}
          onClose={() => setClosingRac(null)}
          onCompleted={handleCloseRacCompleted}
        />
      )}

      {compMeasRac && (
        <CompMeasurementModal
          rac={compMeasRac}
          currentUserName={currentUserName}
          onClose={() => setCompMeasRac(null)}
          onSaved={handleCompSaved}
        />
      )}

      {cancellingRac && (
        <CancelRacModal
          rac={cancellingRac}
          currentUserName={currentUserName}
          onClose={() => setCancellingRac(null)}
          onCancelled={handleRacCancelled}
        />
      )}

      {linkedModalRac && (
        <LinkedInstrumentsModal
          rac={linkedModalRac}
          items={linkedItemsByRacId.get(linkedModalRac.id) || EMPTY_LINKED_ITEMS}
          onClose={() => setLinkedModalRac(null)}
        />
      )}

      {historyModalRac && (
        <HistoryRacModal
          rac={historyModalRac}
          onClose={() => setHistoryModalRac(null)}
        />
      )}

      {adminCorrRac && (
        <AdminCorrectionRacModal
          rac={adminCorrRac}
          currentUsername={currentUsername}
          onClose={() => setAdminCorrRac(null)}
          onApplied={handleAdminCorrApplied}
        />
      )}

      {unitsModalInitialClientId !== null && (
        <ClientUnitsModal
          activeClients={activeClients}
          initialClientId={unitsModalInitialClientId}
          fieldServiceRecords={fieldServiceRecords}
          fieldEnvironmentalRecords={fieldEnvironmentalRecords}
          instruments={instruments}
          onClose={() => setUnitsModalInitialClientId(null)}
          onNotify={notify}
        />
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

export const FieldCalibrationRacBenchPanel: React.FC<FieldCalibrationRacBenchPanelProps> = React.memo(
  ({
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
    fieldServiceRecords = EMPTY_FIELD_SERVICE_RECORDS,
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
  },
);
