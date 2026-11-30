export type InstrumentCategory = 'pressure' | 'temperature';

export type InstrumentType = 'manometro' | 'termometro' | 'transmissor' | 'pressostato' | 'termostato' | 'manovacuometro' | 'psv' | 'pcv';

export type CalibrationStatus = 'Aguardando Triagem' | 'Aguardando Calibração' | 'Em Calibração' | 'Calibrado' | 'Aguardando Emissão de Certificado' | 'Entregue' | 'Não Conforme' | 'Disponível para Retirada' | 'Disponível na Prateleira' | 'RNC';

export interface Client {
  passwordChangeRequired?: boolean;
  id: string;
  name: string;
  cnpj: string;
  email: string;
  phone: string;
  city: string;
  password?: string; // tolerated only to sanitize legacy client documents
  isFieldService?: boolean;
}

export interface InstrumentRegistrationSnapshot {
  capturedAt: string;
  schemaVersion: 1;
  data: Record<string, unknown>;
}

export interface Instrument {
  id: string;
  tag: string; // Client TAG (can be repeated)
  certificateNumber: string; // Sequential Unique Certificate Number (was COMA)
  coma: string; // Legacy / secondary internal ID
  description: string;
  brand: string;
  model: string;
  serialNumber: string;
  category: InstrumentCategory;
  typeSpec?: InstrumentType;
  metrologicalNorm?: string;
  sensorType?: string;
  outputSignal?: string;
  setPoint?: number;
  contactType?: string;
  thermalMedium?: string;
  hasteLength?: string;
  valveService?: string;
  valveTestMedium?: string;
  valveSeatType?: string;
  acceptanceCriterion?: string;
  maxBlowdownPercent?: number;
  regulatorMode?: string;
  regulatorActuation?: string;
  rangeMin: number;
  rangeMax: number;
  unit: string;
  unitNegative?: string;
  rangeMin2?: number;
  rangeMax2?: number;
  unit2?: string;
  accuracyClass?: string;
  subdivision?: number;
  escala?: string;
  escala2?: string;
  unidade2?: string;
  material?: string;
  conexao?: string;
  diametro?: string;
  condicao?: string;
  observacoes?: string;
  dataEntrada?: string;
  mpe?: number;
  lastCalibrationDate?: string;
  nextCalibrationDate?: string;
  status: CalibrationStatus;
  clientId: string;
  numeroDaEntrada?: string;
  condicaoDeEntrada?: string[];
  materialDeRetorno?: string;
  dataDeRetorno?: string;
  photoRegistration?: string;
  photoRegistrationPath?: string;
  photoCalibrated?: string;
  photoCalibratedPath?: string;
  createdAt?: string;
  updatedAt?: string;
  isDeleted?: boolean;
  deletedAt?: string;
  deletedBy?: string;
  deletedByUid?: string;
  hasRnc?: boolean;
  rncNumber?: string;
  rncDate?: string;
  rncReason?: string;
  rncAiAnalysis?: string;
  rncTechnician?: string;
  temperature?: number;
  humidity?: number;
  manualCalibrationDateAllowed?: boolean;
  reissueSuggestedCalibrationDate?: string;
  calibrationStartedAt?: string;
  calibrationTechnicianName?: string;
  calibrationPreviousStatus?: CalibrationStatus;
  adminCalibrationReplacementPending?: boolean;
  adminCalibrationReplacementOriginalStatus?: CalibrationStatus;
  adminCalibrationReplacementReason?: string;
  adminCalibrationReplacementRequestedAt?: string;
  adminCalibrationReplacementRequestedByUid?: string;
  adminCalibrationReplacementRequestedByName?: string;
  adminCalibrationReplacementReportIds?: string[];
  calibrationLabelPrinted?: boolean;
  calibrationLabelPrintedAt?: string;
  calibrationLabelPrintedBy?: string;
  calibrationLabelPrintedByUid?: string;
  calibrationLabelPrintCount?: number;
  registrationSnapshot?: InstrumentRegistrationSnapshot;
  photoCalibratedAiValidation?: CalibrationPhotoValidation;
  calibrationRangeMin?: number;
  calibrationRangeMax?: number;
  calibrationRange?: string;
  isCustomCalibrationRange?: boolean;
  hasCustomCalibrationRange?: boolean;
  calibrationLocation?: string;
  calibrationProcedure?: string;
}

export interface RncReport {
  id: string;
  clientId?: string;
  rncNumber: string;
  instrumentId: string;
  instrumentTag: string;
  instrumentDescription: string;
  coma?: string;
  clientName?: string;
  technicianName: string;
  date: string;
  reason: string;
  aiAnalysis?: string;
  status: 'Não Conforme' | 'Em Análise' | 'Concluído';
  calibrationReportId?: string;
  certNumber?: string;
  pointsRecorded?: any[];
  isDeleted?: boolean;
  deletedAt?: string;
  deletedBy?: string;
  deletedByUid?: string;
  updatedAt?: string;
}

export interface CalibrationPoint {
  id: string;
  nominalValue: number;
  nominal?: number;
  refAsc1?: string | number;
  refDesc1?: string | number;
  refAsc2?: string | number;
  refDesc2?: string | number;
  refAsc3?: string | number;
  refDesc3?: string | number;
  standardValue?: number; // legacy
  instrumentValue?: number; // legacy
  error?: number; // legacy
  standardAscending?: number;
  instrumentAscending?: number;
  errorAscending?: number;
  standardDescending?: number;
  instrumentDescending?: number;
  errorDescending?: number;
  hysteresis?: number;
  mpe: number;
  pass: boolean;
}

