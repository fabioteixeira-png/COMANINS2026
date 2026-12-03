import presysBpc07036Json from './data/standards/Presys_BPC-070-36_dados_metrologicos_atualizados.json';

export { presysBpc07036Json };

export type InstrumentCategory = 'pressure' | 'temperature';

export type InstrumentType = 'manometro' | 'termometro' | 'transmissor' | 'pressostato' | 'termostato' | 'manovacuometro' | 'psv' | 'pcv';

export type InstrumentTechnology =
  | 'Analógico'
  | 'Digital'
  | 'Digital inteligente (Smart)'
  | 'Mecânico'
  | 'Eletromecânico'
  | 'Pneumático'
  | 'Eletrônico'
  | 'Não informado';

export const INSTRUMENT_TECHNOLOGY_OPTIONS: readonly InstrumentTechnology[] = [
  'Analógico',
  'Digital',
  'Digital inteligente (Smart)',
  'Mecânico',
  'Eletromecânico',
  'Pneumático',
  'Eletrônico',
  'Não informado',
] as const;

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
  instrumentTechnology?: InstrumentTechnology | string;
  metrologicalNorm?: string;
  calibrationMethodDescription?: string;
  calibrationProcedureRevision?: string;
  calibrationPeriodicityMonths?: number;
  manufacturerAccuracyClass?: string;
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
  environmentalConditionStatus?: EnvironmentalConditionStatus;
  environmentalConditionJustification?: string;
  environmentalConditionReviewedBy?: string;
  environmentalConditionReviewedAt?: string;
  registrationEvidenceType?: RegistrationEvidenceType;
  registrationEvidenceSource?: string;
  complementaryFieldPhoto?: string;
  complementaryFieldPhotoPath?: string;
}

export type EnvironmentalConditionStatus =
  | 'measured'
  | 'not_required'
  | 'pending_review';

export type RegistrationEvidenceType = 'photo' | 'field_sheet';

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
  calibrationLocation?: string;
  calibrationProcedure?: string;
  temperature?: number;
  humidity?: number;
  environmentalConditionStatus?: EnvironmentalConditionStatus;
  environmentalConditionJustification?: string;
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

export interface TransmitterCalibrationCycle {
  cycleNumber: number;
  ascending?: number;
  descending?: number;
  appliedPvAscending?: number;
  appliedPvDescending?: number;
  hysteresis?: number;
  hysteresisPercent?: number;
}

export interface TransmitterTypeBComponent {
  id: string;
  label: string;
  source: string;
  certificateNumber?: string;
  profileId?: string;
  rawValue?: number;
  rawUnit?: string;
  kFactor?: number;
  divisorDescription: string;
  sensitivityCoefficient: number;
  standardUncertaintyOutputUnit: number;
  degreesOfFreedom: number | 'infinite';
  referenceCorrection?: number | null;
  usedNearestPointFallbackForNullZero?: boolean;
  zeroPointEstimationCriterion?: string;
  zeroPointEstimationJustification?: string;
  isOutOfCalibratedDomain?: boolean;
  uncorrectedSystematicErrorIncluded?: boolean;
}

export interface TransmitterCalibrationPoint {
  percent: number;
  nominalPv: number;
  expectedMa: number;
  measuredMaAsc: string | number;
  measuredMaDesc: string | number;
  measuredMaAsc2?: string | number;
  measuredMaDesc2?: string | number;
  measuredMaAsc3?: string | number;
  measuredMaDesc3?: string | number;
  appliedPvAsc1?: string | number;
  appliedPvDesc1?: string | number;
  appliedPvAsc2?: string | number;
  appliedPvDesc2?: string | number;
  appliedPvAsc3?: string | number;
  appliedPvDesc3?: string | number;
  cycles?: TransmitterCalibrationCycle[];
  meanAscending?: number;
  meanDescending?: number;
  meanReading?: number;
  avgMa?: number;
  errMa: number;
  errPercentSpan: number;
  cycleHysteresis?: number[];
  hysteresis?: number;
  hysteresisMa?: number;
  hysteresisPercent?: number;
  repeatabilityAscending?: number;
  repeatabilityDescending?: number;
  repeatability?: number;
  repeatabilityPercent?: number;
  standardUncertaintyTypeA?: number;
  degreesOfFreedomTypeA?: number;
  typeBUncertaintyComponents?: TransmitterTypeBComponent[];
  standardUncertaintyTypeB?: number;
  combinedUncertainty?: number;
  expandedUncertainty?: number;
  expandedUncertaintyPercentSpan?: number;
  coverageFactor?: number;
  effectiveDegreesOfFreedom?: number | 'infinite';
  coverageProbabilityPercent?: number;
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

export interface StandardMetrologicalProfilePoint {
  indicated: number;
  reference: number;
  expandedUncertainty: number | null;
  k: number | null;
  effectiveDegreesOfFreedom: number | 'infinite' | null;
  correction: number | null;
  degreesOfFreedomInfinite?: boolean;
}

export interface StandardMetrologicalProfile {
  id: string;
  certificateNumber: string;
  sourcePage?: number;
  quantity: 'pressure' | 'current' | 'voltage' | 'temperature' | 'resistance' | string;
  mode: 'measure' | 'source' | string;
  unit: string;
  rangeMin: number;
  rangeMax: number;
  resolution: number;
  points: StandardMetrologicalProfilePoint[];
  calibrationDate?: string;
  expirationDate: string;
}

export type StandardMetrologicalDataStatus =
  | 'draft_pending_technical_verification'
  | 'verified';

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
  manufacturer?: string;
  model?: string;
  serialNumber?: string;
  accreditation?: string;
  calibrationDate?: string;
  coverageProbabilityPercent?: number;
  certificateNumbers?: string[];
  pressureCertificateNumber?: string;
  electricalCertificateNumber?: string;
  metrologicalDataStatus?: StandardMetrologicalDataStatus;
  metrologicalNotes?: string[];
  metrologicalProfiles?: StandardMetrologicalProfile[];
  identificationVerified?: boolean;
  identificationSource?: string;
  expirationDateSource?: string;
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

export interface CertificateRevisionHistoryEntry {
  revision: number;
  revisedAt: string;
  revisedBy: string;
  revisedByUid: string;
  reason: string;
  status?: 'authorized' | 'pending_technical_approval';
  calibrationDateEvidence?: string;
  changedFields: string[];
  previousValues: Record<string, unknown>;
  newValues: Record<string, unknown>;
  previousReportSnapshot?: Record<string, unknown>;
}

export const TRANSMITTER_GUM_ALGORITHM_VERSION = 'GUM-TX-2026.2';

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
  instrumentTechnology?: InstrumentTechnology | string;
  metrologicalNorm?: string;
  calibrationMethodDescription?: string;
  calibrationProcedureRevision?: string;
  manufacturerAccuracyClass?: string;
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
  environmentalConditionStatus?: EnvironmentalConditionStatus;
  environmentalConditionJustification?: string;
  environmentalConditionReviewedBy?: string;
  environmentalConditionReviewedAt?: string;
  registrationEvidenceType?: RegistrationEvidenceType;
  registrationEvidenceSource?: string;
  transmitterCycleCount?: number;
  maxHysteresisPercent?: number;
  maxRepeatability?: number;
  maxRepeatabilityPercent?: number;
  coverageProbabilityPercent?: number;
  selectedPressureProfileId?: string;
  selectedElectricalProfileId?: string;
  pressureChannelConfirmed?: boolean;
  certificateIssuedAt?: string;
  certificateIssuedBy?: string;
  certificateIssuedByUid?: string;
  certificateRevision?: number;
  certificateRevisedAt?: string;
  certificateRevisedBy?: string;
  certificateRevisedByUid?: string;
  certificateRevisionReason?: string;
  certificateRevisionStatus?: 'authorized' | 'pending_technical_approval';
  certificateRevisionHistory?: CertificateRevisionHistoryEntry[];
  calibrationDateEvidence?: string;
  uncertaintyAlgorithmVersion?: string;
  uncertaintyBudgetComplete?: boolean;
  uncertaintyBudgetBlockReason?: string;
  standardCorrectionAppliedInMeasurement?: boolean;
  usedPressureProfileSnapshot?: StandardMetrologicalProfile;
  usedElectricalProfileSnapshot?: StandardMetrologicalProfile;
}

export const BPC_070_36_TAG = 'BPC-070-36';
export const BPC_070_36_PRESSURE_CERT = 'R5256.08.26';
export const BPC_070_36_ELECTRICAL_CERT = 'R5255.08.26';
export const BPC_070_36_INTERNAL_VALIDITY = '2029-08-16';
export const BPC_070_36_CALIBRATION_DATE = '2026-08-17';

export function isBpc07036Standard(std?: Partial<ReferenceStandard> | null): boolean {
  if (!std) return false;
  const ident = String(std.identification || '').trim().toUpperCase();
  if (ident === BPC_070_36_TAG) return true;
  const cert = String(std.certificateNumber || '').trim().toUpperCase();
  if (cert.includes(BPC_070_36_PRESSURE_CERT) || cert.includes(BPC_070_36_ELECTRICAL_CERT)) {
    return true;
  }
  if (
    Array.isArray(std.certificateNumbers) &&
    std.certificateNumbers.some(
      (c) =>
        String(c || '').trim().toUpperCase() === BPC_070_36_PRESSURE_CERT ||
        String(c || '').trim().toUpperCase() === BPC_070_36_ELECTRICAL_CERT,
    )
  ) {
    return true;
  }
  return false;
}

export function resolveEffectiveStandardWithProfiles(
  std?: Partial<ReferenceStandard> | null,
): Partial<ReferenceStandard> | null {
  if (!std) return null;
  if (Array.isArray(std.metrologicalProfiles) && std.metrologicalProfiles.length > 0) {
    return std;
  }
  if (isBpc07036Standard(std)) {
    const built = buildBpc07036StandardPayloadFromJson(presysBpc07036Json, std);
    return {
      ...built,
      ...std,
      id: std.id,
      metrologicalProfiles: built.metrologicalProfiles,
      pressureCertificateNumber: std.pressureCertificateNumber || built.pressureCertificateNumber,
      electricalCertificateNumber: std.electricalCertificateNumber || built.electricalCertificateNumber,
      certificateNumbers:
        Array.isArray(std.certificateNumbers) && std.certificateNumbers.length > 0
          ? std.certificateNumbers
          : built.certificateNumbers,
    };
  }
  return std;
}

export function hasMultifunctionalMetrologicalProfiles(
  std?: Partial<ReferenceStandard> | null,
): boolean {
  const eff = resolveEffectiveStandardWithProfiles(std);
  if (!eff || !Array.isArray(eff.metrologicalProfiles) || eff.metrologicalProfiles.length === 0) {
    return false;
  }
  const hasPressure = eff.metrologicalProfiles.some((p) => p && p.quantity === 'pressure');
  const hasElectrical = eff.metrologicalProfiles.some(
    (p) => p && (p.quantity === 'current' || p.quantity === 'voltage'),
  );
  return hasPressure && hasElectrical;
}

