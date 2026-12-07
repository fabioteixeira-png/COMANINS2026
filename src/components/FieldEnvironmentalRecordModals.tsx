import React, { useMemo, useState } from 'react';
import { Lock } from 'lucide-react';
import {
  Client,
  ClientOperationalUnit,
  Instrument,
  CalibrationReport,
  ReferenceStandard,
  FieldEnvironmentalRecord,
  FieldEnvironmentalChecks,
  FieldEnvironmentalRecordScope,
  EMPTY_FIELD_ENVIRONMENTAL_CHECKS,
  RAC_DEFAULT_INITIAL_TIME,
  RAC_DEFAULT_FINAL_TIME,
  RAC_TIMEZONE_DEFAULT,
  getCurrentBahiaDateIso,
  getCurrentBahiaTimeHHMM,
  normalizeOperationalUnitId,
  normalizeDateIsoOnly,
  resolveClientOperationalUnits,
  validateThermoHygrometerForRac,
  computeFieldEnvironmentalAverages,
  formatCertificateEnvironmentalConditions,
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

export interface LinkedRacItem {
  instrument: Instrument;
  report: CalibrationReport | null;
  isIssued: boolean;
}

export interface RacPrefill {
  clientId?: string;
  unitId?: string;
  unitName?: string;
  serviceDate?: string;
}

export const formatBrDate = (iso?: string | null): string => {
  const clean = normalizeDateIsoOnly(iso);
  if (!clean) return '—';
  const [y, m, d] = clean.split('-');
  return `${d}/${m}/${y}`;
};

export const formatNumPt = (val?: number | null, decimals = 1): string => {
  if (val === undefined || val === null || !Number.isFinite(Number(val))) return '—';
  const n = Number(val);
  return Number.isInteger(n) ? String(n) : n.toFixed(decimals).replace('.', ',');
};

// ============================================================================
// MODAL 1: NOVO RAC (MEDIÇÃO INICIAL 08:00)
// ============================================================================

interface NewRacModalProps {
  activeClients: Client[];
  thermoHygrometers: ReferenceStandard[];
  fieldEnvironmentalRecords: FieldEnvironmentalRecord[];
  fieldServiceRecords: FieldServiceRecord[];
  instruments: Instrument[];
  currentUserName: string;
  prefill?: RacPrefill | null;
  onClose: () => void;
  onCreated: (created: FieldEnvironmentalRecord) => void;
}

export const NewRacModal: React.FC<NewRacModalProps> = React.memo(
  ({
    activeClients,
    thermoHygrometers,
    fieldEnvironmentalRecords,
    fieldServiceRecords,
    instruments,
    currentUserName,
    prefill,
    onClose,
    onCreated,
  }) => {
    const initialDate = prefill?.serviceDate || getCurrentBahiaDateIso();

    const [newClientId, setNewClientId] = useState<string>(prefill?.clientId || '');
    const [newUnitId, setNewUnitId] = useState<string>(prefill?.unitId || '');
    const [newCustomUnitName, setNewCustomUnitName] = useState<string>('');
    const [newServiceDate, setNewServiceDate] = useState<string>(initialDate);
    const [newScope, setNewScope] = useState<FieldEnvironmentalRecordScope>('primary');
    const [newPeriodStart, setNewPeriodStart] = useState<string>(RAC_DEFAULT_INITIAL_TIME);
    const [newPeriodEnd, setNewPeriodEnd] = useState<string>(RAC_DEFAULT_FINAL_TIME);
    const [newThermoId, setNewThermoId] = useState<string>(() => {
      const defaultValidTh = thermoHygrometers.find(
        (th) => validateThermoHygrometerForRac(th, initialDate).valid,
      );
      return defaultValidTh?.id || thermoHygrometers[0]?.id || '';
    });
    const [newInitTime, setNewInitTime] = useState<string>(RAC_DEFAULT_INITIAL_TIME);
    const [newInitTemp, setNewInitTemp] = useState<string>('');
    const [newInitHum, setNewInitHum] = useState<string>('');
    const [newLocationNote, setNewLocationNote] = useState<string>('');
    const [newObservations, setNewObservations] = useState<string>('');
    const [savingAction, setSavingAction] = useState<boolean>(false);
    const [modalError, setModalError] = useState<string>('');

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

    const thermoOptions = useMemo(
      () =>
        thermoHygrometers.map((th) => ({
          standard: th,
          validation: validateThermoHygrometerForRac(th, newServiceDate),
        })),
      [thermoHygrometers, newServiceDate],
    );

    const selectedThermoValidation = useMemo(() => {
      const found = thermoOptions.find((item) => item.standard.id === newThermoId);
      return found ? found.validation : null;
    }, [thermoOptions, newThermoId]);

    const handleSubmit = async (e: React.FormEvent) => {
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
        onCreated(created);
      } catch (err: any) {
        setModalError(err?.message || 'Erro ao criar Registro Ambiental de Campo.');
      } finally {
        setSavingAction(false);
      }
    };

    return (
      <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
        <form
          onSubmit={handleSubmit}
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
              onClick={onClose}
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
                {thermoOptions.map(({ standard: th, validation: val }) => (
                  <option key={th.id} value={th.id}>
                    {th.identification || th.id} — Cert. {th.certificateNumber} (Val.{' '}
                    {formatBrDate(th.expirationDate)}){!val.valid ? ' [INVÁLIDO/VENCIDO]' : ''}
                  </option>
                ))}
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
              onClick={onClose}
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
    );
  },
);