export interface SwitchCalibrationPoint {
  repeat: number;
  pSetAsc: string | number;
  pResetDesc: string | number;
  deadband: number;
  errSet: number;
  pass: boolean;
}

export interface TransmitterCalibrationPoint {
  percent: number;
  nominalPv: number;
  expectedMa: number;
  measuredMaAsc: string | number;
  measuredMaDesc: string | number;
  errMa: number;
  errPercentSpan: number;
  pass: boolean;
}

export interface SafetyValveCalibrationPoint {
  repeat: number;
  openingPressure: string | number;
  reseatingPressure: string | number;
  setError?: number;
  setErrorPercent?: number;
  blowdown?: number;
  blowdownPercent?: number;
  pass?: boolean;
}

export interface PressureRegulatorCalibrationPoint {
  repeat: number;
  measuredFromBelow: string | number;
  measuredFromAbove: string | number;
  average?: number;
  error?: number;
  errorPercent?: number;
  hysteresis?: number;
  pass?: boolean;
}

export interface ReferenceStandard {
  id: string;
  certificateNumber: string;
  instrumentType: string;
  expirationDate: string;
  rbcLab: string;
  identification?: string;
  range?: string;
  expandedUncertainty?: number;
  uncertaintyUnit?: 'unidade' | '%' | string;
  kFactor?: number;
  resolution?: number;
  drift?: number;
  isDeleted?: boolean;
  deletedAt?: string;
  deletedBy?: string;
  deletedByUid?: string;
  updatedAt?: string;
}

/**
 * Tabela t-Student oficial (GUM ISO/IEC Guide 98-3 / NIT-DICLA-021) para
 * probabilidade de abrangência p = 95,45% em função dos graus de liberdade efetivos (veff).
 */
export function getStudentTKFactor9545(veff: number): number {
  if (!Number.isFinite(veff) || veff > 100) return 2.0;
  const v = Math.max(1, Math.floor(veff));
  const table: Record<number, number> = {
    1: 13.97,
    2: 4.53,
    3: 3.31,
    4: 2.87,
    5: 2.65,
    6: 2.52,
    7: 2.43,
    8: 2.37,
    9: 2.32,
    10: 2.28,
    11: 2.25,
    12: 2.23,
    13: 2.21,
    14: 2.20,
    15: 2.18,
    16: 2.17,
    17: 2.16,
    18: 2.15,
    19: 2.14,
    20: 2.13,
    25: 2.11,
    30: 2.09,
    35: 2.07,
    40: 2.06,
    45: 2.06,
    50: 2.05,
    60: 2.04,
    80: 2.03,
    100: 2.02,
  };
  if (table[v] !== undefined) return table[v];
  const keys = Object.keys(table)
    .map(Number)
    .sort((a, b) => a - b);
  for (let i = 0; i < keys.length - 1; i++) {
    const kLow = keys[i];
    const kHigh = keys[i + 1];
    if (v > kLow && v < kHigh) {
      const ratio = (v - kLow) / (kHigh - kLow);
      return Number((table[kLow] + ratio * (table[kHigh] - table[kLow])).toFixed(2));
    }
  }
  return 2.0;
}

export interface GumPointUncertaintyInput {
  uA: number;
  count: number;
  subdivision: number;
  localHysteresis: number;
  span: number;
  mpePercent: number;
  standards?: ReferenceStandard[];
}

export interface GumPointUncertaintyResult {
  uA: number;
  uB_res: number;
  uB_hist: number;
  uB_std: number;
  uc: number;
  veff: number;
  kFactor: number;
  expandedUncertainty: number;
  usedRegisteredStandardUncertainty: boolean;
}

/**
 * Calcula a Incerteza Combinada (uc), os Graus de Liberdade Efetivos (veff via Welch-Satterthwaite),
 * o Fator de Abrangência (k para 95,45%) e a Incerteza Expandida (U) de um ponto de calibração.
 *
 * - Quando o(s) padrão(ões) vinculado(s) possuem `expandedUncertainty` cadastrado, utiliza
 *   uB_cert_pad = U_pad / k_pad, além de resolução do padrão (d_pad / (2*sqrt(3))) e deriva (D_pad / sqrt(3)) se informados.
 * - Caso o padrão ainda não possua `expandedUncertainty` cadastrado (retrocompatibilidade com registros antigos),
 *   mantém a estimativa 4:1 sobre o MPE com k_pad = 2,00.
 */