export function normalizePressureUnitKey(rawUnit?: string | null): string {
  const u = String(rawUnit || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace('²', '2')
    .replace('^2', '2');
  const aliases: Record<string, string> = {
    bar: 'bar',
    barg: 'bar',
    bara: 'bar',
    barabs: 'bar',
    mbar: 'mbar',
    psi: 'psi',
    psig: 'psi',
    psia: 'psi',
    kpa: 'kpa',
    mpa: 'mpa',
    pa: 'pa',
    'kgf/cm2': 'kgf/cm2',
    'kg/cm2': 'kgf/cm2',
    kgfcm2: 'kgf/cm2',
    kgcm2: 'kgf/cm2',
    kgf: 'kgf/cm2',
    mmhg: 'mmhg',
    cmhg: 'cmhg',
    inhg: 'inhg',
    polhg: 'inhg',
    mmh2o: 'mmh2o',
    mmca: 'mmh2o',
    cmh2o: 'cmh2o',
    cmca: 'cmh2o',
    mh2o: 'mh2o',
    mca: 'mh2o',
    inh2o: 'inh2o',
    atm: 'atm',
    torr: 'torr',
  };
  return aliases[u] || u;
}

const PRESSURE_FACTORS_TO_BAR: Record<string, number> = {
  bar: 1,
  mbar: 0.001,
  psi: 0.0689475729,
  kpa: 0.01,
  mpa: 10,
  pa: 0.00001,
  'kgf/cm2': 0.980665,
  mmhg: 0.0013332239,
  cmhg: 0.013332239,
  inhg: 0.0338638867,
  mmh2o: 0.0000980665,
  cmh2o: 0.000980665,
  mh2o: 0.0980665,
  inh2o: 0.002490889,
  atm: 1.01325,
  torr: 0.001333223684,
};

export function isRecognizedPressureUnit(rawUnit?: string | null): boolean {
  const key = normalizePressureUnitKey(rawUnit);
  return Object.prototype.hasOwnProperty.call(PRESSURE_FACTORS_TO_BAR, key);
}

export function convertPressureValue(
  value: number,
  fromUnit?: string | null,
  toUnit?: string | null,
): number | null {
  if (!Number.isFinite(value)) return null;
  const fromKey = normalizePressureUnitKey(fromUnit);
  const toKey = normalizePressureUnitKey(toUnit);
  if (!fromKey || !toKey) return null;
  if (fromKey === toKey) return value;
  const factorFrom = PRESSURE_FACTORS_TO_BAR[fromKey];
  const factorTo = PRESSURE_FACTORS_TO_BAR[toKey];
  if (!factorFrom || !factorTo) return null;
  const inBar = value * factorFrom;
  return inBar / factorTo;
}

export function getProfileCalibratedDomain(profile?: StandardMetrologicalProfile | null): {
  minCalibratedRef: number;
  maxCalibratedRef: number;
  hasCalibratedPoints: boolean;
} {
  if (!profile || !Array.isArray(profile.points) || profile.points.length === 0) {
    const rMin = Number(profile?.rangeMin) || 0;
    const rMax = Number(profile?.rangeMax) || 0;
    return {
      minCalibratedRef: Math.min(rMin, rMax),
      maxCalibratedRef: Math.max(rMin, rMax),
      hasCalibratedPoints: false,
    };
  }
  const refs = profile.points
    .map((pt) => Number(pt?.reference))
    .filter((v) => Number.isFinite(v));
  if (refs.length === 0) {
    const rMin = Number(profile.rangeMin) || 0;
    const rMax = Number(profile.rangeMax) || 0;
    return {
      minCalibratedRef: Math.min(rMin, rMax),
      maxCalibratedRef: Math.max(rMin, rMax),
      hasCalibratedPoints: false,
    };
  }
  return {
    minCalibratedRef: Math.min(...refs),
    maxCalibratedRef: Math.max(...refs),
    hasCalibratedPoints: true,
  };
}

export interface PressureProfileSuggestionResult {
  isPressureInstrument: boolean;
  allPressureProfiles: StandardMetrologicalProfile[];
  compatibleProfiles: StandardMetrologicalProfile[];
  suggestedProfile: StandardMetrologicalProfile | null;
  selectedProfile: StandardMetrologicalProfile | null;
  pvMinInProfileUnit: number | null;
  pvMaxInProfileUnit: number | null;
  profileUnit: string;
  coversRange: boolean;
  coversCalibratedDomain: boolean;
  reason: string;
}

export function suggestPressureProfileForTransmitter(options: {
  standard?: Partial<ReferenceStandard> | null;
  rangeMin: number;
  rangeMax: number;
  pvUnit?: string | null;
  preferredProfileId?: string | null;
}): PressureProfileSuggestionResult {
  const { standard, rangeMin, rangeMax, pvUnit, preferredProfileId } = options;
  const effectiveStd = resolveEffectiveStandardWithProfiles(standard);
  const profiles = Array.isArray(effectiveStd?.metrologicalProfiles)
    ? effectiveStd!.metrologicalProfiles.filter((p) => p && p.quantity === 'pressure')
    : [];

  if (profiles.length === 0) {
    return {
      isPressureInstrument: isRecognizedPressureUnit(pvUnit),
      allPressureProfiles: [],
      compatibleProfiles: [],
      suggestedProfile: null,
      selectedProfile: null,
      pvMinInProfileUnit: null,
      pvMaxInProfileUnit: null,
      profileUnit: 'psig',
      coversRange: false,
      coversCalibratedDomain: false,
      reason: 'O padrão selecionado não possui perfis metrológicos de pressão cadastrados.',
    };
  }

  const isPressure = isRecognizedPressureUnit(pvUnit);
  if (!isPressure) {
    return {
      isPressureInstrument: false,
      allPressureProfiles: profiles,
      compatibleProfiles: [],
      suggestedProfile: null,
      selectedProfile: null,
      pvMinInProfileUnit: null,
      pvMaxInProfileUnit: null,
      profileUnit: profiles[0].unit || 'psig',
      coversRange: false,
      coversCalibratedDomain: false,
      reason: `A unidade da variável de processo (${pvUnit || 'não informada'}) não é uma grandeza de pressão compatível com os canais C1/C2/C3.`,
    };
  }

  const sortedProfiles = [...profiles].sort(
    (a, b) => Math.abs(a.rangeMax - a.rangeMin) - Math.abs(b.rangeMax - b.rangeMin),
  );
  const minRaw = Math.min(Number(rangeMin) || 0, Number(rangeMax) || 0);
  const maxRaw = Math.max(Number(rangeMin) || 0, Number(rangeMax) || 0);

  const compatibleProfiles: StandardMetrologicalProfile[] = [];
  for (const prof of sortedProfiles) {
    const convMin = convertPressureValue(minRaw, pvUnit, prof.unit);
    const convMax = convertPressureValue(maxRaw, pvUnit, prof.unit);
    if (convMin === null || convMax === null) continue;
    const calDom = getProfileCalibratedDomain(prof);
    const pMin = calDom.minCalibratedRef;
    const pMax = calDom.maxCalibratedRef;
    const eps = Math.max(1, Math.abs(pMax)) * 1e-6;
    if (convMin >= pMin - eps && convMax <= pMax + eps) {
      compatibleProfiles.push(prof);
    }
  }

  const suggestedProfile = compatibleProfiles.length > 0 ? compatibleProfiles[0] : null;
  const explicitMatch = preferredProfileId
    ? sortedProfiles.find((p) => p.id.toUpperCase() === String(preferredProfileId).trim().toUpperCase()) || null
    : null;
  const selectedProfile = explicitMatch || suggestedProfile || sortedProfiles[0] || null;
  const refUnit = selectedProfile?.unit || 'psig';
  const pvMinInProfileUnit = convertPressureValue(minRaw, pvUnit, refUnit);
  const pvMaxInProfileUnit = convertPressureValue(maxRaw, pvUnit, refUnit);

  const selDomain = getProfileCalibratedDomain(selectedProfile);
  const selectedCoversDomain = Boolean(
    selectedProfile &&
      pvMinInProfileUnit !== null &&
      pvMaxInProfileUnit !== null &&
      pvMinInProfileUnit >= selDomain.minCalibratedRef - 1e-5 &&
      pvMaxInProfileUnit <= selDomain.maxCalibratedRef + 1e-5,
  );

  const reason = selectedProfile
    ? selectedCoversDomain
      ? `Canal ${selectedProfile.id} (domínio calibrado ${selDomain.minCalibratedRef} a ${selDomain.maxCalibratedRef} ${selectedProfile.unit}, res. ${selectedProfile.resolution} ${selectedProfile.unit}, Cert. ${selectedProfile.certificateNumber}) cobre a faixa de ${minRaw} a ${maxRaw} ${pvUnit} (${pvMinInProfileUnit?.toFixed(3)} a ${pvMaxInProfileUnit?.toFixed(3)} ${refUnit}).`
      : `Atenção: O domínio metrológico calibrado do canal ${selectedProfile.id} (${selDomain.minCalibratedRef} a ${selDomain.maxCalibratedRef} ${selectedProfile.unit}) não cobre integralmente a faixa de ${minRaw} a ${maxRaw} ${pvUnit} (${pvMinInProfileUnit?.toFixed(3)} a ${pvMaxInProfileUnit?.toFixed(3)} ${refUnit}).`
    : 'Nenhum canal de pressão compatível encontrado.';

  return {
    isPressureInstrument: true,
    allPressureProfiles: sortedProfiles,
    compatibleProfiles,
    suggestedProfile,
    selectedProfile,
    pvMinInProfileUnit,
    pvMaxInProfileUnit,
    profileUnit: refUnit,
    coversRange: selectedCoversDomain,
    coversCalibratedDomain: selectedCoversDomain,
    reason,
  };
}

export function resolveElectricalProfileForSignal(options: {
  standard?: Partial<ReferenceStandard> | null;
  outputSignal?: string | null;
  preferredProfileId?: string | null;
  mode?: 'measure' | 'source';
}): StandardMetrologicalProfile | null {
  const { standard, outputSignal, preferredProfileId, mode = 'measure' } = options;
  const effectiveStd = resolveEffectiveStandardWithProfiles(standard);
  const profiles = Array.isArray(effectiveStd?.metrologicalProfiles)
    ? effectiveStd!.metrologicalProfiles
    : [];
  if (profiles.length === 0) return null;

  if (preferredProfileId) {
    const explicit = profiles.find(
      (p) => p && p.id.toLowerCase() === String(preferredProfileId).trim().toLowerCase(),
    );
    if (explicit) return explicit;
  }

  const sig = String(outputSignal || '4 a 20 mA DC (HART)').toLowerCase();
  const targetQuantity = sig.includes('0 a 10') || sig.includes('1 a 5') || sig.includes('vdc') || sig.includes('volt')
    ? 'voltage'
    : 'current';

  const exactMode = profiles.find(
    (p) => p && p.quantity === targetQuantity && p.mode === mode,
  );
  if (exactMode) return exactMode;

  return profiles.find((p) => p && p.quantity === targetQuantity) || null;
}

export interface InterpolatedProfilePointResult {
  profileId: string;
  certificateNumber: string;
  unit: string;
  targetValue: number;
  matchedReference: number;
  expandedUncertainty: number;
  kFactor: number;
  standardUncertainty: number;
  effectiveDegreesOfFreedom: number | 'infinite';
  resolution: number;
  correction: number | null;
  usedNearestPointFallbackForNullZero: boolean;
  zeroPointEstimationCriterion?: string;
  zeroPointEstimationJustification?: string;
  minCalibratedReference: number;
  maxCalibratedReference: number;
  isOutOfCalibratedDomain: boolean;
  outOfCalibratedDomainMessage?: string;
}

/**
 * Recupera / interpola os parâmetros metrológicos (U, k, veff, correção e resolução) de um perfil
 * do certificado RBC para um determinado valor na unidade do perfil.
 * Regras obrigatórias COMANINS / ISO 17025 (Seções 13.3 e 13.4):
 * - Valores null nos pontos de pressão zero indicam ausência de informação na tabela do certificado RBC
 *   e JAMAIS podem ser transformados em incerteza zero. Utiliza critério técnico conservador documentado
 *   (limite inferior de incerteza certificada do ponto adjacente calibrado do mesmo canal) sem declarar
 *   como valor emitido pelo laboratório acreditado em 0 psig.
 * - Não extrapola U, k ou correção fora do domínio metrologicamente calibrado [minCalibratedReference, maxCalibratedReference].
 */
export function interpolateProfilePointMetrological(
  profile: StandardMetrologicalProfile,
  targetValueInProfileUnit: number,
  options?: { allowExtrapolation?: boolean },
): InterpolatedProfilePointResult | null {
  if (!profile || !Array.isArray(profile.points) || profile.points.length === 0) {
    return null;
  }

  const sortedAll = [...profile.points].sort((a, b) => Number(a.reference) - Number(b.reference));
  const firstRawPoint = sortedAll[0];
  const lastRawPoint = sortedAll[sortedAll.length - 1];
  const minCalibratedReference = Number(firstRawPoint.reference);
  const maxCalibratedReference = Number(lastRawPoint.reference);
  const domainSpan = Math.max(1, Math.abs(maxCalibratedReference - minCalibratedReference));
  const domainEps = domainSpan * 1e-6;
  const profileResolution = Math.max(0, Number(profile.resolution) || 0);
  // Tolerância de fronteira compatível com a resolução e a incerteza certificada do ponto extremo
  // (ex.: ponto nominal 4,0000 mA vs referência certificada 4,00002 mA no Cert. R5255.08.26),
  // mantendo bloqueio estrito contra extrapolações reais fora da faixa calibrada.
  const minBoundaryTol = Math.max(
    domainEps,
    profileResolution,
    Number(firstRawPoint.expandedUncertainty) > 0 ? Number(firstRawPoint.expandedUncertainty) : 0,
  );
  const maxBoundaryTol = Math.max(
    domainEps,
    profileResolution,
    Number(lastRawPoint.expandedUncertainty) > 0 ? Number(lastRawPoint.expandedUncertainty) : 0,
  );

  const isOutOfCalibratedDomain =
    targetValueInProfileUnit < minCalibratedReference - minBoundaryTol ||
    targetValueInProfileUnit > maxCalibratedReference + maxBoundaryTol;

  const validUncertaintyPoints = sortedAll.filter(
    (pt) =>
      pt &&
      pt.expandedUncertainty !== null &&
      pt.expandedUncertainty !== undefined &&
      Number.isFinite(Number(pt.expandedUncertainty)) &&
      Number(pt.expandedUncertainty) > 0 &&
      pt.k !== null &&
      pt.k !== undefined &&
      Number.isFinite(Number(pt.k)) &&
      Number(pt.k) > 0,
  );

  if (validUncertaintyPoints.length === 0) {
    return null;
  }

  if (isOutOfCalibratedDomain && options?.allowExtrapolation !== true) {
    return {
      profileId: profile.id,
      certificateNumber: profile.certificateNumber,
      unit: profile.unit,
      targetValue: targetValueInProfileUnit,
      matchedReference: targetValueInProfileUnit < minCalibratedReference ? minCalibratedReference : maxCalibratedReference,
      expandedUncertainty: 0,
      kFactor: 2.0,
      standardUncertainty: 0,
      effectiveDegreesOfFreedom: 'infinite',
      resolution: Number(profile.resolution) || 0,
      correction: null,
      usedNearestPointFallbackForNullZero: false,
      minCalibratedReference,
      maxCalibratedReference,
      isOutOfCalibratedDomain: true,
      outOfCalibratedDomainMessage: `O valor ${targetValueInProfileUnit.toFixed(4)} ${profile.unit} está fora do domínio metrologicamente calibrado do perfil ${profile.id} ([${minCalibratedReference}; ${maxCalibratedReference}] ${profile.unit}, Cert. ${profile.certificateNumber}). Extrapolação não permitida.`,
    };
  }

  // Verifica se o ponto alvo coincide com um ponto cujo certificado traz expandedUncertainty === null (ex.: 0 psig)
  const exactRawMatch = sortedAll.find(
    (pt) => Math.abs(Number(pt.reference) - targetValueInProfileUnit) <= 1e-6,
  );
  const isTargetAtNullUncertaintyPoint = Boolean(
    exactRawMatch &&
      (exactRawMatch.expandedUncertainty === null ||
        exactRawMatch.expandedUncertainty === undefined ||
        !(Number(exactRawMatch.expandedUncertainty) > 0)),
  );

  // Correção: interpola ou recupera de todos os pontos que possuem correction numérico dentro do domínio calibrado
  let resolvedCorrection: number | null = null;
  if (exactRawMatch && exactRawMatch.correction !== null && exactRawMatch.correction !== undefined) {
    resolvedCorrection = Number(exactRawMatch.correction);
  } else {
    const corrPoints = sortedAll.filter(
      (pt) => pt.correction !== null && pt.correction !== undefined && Number.isFinite(Number(pt.correction)),
    );
    if (corrPoints.length > 0) {
      if (targetValueInProfileUnit <= Number(corrPoints[0].reference)) {
        resolvedCorrection = Number(corrPoints[0].correction);
      } else if (targetValueInProfileUnit >= Number(corrPoints[corrPoints.length - 1].reference)) {
        resolvedCorrection = Number(corrPoints[corrPoints.length - 1].correction);
      } else {
        for (let i = 0; i < corrPoints.length - 1; i++) {
          const low = corrPoints[i];
          const high = corrPoints[i + 1];
          const rLow = Number(low.reference);
          const rHigh = Number(high.reference);
          if (targetValueInProfileUnit >= rLow && targetValueInProfileUnit <= rHigh) {
            const ratio = rHigh > rLow ? (targetValueInProfileUnit - rLow) / (rHigh - rLow) : 0;
            resolvedCorrection =
              Number(low.correction) + ratio * (Number(high.correction) - Number(low.correction));
            break;
          }
        }
      }
    }
  }

  // Verifica match exato em ponto com U válido > 0
  const exactValidMatch = validUncertaintyPoints.find(
    (pt) => Math.abs(Number(pt.reference) - targetValueInProfileUnit) <= 1e-6,
  );

  const parseVeff = (pt: StandardMetrologicalProfilePoint): number | 'infinite' => {
    if (
      pt.degreesOfFreedomInfinite === true ||
      pt.effectiveDegreesOfFreedom === 'infinite' ||
      pt.effectiveDegreesOfFreedom === null ||
      pt.effectiveDegreesOfFreedom === undefined
    ) {
      return 'infinite';
    }
    const num = Number(pt.effectiveDegreesOfFreedom);
    return Number.isFinite(num) && num > 0 ? num : 'infinite';
  };

  if (exactValidMatch) {
    const uExp = Number(exactValidMatch.expandedUncertainty);
    const kVal = Number(exactValidMatch.k);
    return {
      profileId: profile.id,
      certificateNumber: profile.certificateNumber,
      unit: profile.unit,
      targetValue: targetValueInProfileUnit,
      matchedReference: Number(exactValidMatch.reference),
      expandedUncertainty: uExp,
      kFactor: kVal,
      standardUncertainty: uExp / kVal,
      effectiveDegreesOfFreedom: parseVeff(exactValidMatch),
      resolution: Number(profile.resolution) || 0,
      correction: resolvedCorrection,
      usedNearestPointFallbackForNullZero: false,
      minCalibratedReference,
      maxCalibratedReference,
      isOutOfCalibratedDomain,
    };
  }

  // Se estiver abaixo do menor ponto com U válido (ex.: 0 psig em C2/C3 onde 0 psig está na tabela com U=null)
  // ou acima do maior ponto com U válido
  const firstValid = validUncertaintyPoints[0];
  const lastValid = validUncertaintyPoints[validUncertaintyPoints.length - 1];

  if (targetValueInProfileUnit <= Number(firstValid.reference)) {
    const uExp = Number(firstValid.expandedUncertainty);
    const kVal = Number(firstValid.k);
    const hasLowerNullPoint = Number(firstRawPoint.reference) < Number(firstValid.reference) - domainEps;
    const isNullZero = isTargetAtNullUncertaintyPoint || hasLowerNullPoint;
    return {
      profileId: profile.id,
      certificateNumber: profile.certificateNumber,
      unit: profile.unit,
      targetValue: targetValueInProfileUnit,
      matchedReference: Number(firstValid.reference),
      expandedUncertainty: uExp,
      kFactor: kVal,
      standardUncertainty: uExp / kVal,
      effectiveDegreesOfFreedom: parseVeff(firstValid),
      resolution: Number(profile.resolution) || 0,
      correction: resolvedCorrection,
      usedNearestPointFallbackForNullZero: isNullZero,
      zeroPointEstimationCriterion: isNullZero
        ? 'Critério Técnico COMANINS (GUM Tipo B — Limite Inferior Certificável do Canal)'
        : undefined,
      zeroPointEstimationJustification: isNullZero
        ? `O Certificado RBC ${profile.certificateNumber} (Canal ${profile.id}) não declara U/k no ponto 0 ${profile.unit} (registrado como null no banco). Adotada conservadoramente a incerteza certificada do ponto calibrado adjacente do mesmo canal (${firstValid.reference} ${profile.unit}: U = ${uExp} ${profile.unit}, k = ${kVal.toFixed(2)}).`
        : undefined,
      minCalibratedReference,
      maxCalibratedReference,
      isOutOfCalibratedDomain,
    };
  }

  if (targetValueInProfileUnit >= Number(lastValid.reference)) {
    const uExp = Number(lastValid.expandedUncertainty);
    const kVal = Number(lastValid.k);
    return {
      profileId: profile.id,
      certificateNumber: profile.certificateNumber,
      unit: profile.unit,
      targetValue: targetValueInProfileUnit,
      matchedReference: Number(lastValid.reference),
      expandedUncertainty: uExp,
      kFactor: kVal,
      standardUncertainty: uExp / kVal,
      effectiveDegreesOfFreedom: parseVeff(lastValid),
      resolution: Number(profile.resolution) || 0,
      correction: resolvedCorrection,
      usedNearestPointFallbackForNullZero: isTargetAtNullUncertaintyPoint,
      minCalibratedReference,
      maxCalibratedReference,
      isOutOfCalibratedDomain,
    };
  }

  // Entre dois pontos válidos do certificado:
  for (let i = 0; i < validUncertaintyPoints.length - 1; i++) {
    const low = validUncertaintyPoints[i];
    const high = validUncertaintyPoints[i + 1];
    const rLow = Number(low.reference);
    const rHigh = Number(high.reference);
    if (targetValueInProfileUnit >= rLow && targetValueInProfileUnit <= rHigh) {
      const uLow = Number(low.expandedUncertainty);
      const kLow = Number(low.k);
      const stdULow = uLow / kLow;
      const vLow = parseVeff(low);

      const uHigh = Number(high.expandedUncertainty);
      const kHigh = Number(high.k);
      const stdUHigh = uHigh / kHigh;
      const vHigh = parseVeff(high);

      if (isTargetAtNullUncertaintyPoint) {
        // Quando o ponto exato tinha null no certificado (ex.: 0 psig no canal C1 entre -3 e +5 psig),
        // adota conservadoramente o ponto adjacente de maior incerteza padrão u = U/k (e menor veff)
        const pickHigh = stdUHigh > stdULow;
        const chosen = pickHigh ? high : low;
        const chosenU = Number(chosen.expandedUncertainty);
        const chosenK = Number(chosen.k);
        const chosenVeff =
          vLow !== 'infinite' && vHigh !== 'infinite'
            ? Math.min(vLow, vHigh)
            : vLow !== 'infinite'
              ? vLow
              : vHigh;
        return {
          profileId: profile.id,
          certificateNumber: profile.certificateNumber,
          unit: profile.unit,
          targetValue: targetValueInProfileUnit,
          matchedReference: Number(chosen.reference),
          expandedUncertainty: chosenU,
          kFactor: chosenK,
          standardUncertainty: chosenU / chosenK,
          effectiveDegreesOfFreedom: chosenVeff,
          resolution: Number(profile.resolution) || 0,
          correction: resolvedCorrection,
          usedNearestPointFallbackForNullZero: true,
          zeroPointEstimationCriterion:
            'Critério Técnico COMANINS (GUM Tipo B — Envelope Conservador dos Pontos Adjacentes do Canal)',
          zeroPointEstimationJustification: `O Certificado RBC ${profile.certificateNumber} (Canal ${profile.id}) não declara U/k no ponto 0 ${profile.unit} (registrado como null no banco). Adotada conservadoramente a maior incerteza padrão entre os pontos calibrados adjacentes (${rLow} e ${rHigh} ${profile.unit} -> ponto ${chosen.reference} ${profile.unit}: U = ${chosenU} ${profile.unit}, k = ${chosenK.toFixed(2)}).`,
          minCalibratedReference,
          maxCalibratedReference,
          isOutOfCalibratedDomain,
        };
      }

      const ratio = rHigh > rLow ? (targetValueInProfileUnit - rLow) / (rHigh - rLow) : 0;
      const interpU = uLow + ratio * (uHigh - uLow);
      const interpStdU = stdULow + ratio * (stdUHigh - stdULow);
      const interpK = interpStdU > 0 ? Number((interpU / interpStdU).toFixed(2)) : Math.max(kLow, kHigh);
      const conservativeVeff =
        vLow !== 'infinite' && vHigh !== 'infinite'
          ? Math.min(vLow, vHigh)
          : vLow !== 'infinite'
            ? vLow
            : vHigh;

      return {
        profileId: profile.id,
        certificateNumber: profile.certificateNumber,
        unit: profile.unit,
        targetValue: targetValueInProfileUnit,
        matchedReference: Number((rLow + ratio * (rHigh - rLow)).toFixed(4)),
        expandedUncertainty: Number(interpU.toFixed(6)),
        kFactor: interpK,
        standardUncertainty: interpStdU,
        effectiveDegreesOfFreedom: conservativeVeff,
        resolution: Number(profile.resolution) || 0,
        correction: resolvedCorrection,
        usedNearestPointFallbackForNullZero: false,
        minCalibratedReference,
        maxCalibratedReference,
        isOutOfCalibratedDomain,
      };
    }
  }

  return null;
}

export function getTransmitterSignalParameters(signal?: string | null): {
  zero: number;
  full: number;
  lrv: number;
  urv: number;
  span: number;
  unit: string;
  label: string;
} {
  const s = String(signal || '4 a 20 mA DC (HART)');
  if (s.includes('0 a 10')) {
    return {
      zero: 0.0,
      full: 10.0,
      lrv: 0.0,
      urv: 10.0,
      span: 10.0,
      unit: 'V',
      label: 'LRV = 0,000 V | URV = 10,000 V | Span = 10,000 V',
    };
  }
  if (s.includes('1 a 5')) {
    return {
      zero: 1.0,
      full: 5.0,
      lrv: 1.0,
      urv: 5.0,
      span: 4.0,
      unit: 'V',
      label: 'LRV = 1,000 V | URV = 5,000 V | Span = 4,000 V',
    };
  }
  return {
    zero: 4.0,
    full: 20.0,
    lrv: 4.0,
    urv: 20.0,
    span: 16.0,
    unit: 'mA',
    label: 'LRV = 4,000 mA | URV = 20,000 mA | Span = 16,000 mA',
  };
}

export interface TransmitterCurveEvaluationOptions {
  points: any[];
  configuredCycleCount?: number;
  pvMin: number;
  pvMax: number;
  pvUnit?: string | null;
  outputSignal?: string | null;
  mpePercent?: number;
  subdivision?: number;
  standards?: ReferenceStandard[];
  selectedPressureProfileId?: string | null;
  selectedElectricalProfileId?: string | null;
  enforceConfiguredCycles?: boolean;
  standardCorrectionAppliedInMeasurement?: boolean;
  allowLegacy4To1Fallback?: boolean;
}

export interface TransmitterCurveEvaluationResult {
  points: TransmitterCalibrationPoint[];
  executedCycleCount: number;
  configuredCycleCount: number;
  isHistoricalSingleCycle: boolean;
  allRequiredReadingsFilled: boolean;
  missingReadingMessage: string;
  allPointsPass: boolean;
  firstFailureMessage: string;
  maxErrorAbsolute: number;
  maxErrorPercentSpan: number;
  maxHysteresis: number;
  maxHysteresisPercent: number;
  maxRepeatability: number;
  maxRepeatabilityPercent: number;
  maxExpandedUncertainty: number;
  maxExpandedUncertaintyPercentSpan: number;
  dominantCoverageFactorK: number;
  dominantEffectiveDegreesOfFreedom: number | 'infinite';
  coverageProbabilityPercent: number;
  selectedPressureProfile: StandardMetrologicalProfile | null;
  selectedElectricalProfile: StandardMetrologicalProfile | null;
  hasCertifiedPressureStandardContribution: boolean;
  hasCertifiedElectricalStandardContribution: boolean;
  hasOutOfCalibratedDomainPoints: boolean;
  uncertaintyBudgetComplete: boolean;
  hasMissingStandardUncertaintyData: boolean;
  missingStandardUncertaintyWarning?: string;
  uncertaintyAlgorithmVersion: string;
}

/**
 * Motor metrológico completo para calibração de transmissores (1, 2 ou 3 ciclos completos),
 * compatível com registros históricos de 1 ciclo e com o padrão multifuncional Presys BPC-070-36.
 */
export function evaluateTransmitterCalibrationCurve(
  options: TransmitterCurveEvaluationOptions,
): TransmitterCurveEvaluationResult {
  const {
    points,
    pvMin,
    pvMax,
    pvUnit,
    outputSignal,
    mpePercent = 0.5,
    subdivision,
    standards = [],
    selectedPressureProfileId,
    selectedElectricalProfileId,
    enforceConfiguredCycles = false,
    standardCorrectionAppliedInMeasurement = false,
    allowLegacy4To1Fallback = false,
  } = options;

  const sigCfg = getTransmitterSignalParameters(outputSignal);
  const pvSpan = Math.abs(Number(pvMax) - Number(pvMin)) || 1;
  const sensitivityCoeffPvToOutput = sigCfg.span / pvSpan;
  const effectiveMpe = Number(mpePercent) > 0 ? Number(mpePercent) : 0.5;
  const isPressureTransmitter = isRecognizedPressureUnit(pvUnit);

  // Detecta se é um registro histórico de 1 ciclo ou calibração de 2/3 ciclos
  const rawPts = Array.isArray(points) ? points : [];
  const hasAnyCycle3Input = rawPts.some((tp) => {
    const c3 = Array.isArray(tp?.cycles) ? tp.cycles.find((c: any) => c?.cycleNumber === 3) : null;
    return (
      parseOptionalFiniteNumber(tp?.measuredMaAsc3) !== undefined ||
      parseOptionalFiniteNumber(tp?.measuredMaDesc3) !== undefined ||
      parseOptionalFiniteNumber(c3?.ascending) !== undefined ||
      parseOptionalFiniteNumber(c3?.descending) !== undefined
    );
  });
  const hasAnyCycle2Input = rawPts.some((tp) => {
    const c2 = Array.isArray(tp?.cycles) ? tp.cycles.find((c: any) => c?.cycleNumber === 2) : null;
    return (
      parseOptionalFiniteNumber(tp?.measuredMaAsc2) !== undefined ||
      parseOptionalFiniteNumber(tp?.measuredMaDesc2) !== undefined ||
      parseOptionalFiniteNumber(c2?.ascending) !== undefined ||
      parseOptionalFiniteNumber(c2?.descending) !== undefined
    );
  });

  const configuredCycleCount =
    options.configuredCycleCount !== undefined && options.configuredCycleCount >= 1
      ? options.configuredCycleCount
      : hasAnyCycle3Input
        ? 3
        : hasAnyCycle2Input || enforceConfiguredCycles
          ? 2
          : 1;

  // Resolve perfis do padrão multifuncional (ex.: BPC-070-36) se presente entre os padrões selecionados
  const resolvedStandards = standards
    .filter(Boolean)
    .map((s) => resolveEffectiveStandardWithProfiles(s) as ReferenceStandard);
  const multifunctionalStd =
    resolvedStandards.find((s) => hasMultifunctionalMetrologicalProfiles(s)) ||
    resolvedStandards.find((s) => Array.isArray(s?.metrologicalProfiles) && s.metrologicalProfiles.length > 0) ||
    null;

  const pressureSuggestion = multifunctionalStd
    ? suggestPressureProfileForTransmitter({
        standard: multifunctionalStd,
        rangeMin: pvMin,
        rangeMax: pvMax,
        pvUnit,
        preferredProfileId: selectedPressureProfileId,
      })
    : null;

  const selectedPressureProfile = pressureSuggestion?.selectedProfile || null;
  const selectedElectricalProfile = multifunctionalStd
    ? resolveElectricalProfileForSignal({
        standard: multifunctionalStd,
        outputSignal,
        preferredProfileId: selectedElectricalProfileId,
        mode: 'measure',
      })
    : null;

  let allRequiredReadingsFilled = rawPts.length > 0;
  let missingReadingMessage = rawPts.length === 0 ? 'Não há pontos de calibração gerados para o transmissor.' : '';
  let allPointsPass = true;
  let firstFailureMessage = '';

  let maxErrorAbsolute = 0;
  let maxErrorPercentSpan = 0;
  let maxHysteresis = 0;
  let maxHysteresisPercent = 0;
  let maxRepeatability = 0;
  let maxRepeatabilityPercent = 0;
  let maxExpandedUncertainty = 0;
  let maxExpandedUncertaintyPercentSpan = 0;
  let dominantCoverageFactorK = 2.0;
  let dominantEffectiveDegreesOfFreedom: number | 'infinite' = 'infinite';
  let maxObservedCycles = 1;

  let allPointsHaveCertifiedPressureStd = rawPts.length > 0;
  let allPointsHaveCertifiedElectricalStd = rawPts.length > 0;
  let hasOutOfCalibratedDomainPoints = false;
  const budgetWarnings: string[] = [];

  const computeExpectedOutputForPv = (pvVal: number): number => {
    return sigCfg.zero + ((pvVal - Number(pvMin)) / pvSpan) * sigCfg.span;
  };

  const evaluatedPoints: TransmitterCalibrationPoint[] = rawPts.map((tp: any) => {
    const nominalPv = Number(tp.nominalPv) || 0;
    const expectedMaRaw =
      tp.expectedMa !== undefined && Number.isFinite(Number(tp.expectedMa))
        ? Number(tp.expectedMa)
        : computeExpectedOutputForPv(nominalPv);
    const expectedMa = Number(expectedMaRaw.toFixed(4));

    const existingCycles: any[] = Array.isArray(tp.cycles) ? tp.cycles : [];
    const getCycleRaw = (cycleNum: number) => {
      const fromArr = existingCycles.find((c) => Number(c?.cycleNumber) === cycleNum);
      if (cycleNum === 1) {
        return {
          rawAsc: tp.measuredMaAsc !== undefined && tp.measuredMaAsc !== '' ? tp.measuredMaAsc : fromArr?.ascending,
          rawDesc: tp.measuredMaDesc !== undefined && tp.measuredMaDesc !== '' ? tp.measuredMaDesc : fromArr?.descending,
          rawPvAsc: tp.appliedPvAsc1 !== undefined && tp.appliedPvAsc1 !== '' ? tp.appliedPvAsc1 : fromArr?.appliedPvAscending,
          rawPvDesc: tp.appliedPvDesc1 !== undefined && tp.appliedPvDesc1 !== '' ? tp.appliedPvDesc1 : fromArr?.appliedPvDescending,
        };
      }
      if (cycleNum === 2) {
        return {
          rawAsc: tp.measuredMaAsc2 !== undefined && tp.measuredMaAsc2 !== '' ? tp.measuredMaAsc2 : fromArr?.ascending,
          rawDesc: tp.measuredMaDesc2 !== undefined && tp.measuredMaDesc2 !== '' ? tp.measuredMaDesc2 : fromArr?.descending,
          rawPvAsc: tp.appliedPvAsc2 !== undefined && tp.appliedPvAsc2 !== '' ? tp.appliedPvAsc2 : fromArr?.appliedPvAscending,
          rawPvDesc: tp.appliedPvDesc2 !== undefined && tp.appliedPvDesc2 !== '' ? tp.appliedPvDesc2 : fromArr?.appliedPvDescending,
        };
      }
      return {
        rawAsc: tp.measuredMaAsc3 !== undefined && tp.measuredMaAsc3 !== '' ? tp.measuredMaAsc3 : fromArr?.ascending,
        rawDesc: tp.measuredMaDesc3 !== undefined && tp.measuredMaDesc3 !== '' ? tp.measuredMaDesc3 : fromArr?.descending,
        rawPvAsc: tp.appliedPvAsc3 !== undefined && tp.appliedPvAsc3 !== '' ? tp.appliedPvAsc3 : fromArr?.appliedPvAscending,
        rawPvDesc: tp.appliedPvDesc3 !== undefined && tp.appliedPvDesc3 !== '' ? tp.appliedPvDesc3 : fromArr?.appliedPvDescending,
      };
    };

    const cycles: TransmitterCalibrationCycle[] = [];
    const normalizedAscReadings: number[] = [];
    const normalizedDescReadings: number[] = [];
    const cycleHysteresisRawList: number[] = [];
    const cycleHysteresisList: number[] = [];

    for (let c = 1; c <= configuredCycleCount; c++) {
      const { rawAsc, rawDesc, rawPvAsc, rawPvDesc } = getCycleRaw(c);
      const ascVal = parseOptionalFiniteNumber(rawAsc);
      const descVal = parseOptionalFiniteNumber(rawDesc);
      const pvAscVal = parseOptionalFiniteNumber(rawPvAsc);
      const pvDescVal = parseOptionalFiniteNumber(rawPvDesc);

      if (ascVal === undefined || descVal === undefined) {
        if (enforceConfiguredCycles || c <= configuredCycleCount) {
          allRequiredReadingsFilled = false;
          if (!missingReadingMessage) {
            missingReadingMessage = `Preencha todas as leituras obrigatórias do ${c}º ciclo (Ascendente ${c} e Descendente ${c} em ${sigCfg.unit}) para o ponto ${tp.percent}% (${nominalPv} ${pvUnit || ''}).`;
          }
        }
      }

      // Se a variável aplicada diferir do PV nominal, corrige a leitura para a referência nominal equivalente:
      // y* = y_medido + (E(PV_nominal) - E(PV_aplicada)) mantendo precisão total de ponto flutuante (Seção 13.6)
      const effectivePvAsc = pvAscVal !== undefined ? pvAscVal : nominalPv;
      const effectivePvDesc = pvDescVal !== undefined ? pvDescVal : nominalPv;
      const expectedAtPvAsc = computeExpectedOutputForPv(effectivePvAsc);
      const expectedAtPvDesc = computeExpectedOutputForPv(effectivePvDesc);

      const adjAsc = ascVal !== undefined ? ascVal + (expectedMaRaw - expectedAtPvAsc) : undefined;
      const adjDesc = descVal !== undefined ? descVal + (expectedMaRaw - expectedAtPvDesc) : undefined;

      if (adjAsc !== undefined) normalizedAscReadings.push(adjAsc);
      if (adjDesc !== undefined) normalizedDescReadings.push(adjDesc);

      let cycHyst: number | undefined = undefined;
      let cycHystPct: number | undefined = undefined;
      if (adjAsc !== undefined && adjDesc !== undefined) {
        const cycHystRaw = Math.abs(adjAsc - adjDesc);
        cycHyst = Number(cycHystRaw.toFixed(4));
        cycHystPct = Number(((cycHystRaw / sigCfg.span) * 100).toFixed(3));
        cycleHysteresisRawList.push(cycHystRaw);
        cycleHysteresisList.push(cycHyst);
        maxObservedCycles = Math.max(maxObservedCycles, c);
      }

      if (ascVal !== undefined || descVal !== undefined || c <= configuredCycleCount) {
        cycles.push({
          cycleNumber: c,
          ascending: ascVal,
          descending: descVal,
          appliedPvAscending: pvAscVal,
          appliedPvDescending: pvDescVal,
          hysteresis: cycHyst,
          hysteresisPercent: cycHystPct,
        });
      }
    }

    const nAsc = normalizedAscReadings.length;
    const nDesc = normalizedDescReadings.length;
    const nTotal = nAsc + nDesc;

    // Mantém precisão total de ponto flutuante nos intermediários (Seção 13.6)
    const meanAscendingRaw =
      nAsc > 0 ? normalizedAscReadings.reduce((s, v) => s + v, 0) / nAsc : undefined;
    const meanDescendingRaw =
      nDesc > 0 ? normalizedDescReadings.reduce((s, v) => s + v, 0) / nDesc : undefined;

    const meanAscending =
      meanAscendingRaw !== undefined ? Number(meanAscendingRaw.toFixed(4)) : undefined;
    const meanDescending =
      meanDescendingRaw !== undefined ? Number(meanDescendingRaw.toFixed(4)) : undefined;

    const allNormalized = [...normalizedAscReadings, ...normalizedDescReadings];
    const meanReadingRaw =
      nTotal > 0 ? allNormalized.reduce((s, v) => s + v, 0) / nTotal : 0;
    const meanReading = nTotal > 0 ? Number(meanReadingRaw.toFixed(4)) : 0;

    const errMaRaw = nTotal > 0 ? meanReadingRaw - expectedMaRaw : 0;
    const errMa = nTotal > 0 ? Number(errMaRaw.toFixed(4)) : 0;
    const errPercentSpanRaw = nTotal > 0 ? (errMaRaw / sigCfg.span) * 100 : 0;
    const errPercentSpan = nTotal > 0 ? Number(errPercentSpanRaw.toFixed(2)) : 0;

    // Histerese máxima no ponto (diferença absoluta entre subida e descida do mesmo ciclo)
    const pointHysteresisRaw =
      cycleHysteresisRawList.length > 0 ? Math.max(...cycleHysteresisRawList) : 0;
    const pointHysteresis = Number(pointHysteresisRaw.toFixed(4));
    const pointHysteresisPercent = Number(((pointHysteresisRaw / sigCfg.span) * 100).toFixed(3));

    // Repetibilidade por direção (comparando leituras de ciclos diferentes na mesma direção)
    const repeatabilityAscendingRaw =
      nAsc >= 2 ? Math.max(...normalizedAscReadings) - Math.min(...normalizedAscReadings) : 0;
    const repeatabilityDescendingRaw =
      nDesc >= 2 ? Math.max(...normalizedDescReadings) - Math.min(...normalizedDescReadings) : 0;
    const repeatabilityAscending = Number(repeatabilityAscendingRaw.toFixed(4));
    const repeatabilityDescending = Number(repeatabilityDescendingRaw.toFixed(4));
    const pointRepeatabilityRaw = Math.max(repeatabilityAscendingRaw, repeatabilityDescendingRaw);
    const pointRepeatability = Number(pointRepeatabilityRaw.toFixed(4));
    const pointRepeatabilityPercent = Number(((pointRepeatabilityRaw / sigCfg.span) * 100).toFixed(3));

    // Incerteza Tipo A (uA) e graus de liberdade por direção (Seção 13.7):
    // calculada estritamente a partir das variâncias experimentais não arredondadas dentro de cada direção
    const varAsc =
      nAsc >= 2 && meanAscendingRaw !== undefined
        ? normalizedAscReadings.reduce((acc, v) => acc + Math.pow(v - meanAscendingRaw, 2), 0) / (nAsc - 1)
        : 0;
    const varDesc =
      nDesc >= 2 && meanDescendingRaw !== undefined
        ? normalizedDescReadings.reduce((acc, v) => acc + Math.pow(v - meanDescendingRaw, 2), 0) / (nDesc - 1)
        : 0;

    let uA = 0;
    let vA = 0;
    let wsDenomTypeA = 0;
    if (nAsc >= 2 && nDesc >= 2) {
      // Contribuições direcionais ponderadas pela fração de leituras na média geral (1/2 para nAsc == nDesc)
      const wAsc = nAsc / nTotal;
      const wDesc = nDesc / nTotal;
      const uAAscSq = Math.pow(wAsc, 2) * (varAsc / nAsc);
      const uADescSq = Math.pow(wDesc, 2) * (varDesc / nDesc);
      const vAsc = nAsc - 1;
      const vDesc = nDesc - 1;
      uA = Math.sqrt(uAAscSq + uADescSq);
      wsDenomTypeA =
        (uAAscSq > 0 ? Math.pow(uAAscSq, 2) / vAsc : 0) +
        (uADescSq > 0 ? Math.pow(uADescSq, 2) / vDesc : 0);
      vA =
        wsDenomTypeA > 0
          ? Number((Math.pow(uA, 4) / wsDenomTypeA).toFixed(2))
          : vAsc + vDesc;
    } else if (nAsc >= 2) {
      uA = Math.sqrt(varAsc / nAsc);
      vA = nAsc - 1;
      wsDenomTypeA = uA > 0 ? Math.pow(uA, 4) / vA : 0;
    } else if (nDesc >= 2) {
      uA = Math.sqrt(varDesc / nDesc);
      vA = nDesc - 1;
      wsDenomTypeA = uA > 0 ? Math.pow(uA, 4) / vA : 0;
    }

    // Contribuições de Incerteza Tipo B (todas convertidas para a unidade do sinal de saída: mA ou V):
    const typeBComponents: TransmitterTypeBComponent[] = [];
    let pointHasCertifiedPressure = !isPressureTransmitter;
    let pointHasCertifiedElectrical = false;

    // 1. Padrão de Pressão / Variável Primária (via perfil metrológico C1/C2/C3 do BPC-070-36)
    if (selectedPressureProfile) {
      const pvInProfUnit = convertPressureValue(nominalPv, pvUnit, selectedPressureProfile.unit);
      const profSpanInPvUnit = convertPressureValue(
        Math.abs(selectedPressureProfile.rangeMax - selectedPressureProfile.rangeMin),
        selectedPressureProfile.unit,
        pvUnit,
      );
      const unitFactorProfToPv =
        profSpanInPvUnit !== null && Math.abs(selectedPressureProfile.rangeMax - selectedPressureProfile.rangeMin) > 0
          ? profSpanInPvUnit / Math.abs(selectedPressureProfile.rangeMax - selectedPressureProfile.rangeMin)
          : 1;
      // Coeficiente de sensibilidade c_PV (unid. saída / unid. perfil de pressão)
      const cProfileToOutput = sensitivityCoeffPvToOutput * unitFactorProfToPv;

      const interpPress =
        pvInProfUnit !== null
          ? interpolateProfilePointMetrological(selectedPressureProfile, pvInProfUnit, {
              allowExtrapolation: false,
            })
          : null;

      if (interpPress) {
        if (interpPress.isOutOfCalibratedDomain) {
          hasOutOfCalibratedDomainPoints = true;
          pointHasCertifiedPressure = false;
          if (interpPress.outOfCalibratedDomainMessage && !budgetWarnings.includes(interpPress.outOfCalibratedDomainMessage)) {
            budgetWarnings.push(interpPress.outOfCalibratedDomainMessage);
          }
        } else if (interpPress.standardUncertainty > 0) {
          pointHasCertifiedPressure = true;
          const uStdPressOut = interpPress.standardUncertainty * cProfileToOutput;
          typeBComponents.push({
            id: 'std_pressure_cert',
            label: `Incerteza do Certificado de Pressão (${selectedPressureProfile.id})`,
            source: interpPress.usedNearestPointFallbackForNullZero
              ? `Cert. RBC ${selectedPressureProfile.certificateNumber} — Canal ${selectedPressureProfile.id} (Estimativa técnica conservadora no ponto zero)`
              : `Cert. RBC ${selectedPressureProfile.certificateNumber} — Canal ${selectedPressureProfile.id}`,
            certificateNumber: selectedPressureProfile.certificateNumber,
            profileId: selectedPressureProfile.id,
            rawValue: interpPress.expandedUncertainty,
            rawUnit: selectedPressureProfile.unit,
            kFactor: interpPress.kFactor,
            divisorDescription: `k = ${interpPress.kFactor.toFixed(2)} (Normal)`,
            sensitivityCoefficient: Number(cProfileToOutput.toFixed(6)),
            standardUncertaintyOutputUnit: uStdPressOut,
            degreesOfFreedom: interpPress.effectiveDegreesOfFreedom,
            referenceCorrection: interpPress.correction,
            usedNearestPointFallbackForNullZero: interpPress.usedNearestPointFallbackForNullZero,
            zeroPointEstimationCriterion: interpPress.zeroPointEstimationCriterion,
            zeroPointEstimationJustification: interpPress.zeroPointEstimationJustification,
          });

          // Seção 13.5: Quando a correção de referência do padrão não foi pré-aplicada durante a medição,
          // incorpora o erro sistemático não corrigido como componente retangular |C|/√3 sem dupla aplicação
          if (
            !standardCorrectionAppliedInMeasurement &&
            interpPress.correction !== null &&
            Number.isFinite(interpPress.correction) &&
            Math.abs(interpPress.correction) > 0
          ) {
            const absCorr = Math.abs(interpPress.correction);
            const uCorrPressOut = (absCorr / Math.sqrt(3)) * cProfileToOutput;
            typeBComponents.push({
              id: 'std_pressure_corr',
              label: `Correção de Referência Não Aplicada (${selectedPressureProfile.id})`,
              source: `Correção do Cert. ${selectedPressureProfile.certificateNumber} (${interpPress.correction} ${selectedPressureProfile.unit}) tratada no orçamento GUM`,
              certificateNumber: selectedPressureProfile.certificateNumber,
              profileId: selectedPressureProfile.id,
              rawValue: absCorr,
              rawUnit: selectedPressureProfile.unit,
              divisorDescription: '√3 (Retangular — Erro sistemático não corrigido)',
              sensitivityCoefficient: Number(cProfileToOutput.toFixed(6)),
              standardUncertaintyOutputUnit: uCorrPressOut,
              degreesOfFreedom: 'infinite',
              referenceCorrection: interpPress.correction,
              uncorrectedSystematicErrorIncluded: true,
            });
          }

          if (interpPress.resolution > 0) {
            const uResPressOut = (interpPress.resolution / (2 * Math.sqrt(3))) * cProfileToOutput;
            typeBComponents.push({
              id: 'std_pressure_res',
              label: `Resolução do Canal de Pressão (${selectedPressureProfile.id})`,
              source: `Resolução ${interpPress.resolution} ${selectedPressureProfile.unit}`,
              certificateNumber: selectedPressureProfile.certificateNumber,
              profileId: selectedPressureProfile.id,
              rawValue: interpPress.resolution,
              rawUnit: selectedPressureProfile.unit,
              divisorDescription: '2·√3 (Retangular)',
              sensitivityCoefficient: Number(cProfileToOutput.toFixed(6)),
              standardUncertaintyOutputUnit: uResPressOut,
              degreesOfFreedom: 'infinite',
            });
          }
        }
      }
    }

    // 2. Padrão Elétrico (via perfil mA-measure ou V-measure do BPC-070-36)
    if (selectedElectricalProfile) {
      const interpElec = interpolateProfilePointMetrological(selectedElectricalProfile, expectedMaRaw, {
        allowExtrapolation: false,
      });
      if (interpElec) {
        if (interpElec.isOutOfCalibratedDomain) {
          hasOutOfCalibratedDomainPoints = true;
          pointHasCertifiedElectrical = false;
          if (interpElec.outOfCalibratedDomainMessage && !budgetWarnings.includes(interpElec.outOfCalibratedDomainMessage)) {
            budgetWarnings.push(interpElec.outOfCalibratedDomainMessage);
          }
        } else if (interpElec.standardUncertainty > 0) {
          pointHasCertifiedElectrical = true;
          typeBComponents.push({
            id: 'std_electrical_cert',
            label: `Incerteza do Certificado Elétrico (${selectedElectricalProfile.id})`,
            source: `Cert. RBC ${selectedElectricalProfile.certificateNumber} — Perfil ${selectedElectricalProfile.id}`,
            certificateNumber: selectedElectricalProfile.certificateNumber,
            profileId: selectedElectricalProfile.id,
            rawValue: interpElec.expandedUncertainty,
            rawUnit: selectedElectricalProfile.unit,
            kFactor: interpElec.kFactor,
            divisorDescription: `k = ${interpElec.kFactor.toFixed(2)} (Normal)`,
            sensitivityCoefficient: 1,
            standardUncertaintyOutputUnit: interpElec.standardUncertainty,
            degreesOfFreedom: interpElec.effectiveDegreesOfFreedom,
            referenceCorrection: interpElec.correction,
            usedNearestPointFallbackForNullZero: interpElec.usedNearestPointFallbackForNullZero,
          });

          // Seção 13.5: Correção elétrica não aplicada na indicação bruta -> componente |C|/√3
          if (
            !standardCorrectionAppliedInMeasurement &&
            interpElec.correction !== null &&
            Number.isFinite(interpElec.correction) &&
            Math.abs(interpElec.correction) > 0
          ) {
            const absCorrElec = Math.abs(interpElec.correction);
            typeBComponents.push({
              id: 'std_electrical_corr',
              label: `Correção Elétrica de Referência Não Aplicada (${selectedElectricalProfile.id})`,
              source: `Correção do Cert. ${selectedElectricalProfile.certificateNumber} (${interpElec.correction} ${selectedElectricalProfile.unit}) tratada no orçamento GUM`,
              certificateNumber: selectedElectricalProfile.certificateNumber,
              profileId: selectedElectricalProfile.id,
              rawValue: absCorrElec,
              rawUnit: selectedElectricalProfile.unit,
              divisorDescription: '√3 (Retangular — Erro sistemático não corrigido)',
              sensitivityCoefficient: 1,
              standardUncertaintyOutputUnit: absCorrElec / Math.sqrt(3),
              degreesOfFreedom: 'infinite',
              referenceCorrection: interpElec.correction,
              uncorrectedSystematicErrorIncluded: true,
            });
          }

          if (interpElec.resolution > 0) {
            const uResElec = interpElec.resolution / (2 * Math.sqrt(3));
            typeBComponents.push({
              id: 'std_electrical_res',
              label: `Resolução da Medição Elétrica (${selectedElectricalProfile.id})`,
              source: `Resolução ${interpElec.resolution} ${selectedElectricalProfile.unit}`,
              certificateNumber: selectedElectricalProfile.certificateNumber,
              profileId: selectedElectricalProfile.id,
              rawValue: interpElec.resolution,
              rawUnit: selectedElectricalProfile.unit,
              divisorDescription: '2·√3 (Retangular)',
              sensitivityCoefficient: 1,
              standardUncertaintyOutputUnit: uResElec,
              degreesOfFreedom: 'infinite',
            });
          }
        }
      }
    }

    // 3. Padrões adicionais (B ou C) ou Padrões simples externos (sem perfis multifuncionais)
    const nonProfileStandards = standards.filter(
      (s) => s && (!multifunctionalStd || s.id !== multifunctionalStd.id),
    );
    const activeSimpleStandards = !multifunctionalStd ? standards.filter(Boolean) : nonProfileStandards;

    let simpleStdCertifiedCount = 0;
    for (const s of activeSimpleStandards) {
      const rawU = parseOptionalFiniteNumber(s.expandedUncertainty);
      const rawK = parseOptionalFiniteNumber(s.kFactor) || 2.0;
      const rawRes = parseOptionalFiniteNumber(s.resolution);
      const rawDrift = parseOptionalFiniteNumber(s.drift);

      if (rawU !== undefined && rawU > 0) {
        simpleStdCertifiedCount += 1;
        const uInOut =
          s.uncertaintyUnit === '%'
            ? (rawU * sigCfg.span) / 100
            : rawU;
        typeBComponents.push({
          id: `std_cert_${s.id}`,
          label: `Incerteza do Padrão (${s.identification || s.certificateNumber})`,
          source: `Cert. ${s.certificateNumber} (${s.rbcLab})`,
          certificateNumber: s.certificateNumber,
          rawValue: rawU,
          rawUnit: s.uncertaintyUnit === '%' ? '% Span' : sigCfg.unit,
          kFactor: rawK,
          divisorDescription: `k = ${rawK.toFixed(2)} (Normal)`,
          sensitivityCoefficient: 1,
          standardUncertaintyOutputUnit: uInOut / rawK,
          degreesOfFreedom: 'infinite',
        });

        const stdTypeLower = String(s.instrumentType || '').toLowerCase();
        const isElecStd =
          stdTypeLower.includes('multimetro') ||
          stdTypeLower.includes('multímetro') ||
          stdTypeLower.includes('elétric') ||
          stdTypeLower.includes('eletric') ||
          stdTypeLower.includes('miliamper') ||
          stdTypeLower.includes('corrente') ||
          stdTypeLower.includes('tensão') ||
          stdTypeLower.includes('tensao');
        const isPressStd =
          stdTypeLower.includes('pressão') ||
          stdTypeLower.includes('pressao') ||
          stdTypeLower.includes('manômetro') ||
          stdTypeLower.includes('manometro') ||
          stdTypeLower.includes('calibrador');

        if (isElecStd) pointHasCertifiedElectrical = true;
        if (isPressStd) pointHasCertifiedPressure = true;
      }
      if (rawRes !== undefined && rawRes > 0) {
        typeBComponents.push({
          id: `std_res_${s.id}`,
          label: `Resolução do Padrão (${s.identification || s.certificateNumber})`,
          source: `Resolução cadastrada`,
          certificateNumber: s.certificateNumber,
          rawValue: rawRes,
          rawUnit: sigCfg.unit,
          divisorDescription: '2·√3 (Retangular)',
          sensitivityCoefficient: 1,
          standardUncertaintyOutputUnit: rawRes / (2 * Math.sqrt(3)),
          degreesOfFreedom: 'infinite',
        });
      }
      if (rawDrift !== undefined && rawDrift > 0) {
        typeBComponents.push({
          id: `std_drift_${s.id}`,
          label: `Deriva do Padrão (${s.identification || s.certificateNumber})`,
          source: `Deriva cadastrada`,
          certificateNumber: s.certificateNumber,
          rawValue: rawDrift,
          rawUnit: sigCfg.unit,
          divisorDescription: '√3 (Retangular)',
          sensitivityCoefficient: 1,
          standardUncertaintyOutputUnit: rawDrift / Math.sqrt(3),
          degreesOfFreedom: 'infinite',
        });
      }
    }

    if (!multifunctionalStd && simpleStdCertifiedCount >= 2) {
      pointHasCertifiedPressure = true;
      pointHasCertifiedElectrical = true;
    } else if (!multifunctionalStd && !isPressureTransmitter && simpleStdCertifiedCount >= 1) {
      pointHasCertifiedPressure = true;
      pointHasCertifiedElectrical = true;
    }

    // Se também houver deriva cadastrada no padrão multifuncional
    if (multifunctionalStd) {
      const multiDrift = parseOptionalFiniteNumber(multifunctionalStd.drift);
      if (multiDrift !== undefined && multiDrift > 0) {
        typeBComponents.push({
          id: `std_drift_${multifunctionalStd.id}`,
          label: `Deriva / Estabilidade (${multifunctionalStd.identification || multifunctionalStd.certificateNumber})`,
          source: `Deriva cadastrada`,
          certificateNumber: multifunctionalStd.certificateNumber,
          rawValue: multiDrift,
          rawUnit: sigCfg.unit,
          divisorDescription: '√3 (Retangular)',
          sensitivityCoefficient: 1,
          standardUncertaintyOutputUnit: multiDrift / Math.sqrt(3),
          degreesOfFreedom: 'infinite',
        });
      }
    }

    // Seções 13.1 e 13.2: Validar separadamente presença de padrão de pressão e padrão elétrico
    if (!pointHasCertifiedPressure) {
      allPointsHaveCertifiedPressureStd = false;
    }
    if (!pointHasCertifiedElectrical) {
      allPointsHaveCertifiedElectricalStd = false;
    }

    // Fallback 4:1 removido para novos certificados definitivos de transmissores (Seção 13.1)
    if ((!pointHasCertifiedPressure || !pointHasCertifiedElectrical) && allowLegacy4To1Fallback) {
      const fallbackUExp = ((effectiveMpe / 100) * sigCfg.span) / 4;
      typeBComponents.push({
        id: 'std_fallback_4to1',
        label: 'Estimativa Conservadora Legada (4:1 sobre EMA)',
        source: 'Compatibilidade exclusiva para pré-visualização legada',
        rawValue: Number(fallbackUExp.toFixed(5)),
        rawUnit: sigCfg.unit,
        kFactor: 2.0,
        divisorDescription: 'k = 2,00 (Normal)',
        sensitivityCoefficient: 1,
        standardUncertaintyOutputUnit: fallbackUExp / 2.0,
        degreesOfFreedom: 50,
      });
    }

    // 4. Resolução de leitura / indicação se subdivision informada e não coberta pelo perfil elétrico
    const parsedSubdiv = parseOptionalFiniteNumber(subdivision);
    const effectiveOutputRes =
      parsedSubdiv !== undefined && parsedSubdiv > 0
        ? parsedSubdiv
        : !selectedElectricalProfile
          ? 0.001
          : 0;
    if (effectiveOutputRes > 0) {
      typeBComponents.push({
        id: 'inst_output_res',
        label: 'Resolução de Indicação / Leitura de Saída',
        source: `Resolução ${effectiveOutputRes} ${sigCfg.unit}`,
        rawValue: effectiveOutputRes,
        rawUnit: sigCfg.unit,
        divisorDescription: '2·√3 (Retangular)',
        sensitivityCoefficient: 1,
        standardUncertaintyOutputUnit: effectiveOutputRes / (2 * Math.sqrt(3)),
        degreesOfFreedom: 'infinite',
      });
    }

    // 5. Histerese do transmissor no ponto (contabilizada uma única vez como Tipo B retangular, usando valor não arredondado)
    if (pointHysteresisRaw > 0) {
      typeBComponents.push({
        id: 'tx_hysteresis',
        label: 'Histerese do Transmissor no Ponto',
        source: `Histerese máxima entre ciclos (${pointHysteresis.toFixed(4)} ${sigCfg.unit})`,
        rawValue: pointHysteresis,
        rawUnit: sigCfg.unit,
        divisorDescription: '2·√3 (Retangular)',
        sensitivityCoefficient: 1,
        standardUncertaintyOutputUnit: pointHysteresisRaw / (2 * Math.sqrt(3)),
        degreesOfFreedom: 'infinite',
      });
    }

    const sumVarB = typeBComponents.reduce(
      (acc, comp) => acc + Math.pow(comp.standardUncertaintyOutputUnit, 2),
      0,
    );
    const uB = Math.sqrt(sumVarB);
    const uc = Math.sqrt(Math.pow(uA, 2) + sumVarB);

    // Graus de liberdade efetivos via Welch-Satterthwaite (incluindo termos Tipo A direcionais e componentes Tipo B com veff finito)
    let wsDenom = wsDenomTypeA;
    for (const comp of typeBComponents) {
      if (
        comp.degreesOfFreedom !== 'infinite' &&
        Number.isFinite(Number(comp.degreesOfFreedom)) &&
        Number(comp.degreesOfFreedom) > 0 &&
        comp.standardUncertaintyOutputUnit > 0
      ) {
        wsDenom +=
          Math.pow(comp.standardUncertaintyOutputUnit, 4) / Number(comp.degreesOfFreedom);
      }
    }

    let pointVeff: number | 'infinite' = 'infinite';
    let pointK = 2.0;
    if (uc > 0 && wsDenom > 0) {
      const rawVeff = Math.pow(uc, 4) / wsDenom;
      if (Number.isFinite(rawVeff) && rawVeff <= 1000) {
        pointVeff = Number(Math.max(1, rawVeff).toFixed(2));
        pointK = getStudentTKFactor9545(pointVeff);
      } else {
        pointVeff = 'infinite';
        pointK = 2.0;
      }
    }

    const expandedURaw = uc * pointK;
    const expandedU = Number(expandedURaw.toFixed(4));
    const expandedUPct = Number(((expandedURaw / sigCfg.span) * 100).toFixed(3));

    // Regra de aprovação preservada (Seções 1 e 13.1): comparação exclusiva entre |errPercentSpan| e tolerância (EMA)
    const pointHasAllConfiguredCycles =
      nAsc >= configuredCycleCount && nDesc >= configuredCycleCount;
    const pass =
      (enforceConfiguredCycles ? pointHasAllConfiguredCycles : nTotal >= 2) &&
      Math.abs(errPercentSpan) <= effectiveMpe;

    if (nTotal > 0) {
      if (Math.abs(errMa) > maxErrorAbsolute) {
        maxErrorAbsolute = Math.abs(errMa);
      }
      if (Math.abs(errPercentSpan) > maxErrorPercentSpan) {
        maxErrorPercentSpan = Math.abs(errPercentSpan);
      }
      if (pointHysteresis > maxHysteresis) {
        maxHysteresis = pointHysteresis;
        maxHysteresisPercent = pointHysteresisPercent;
      }
      if (pointRepeatability > maxRepeatability) {
        maxRepeatability = pointRepeatability;
        maxRepeatabilityPercent = pointRepeatabilityPercent;
      }
      if (expandedU > maxExpandedUncertainty) {
        maxExpandedUncertainty = expandedU;
        maxExpandedUncertaintyPercentSpan = expandedUPct;
        dominantCoverageFactorK = pointK;
        dominantEffectiveDegreesOfFreedom = pointVeff;
      }
      if (Math.abs(errPercentSpan) > effectiveMpe) {
        allPointsPass = false;
        if (!firstFailureMessage) {
          firstFailureMessage = `O ponto ${tp.percent}% Span apresentou erro de ${errPercentSpan.toFixed(2)}% Span, acima do Erro Máximo Admissível (±${effectiveMpe}% Span).`;
        }
      }
    }

    const c1 = cycles.find((c) => c.cycleNumber === 1);
    const c2 = cycles.find((c) => c.cycleNumber === 2);
    const c3 = cycles.find((c) => c.cycleNumber === 3);

    return {
      ...tp,
      percent: Number(tp.percent) || 0,
      nominalPv,
      expectedMa,
      measuredMaAsc:
        tp.measuredMaAsc !== undefined && tp.measuredMaAsc !== ''
          ? tp.measuredMaAsc
          : c1?.ascending ?? '',
      measuredMaDesc:
        tp.measuredMaDesc !== undefined && tp.measuredMaDesc !== ''
          ? tp.measuredMaDesc
          : c1?.descending ?? '',
      measuredMaAsc2:
        tp.measuredMaAsc2 !== undefined && tp.measuredMaAsc2 !== ''
          ? tp.measuredMaAsc2
          : c2?.ascending ?? '',
      measuredMaDesc2:
        tp.measuredMaDesc2 !== undefined && tp.measuredMaDesc2 !== ''
          ? tp.measuredMaDesc2
          : c2?.descending ?? '',
      measuredMaAsc3:
        tp.measuredMaAsc3 !== undefined && tp.measuredMaAsc3 !== ''
          ? tp.measuredMaAsc3
          : c3?.ascending ?? '',
      measuredMaDesc3:
        tp.measuredMaDesc3 !== undefined && tp.measuredMaDesc3 !== ''
          ? tp.measuredMaDesc3
          : c3?.descending ?? '',
      cycles,
      meanAscending,
      meanDescending,
      meanReading,
      avgMa: meanReading,
      errMa,
      errPercentSpan,
      cycleHysteresis: cycleHysteresisList,
      hysteresis: pointHysteresis,
      hysteresisMa: pointHysteresis,
      hysteresisPercent: pointHysteresisPercent,
      repeatabilityAscending,
      repeatabilityDescending,
      repeatability: pointRepeatability,
      repeatabilityPercent: pointRepeatabilityPercent,
      standardUncertaintyTypeA: Number(uA.toFixed(6)),
      degreesOfFreedomTypeA: vA > 0 ? vA : undefined,
      typeBUncertaintyComponents: typeBComponents,
      standardUncertaintyTypeB: Number(uB.toFixed(6)),
      combinedUncertainty: Number(uc.toFixed(6)),
      expandedUncertainty: expandedU,
      expandedUncertaintyPercentSpan: expandedUPct,
      coverageFactor: pointK,
      effectiveDegreesOfFreedom: pointVeff,
      coverageProbabilityPercent: 95.45,
      pass,
    };
  });

  if (isPressureTransmitter && !allPointsHaveCertifiedPressureStd) {
    budgetWarnings.push(
      'Ausência de contribuição rastreável certificada do padrão de pressão (ou ponto fora do domínio calibrado do canal de pressão selecionado).',
    );
  }
  if (!allPointsHaveCertifiedElectricalStd) {
    budgetWarnings.push(
      'Ausência de contribuição rastreável certificada do padrão elétrico para medição do sinal de saída (ou sinal fora do domínio calibrado).',
    );
  }

  const uncertaintyBudgetComplete =
    rawPts.length > 0 &&
    allPointsHaveCertifiedPressureStd &&
    allPointsHaveCertifiedElectricalStd &&
    !hasOutOfCalibratedDomainPoints;
  const hasMissingStandardUncertaintyData = !uncertaintyBudgetComplete;
  const missingStandardUncertaintyWarning =
    budgetWarnings.length > 0
      ? `Orçamento de incerteza incompleto para emissão definitiva: ${budgetWarnings.join(' ')}`
      : undefined;

  return {
    points: evaluatedPoints,
    executedCycleCount: maxObservedCycles,
    configuredCycleCount,
    isHistoricalSingleCycle: configuredCycleCount === 1 && maxObservedCycles === 1,
    allRequiredReadingsFilled,
    missingReadingMessage,
    allPointsPass: allRequiredReadingsFilled && allPointsPass,
    firstFailureMessage,
    maxErrorAbsolute: Number(maxErrorAbsolute.toFixed(4)),
    maxErrorPercentSpan: Number(maxErrorPercentSpan.toFixed(2)),
    maxHysteresis: Number(maxHysteresis.toFixed(4)),
    maxHysteresisPercent: Number(maxHysteresisPercent.toFixed(3)),
    maxRepeatability: Number(maxRepeatability.toFixed(4)),
    maxRepeatabilityPercent: Number(maxRepeatabilityPercent.toFixed(3)),
    maxExpandedUncertainty: Number(maxExpandedUncertainty.toFixed(4)),
    maxExpandedUncertaintyPercentSpan: Number(maxExpandedUncertaintyPercentSpan.toFixed(2)),
    dominantCoverageFactorK,
    dominantEffectiveDegreesOfFreedom,
    coverageProbabilityPercent: 95.45,
    selectedPressureProfile,
    selectedElectricalProfile,
    hasCertifiedPressureStandardContribution: allPointsHaveCertifiedPressureStd,
    hasCertifiedElectricalStandardContribution: allPointsHaveCertifiedElectricalStd,
    hasOutOfCalibratedDomainPoints,
    uncertaintyBudgetComplete,
    hasMissingStandardUncertaintyData,
    missingStandardUncertaintyWarning,
    uncertaintyAlgorithmVersion: TRANSMITTER_GUM_ALGORITHM_VERSION,
  };
}

export function buildBpc07036StandardPayloadFromJson(
  rawJson: any,
  existingStandard?: Partial<ReferenceStandard> | null,
): Omit<ReferenceStandard, 'id'> {
  const profiles: StandardMetrologicalProfile[] = Array.isArray(rawJson?.profiles)
    ? rawJson.profiles.map((p: any) => ({
        id: String(p.id || '').trim(),
        certificateNumber: String(p.certificateNumber || '').trim(),
        sourcePage: Number(p.sourcePage) || undefined,
        quantity: String(p.quantity || '').trim(),
        mode: String(p.mode || '').trim(),
        unit: String(p.unit || '').trim(),
        rangeMin: Number(p.rangeMin) || 0,
        rangeMax: Number(p.rangeMax) || 0,
        resolution: Number(p.resolution) || 0,
        calibrationDate: String(p.calibrationDate || BPC_070_36_CALIBRATION_DATE).trim(),
        expirationDate: BPC_070_36_INTERNAL_VALIDITY,
        points: Array.isArray(p.points)
          ? p.points.map((pt: any) => ({
              indicated: Number(pt.indicated) || 0,
              reference: Number(pt.reference) || 0,
              expandedUncertainty:
                pt.expandedUncertainty === null || pt.expandedUncertainty === undefined
                  ? null
                  : Number(pt.expandedUncertainty),
              k: pt.k === null || pt.k === undefined ? null : Number(pt.k),
              effectiveDegreesOfFreedom:
                pt.effectiveDegreesOfFreedom === 'infinite' || pt.degreesOfFreedomInfinite === true
                  ? 'infinite'
                  : pt.effectiveDegreesOfFreedom === null || pt.effectiveDegreesOfFreedom === undefined
                    ? null
                    : Number(pt.effectiveDegreesOfFreedom),
              correction:
                pt.correction === null || pt.correction === undefined ? null : Number(pt.correction),
              degreesOfFreedomInfinite: Boolean(
                pt.degreesOfFreedomInfinite === true || pt.effectiveDegreesOfFreedom === 'infinite',
              ),
            }))
          : [],
      }))
    : [];

  return {
    ...(existingStandard ? { ...existingStandard } : {}),
    identification: BPC_070_36_TAG,
    certificateNumber: `${BPC_070_36_PRESSURE_CERT} / ${BPC_070_36_ELECTRICAL_CERT}`,
    certificateNumbers: [BPC_070_36_PRESSURE_CERT, BPC_070_36_ELECTRICAL_CERT],
    pressureCertificateNumber: BPC_070_36_PRESSURE_CERT,
    electricalCertificateNumber: BPC_070_36_ELECTRICAL_CERT,
    instrumentType:
      existingStandard?.instrumentType ||
      'Calibrador Multifuncional de Processo (Pressão e Sinais Elétricos — Presys PC-507)',
    manufacturer: String(rawJson?.manufacturer || 'Presys'),
    model: String(rawJson?.model || 'PC-507-3-4-C-6-M-9-M'),
    serialNumber: String(rawJson?.serialNumber || '352.08.26'),
    rbcLab: 'Presys — PRYME LAB (CAL 0193)',
    accreditation: String(rawJson?.accreditation || 'CAL 0193'),
    calibrationDate: BPC_070_36_CALIBRATION_DATE,
    expirationDate: BPC_070_36_INTERNAL_VALIDITY,
    coverageProbabilityPercent: Number(rawJson?.coverageProbabilityPercent) || 95.45,
    range: '-12 a 3000 psig (C1: -12 a 30 psig | C2: 0 a 250 psig | C3: 0 a 3000 psig) / 4 a 20 mA / 1 a 10 V',
    expandedUncertainty: existingStandard?.expandedUncertainty ?? 0.0014,
    uncertaintyUnit: existingStandard?.uncertaintyUnit ?? 'unidade',
    kFactor: existingStandard?.kFactor ?? 2.0,
    resolution: existingStandard?.resolution ?? 0.0001,
    metrologicalDataStatus: 'draft_pending_technical_verification',
    metrologicalNotes: Array.isArray(rawJson?.notes) ? rawJson.notes.map(String) : [],
    metrologicalProfiles: profiles,
    identificationVerified: true,
    identificationSource: String(
      rawJson?.identificationSource ||
        'Confirmada pelo usuário responsável pelo cadastro COMANINS em 02/12/2026.',
    ),
    expirationDateSource: String(
      rawJson?.expirationDateSource ||
        'Validade adotada pela COMANINS (16/08/2029) para os dois certificados.',
    ),
    updatedAt: new Date().toISOString(),
  };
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

export function isFieldCalibrationModality(location?: string | null): boolean {
  return String(location || '').trim() === CALIBRATION_LOCATION_FIELD;
}

export function parseOptionalFiniteNumber(value: unknown): number | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value === 'string') {
    const trimmed = value.trim().replace(',', '.');
    if (!trimmed) return undefined;
    const parsed = Number(trimmed);
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : undefined;
  }
  return undefined;
}