// ============================================================================
// MODAL 2: FECHAMENTO DO RAC (MEDIÇÃO FINAL 14:00 + 5 CHECKS DESMARCADOS)
// ============================================================================

interface CloseRacModalProps {
  rac: FieldEnvironmentalRecord;
  currentUserName: string;
  reports: CalibrationReport[];
  instruments: Instrument[];
  onClose: () => void;
  onCompleted: (result: {
    record: FieldEnvironmentalRecord;
    syncedUnissuedReportIds: string[];
  }) => void;
}

export const CloseRacModal: React.FC<CloseRacModalProps> = React.memo(
  ({ rac, currentUserName, reports, instruments, onClose, onCompleted }) => {
    const [finalTime, setFinalTime] = useState<string>(rac.periodEnd || RAC_DEFAULT_FINAL_TIME);
    const [finalTemp, setFinalTemp] = useState<string>('');
    const [finalHum, setFinalHum] = useState<string>('');
    const [finalLocationNote] = useState<string>('');
    const [finalObs, setFinalObs] = useState<string>(rac.observations || '');
    // REGRA OBRIGATÓRIA: os 5 checks de representatividade nascem SEMPRE desmarcados!
    const [finalChecks, setFinalChecks] = useState<FieldEnvironmentalChecks>(() => ({
      ...EMPTY_FIELD_ENVIRONMENTAL_CHECKS,
    }));
    const [savingAction, setSavingAction] = useState<boolean>(false);
    const [modalError, setModalError] = useState<string>('');

    const closingPreview = useMemo(() => {
      const t = parseOptionalFiniteNumber(finalTemp);
      const h = parseOptionalFiniteNumber(finalHum);
      if (t === undefined || h === undefined || h < 0 || h > 100) return null;
      return computeFieldEnvironmentalAverages(
        rac.initialMeasurement,
        {
          time: finalTime || RAC_DEFAULT_FINAL_TIME,
          recordedAt: new Date().toISOString(),
          temperatureC: t,
          relativeHumidityPct: h,
        },
        rac.additionalMeasurements,
      );
    }, [rac, finalTemp, finalHum, finalTime]);

    const allChecksMarked =
      finalChecks.sameOperationalUnit &&
      finalChecks.noSuddenWeatherShift &&
      finalChecks.noDirectHeatOrSunExposure &&
      finalChecks.noCondensationOrRain &&
      finalChecks.representativeForAllCalibrationsInPeriod;

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setModalError('');
      setSavingAction(true);
      try {
        const result = await completeFieldEnvironmentalRecordDoc(rac, {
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
        onCompleted(result);
      } catch (err: any) {
        setModalError(err?.message || 'Erro ao concluir RAC.');
      } finally {
        setSavingAction(false);
      }
    };

    return (
      <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-4 my-8"
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Concluir RAC {rac.racCode} — Medição Final (14:00)
              </h2>
              <p className="text-xs text-slate-500">
                {rac.clientName} — {rac.unitName} ({formatBrDate(rac.serviceDate)}) | Inicial (
                {rac.initialMeasurement.time}): {formatNumPt(rac.initialMeasurement.temperatureC)} ºC /{' '}
                {formatNumPt(rac.initialMeasurement.relativeHumidityPct)}% UR
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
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
              onClick={onClose}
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
    );
  },
);

// ============================================================================
// MODAL 3: MEDIÇÃO COMPLEMENTAR
// ============================================================================

interface CompMeasurementModalProps {
  rac: FieldEnvironmentalRecord;
  currentUserName: string;
  onClose: () => void;
  onSaved: (racCode: string) => void;
}

export const CompMeasurementModal: React.FC<CompMeasurementModalProps> = React.memo(
  ({ rac, currentUserName, onClose, onSaved }) => {
    const [compTime, setCompTime] = useState<string>(() => getCurrentBahiaTimeHHMM());
    const [compTemp, setCompTemp] = useState<string>('');
    const [compHum, setCompHum] = useState<string>('');
    const [compNote, setCompNote] = useState<string>('');
    const [savingAction, setSavingAction] = useState<boolean>(false);
    const [modalError, setModalError] = useState<string>('');

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setModalError('');
      setSavingAction(true);
      try {
        await addComplementaryRacMeasurementDoc(rac, {
          time: compTime,
          temperatureC: compTemp,
          relativeHumidityPct: compHum,
          locationNote: compNote,
          actorName: currentUserName,
        });
        onSaved(rac.racCode);
      } catch (err: any) {
        setModalError(err?.message || 'Erro ao registrar medição complementar.');
      } finally {
        setSavingAction(false);
      }
    };

    return (
      <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4"
        >
          <h2 className="text-base font-bold text-slate-900">
            Medição Complementar — {rac.racCode}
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
              onClick={onClose}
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
    );
  },
);