export function calculateGumPointUncertainty(
  input: GumPointUncertaintyInput,
): GumPointUncertaintyResult {
  const { uA, count, subdivision, localHysteresis, span, mpePercent, standards } = input;
  const safeSpan = span > 0 ? span : 1;
  const uB_res = subdivision > 0 ? subdivision / 2 / Math.sqrt(3) : 0;
  const uB_hist = localHysteresis > 0 ? localHysteresis / (2 * Math.sqrt(3)) : 0;

  const validStds = (standards || []).filter(
    (s) =>
      s &&
      ((s.expandedUncertainty !== undefined &&
        s.expandedUncertainty !== null &&
        Number(s.expandedUncertainty) > 0) ||
        (s.resolution !== undefined && s.resolution !== null && Number(s.resolution) > 0) ||
        (s.drift !== undefined && s.drift !== null && Number(s.drift) > 0)),
  );

  let uB_std = 0;
  let usedRegisteredStandardUncertainty = false;

  if (validStds.length > 0) {
    let sumVarStd = 0;
    for (const s of validStds) {
      const rawU = Number(s.expandedUncertainty) || 0;
      const rawK = Number(s.kFactor) > 0 ? Number(s.kFactor) : 2.0;
      if (rawU > 0) {
        const uInUnit = s.uncertaintyUnit === '%' ? (rawU * safeSpan) / 100 : rawU;
        const uCert = uInUnit / rawK;
        sumVarStd += uCert * uCert;
        usedRegisteredStandardUncertainty = true;
      }
      const rawRes = Number(s.resolution) || 0;
      if (rawRes > 0) {
        const uResStd = rawRes / (2 * Math.sqrt(3));
        sumVarStd += uResStd * uResStd;
      }
      const rawDrift = Number(s.drift) || 0;
      if (rawDrift > 0) {
        const uDriftStd = rawDrift / Math.sqrt(3);
        sumVarStd += uDriftStd * uDriftStd;
      }
    }
    if (!usedRegisteredStandardUncertainty) {
      const stdErrorOrMpe = mpePercent > 0 ? (mpePercent * safeSpan) / 100 / 4 : safeSpan * 0.0025;
      const fallbackU = stdErrorOrMpe / 2;
      sumVarStd += fallbackU * fallbackU;
    }
    uB_std = Math.sqrt(sumVarStd);
  } else {
    const stdErrorOrMpe = mpePercent > 0 ? (mpePercent * safeSpan) / 100 / 4 : safeSpan * 0.0025;
    uB_std = stdErrorOrMpe / 2;
  }

  const uc = Math.sqrt(
    Math.pow(uA, 2) + Math.pow(uB_res, 2) + Math.pow(uB_hist, 2) + Math.pow(uB_std, 2),
  );

  const vA = Math.max(1, count - 1);
  let veff = Infinity;
  let kFactor = 2.0;

  if (usedRegisteredStandardUncertainty && uA > 0 && count > 1 && uc > 0) {
    const denom = Math.pow(uA, 4) / vA;
    if (denom > 0) {
      veff = Math.max(1, Math.floor(Math.pow(uc, 4) / denom));
      kFactor = getStudentTKFactor9545(veff);
    }
  }

  const expandedUncertainty = Number((uc * kFactor).toFixed(2));

  return {
    uA,
    uB_res,
    uB_hist,
    uB_std,
    uc,
    veff,
    kFactor,
    expandedUncertainty,
    usedRegisteredStandardUncertainty,
  };
}


export type AiValidationStatus = 'PASS' | 'BLOCK' | 'REVIEW';

export interface CalibrationStandardValidationItem {
  standardId: string;
  identification?: string;
  certificateNumber?: string;
  role?: 'primary_measurement' | 'output_measurement' | 'support' | 'unknown';
  status: AiValidationStatus;
  rangeCoverage?: 'YES' | 'NO' | 'UNKNOWN';
  reason: string;
}

export interface CalibrationStandardValidation {
  overallStatus: AiValidationStatus;
  summary: string;
  instrumentId: string;
  analyzedAt: string;
  model?: string;
  deterministicChecks?: string[];
  issues?: string[];
  standards: CalibrationStandardValidationItem[];
}

export interface CalibrationPhotoValidation {
  overallStatus: AiValidationStatus;
  analyzedAt: string;
  model?: string;
  instrumentVisible: boolean;
  rangeVisible: boolean;
  detectedRange?: string;
  rangeMatches?: boolean | null;
  calibrationLabelPresent: boolean;
  labelVisible: boolean;
  detectedLabelNumber?: string;
  labelMatches?: boolean | null;
  confidence: number;
  issues: string[];
  summary: string;
}