/**
 * Determina o local de calibração efetivo priorizando a ficha de calibração finalizada (report),
 * utilizando o relatório de RNC ou o cadastro do instrumento apenas como fallback tecnicamente seguro.
 * Registros históricos sem modalidade identificada preservam o comportamento de laboratório permanente.
 */
export function resolveEffectiveCalibrationLocation(options: {
  report?: Partial<CalibrationReport> | null;
  instrument?: Partial<Instrument> | null;
  rnc?: Partial<RncReport> | null;
  explicitLocation?: string | null;
}): string {
  const explicit = String(options.explicitLocation || '').trim();
  if (explicit === CALIBRATION_LOCATION_FIELD || explicit === CALIBRATION_LOCATION_LABORATORY) {
    return explicit;
  }

  const reportLoc = String(options.report?.calibrationLocation || '').trim();
  if (reportLoc === CALIBRATION_LOCATION_FIELD || reportLoc === CALIBRATION_LOCATION_LABORATORY) {
    return reportLoc;
  }

  // Se existe uma ficha de calibração finalizada (com ID), mas ela não possui calibrationLocation gravado,
  // trata-se de registro legado anterior à diferenciação ou emitido em laboratório: preservar regra de laboratório
  // a menos que o próprio instrumento tenha sido salvo na mesma sessão com calibrationLocation === CALIBRATION_LOCATION_FIELD
  // e environmentalConditionStatus registrado no relatório.
  if (options.report && options.report.id) {
    if (
      options.report.environmentalConditionStatus &&
      String(options.instrument?.calibrationLocation || '').trim() === CALIBRATION_LOCATION_FIELD
    ) {
      return CALIBRATION_LOCATION_FIELD;
    }
    return CALIBRATION_LOCATION_LABORATORY;
  }

  const rncLoc = String(options.rnc?.calibrationLocation || '').trim();
  if (rncLoc === CALIBRATION_LOCATION_FIELD || rncLoc === CALIBRATION_LOCATION_LABORATORY) {
    return rncLoc;
  }

  const instLoc = String(options.instrument?.calibrationLocation || '').trim();
  if (instLoc === CALIBRATION_LOCATION_FIELD || instLoc === CALIBRATION_LOCATION_LABORATORY) {
    return instLoc;
  }

  return CALIBRATION_LOCATION_LABORATORY;
}