// ============================================================================
// MODAL 4: CANCELAR RAC ABERTO
// ============================================================================

interface CancelRacModalProps {
  rac: FieldEnvironmentalRecord;
  currentUserName: string;
  onClose: () => void;
  onCancelled: (racCode: string) => void;
}

export const CancelRacModal: React.FC<CancelRacModalProps> = React.memo(
  ({ rac, currentUserName, onClose, onCancelled }) => {
    const [cancelReason, setCancelReason] = useState<string>('');
    const [savingAction, setSavingAction] = useState<boolean>(false);
    const [modalError, setModalError] = useState<string>('');

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setModalError('');
      setSavingAction(true);
      try {
        await cancelFieldEnvironmentalRecordDoc(rac, cancelReason, currentUserName);
        onCancelled(rac.racCode);
      } catch (err: any) {
        setModalError(err?.message || 'Erro ao cancelar RAC.');
      } finally {
        setSavingAction(false);
      }
    };

    return (
      <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4"
        >
          <h2 className="text-base font-bold text-slate-900">
            Cancelar RAC {rac.racCode}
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
              onClick={onClose}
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
    );
  },
);

// ============================================================================
// MODAL 5: INSTRUMENTOS E CERTIFICADOS VINCULADOS AUTOMATICAMENTE
// ============================================================================

interface LinkedInstrumentsModalProps {
  rac: FieldEnvironmentalRecord;
  items: LinkedRacItem[];
  onClose: () => void;
}

export const LinkedInstrumentsModal: React.FC<LinkedInstrumentsModalProps> = React.memo(
  ({ rac, items, onClose }) => {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-3xl w-full p-6 space-y-4 my-8">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Instrumentos Vinculados Automaticamente — {rac.racCode}
              </h2>
              <p className="text-xs text-slate-500">
                {rac.clientName} — {rac.unitName} ({formatBrDate(rac.serviceDate)})
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 text-xl font-bold px-2"
            >
              ×
            </button>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-500">
              Nenhum instrumento de calibração em campo encontrado para esta unidade e data até o momento.
            </div>
          ) : (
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
                      matchedRac: rac,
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
          )}
        </div>
      </div>
    );
  },
);

// ============================================================================
// MODAL 6: HISTÓRICO DE REVISÕES
// ============================================================================

interface HistoryRacModalProps {
  rac: FieldEnvironmentalRecord;
  onClose: () => void;
}