export interface CalibrationReport {
  certNumber?: string;
  clientId?: string;
  authKey?: string;
  id: string;
  instrumentId: string;
  technicianName: string;
  technicianId?: string;
  signatureVersion?: number;
  signaturePath?: string;
  emitterUser?: string;
  date: string;
  instrumentType?: InstrumentType;
  metrologicalNorm?: string;
  sensorType?: string;
  outputSignal?: string;
  setPoint?: number;
  contactType?: string;
  accuracyClass?: string;
  subdivision?: number;
  mpe?: number;
  points: CalibrationPoint[];
  switchPoints?: SwitchCalibrationPoint[];
  transmitterPoints?: TransmitterCalibrationPoint[];
  safetyValvePoints?: SafetyValveCalibrationPoint[];
  pressureRegulatorPoints?: PressureRegulatorCalibrationPoint[];
  valveService?: string;
  valveTestMedium?: string;
  valveSeatType?: string;
  acceptanceCriterion?: string;
  maxBlowdownPercent?: number;
  measuredMaxBlowdownPercent?: number;
  seatLeakageResult?: 'Aprovado' | 'Reprovado' | 'Não avaliado';
  seatLeakageTestPressure?: number;
  seatLeakageMeasured?: number;
  seatLeakageLimit?: number;
  seatLeakageUnit?: string;
  regulatorMode?: string;
  regulatorActuation?: string;
  flowPerformanceTested?: boolean;
  droopPercent?: number;
  droopLimitPercent?: number;
  droopPass?: boolean;
  maxError: number;
  maxRelativeError: number;
  maxHysteresis?: number;
  maxDeadband?: number;
  maxExpandedUncertainty?: number;
  expandedUncertaintyPct?: number;
  coverageFactorK?: number;
  effectiveDegreesOfFreedom?: number;
  approved: boolean;
  observations: string;
  temperature?: number;
  humidity?: number;
  curveCount?: number;
  referenceStandardIds?: string[];
  referenceStandardSlots?: { A?: string; B?: string; C?: string };
  referenceStandards?: ReferenceStandard[];
  /** @deprecated Registros antigos dos LOTES 53-56. Não é mais usado para novas calibrações. */
  standardAiValidation?: CalibrationStandardValidation;
  standardRangeValidation?: CalibrationStandardValidation;
  rncNumber?: string;
  rncData?: RncReport;
  materialsUsed?: string[];
  administrativeReplacement?: boolean;
  replacedReportIds?: string[];
  replacementReason?: string;
  replacementRequestedAt?: string;
  replacementRequestedByName?: string;
  isDeleted?: boolean;
  deletedAt?: string;
  deletedBy?: string;
  deletedByUid?: string;
  updatedAt?: string;
  calibrationRangeMin?: number;
  calibrationRangeMax?: number;
  calibrationRange?: string;
  unitNegative?: string;
  isCustomCalibrationRange?: boolean;
  hasCustomCalibrationRange?: boolean;
  calibrationLocation?: string;
  calibrationProcedure?: string;
}

export const MANOVACUOMETRO_NEGATIVE_UNIT_OPTIONS = [
  'mmHg',
  'cmHg',
  'inHg',
  'polHg',
  'kgf/cm²',
  'bar',
  'mbar',
  'psi',
  'kPa',
  'MPa',
  'mmH2O',
] as const;

export function resolveManovacuometroUnitNegative(
  unitNegative?: string | null,
  unitPositive?: string | null,
  rangeMin?: number | null,
): string {
  const explicit = String(unitNegative || '').trim();
  if (explicit) return explicit;
  const minVal = Number(rangeMin) || 0;
  if (minVal <= -500) return 'mmHg';
  if (minVal <= -70 && minVal >= -80) return 'cmHg';
  if (minVal <= -25 && minVal >= -35) return 'inHg';
  return String(unitPositive || '').trim() || 'mmHg';
}

export function getManovacuometroVacuumDivisor(
  unitNegative?: string | null,
  unitPositive?: string | null,
  rangeMin?: number | null,
): number {
  const resolvedNeg = resolveManovacuometroUnitNegative(unitNegative, unitPositive, rangeMin)
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace('²', '2');
  const resolvedPos = String(unitPositive || 'kgf/cm²')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace('²', '2');

  if (resolvedNeg === resolvedPos) return 1;
  const isBarOrKgfPos =
    !resolvedPos ||
    resolvedPos.includes('kgf') ||
    resolvedPos === 'bar' ||
    resolvedPos === 'barg';

  if (isBarOrKgfPos) {
    if (resolvedNeg === 'mmhg' || resolvedNeg === 'torr') return 760;
    if (resolvedNeg === 'cmhg') return 76;
    if (resolvedNeg === 'inhg' || resolvedNeg === 'polhg') return 29.92;
    if (resolvedNeg === 'mbar') return 1000;
    if (resolvedNeg === 'kpa') return 100;
    if (resolvedNeg === 'psi' || resolvedNeg === 'psig') return 14.5038;
    if (resolvedNeg === 'mmh2o' || resolvedNeg === 'mmca') return 10000;
    if (resolvedNeg === 'cmh2o' || resolvedNeg === 'cmca') return 1000;
    if (resolvedNeg === 'mpa') return 0.1;
    if (resolvedNeg.includes('kgf') || resolvedNeg === 'bar') return 1;
  }

  const unitPerBar: Record<string, number> = {
    mmhg: 760,
    torr: 760,
    cmhg: 76,
    inhg: 29.92,
    polhg: 29.92,
    mbar: 1000,
    kpa: 100,
    psi: 14.5038,
    psig: 14.5038,
    mmh2o: 10000,
    mmca: 10000,
    cmh2o: 1000,
    cmca: 1000,
    mpa: 0.1,
    bar: 1,
    barg: 1,
    'kgf/cm2': 1,
    'kg/cm2': 1,
    kgf: 1,
  };
  const negFactor = unitPerBar[resolvedNeg];
  const posFactor = unitPerBar[resolvedPos];
  if (negFactor && posFactor && posFactor > 0) {
    return negFactor / posFactor;
  }

  const minVal = Number(rangeMin) || 0;
  if (minVal <= -500) return 760;
  if (minVal <= -70 && minVal >= -80) return 76;
  if (minVal <= -25) return 29.92;
  return 1;
}

export function getManovacuometroEffectiveSpan(
  rangeMin?: number | null,
  rangeMax?: number | null,
  unitNegative?: string | null,
  unitPositive?: string | null,
  isManovacuometro?: boolean,
): number {
  const minVal = Number(rangeMin) || 0;
  const maxVal = Number(rangeMax) || 0;
  if (isManovacuometro && minVal < 0) {
    const div = getManovacuometroVacuumDivisor(unitNegative, unitPositive, minVal);
    return Math.abs(minVal) / (div > 0 ? div : 1) + Math.abs(maxVal) || 1;
  }
  return Math.abs(maxVal - minVal) || 1;
}