export interface CalibrationModalityRequirements {
  calibrationLocation: string;
  isFieldCalibration: boolean;
  isLaboratoryCalibration: boolean;
  requiresRegistrationEvidence: boolean;
  requiresPostLabPhoto: boolean;
  requiresPostLabPhotoAI: boolean;
  requiresStrictLabEnvironment: boolean;
}

export function getCalibrationModalityRequirements(options: {
  report?: Partial<CalibrationReport> | null;
  instrument?: Partial<Instrument> | null;
  rnc?: Partial<RncReport> | null;
  explicitLocation?: string | null;
}): CalibrationModalityRequirements {
  const calibrationLocation = resolveEffectiveCalibrationLocation(options);
  const isFieldCalibration = calibrationLocation === CALIBRATION_LOCATION_FIELD;
  return {
    calibrationLocation,
    isFieldCalibration,
    isLaboratoryCalibration: !isFieldCalibration,
    requiresRegistrationEvidence: true,
    requiresPostLabPhoto: !isFieldCalibration,
    requiresPostLabPhotoAI: !isFieldCalibration,
    requiresStrictLabEnvironment: !isFieldCalibration,
  };
}

export interface EnvironmentalComplianceEvaluation {
  valid: boolean;
  isFieldCalibration: boolean;
  effectiveStatus: EnvironmentalConditionStatus;
  temperature?: number;
  humidity?: number;
  errorMessage?: string;
}