export const HistoryRacModal: React.FC<HistoryRacModalProps> = React.memo(({ rac, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-4 my-8">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="text-base font-bold text-slate-900">
            Histórico de Revisões — {rac.racCode}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-xl font-bold px-2"
          >
            ×
          </button>
        </div>
        <div className="space-y-3 max-h-[60vh] overflow-y-auto">
          {(rac.revisionHistory || []).map((rev) => (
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
  );
});

// ============================================================================
// MODAL 7: CORREÇÃO ADMINISTRATIVA DO RAC (ADMIN ONLY + REAUTENTICAÇÃO)
// ============================================================================

interface AdminCorrectionRacModalProps {
  rac: FieldEnvironmentalRecord;
  currentUsername: string;
  onClose: () => void;
  onApplied: (racCode: string, revision: number) => void;
}

export const AdminCorrectionRacModal: React.FC<AdminCorrectionRacModalProps> = React.memo(
  ({ rac, currentUsername, onClose, onApplied }) => {
    const [corrPassword, setCorrPassword] = useState<string>('');
    const [corrReason, setCorrReason] = useState<string>('');
    const [corrEvidence, setCorrEvidence] = useState<string>('');
    const [corrInitTime, setCorrInitTime] = useState<string>(
      rac.initialMeasurement?.time || RAC_DEFAULT_INITIAL_TIME,
    );
    const [corrInitTemp, setCorrInitTemp] = useState<string>(
      String(rac.initialMeasurement?.temperatureC ?? ''),
    );
    const [corrInitHum, setCorrInitHum] = useState<string>(
      String(rac.initialMeasurement?.relativeHumidityPct ?? ''),
    );
    const [corrFinalTime, setCorrFinalTime] = useState<string>(
      rac.finalMeasurement?.time || RAC_DEFAULT_FINAL_TIME,
    );
    const [corrFinalTemp, setCorrFinalTemp] = useState<string>(
      rac.finalMeasurement?.temperatureC !== undefined
        ? String(rac.finalMeasurement.temperatureC)
        : '',
    );
    const [corrFinalHum, setCorrFinalHum] = useState<string>(
      rac.finalMeasurement?.relativeHumidityPct !== undefined
        ? String(rac.finalMeasurement.relativeHumidityPct)
        : '',
    );
    const [corrThermoId] = useState<string>(rac.thermoHygrometerId || '');
    const [corrChecks] = useState<FieldEnvironmentalChecks>(() => ({
      ...EMPTY_FIELD_ENVIRONMENTAL_CHECKS,
      ...(rac.checks || {}),
    }));
    const [corrApproveTechReview, setCorrApproveTechReview] = useState<boolean>(
      rac.environmentalEvaluationStatus === 'requires_technical_review',
    );
    const [corrTechJustification, setCorrTechJustification] = useState<string>(
      rac.technicalReviewJustification || '',
    );
    const [corrResultBanner, setCorrResultBanner] = useState<{
      revision: number;
      unissuedCount: number;
      issuedCerts: string[];
    } | null>(null);
    const [savingAction, setSavingAction] = useState<boolean>(false);
    const [modalError, setModalError] = useState<string>('');

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setModalError('');
      setSavingAction(true);
      try {
        const res = await submitFieldEnvironmentalRecordAdminCorrection({
          recordId: rac.id,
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
        onApplied(rac.racCode, res.revision);
      } catch (err: any) {
        setModalError(err?.message || 'Erro ao aplicar correção administrativa.');
      } finally {
        setSavingAction(false);
      }
    };

    return (
      <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-4 my-8"
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Correção Administrativa / Revisão Técnica — {rac.racCode}
              </h2>
              <p className="text-xs text-slate-500">
                Operação auditada em servidor. Atualiza fichas ainda não emitidas e lista certificados já emitidos sem jamais sobrescrevê-los silenciosamente.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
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
              onClick={onClose}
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
    );
  },
);

// ============================================================================
// MODAL 8: GERENCIAR UNIDADES OPERACIONAIS POR CLIENTE
// ============================================================================

interface ClientUnitsModalProps {
  activeClients: Client[];
  initialClientId: string;
  fieldServiceRecords: FieldServiceRecord[];
  fieldEnvironmentalRecords: FieldEnvironmentalRecord[];
  instruments: Instrument[];
  onClose: () => void;
  onNotify: (message: string, tone?: 'success' | 'error' | 'info') => void;
}

export const ClientUnitsModal: React.FC<ClientUnitsModalProps> = React.memo(
  ({
    activeClients,
    initialClientId,
    fieldServiceRecords,
    fieldEnvironmentalRecords,
    instruments,
    onClose,
    onNotify,
  }) => {
    const [unitsModalClientId, setUnitsModalClientId] = useState<string>(initialClientId);
    const [newUnitCodeInput, setNewUnitCodeInput] = useState<string>('');
    const [savingAction, setSavingAction] = useState<boolean>(false);
    const [modalError, setModalError] = useState<string>('');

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
      const name = code;
      const uid = normalizeOperationalUnitId(code);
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
        baseList.push({ id: uid, code, name, active: true });
        await updateClientOperationalUnitsDoc(selectedUnitsClient.id, baseList);
        setNewUnitCodeInput('');
        onNotify(`Unidade "${name}" adicionada ao cliente ${selectedUnitsClient.name}.`, 'success');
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

    return (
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
              onClick={onClose}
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
    );
  },
);