export function getDefaultVacuumLimitForUnit(unitNegative: string): number {
  const u = String(unitNegative || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace('²', '2');
  if (u === 'mmhg' || u === 'torr') return -760;
  if (u === 'cmhg') return -76;
  if (u === 'inhg' || u === 'polhg') return -30;
  if (u === 'mbar' || u === 'cmh2o' || u === 'cmca') return -1000;
  if (u === 'kpa') return -100;
  if (u === 'psi' || u === 'psig') return -14.5;
  if (u === 'mmh2o' || u === 'mmca') return -10000;
  if (u === 'mpa') return -0.1;
  return -1;
}

export const CALIBRATION_LOCATION_LABORATORY =
  'Instalação Permanente do Laboratório Comanins';
export const CALIBRATION_LOCATION_FIELD = 'Calibração em campo';
export const CALIBRATION_LOCATION_OPTIONS = [
  CALIBRATION_LOCATION_LABORATORY,
  CALIBRATION_LOCATION_FIELD,
] as const;

export function isComaninsStandardGauge(
  instrument?: Partial<Instrument> | null,
  clientNameOrClient?: string | Partial<Client> | null,
): boolean {
  if (!instrument) return false;
  const rawClientName =
    typeof clientNameOrClient === 'string'
      ? clientNameOrClient
      : clientNameOrClient?.name || (clientNameOrClient as any)?.razaoSocial || '';
  const normalizedClient = String(rawClientName || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toUpperCase();
  const normalizedTag = String(instrument.tag || '').trim().toUpperCase();
  const normalizedDesc = String(instrument.description || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toUpperCase();

  if (normalizedClient.startsWith('COMANINS') || normalizedClient.includes('COMANINS')) {
    return true;
  }
  if (/^BPC(?:[-/\s]|$)/i.test(normalizedTag)) {
    return true;
  }
  if (
    normalizedDesc.includes('PADRAO COMANINS') ||
    normalizedDesc.includes('MANOMETRO PADRAO') ||
    normalizedDesc.includes('MANOVACUOMETRO PADRAO')
  ) {
    return true;
  }
  return false;
}

export function resolveCalibrationProcedure(options: {
  instrumentType?: InstrumentType | string | null;
  instrument?: Partial<Instrument> | null;
  client?: string | Partial<Client> | null;
  explicitProcedure?: string | null;
}): string {
  const { instrumentType, instrument, client, explicitProcedure } = options;
  const trimmedExplicit = String(explicitProcedure || '').trim();

  const resolvedType = (instrumentType || instrument?.typeSpec || '').toString().toLowerCase();

  if (resolvedType === 'transmissor') {
    return 'PR-MET-BRK-003';
  }
  if (resolvedType === 'termometro') {
    return 'PR-MET-CM-002';
  }
  if (resolvedType === 'pressostato' || resolvedType === 'termostato') {
    return 'PR-MET-CM-004';
  }
  if (resolvedType === 'manometro' || resolvedType === 'manovacuometro') {
    if (trimmedExplicit === 'PR-002-2017' || trimmedExplicit === 'PR-001-2017') {
      return trimmedExplicit;
    }
    return isComaninsStandardGauge(instrument, client) ? 'PR-002-2017' : 'PR-001-2017';
  }

  if (
    trimmedExplicit === 'PR-001-2017' ||
    trimmedExplicit === 'PR-002-2017' ||
    trimmedExplicit === 'PR-MET-BRK-003' ||
    trimmedExplicit === 'PR-MET-CM-002' ||
    trimmedExplicit === 'PR-MET-CM-004'
  ) {
    return trimmedExplicit;
  }

  return isComaninsStandardGauge(instrument, client) ? 'PR-002-2017' : 'PR-001-2017';
}

export interface CalibrationAuditLog {
  id: string;
  certNumber: string;
  coma?: string;
  instrumentId?: string;
  instrumentTag: string;
  instrumentDescription: string;
  technicianName: string;
  startTime: string; // ISO timestamp
  endTime: string;   // ISO timestamp
  durationSeconds: number;
  durationFormatted: string;
  date: string; // YYYY-MM-DD
  reportId?: string;
  timingSource?: 'live' | 'recovered';
  isDeleted?: boolean;
  deletedAt?: string;
  deletedBy?: string;
  deletedByUid?: string;
  updatedAt?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  category: 'calibracao' | 'manutencao' | 'vendas' | 'outros';
  date: string;
  status: 'pendente' | 'respondido';
}

export interface EmployeeBirthday {
  id: string;
  name: string;
  day: number;
  month: number;
}

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export interface Training {
  id: string;
  name: string;
  description?: string;
  validityMonths: number; // 0 means it does not expire
  workloadHours: number;
  institution: string;
  mandatoryRoles: string[];
  modality?: 'Presencial' | 'Online';
}

export type TrainingStatus = 'Agendado' | 'Válido' | 'Próximo do vencimento' | 'Vencido';

export interface EmployeeTrainingRecord {
  id: string;
  employeeId: string; // references PortalUser id
  trainingId: string; // references Training id
  completionDate?: string;
  expirationDate?: string;
  result?: string;
  certificateUrl?: string; // legado: Base64 ou URL externa
  certificateStoragePath?: string;
  certificateFileName?: string;
  certificateContentType?: string;
  certificateSize?: number;
  certificateSha256?: string;
  certificateVersion?: number;
  isDeleted?: boolean;
  deletedAt?: string;
  deletedBy?: string;
  status: TrainingStatus;
  scheduledDate?: string;
}

export interface DropdownOptions {
  descricao: string[];
  unidade: string[];
  material: string[];
  conexao: string[];
  diametro: string[];
  estoqueCategoria?: string[];
  fabricante?: string[];
  condicaoDeEntrada?: string[];
  tiposExame?: string[];
  cargos?: string[];
}

export interface InventoryItem {
  id: string;
  name: string;
  description: string;
  category: string;
  quantity: number;
  minQuantity: number;
  unit: string;
  rangeMin2?: number;
  rangeMax2?: number;
  unit2?: string;
  accuracyClass?: string;
  location: string;
  attachments?: string[];
  isDeleted?: boolean;
  deletedAt?: string;
  deletedBy?: string;
  updatedAt?: string;
  updatedBy?: string;
}

export interface InventoryTransaction {
  id: string;
  itemId: string;
  type: 'entrada' | 'saida';
  quantity: number;
  date: string;
  reason: string;
  responsible: string;
  employeeId?: string;
  attachments?: string[];
  previousQuantity?: number;
  resultingQuantity?: number;
  responsibleUid?: string;
  createdAt?: string;
}


export type RentalAssetStatus = 'disponivel' | 'locado' | 'manutencao' | 'inativo';
export type RentalContractStatus = 'rascunho' | 'ativo' | 'encerrado' | 'cancelado';
export type RentalInvoiceStatus = 'emitida' | 'paga' | 'cancelada';
export type RentalMovementType = 'saida' | 'devolucao';
export type RentalReturnCondition = 'conforme' | 'avaria' | 'faltante';

export interface RentalService {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  renewalPrice?: number;
  cnaeCode?: string;
  cnaeDescription?: string;
  active: boolean;
  createdAt?: string;
  createdBy?: string;
  createdByUid?: string;
  updatedAt?: string;
  updatedBy?: string;
  updatedByUid?: string;
}

export interface RentalAsset {
  id: string;
  assetCode: string;
  tag?: string;
  description: string;
  brand?: string;
  model?: string;
  serialNumber?: string;
  rangeMin?: number;
  rangeMax?: number;
  unit?: string;
  baseIdentification?: string;
  calibrationCertificateNumber?: string;
  calibrationDueDate?: string;
  defaultServiceId?: string;
  currentRentalId?: string;
  status: RentalAssetStatus;
  notes?: string;
  createdAt?: string;
  createdBy?: string;
  createdByUid?: string;
  updatedAt?: string;
  updatedBy?: string;
  updatedByUid?: string;
}

export interface RentalContractItem {
  assetId: string;
  assetCode: string;
  tag?: string;
  description: string;
  brand?: string;
  model?: string;
  serialNumber?: string;
  rangeText?: string;
  baseIdentification?: string;
  serviceId: string;
  serviceName: string;
  monthlyPrice: number;
  renewalPrice?: number;
  dispatchedAt?: string;
  returnedAt?: string;
  returnCondition?: RentalReturnCondition;
  returnNotes?: string;
}

export interface RentalContract {
  id: string;
  rentalNumber: string;
  clientId: string;
  clientName: string;
  clientCnpj: string;
  clientAddress?: string;
  clientEmail?: string;
  clientPhone?: string;
  startDate: string;
  firstDueDate: string;
  billingCycleDays: 30;
  status: RentalContractStatus;
  items: RentalContractItem[];
  quotationRefs?: string;
  purchaseOrder?: string;
  processNumber?: string;
  project?: string;
  responsibles?: string;
  paymentMethod?: string;
  billingNotes?: string;
  dispatchAt?: string;
  dispatchResponsible?: string;
  dispatchResponsibleUid?: string;
  closedAt?: string;
  createdAt: string;
  createdBy: string;
  createdByUid?: string;
  updatedAt: string;
  updatedBy?: string;
  updatedByUid?: string;
}

export interface RentalInvoiceLine {
  assetId: string;
  assetCode: string;
  description: string;
  baseIdentification?: string;
  serviceId: string;
  serviceName: string;
  monthlyPrice: number;
  renewalPrice?: number;
}

export interface RentalInvoice {
  id: string;
  invoiceNumber: string;
  invoiceSequenceNumber: number;
  rentalId: string;
  rentalNumber: string;
  cycleIndex: number;
  isRenewal?: boolean;
  clientId: string;
  clientName: string;
  clientCnpj: string;
  clientAddress?: string;
  issueDate: string;
  periodStart: string;
  periodEnd: string;
  dueDate: string;
  lines: RentalInvoiceLine[];
  total: number;
  status: RentalInvoiceStatus;
  quotationRefs?: string;
  purchaseOrder?: string;
  processNumber?: string;
  project?: string;
  responsibles?: string;
  paymentMethod: string;
  cnaeCode: string;
  cnaeDescription: string;
  bankInstructions: string;
  taxNotes: string;
  billingNotes?: string;
  financeTransactionId?: string;
  reminder3DaysSentAt?: string;
  createdAt: string;
  createdBy: string;
  createdByUid?: string;
}

export interface RentalMovementItem {
  assetId: string;
  assetCode: string;
  description: string;
  baseIdentification?: string;
  serialNumber?: string;
  condition?: RentalReturnCondition;
  notes?: string;
}

export interface RentalMovement {
  id: string;
  movementNumber: string;
  rentalId: string;
  rentalNumber: string;
  type: RentalMovementType;
  clientId: string;
  clientName: string;
  clientCnpj: string;
  clientAddress?: string;
  date: string;
  responsibleComanins: string;
  responsibleComaninsUid?: string;
  responsibleClient: string;
  responsibleClientDocument?: string;
  items: RentalMovementItem[];
  attachments?: string[];
  notes?: string;
  createdAt: string;
}

export interface RentalSettings {
  rentalPrefix: string;
  nextRentalNumber: number;
  invoicePrefix: string;
  nextInvoiceNumber?: number;
  cnaeCode: string;
  cnaeDescription: string;
  paymentMethod: string;
  bankInstructions: string;
  taxNotes: string;
  notificationRecipients: string[];
  notificationDaysBefore: 3;
  updatedAt?: string;
  updatedBy?: string;
  updatedByUid?: string;
}

export interface ExamTypeItem {
  id: string;
  name: string;
  description: string;
  validityMonths?: number;
}

export interface MedicalExam {
  id: string;
  employeeId: string;
  examType: string;
  examDate: string;
  status: 'Apto' | 'Inapto' | 'Pendente';
  nextExamDate?: string;
  notes?: string;
  isDeleted?: boolean;
  deletedAt?: string;
  deletedBy?: string;
}

export interface PayslipItem {
  code: string;
  description: string;
  reference: string;
  type: 'vencimento' | 'desconto';
  value: number;
}

export interface FinanceSettlement {
  id: string;
  amount: number;
  date: string;
  bankAccount?: string;
  paymentMethod?: string;
  notes?: string;
  createdAt: string;
  createdBy?: string;
  createdByUid?: string;
}

export interface FinanceDocumentAttachment {
  storagePath: string;
  fileName: string;
  contentType: string;
  size: number;
  sha256: string;
  version: number;
  uploadedAt?: string;
}

export interface FinanceTransaction {
  id: string;
  type: 'receita' | 'despesa';
  description: string;
  amount: number; // valor original líquido do título; nunca é reduzido em baixa parcial
  grossAmount?: number;
  retentions?: number;
  paidAmount?: number;
  openBalance?: number;
  settlements?: FinanceSettlement[];
  importFingerprint?: string;
  importedAt?: string;
  importedBy?: string;
  date: string;
  dueDate: string;
  status: 'pendente' | 'pago' | 'atrasado' | 'cancelado';
  category: string;
  costCenter: string;
  contractId?: string;
  contractNumber?: string;
  contractClientName?: string;
  bankAccount: string;
  paymentMethod: string;
  contactName: string; // Fornecedor ou Cliente
  contactDocument: string; // CNPJ/CPF
  documentNumber: string; // NF
  installments?: number;
  currentInstallment?: number;
  recurrence?: 'none' | 'monthly' | 'yearly';
  attachments?: Array<string | FinanceDocumentAttachment>;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  createdByUid?: string;
  updatedBy?: string;
  updatedByUid?: string;
  isDeleted?: boolean;
  deletedAt?: string;
  deletedBy?: string;
}

export type FinanceOperationKind =
  | 'orcamento'
  | 'emprestimo'
  | 'cartao'
  | 'despesa_cartao'
  | 'reembolso'
  | 'custo_pessoal'
  | 'rateio'
  | 'ativo'
  | 'tributo';

export interface FinanceOperation {
  id: string;
  kind: FinanceOperationKind;
  title: string;
  description?: string;
  amount?: number;
  date?: string;
  dueDate?: string;
  status: string;
  category?: string;
  costCenter?: string;
  bankAccount?: string;
  contactName?: string;
  contactDocument?: string;
  documentNumber?: string;
  approvalStatus?: 'nao_aplicavel' | 'pendente' | 'aprovado' | 'rejeitado';
  details?: Record<string, any>;
  financeTransactionIds?: string[];
  importFingerprint?: string;
  importedAt?: string;
  importedBy?: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  createdByUid?: string;
  updatedBy?: string;
  updatedByUid?: string;
  isDeleted?: boolean;
  deletedAt?: string;
  deletedBy?: string;
  deletedByUid?: string;
}

export interface FinanceBankStatementItem {
  id: string;
  bankAccountId: string;
  bankAccountLabel: string;
  date: string;
  description: string;
  amount: number;
  externalId?: string;
  documentNumber?: string;
  status: 'pendente' | 'conciliado' | 'ignorado';
  matchedTransactionId?: string;
  matchedTransactionDescription?: string;
  importFingerprint: string;
  importedAt: string;
  importedBy?: string;
  reconciledAt?: string;
  reconciledBy?: string;
  reconciledByUid?: string;
  createdAt: string;
  updatedAt: string;
  isDeleted?: boolean;
}

export interface FinanceAuditEntry {
  id: string;
  action: string;
  entityType: string;
  entityId: string;
  actorUid?: string;
  actorName?: string;
  actorRole?: string;
  createdAt: string;
  summary?: string;
  metadata?: Record<string, any>;
}

export interface FinanceContract {
  id: string;
  clientId: string;
  clientName: string;
  contractNumber: string;
  description: string;
  value: number;
  startDate: string;
  endDate: string;
  status: 'ativo' | 'encerrado' | 'suspenso';
  costCenter: string;
  isDeleted?: boolean;
  deletedAt?: string;
  deletedBy?: string;
}

export interface FinanceCostCenter {
  id: string;
  name: string;
  description: string;
  type: 'sede' | 'contrato';
}

export interface Payslip {
  id: string;
  employeeId: string;     // references PortalUser id
  employeeName: string;
  employeeRegister: string; // e.g. "CFT-BA 123456"
  employeeCpf: string;      // masked / unmasked in UI adhering to LGPD
  employeeRole: string;
  month: string;           // e.g. "07/2026"
  baseSalary?: number;
  grossSalary?: number;     // total vencimentos
  liquidSalary?: number;    // valor líquido
  totalDescontos?: number;  // total descontos
  fgtsBase?: number;
  fgtsValue?: number;
  irpfBase?: number;
  inssBase?: number;
  createdAt: string;
  items?: PayslipItem[];

  pdfBase64?: string;       // legado: Base64 do PDF
  pdfStoragePath?: string;  // novo: caminho privado no Storage
  pdfName?: string;         // nome do arquivo
  pdfContentType?: string;
  pdfSize?: number;
  pdfSha256?: string;
  pdfVersion?: number;
  documentType?: "holerite" | "alimentacao" | "transporte" | "espelho_ponto";

  // LGPD audit trails
  lgpdConsentAccepted: boolean;
  lgpdConsentDate?: string;
  visualized: boolean;
  visualizedAt?: string;
  emailSent7Days?: boolean;
  emailSent10Days?: boolean;
  visualizedIp?: string;
  visualizedUserAgent?: string;
  isDeleted?: boolean;
  deletedAt?: string;
  deletedBy?: string;
}


export interface FinanceMeasurement {
  id: string;
  contractId: string;
  contractNumber: string;
  clientName: string;
  period: string; // e.g. '01/07 a 31/07'
  type: string; // 'Calibração', 'Manutenção', etc.
  value: number;
  status: 'em_analise' | 'aprovada' | 'faturada' | 'cancelada';
  sendDate: string;
  invoiceNumber?: string;
  createdAt: string;
  updatedAt: string;
  isDeleted?: boolean;
  deletedAt?: string;
  deletedBy?: string;
}


export type CompanyCommunicationCardType =
  | "informativo"
  | "urgente"
  | "institucional"
  | "rh_beneficios"
  | "treinamento"
  | "operacional"
  | "seguranca"
  | "eventos"
  | "geral";

export type CompanyCommunicationPriority = "normal" | "alta" | "urgente";

export interface CompanyCommunicationReadStatus {
  readAt: string;
  userName?: string;
  userId?: string;
}

export interface CompanyCommunication {
  id: string;
  title: string;
  content: string;
  cardType: CompanyCommunicationCardType;
  priority: CompanyCommunicationPriority;
  targetType: "all" | "selected";
  targetUserIds?: string[];
  targetUserNames?: string[];
  targetEmails?: string[];
  attachments?: string[];
  authorId: string;
  authorName: string;
  authorRole?: string;
  createdAt: string;
  updatedAt: string;
  readBy?: Record<string, CompanyCommunicationReadStatus>;
  emailsDispatchedCount?: number;
  emailsDispatchedAt?: string;
  isDeleted?: boolean;
  deletedAt?: string;
  deletedBy?: string;
}

export interface InternalTicket {
  id: string;
  creatorId: string;
  creatorName: string;
  creatorEmail: string;
  title: string;
  description: string;
  status: "aberto" | "respondido" | "finalizado";
  createdAt: string;
  updatedAt: string;
  attachments?: string[];
  messages: TicketMessage[];
  isDeleted?: boolean;
  deletedAt?: string;
  deletedBy?: string;
  deletedByUid?: string;
}

export interface TicketMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  createdAt: string;
  attachments?: string[];
}

export interface AccessAuditLog {
  id: string;
  date: string;
  user: string;
  action: string;
  details: string;
  authorizedBy?: string;
}

export type HealthProgramDocType = 'PGR' | 'PCMSO' | 'LTCAT' | 'PPP' | 'AET' | 'APR' | 'DIR' | 'Outro';

export interface HealthProgramDocument {
  id: string;
  title: string;              // e.g. "PGR 2026 - Programa de Gerenciamento de Riscos"
  docType: HealthProgramDocType;
  issueDate: string;          // YYYY-MM-DD
  expirationDate: string;     // YYYY-MM-DD
  responsibleCompany?: string; // e.g. "SST Consultoria & Engenharia"
  responsibleTechnical?: string; // e.g. "Eng. Responsável - CREA/MTE"
  fileUrl?: string;           // legado: Base64 ou link externo
  fileStoragePath?: string;   // novo: caminho privado no Storage
  fileName?: string;
  fileType?: string;
  fileSize?: number;
  fileSha256?: string;
  fileVersion?: number;
  fileHistory?: Array<{
    storagePath: string;
    fileName?: string;
    fileType?: string;
    fileSize?: number;
    fileSha256?: string;
    fileVersion?: number;
    replacedAt?: string;
  }>;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  isDeleted?: boolean;
  deletedAt?: string;
  deletedBy?: string;
}