export function evaluateEnvironmentalCompliance(options: {
  calibrationLocation?: string | null;
  temperature?: unknown;
  humidity?: unknown;
  environmentalConditionStatus?: EnvironmentalConditionStatus | null;
  environmentalConditionJustification?: string | null;
  allowHistoricalLabFallback?: boolean;
}): EnvironmentalComplianceEvaluation {
  const isFieldCalibration = isFieldCalibrationModality(options.calibrationLocation);
  const tempVal = parseOptionalFiniteNumber(options.temperature);
  const humVal = parseOptionalFiniteNumber(options.humidity);

  const rawTempProvided =
    options.temperature !== undefined &&
    options.temperature !== null &&
    String(options.temperature).trim() !== '';
  const rawHumProvided =
    options.humidity !== undefined &&
    options.humidity !== null &&
    String(options.humidity).trim() !== '';

  if (rawTempProvided && tempVal === undefined) {
    return {
      valid: false,
      isFieldCalibration,
      effectiveStatus: 'measured',
      errorMessage: 'O valor de Temperatura informado não é um número válido.',
    };
  }

  if (rawHumProvided && humVal === undefined) {
    return {
      valid: false,
      isFieldCalibration,
      effectiveStatus: 'measured',
      errorMessage: 'O valor de Umidade Relativa informado não é um número válido.',
    };
  }

  if (humVal !== undefined && (humVal < 0 || humVal > 100)) {
    return {
      valid: false,
      isFieldCalibration,
      effectiveStatus: 'measured',
      temperature: tempVal,
      humidity: humVal,
      errorMessage: `Umidade Relativa inválida (${humVal}%). O valor deve estar entre 0% e 100%.`,
    };
  }

  if (tempVal !== undefined && (tempVal < -100 || tempVal > 200)) {
    return {
      valid: false,
      isFieldCalibration,
      effectiveStatus: 'measured',
      temperature: tempVal,
      humidity: humVal,
      errorMessage: `Temperatura informada fora de limites físicos plausíveis (${tempVal} ºC).`,
    };
  }

  if (!isFieldCalibration) {
    // Laboratório Permanente: obrigatoriedade estrita de 15 a 25 ºC e 30 a 70%
    if (tempVal === undefined || humVal === undefined) {
      if (options.allowHistoricalLabFallback) {
        return {
          valid: true,
          isFieldCalibration: false,
          effectiveStatus: 'measured',
          temperature: tempVal,
          humidity: humVal,
        };
      }
      return {
        valid: false,
        isFieldCalibration: false,
        effectiveStatus: 'measured',
        temperature: tempVal,
        humidity: humVal,
        errorMessage:
          'Preenchimento Obrigatório: Informe a Temperatura (ºC) e a Umidade Relativa (%) do laboratório antes de salvar.',
      };
    }

    if (tempVal < 15 || tempVal > 25) {
      return {
        valid: false,
        isFieldCalibration: false,
        effectiveStatus: 'measured',
        temperature: tempVal,
        humidity: humVal,
        errorMessage: `Condição Ambiental Fora da Faixa: Temperatura (${tempVal} ºC) deve estar entre 15 ºC e 25 ºC (20 ºC ± 5 ºC).`,
      };
    }

    if (humVal < 30 || humVal > 70) {
      return {
        valid: false,
        isFieldCalibration: false,
        effectiveStatus: 'measured',
        temperature: tempVal,
        humidity: humVal,
        errorMessage: `Condição Ambiental Fora da Faixa: Umidade Relativa (${humVal}%) deve estar entre 30% e 70% (50% ± 20%).`,
      };
    }

    return {
      valid: true,
      isFieldCalibration: false,
      effectiveStatus: 'measured',
      temperature: tempVal,
      humidity: humVal,
    };
  }

  // Calibração em Campo
  const requestedStatus: EnvironmentalConditionStatus =
    options.environmentalConditionStatus ||
    (tempVal !== undefined || humVal !== undefined ? 'measured' : 'not_required');
  const justification = String(options.environmentalConditionJustification || '').trim();

  if (requestedStatus === 'pending_review') {
    return {
      valid: false,
      isFieldCalibration: true,
      effectiveStatus: 'pending_review',
      temperature: tempVal,
      humidity: humVal,
      errorMessage:
        'Condição Ambiental Pendente de Avaliação Técnica: fichas com condição ambiental pendente de análise não podem emitir certificado aprovado até definição ou registro técnico.',
    };
  }

  if (requestedStatus === 'not_required') {
    if (justification.length < 10) {
      return {
        valid: false,
        isFieldCalibration: true,
        effectiveStatus: 'not_required',
        temperature: tempVal,
        humidity: humVal,
        errorMessage:
          'Justificativa Técnica Obrigatória: Para dispensar a medição ambiental em campo ("Medição ambiental não requerida"), documente o critério técnico ou procedimento aplicável (mínimo de 10 caracteres).',
      };
    }
    return {
      valid: true,
      isFieldCalibration: true,
      effectiveStatus: 'not_required',
      temperature: tempVal,
      humidity: humVal,
    };
  }

  // requestedStatus === 'measured'
  if (tempVal === undefined && humVal === undefined) {
    return {
      valid: false,
      isFieldCalibration: true,
      effectiveStatus: 'measured',
      errorMessage:
        'Condições Ambientais em Campo: Informe os valores medidos de Temperatura e/ou Umidade ou selecione "Medição ambiental não requerida conforme critério técnico documentado" informando a justificativa.',
    };
  }

  return {
    valid: true,
    isFieldCalibration: true,
    effectiveStatus: 'measured',
    temperature: tempVal,
    humidity: humVal,
  };
}

export interface CertificateIssuanceEligibility {
  canIssueCertificate: boolean;
  canViewCertificate: boolean;
  isFieldCalibration: boolean;
  calibrationLocation: string;
  hasRequiredRegistrationEvidence: boolean;
  hasRequiredPostLabPhoto: boolean;
  hasRequiredValidatedPostLabPhoto: boolean;
  environmentalRequirementsSatisfied: boolean;
  metrologicalRequirementsSatisfied: boolean;
  blockReason: string;
}

export function evaluateCertificateIssuanceEligibility(options: {
  instrument?: Partial<Instrument> | null;
  report?: Partial<CalibrationReport> | null;
  isRncIssued?: boolean;
}): CertificateIssuanceEligibility {
  const inst = options.instrument;
  const report = options.report;
  const modality = getCalibrationModalityRequirements({
    report,
    instrument: inst,
  });

  const rawStatus = String(inst?.status || '').trim();
  const isRncStatus =
    Boolean(options.isRncIssued) ||
    rawStatus === 'Não Conforme' ||
    rawStatus === 'RNC' ||
    rawStatus === 'RNC Emitida' ||
    rawStatus === 'Reprovado / RNC' ||
    rawStatus === 'Sucata / Inutilizado' ||
    Boolean(inst?.hasRnc) ||
    Boolean(inst?.rncNumber) ||
    (report !== undefined && report !== null && report.approved === false);

  const isCalibratedStatus =
    !isRncStatus &&
    (rawStatus === 'Calibrado' ||
      rawStatus === 'Aguardando Emissão de Certificado' ||
      rawStatus === 'Disponível para Retirada' ||
      rawStatus === 'Disponível na Prateleira' ||
      rawStatus === 'Entregue' ||
      rawStatus === 'Concluído' ||
      rawStatus === 'Em Devolução' ||
      Boolean(report && report.approved !== false));

  const hasPoints = Boolean(
    report &&
      ((Array.isArray(report.points) && report.points.length > 0) ||
        (Array.isArray(report.switchPoints) && report.switchPoints.length > 0) ||
        (Array.isArray(report.transmitterPoints) && report.transmitterPoints.length > 0) ||
        (Array.isArray(report.safetyValvePoints) && report.safetyValvePoints.length > 0) ||
        (Array.isArray(report.pressureRegulatorPoints) &&
          report.pressureRegulatorPoints.length > 0)),
  );

  const uncertaintyBudgetSatisfied = report?.uncertaintyBudgetComplete !== false;

  const metrologicalRequirementsSatisfied = Boolean(
    isCalibratedStatus &&
      !isRncStatus &&
      uncertaintyBudgetSatisfied &&
      (!report || (report.approved !== false && hasPoints)),
  );

  const hasRequiredRegistrationEvidence = Boolean(
    inst?.photoRegistration || inst?.photoRegistrationPath,
  );

  const hasPhysicalPostLabPhoto = Boolean(inst?.photoCalibrated || inst?.photoCalibratedPath);
  const aiStatus = inst?.photoCalibratedAiValidation?.overallStatus;
  const isPostLabPhotoAiApproved =
    hasPhysicalPostLabPhoto && (!inst?.photoCalibratedAiValidation || aiStatus === 'PASS');

  const hasRequiredPostLabPhoto = modality.requiresPostLabPhoto ? hasPhysicalPostLabPhoto : true;
  const hasRequiredValidatedPostLabPhoto = modality.requiresPostLabPhotoAI
    ? isPostLabPhotoAiApproved
    : true;

  // Avaliação ambiental do relatório
  const envStatus =
    report?.environmentalConditionStatus || inst?.environmentalConditionStatus || undefined;
  const envJust =
    report?.environmentalConditionJustification ||
    inst?.environmentalConditionJustification ||
    undefined;
  const reportTemp =
    report?.temperature !== undefined
      ? report.temperature
      : !modality.isFieldCalibration
        ? inst?.temperature
        : undefined;
  const reportHum =
    report?.humidity !== undefined
      ? report.humidity
      : !modality.isFieldCalibration
        ? inst?.humidity
        : undefined;

  let environmentalRequirementsSatisfied = true;
  let envError = '';

  if (envStatus === 'pending_review') {
    environmentalRequirementsSatisfied = false;
    envError =
      'Condição ambiental pendente de avaliação técnica. Regularize a ficha antes de emitir o certificado.';
  } else if (!modality.isFieldCalibration) {
    const envEval = evaluateEnvironmentalCompliance({
      calibrationLocation: modality.calibrationLocation,
      temperature: reportTemp,
      humidity: reportHum,
      allowHistoricalLabFallback: Boolean(report?.id && reportTemp === undefined && reportHum === undefined),
    });
    if (!envEval.valid) {
      environmentalRequirementsSatisfied = false;
      envError = envEval.errorMessage || 'Condições ambientais de laboratório inválidas.';
    }
  } else if (envStatus === 'not_required') {
    if (String(envJust || '').trim().length < 10) {
      environmentalRequirementsSatisfied = false;
      envError =
        'Dispensa ambiental de campo sem justificativa técnica documentada na ficha de calibração.';
    }
  }

  let blockReason = '';
  if (isRncStatus) {
    blockReason =
      'Instrumento reprovado (RNC emitida). Certificados de calibração aprovados não podem ser emitidos para itens reprovados.';
  } else if (!uncertaintyBudgetSatisfied) {
    blockReason =
      report?.uncertaintyBudgetBlockReason ||
      'Orçamento de incerteza incompleto: dados metrológicos certificados do padrão de pressão e/ou elétrico ausentes ou ponto fora do domínio calibrado.';
  } else if (!metrologicalRequirementsSatisfied) {
    blockReason = 'Preencha e salve a ficha de calibração antes de emitir o certificado.';
  } else if (!hasRequiredRegistrationEvidence) {
    blockReason = modality.isFieldCalibration
      ? 'Anexe a Foto Cadastro ou Ficha Documental de Campo antes de emitir o certificado.'
      : 'Anexe a Foto Cadastro do instrumento antes de emitir o certificado.';
  } else if (!hasRequiredPostLabPhoto) {
    blockReason = 'Anexe a Foto Após Laboratório para liberar a emissão do certificado.';
  } else if (!hasRequiredValidatedPostLabPhoto) {
    blockReason =
      aiStatus === 'BLOCK'
        ? `Foto Após Laboratório reprovada pela auditoria IA: ${inst?.photoCalibratedAiValidation?.summary || 'Corrija a foto para liberar o certificado.'}`
        : `Foto Após Laboratório pendente de revisão na auditoria IA: ${inst?.photoCalibratedAiValidation?.summary || 'Envie uma foto nítida com faixa e selo visíveis.'}`;
  } else if (!environmentalRequirementsSatisfied) {
    blockReason = envError;
  }

  const canIssueCertificate =
    metrologicalRequirementsSatisfied &&
    hasRequiredRegistrationEvidence &&
    hasRequiredPostLabPhoto &&
    hasRequiredValidatedPostLabPhoto &&
    environmentalRequirementsSatisfied;

  return {
    canIssueCertificate,
    canViewCertificate: canIssueCertificate,
    isFieldCalibration: modality.isFieldCalibration,
    calibrationLocation: modality.calibrationLocation,
    hasRequiredRegistrationEvidence,
    hasRequiredPostLabPhoto,
    hasRequiredValidatedPostLabPhoto,
    environmentalRequirementsSatisfied,
    metrologicalRequirementsSatisfied,
    blockReason,
  };
}

export interface FormattedCertificateEnvironmentalConditions {
  isFieldCalibration: boolean;
  calibrationLocation: string;
  temperatureMain: string;
  temperatureSub?: string;
  humidityMain: string;
  humiditySub?: string;
  environmentalNote?: string;
}

/**
 * Formata as condições ambientais exibidas no Certificado de Calibração (Portal Interno e Portal do Cliente)
 * sem jamais fabricar valores fictícios (20ºC / 50%) para calibrações em campo ou fichas sem medição real.
 */
export function formatCertificateEnvironmentalConditions(options: {
  report?: Partial<CalibrationReport> | null;
  instrument?: Partial<Instrument> | null;
}): FormattedCertificateEnvironmentalConditions {
  const { report, instrument } = options;
  const modality = getCalibrationModalityRequirements({ report, instrument });
  const isField = modality.isFieldCalibration;

  const reportTemp = parseOptionalFiniteNumber(report?.temperature);
  const reportHum = parseOptionalFiniteNumber(report?.humidity);

  if (isField) {
    const status = report?.environmentalConditionStatus;
    const justification = String(report?.environmentalConditionJustification || '').trim();

    const tempStr =
      reportTemp !== undefined
        ? `${String(reportTemp).replace('.', ',')} ºC`
        : status === 'not_required'
          ? 'Não aplicável (Campo)'
          : 'Não registrada em campo';

    const humStr =
      reportHum !== undefined
        ? `${String(reportHum).replace('.', ',')}%`
        : status === 'not_required'
          ? 'Não aplicável (Campo)'
          : 'Não registrada em campo';

    const subText =
      status === 'not_required'
        ? justification
          ? `Dispensado: ${justification}`
          : 'Dispensado conforme procedimento de campo'
        : reportTemp !== undefined || reportHum !== undefined
          ? 'Medição registrada em campo'
          : undefined;

    return {
      isFieldCalibration: true,
      calibrationLocation: modality.calibrationLocation,
      temperatureMain: tempStr,
      temperatureSub: reportTemp !== undefined ? 'Medida no local' : subText,
      humidityMain: humStr,
      humiditySub: reportHum !== undefined ? 'Medida no local' : subText,
      environmentalNote:
        status === 'not_required' && justification
          ? `Condição ambiental em campo: medição não requerida (${justification}).`
          : undefined,
    };
  }

  // Laboratório Permanente: utiliza o valor medido no report; fallback ao instrument apenas para registros legados
  const labTemp =
    reportTemp !== undefined ? reportTemp : parseOptionalFiniteNumber(instrument?.temperature);
  const labHum =
    reportHum !== undefined ? reportHum : parseOptionalFiniteNumber(instrument?.humidity);

  // Para certificados históricos emitidos antes da persistência individual de temperatura/umidade no report,
  // preserva a exibição histórica do laboratório permanente apenas se o relatório já existia sem os campos.
  const isLegacyHistoricalLabReport = Boolean(
    report?.id &&
      labTemp === undefined &&
      labHum === undefined &&
      !report?.environmentalConditionStatus,
  );

  return {
    isFieldCalibration: false,
    calibrationLocation: modality.calibrationLocation,
    temperatureMain:
      labTemp !== undefined
        ? `${String(labTemp).replace('.', ',')} ºC`
        : isLegacyHistoricalLabReport
          ? '20 ºC'
          : 'Não informada',
    temperatureSub:
      labTemp !== undefined || isLegacyHistoricalLabReport ? '(Faixa Lab.: ± 5 ºC)' : undefined,
    humidityMain:
      labHum !== undefined
        ? `${String(labHum).replace('.', ',')}%`
        : isLegacyHistoricalLabReport
          ? '50%'
          : 'Não informada',
    humiditySub:
      labHum !== undefined || isLegacyHistoricalLabReport ? '(Faixa Lab.: ± 20%)' : undefined,
  };
}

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
  if (trimmedExplicit) {
    return trimmedExplicit;
  }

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
    return isComaninsStandardGauge(instrument, client) ? 'PR-002-2017' : 'PR-001-2017';
  }

  return isComaninsStandardGauge(instrument, client) ? 'PR-002-2017' : 'PR-001-2017';
}

/**
 * Seção 2 e 3: Resolve o Tipo / Tecnologia do instrumento exibido no certificado,
 * priorizando o snapshot gravado na ficha de calibração (report.instrumentTechnology),
 * depois o cadastro do instrumento (instrument.instrumentTechnology), e por fim "Não informado".
 * Jamais assume "Analógico" automaticamente para registros sem tecnologia informada.
 */
export function resolveInstrumentTechnology(
  report?: Partial<CalibrationReport> | null,
  instrument?: Partial<Instrument> | null,
): string {
  const fromReport = String(report?.instrumentTechnology || '').trim();
  if (fromReport) return fromReport;
  const fromInst = String(instrument?.instrumentTechnology || '').trim();
  if (fromInst) return fromInst;
  return 'Não informado';
}

/**
 * Seção 12: Formata a tolerância (EMA / MPE) exibida nos Itens 2 e 8 do certificado.
 * Para transmissores, onde o MPE representa percentual do span do sinal de saída,
 * exibe "±{mpe}% do span" (priorizando report.mpe sobre instrument.mpe).
 * Para os demais instrumentos, preserva "±{mpe} {unit}".
 */
export function formatCertificateToleranceMpe(options: {
  report?: Partial<CalibrationReport> | null;
  instrument?: Partial<Instrument> | null;
  instrumentType?: InstrumentType | string | null;
}): string {
  const { report, instrument, instrumentType } = options;
  const resolvedType = String(
    instrumentType || report?.instrumentType || instrument?.typeSpec || '',
  )
    .trim()
    .toLowerCase();
  const rawMpe =
    report?.mpe !== undefined && report?.mpe !== null
      ? Number(report.mpe)
      : instrument?.mpe !== undefined && instrument?.mpe !== null
        ? Number(instrument.mpe)
        : 0.5;
  const formattedMpe = Number.isFinite(rawMpe) ? String(rawMpe).replace('.', ',') : '0,5';

  if (resolvedType === 'transmissor') {
    return `±${formattedMpe}% do span`;
  }
  const unit = String(instrument?.unit || '').trim();
  return unit ? `±${formattedMpe} ${unit}` : `±${formattedMpe}`;
}

export const TRANSMITTER_NORMATIVE_REFERENCE_OPTIONS = [
  'IEC 62828-1 / IEC 62828-2 / JCGM 100 (GUM)',
  'IEC 62828-1 / JCGM 100 (GUM)',
  'IEC 62828-1:2026 / IEC 62828-2:2026 / JCGM 100 (GUM)',
  'IEC 62828-1:2026',
  'IEC 62828-2:2026',
  'JCGM 100 — GUM',
  'IEC 60770-1 / JCGM 100 (GUM)',
  'Procedimento Interno COMANINS PR-MET-BRK-003',
] as const;

/**
 * Seção 9: Resolve a referência normativa aplicável para transmissores de processo,
 * removendo OIML R 115 e aplicando IEC 62828-2 somente quando a variável de entrada for pressão.
 */
export function resolveTransmitterNormativeReferences(options?: {
  pvUnit?: string | null;
  category?: string | null;
  explicitNorm?: string | null;
}): { defaultNorm: string; availableNorms: string[] } {
  const explicit = String(options?.explicitNorm || '').trim();
  const isPressure =
    isRecognizedPressureUnit(options?.pvUnit) ||
    (!options?.pvUnit && options?.category === 'pressure');

  const defaultNorm = isPressure
    ? 'IEC 62828-1 / IEC 62828-2 / JCGM 100 (GUM)'
    : 'IEC 62828-1 / JCGM 100 (GUM)';

  const availableNorms = isPressure
    ? [...TRANSMITTER_NORMATIVE_REFERENCE_OPTIONS]
    : TRANSMITTER_NORMATIVE_REFERENCE_OPTIONS.filter((n) => !n.includes('62828-2'));

  if (explicit && !explicit.toUpperCase().includes('OIML R 115')) {
    return {
      defaultNorm: explicit,
      availableNorms: availableNorms.includes(explicit as any)
        ? [...availableNorms]
        : [explicit, ...availableNorms],
    };
  }

  return {
    defaultNorm,
    availableNorms: [...availableNorms],
  };
}

/**
 * Seção 10: Gera descrição dinâmica e fidedigna do método de calibração executado.
 * Para transmissores, reflete o número real de ciclos executados, a grandeza de entrada,
 * a faixa calibrada, o sinal elétrico efetivamente medido (sem declarar calibração do
 * protocolo HART quando apenas a saída analógica 4-20 mA foi avaliada) e o procedimento.
 */
export function buildDefaultCalibrationMethodDescription(options: {
  instrumentType?: InstrumentType | string | null;
  report?: Partial<CalibrationReport> | null;
  instrument?: Partial<Instrument> | null;
  cycleCount?: number;
  procedure?: string | null;
  normativeRef?: string | null;
  fallbackMethodology?: string | null;
}): string {
  const { instrumentType, report, instrument, cycleCount, procedure, normativeRef, fallbackMethodology } = options;
  const explicitDesc = String(
    report?.calibrationMethodDescription || instrument?.calibrationMethodDescription || '',
  ).trim();
  if (explicitDesc) {
    return explicitDesc;
  }

  const resolvedType = String(
    instrumentType || report?.instrumentType || instrument?.typeSpec || '',
  )
    .trim()
    .toLowerCase();

  if (resolvedType === 'transmissor') {
    const pvUnit = String(instrument?.unit || '').trim();
    const isPressure = isRecognizedPressureUnit(pvUnit) || instrument?.category === 'pressure';
    const inputQuantityLabel = isPressure ? 'pressão' : 'variável de processo (temperatura/sinal simulado)';
    const effMin =
      report?.calibrationRangeMin !== undefined
        ? report.calibrationRangeMin
        : instrument?.calibrationRangeMin !== undefined
          ? instrument.calibrationRangeMin
          : instrument?.rangeMin ?? 0;
    const effMax =
      report?.calibrationRangeMax !== undefined
        ? report.calibrationRangeMax
        : instrument?.calibrationRangeMax !== undefined
          ? instrument.calibrationRangeMax
          : instrument?.rangeMax ?? 100;
    const rawSignal = String(
      report?.outputSignal || instrument?.outputSignal || '4 a 20 mA DC (HART)',
    ).trim();
    const sigParams = getTransmitterSignalParameters(rawSignal);
    const measuredElectricalDesc =
      sigParams.unit === 'mA'
        ? 'sinal analógico de saída em corrente contínua (4 a 20 mA DC)'
        : `sinal analógico de saída em tensão contínua (${sigParams.lrv.toFixed(0)} a ${sigParams.urv.toFixed(0)} V DC)`;

    const resolvedCycles =
      cycleCount ||
      report?.transmitterCycleCount ||
      (Array.isArray(report?.transmitterPoints) &&
      report!.transmitterPoints.some(
        (tp) =>
          parseOptionalFiniteNumber(tp?.measuredMaAsc3) !== undefined ||
          (Array.isArray(tp?.cycles) && tp.cycles.some((c) => c.cycleNumber === 3 && c.ascending !== undefined)),
      )
        ? 3
        : Array.isArray(report?.transmitterPoints) &&
            report!.transmitterPoints.some(
              (tp) =>
                parseOptionalFiniteNumber(tp?.measuredMaAsc2) !== undefined ||
                (Array.isArray(tp?.cycles) && tp.cycles.some((c) => c.cycleNumber === 2 && c.ascending !== undefined)),
            )
          ? 2
          : 1);

    const cycleLabel =
      resolvedCycles === 1
        ? '1 ciclo completo (ascendente e descendente)'
        : `${resolvedCycles} ciclos completos (ascendente e descendente)`;

    const pointCount =
      Array.isArray(report?.transmitterPoints) && report!.transmitterPoints.length > 0
        ? report!.transmitterPoints.length
        : 5;

    const procCode =
      String(procedure || report?.calibrationProcedure || instrument?.calibrationProcedure || '').trim() ||
      'PR-MET-BRK-003';
    const normCode =
      String(normativeRef || report?.metrologicalNorm || instrument?.metrologicalNorm || '').trim() ||
      resolveTransmitterNormativeReferences({ pvUnit, category: instrument?.category }).defaultNorm;

    return `Calibração realizada por comparação direta entre a grandeza de entrada (${inputQuantityLabel}) aplicada/referenciada na faixa de ${String(effMin).replace('.', ',')} a ${String(effMax).replace('.', ',')} ${pvUnit} e a medição simultânea do ${measuredElectricalDesc}, distribuída em ${pointCount} pontos ao longo do span com ${cycleLabel}, conforme procedimento ${procCode} e diretrizes ${normCode}.`;
  }

  return String(fallbackMethodology || '').trim();
}

/**
 * Seção 7: Formata a Data de Calibração exibida no certificado sem jamais usar a data atual do navegador.
 */
export function formatCertificateCalibrationDateDisplay(options: {
  report?: Partial<CalibrationReport> | null;
  instrument?: Partial<Instrument> | null;
}): string {
  const rawDate = String(options.report?.date || options.instrument?.lastCalibrationDate || '').trim();
  if (!rawDate) {
    return 'Pendente de regularização administrativa';
  }
  if (/^\d{4}-\d{2}-\d{2}/.test(rawDate)) {
    const [y, m, d] = rawDate.slice(0, 10).split('-');
    return `${d}/${m}/${y}`;
  }
  return rawDate;
}

/**
 * Seção 7: Formata a Data de Emissão do certificado utilizando o timestamp persistido (certificateIssuedAt).
 * Jamais utiliza new Date().toLocaleDateString('pt-BR'). Para certificados legados sem certificateIssuedAt,
 * utiliza evidência persistida confiável (updatedAt ou date da ficha) sem fabricar a data atual.
 */
export function formatCertificateIssuedDateDisplay(options: {
  report?: Partial<CalibrationReport> | null;
  instrument?: Partial<Instrument> | null;
}): { dateText: string; isPendingRegularization: boolean } {
  const { report, instrument } = options;
  const rawIssued = String(
    report?.certificateIssuedAt ||
      report?.certificateRevisedAt ||
      report?.updatedAt ||
      report?.date ||
      instrument?.lastCalibrationDate ||
      '',
  ).trim();

  if (!rawIssued) {
    return {
      dateText: 'Pendente de registro de emissão',
      isPendingRegularization: true,
    };
  }

  if (/^\d{4}-\d{2}-\d{2}/.test(rawIssued)) {
    const [y, m, d] = rawIssued.slice(0, 10).split('-');
    return {
      dateText: `${d}/${m}/${y}`,
      isPendingRegularization: false,
    };
  }

  const parsed = new Date(rawIssued);
  if (!Number.isNaN(parsed.getTime())) {
    const iso = parsed.toISOString().slice(0, 10);
    const [y, m, d] = iso.split('-');
    return {
      dateText: `${d}/${m}/${y}`,
      isPendingRegularization: false,
    };
  }

  return {
    dateText: rawIssued,
    isPendingRegularization: false,
  };
}

/**
 * Seção 15: Verifica se o relatório de calibração de um transmissor já possui os resultados
 * metrológicos por ponto (médias, erro, histerese, repetibilidade, U, k, veff) persistidos,
 * evitando recálculo silencioso ao visualizar ou imprimir certificados finalizados.
 */
export function hasPersistedTransmitterCurveEvaluation(
  report?: Partial<CalibrationReport> | null,
): boolean {
  if (!report || !Array.isArray(report.transmitterPoints) || report.transmitterPoints.length === 0) {
    return false;
  }
  if (report.uncertaintyAlgorithmVersion) {
    return true;
  }
  return report.transmitterPoints.every(
    (tp) =>
      tp &&
      tp.expandedUncertainty !== undefined &&
      tp.expandedUncertainty !== null &&
      Number.isFinite(Number(tp.expandedUncertainty)) &&
      tp.coverageFactor !== undefined &&
      tp.coverageFactor !== null &&
      Number.isFinite(Number(tp.coverageFactor)),
  );
}

/**
 * Seção 17: Formata a exibição de um padrão de referência na Seção 7 do Certificado de Calibração.
 * Quando o padrão multifuncional BPC-070-36 é utilizado em um transmissor, lista o equipamento uma
 * única vez informando exclusivamente as funções/canais efetivamente utilizados (ex.: canal de pressão
 * C2 e perfil elétrico mA-measure), seus respectivos certificados (R5256.08.26 e R5255.08.26) e suas
 * faixas metrológicas calibradas.
 */
export function formatStandardForCertificateSection7(
  std: ReferenceStandard,
  options?: {
    instrumentType?: string | null;
    report?: Partial<CalibrationReport> | null;
    instrument?: Partial<Instrument> | null;
  },
): {
  identificationTitle: string;
  certificateLabel: string;
  labAndValidityLabel: string;
  usedChannelsSummary?: string;
} {
  const report = options?.report;
  const instrument = options?.instrument;
  const resolvedType = String(
    options?.instrumentType || report?.instrumentType || instrument?.typeSpec || '',
  )
    .trim()
    .toLowerCase();

  const fmtValDate = (raw?: string) => {
    const s = String(raw || '').trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(s)) {
      const [y, m, d] = s.slice(0, 10).split('-');
      return `${d}/${m}/${y}`;
    }
    return s || 'N/A';
  };

  if (isBpc07036Standard(std) && resolvedType === 'transmissor') {
    const effStd = (resolveEffectiveStandardWithProfiles(std) || std) as ReferenceStandard;
    const profiles = Array.isArray(effStd.metrologicalProfiles) ? effStd.metrologicalProfiles : [];

    const effMin =
      report?.calibrationRangeMin ?? instrument?.calibrationRangeMin ?? instrument?.rangeMin ?? 0;
    const effMax =
      report?.calibrationRangeMax ?? instrument?.calibrationRangeMax ?? instrument?.rangeMax ?? 100;
    const pvUnit = instrument?.unit || '';
    const outSignal = report?.outputSignal || instrument?.outputSignal || '4 a 20 mA DC (HART)';

    const pressProf =
      report?.usedPressureProfileSnapshot ||
      (report?.selectedPressureProfileId
        ? profiles.find((p) => p.id.toUpperCase() === String(report.selectedPressureProfileId).trim().toUpperCase())
        : null) ||
      suggestPressureProfileForTransmitter({
        standard: effStd,
        rangeMin: effMin,
        rangeMax: effMax,
        pvUnit,
        preferredProfileId: report?.selectedPressureProfileId,
      }).selectedProfile;

    const elecProf =
      report?.usedElectricalProfileSnapshot ||
      resolveElectricalProfileForSignal({
        standard: effStd,
        outputSignal: outSignal,
        preferredProfileId: report?.selectedElectricalProfileId,
        mode: 'measure',
      });

    const channelParts: string[] = [];
    const certParts: string[] = [];

    if (pressProf) {
      const dom = getProfileCalibratedDomain(pressProf);
      channelParts.push(
        `Pressão Canal ${pressProf.id} (${dom.minCalibratedRef} a ${dom.maxCalibratedRef} ${pressProf.unit}, Cert. ${pressProf.certificateNumber})`,
      );
      certParts.push(`${pressProf.certificateNumber} (Pressão — Canal ${pressProf.id})`);
    }
    if (elecProf) {
      const dom = getProfileCalibratedDomain(elecProf);
      const modeLabel = elecProf.quantity === 'current' ? 'Medição mA DC' : 'Medição V DC';
      channelParts.push(
        `Elétrico ${modeLabel} [${elecProf.id}] (${dom.minCalibratedRef} a ${dom.maxCalibratedRef} ${elecProf.unit}, Cert. ${elecProf.certificateNumber})`,
      );
      certParts.push(`${elecProf.certificateNumber} (${modeLabel})`);
    }

    return {
      identificationTitle: `[TAG: ${BPC_070_36_TAG}] Calibrador Multifuncional de Processo Presys PC-507 (Série: ${effStd.serialNumber || '352.08.26'})`,
      certificateLabel:
        certParts.length > 0
          ? certParts.join(' / ')
          : `${BPC_070_36_PRESSURE_CERT} / ${BPC_070_36_ELECTRICAL_CERT}`,
      labAndValidityLabel: `Lab.: ${effStd.rbcLab || 'Presys — PRYME LAB (CAL 0193)'} | Val.: ${fmtValDate(effStd.expirationDate)}`,
      usedChannelsSummary:
        channelParts.length > 0 ? `Funções utilizadas: ${channelParts.join(' | ')}` : undefined,
    };
  }

  return {
    identificationTitle: `${std.identification ? `[TAG: ${std.identification}] ` : ''}${std.instrumentType}${std.range ? ` (${std.range})` : ''}`,
    certificateLabel: std.certificateNumber,
    labAndValidityLabel: `Lab.: ${std.rbcLab} | Val.: ${fmtValDate(std.expirationDate)}`,
  };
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
