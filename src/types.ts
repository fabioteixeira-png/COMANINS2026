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

export type CommunicationProtocol =
  | 'HART'
  | 'FOUNDATION Fieldbus (FF)'
  | 'PROFIBUS PA'
  | 'PROFIBUS DP'
  | 'WirelessHART'
  | 'Honeywell DE'
  | 'Modbus RTU'
  | 'Modbus TCP'
  | 'EtherNet/IP'
  | 'PROFINET'
  | 'IO-Link'
  | 'ISA100.11a'
  | 'Sem comunicação digital'
  | 'Não aplicável'
  | 'Não informado'
  | 'Outro';

export const COMMUNICATION_PROTOCOL_OPTIONS: readonly CommunicationProtocol[] = [
  'HART',
  'FOUNDATION Fieldbus (FF)',
  'PROFIBUS PA',
  'PROFIBUS DP',
  'WirelessHART',
  'Honeywell DE',
  'Modbus RTU',
  'Modbus TCP',
  'EtherNet/IP',
  'PROFINET',
  'IO-Link',
  'ISA100.11a',
  'Sem comunicação digital',
  'Não aplicável',
  'Não informado',
  'Outro',
] as const;

export type CalibrationStatus = 'Aguardando Triagem' | 'Aguardando Calibração' | 'Em Calibração' | 'Calibrado' | 'Aguardando Emissão de Certificado' | 'Entregue' | 'Não Conforme' | 'Disponível para Retirada' | 'Disponível na Prateleira' | 'RNC';

export interface ClientOperationalUnit {
  id: string;
  code: string;
  name: string;
  active?: boolean;
  notes?: string;
}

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
  operationalUnits?: ClientOperationalUnit[];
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
  communicationProtocol?: CommunicationProtocol | string;
  communicationProtocolOther?: string;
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
  operationalUnitId?: string;
  operationalUnitName?: string;
  fieldServicePeriodStart?: string;
  fieldServicePeriodEnd?: string;
  fieldEnvironmentalRecordId?: string;
  fieldEnvironmentalRecordRevision?: number;
  fieldEnvironmentalSnapshot?: FieldEnvironmentalSnapshot;
  fieldEnvironmentalUncertaintyMemory?: FieldEnvironmentalUncertaintyMemory;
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
  referenceTemperatureNominal?: number;
  referenceTemperatureMin?: number;
  referenceTemperatureMax?: number;
  operatingTemperatureMin?: number;
  operatingTemperatureMax?: number;
  thermalCoefficientPerC?: number;
  thermalCoefficientUnit?: 'percent_span_per_c' | 'percent_fs_per_c' | 'output_unit_per_c';
  thermalCoefficientVerified?: boolean;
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
  isThermoHygrometer?: boolean;
  calibratedForTemperature?: boolean;
  calibratedForHumidity?: boolean;
  temperatureRangeMin?: number;
  temperatureRangeMax?: number;
  humidityRangeMin?: number;
  humidityRangeMax?: number;
  resolutionTemperature?: number;
  resolutionHumidity?: number;
  expandedUncertaintyTemperature?: number;
  expandedUncertaintyHumidity?: number;
  referenceTemperatureNominal?: number;
  referenceTemperatureMin?: number;
  referenceTemperatureMax?: number;
  operatingTemperatureMin?: number;
  operatingTemperatureMax?: number;
  thermalCoefficientPerC?: number;
  thermalCoefficientUnit?: 'percent_span_per_c' | 'percent_fs_per_c' | 'output_unit_per_c';
  thermalCoefficientVerified?: boolean;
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
  const v = Math.max(1, Math.round(veff));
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

export const TRANSMITTER_GUM_ALGORITHM_VERSION = 'GUM-TX-2026.3';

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
  /** Data de recebimento específica da ficha/certificado (YYYY-MM-DD), ajustável via Correção Administrativa */
  receiptDate?: string;
  instrumentType?: InstrumentType;
  instrumentTechnology?: InstrumentTechnology | string;
  communicationProtocol?: CommunicationProtocol | string;
  communicationProtocolOther?: string;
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
  operationalUnitId?: string;
  operationalUnitName?: string;
  fieldServicePeriodStart?: string;
  fieldServicePeriodEnd?: string;
  fieldEnvironmentalRecordId?: string;
  fieldEnvironmentalRecordRevision?: number;
  fieldEnvironmentalSnapshot?: FieldEnvironmentalSnapshot;
  fieldEnvironmentalUncertaintyMemory?: FieldEnvironmentalUncertaintyMemory;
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

export const BPC_070_36_REFERENCE_TEMP_NOMINAL_C = 23;
export const BPC_070_36_REFERENCE_TEMP_MIN_C = 20;
export const BPC_070_36_REFERENCE_TEMP_MAX_C = 26;
export const BPC_070_36_OPERATING_TEMP_MIN_C = 0;
export const BPC_070_36_OPERATING_TEMP_MAX_C = 50;
export const BPC_070_36_THERMAL_COEFF_PERCENT_FS_PER_C = 0.005;

export function roundHalfUp(value: number, decimals: number): number {
  if (!Number.isFinite(value)) return 0;
  const d = Math.max(0, Math.min(12, Math.trunc(decimals)));
  const factor = Math.pow(10, d);
  const sign = value < 0 ? -1 : 1;
  const absScaled = Math.abs(value) * factor;
  const rounded = ( sign * Math.floor(absScaled + 0.5 + 1e-9) ) / factor;
  return Object.is(rounded, -0) ? 0 : Number(rounded.toFixed(d));
}

export function formatNumberPtBr(
  value: number | string | null | undefined,
  decimals: number,
  options?: { signed?: boolean; fallback?: string },
): string {
  const num =
    typeof value === 'number'
      ? value
      : value !== null && value !== undefined && String(value).trim() !== ''
        ? Number(String(value).trim().replace(',', '.'))
        : NaN;
  if (!Number.isFinite(num)) {
    return options?.fallback ?? '-';
  }
  const rounded = roundHalfUp(num, decimals);
  const absFixed = Math.abs(rounded).toFixed(Math.max(0, Math.trunc(decimals))).replace('.', ',');
  if (rounded < 0) return `-${absFixed}`;
  if (options?.signed && rounded > 0) return `+${absFixed}`;
  return absFixed;
}

export function standardizeMetrologicalUnitDisplay(rawUnit?: string | null): string {
  const raw = String(rawUnit || '').trim();
  if (!raw) return '';
  const compact = raw.toLowerCase().replace(/\s+/g, '').replace('²', '2').replace('^2', '2');
  const map: Record<string, string> = {
    'kgf/cm2': 'kgf/cm²',
    'kg/cm2': 'kgf/cm²',
    kgfcm2: 'kgf/cm²',
    kgcm2: 'kgf/cm²',
    bar: 'bar',
    barg: 'bar',
    mbar: 'mbar',
    psi: 'psi',
    psig: 'psig',
    psia: 'psia',
    pa: 'Pa',
    kpa: 'kPa',
    mpa: 'MPa',
    ma: 'mA',
    madc: 'mA',
    v: 'V',
    vdc: 'V',
    c: '°C',
    '°c': '°C',
    'ºc': '°C',
    grausc: '°C',
    mmh2o: 'mmH₂O',
    mmca: 'mmH₂O',
    cmh2o: 'cmH₂O',
    mh2o: 'mH₂O',
    inh2o: 'inH₂O',
    mmhg: 'mmHg',
    cmhg: 'cmHg',
    inhg: 'inHg',
  };
  return map[compact] || raw.replace(/cm2\b/gi, 'cm²').replace(/ºC/g, '°C');
}

export function resolveTransmitterNominalPv(
  tp: { percent?: number | string; nominalPv?: number | string },
  pvMin: number,
  pvMax: number,
): number {
  const minVal = Number(pvMin);
  const maxVal = Number(pvMax);
  const pct = Number(tp?.percent);
  const rawNominal =
    tp?.nominalPv !== undefined && tp?.nominalPv !== null && String(tp.nominalPv).trim() !== ''
      ? Number(String(tp.nominalPv).replace(',', '.'))
      : NaN;

  if (Number.isFinite(minVal) && Number.isFinite(maxVal) && Number.isFinite(pct)) {
    const span = maxVal - minVal;
    const exactLinear = roundHalfUp(minVal + (span * pct) / 100, 6);
    if (!Number.isFinite(rawNominal)) {
      return exactLinear;
    }
    const linearRounded2 = roundHalfUp(exactLinear, 2);
    if (Math.abs(rawNominal - linearRounded2) < 1e-6 && Math.abs(exactLinear - linearRounded2) > 1e-6) {
      return exactLinear;
    }
    return rawNominal;
  }

  return Number.isFinite(rawNominal) ? rawNominal : 0;
}

export function getTransmitterNominalPvDecimalPlaces(
  nominalPvs: Array<number | string | undefined | null>,
  resolution?: number | null,
): number {
  let maxDecimals = 2;
  for (const val of nominalPvs || []) {
    const num = typeof val === 'number' ? val : Number(String(val ?? '').replace(',', '.'));
    if (!Number.isFinite(num)) continue;
    const s = roundHalfUp(num, 6).toFixed(6).replace(/0+$/, '');
    const dotIdx = s.indexOf('.');
    const dec = dotIdx >= 0 ? s.length - dotIdx - 1 : 0;
    if (dec > maxDecimals) maxDecimals = dec;
  }
  const resNum = Number(resolution);
  if (Number.isFinite(resNum) && resNum > 0 && resNum < 1) {
    const resStr = resNum.toFixed(6).replace(/0+$/, '');
    const dotIdx = resStr.indexOf('.');
    const resDec = dotIdx >= 0 ? resStr.length - dotIdx - 1 : 0;
    if (resDec > maxDecimals) maxDecimals = resDec;
  }
  return Math.min(4, Math.max(2, maxDecimals));
}

export function resolveEffectiveStandardWithProfiles(
  std?: Partial<ReferenceStandard> | null,
): Partial<ReferenceStandard> | null {
  if (!std) return null;
  if (isBpc07036Standard(std)) {
    const built = buildBpc07036StandardPayloadFromJson(presysBpc07036Json, std);
    const rawProfiles =
      Array.isArray(std.metrologicalProfiles) && std.metrologicalProfiles.length > 0
        ? std.metrologicalProfiles
        : built.metrologicalProfiles || [];
    const enrichedProfiles = rawProfiles.map((p) => ({
      ...p,
      referenceTemperatureNominal: p.referenceTemperatureNominal ?? BPC_070_36_REFERENCE_TEMP_NOMINAL_C,
      referenceTemperatureMin: p.referenceTemperatureMin ?? BPC_070_36_REFERENCE_TEMP_MIN_C,
      referenceTemperatureMax: p.referenceTemperatureMax ?? BPC_070_36_REFERENCE_TEMP_MAX_C,
      operatingTemperatureMin: p.operatingTemperatureMin ?? BPC_070_36_OPERATING_TEMP_MIN_C,
      operatingTemperatureMax: p.operatingTemperatureMax ?? BPC_070_36_OPERATING_TEMP_MAX_C,
      thermalCoefficientPerC: p.thermalCoefficientPerC ?? BPC_070_36_THERMAL_COEFF_PERCENT_FS_PER_C,
      thermalCoefficientUnit: p.thermalCoefficientUnit ?? 'percent_fs_per_c',
      thermalCoefficientVerified: p.thermalCoefficientVerified ?? true,
    }));
    return {
      ...built,
      ...std,
      id: std.id,
      referenceTemperatureNominal: std.referenceTemperatureNominal ?? BPC_070_36_REFERENCE_TEMP_NOMINAL_C,
      referenceTemperatureMin: std.referenceTemperatureMin ?? BPC_070_36_REFERENCE_TEMP_MIN_C,
      referenceTemperatureMax: std.referenceTemperatureMax ?? BPC_070_36_REFERENCE_TEMP_MAX_C,
      operatingTemperatureMin: std.operatingTemperatureMin ?? BPC_070_36_OPERATING_TEMP_MIN_C,
      operatingTemperatureMax: std.operatingTemperatureMax ?? BPC_070_36_OPERATING_TEMP_MAX_C,
      thermalCoefficientPerC: std.thermalCoefficientPerC ?? BPC_070_36_THERMAL_COEFF_PERCENT_FS_PER_C,
      thermalCoefficientUnit: std.thermalCoefficientUnit ?? 'percent_fs_per_c',
      thermalCoefficientVerified: std.thermalCoefficientVerified ?? true,
      metrologicalProfiles: enrichedProfiles,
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
  fieldEnvironmentalContext?: {
    isFieldCalibration: boolean;
    rac?: FieldEnvironmentalRecord | null;
    snapshot?: FieldEnvironmentalSnapshot | null;
    reportTemperatureC?: number | null;
    reportHumidityPct?: number | null;
  };
  recoverRoundedLinearNominalPv?: boolean;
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
  fieldEnvironmentalUncertaintyMemory?: FieldEnvironmentalUncertaintyMemory;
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
    fieldEnvironmentalContext,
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

  // Avaliação ambiental de campo para incerteza GUM (usa extremos reais observados ou temperatura da ficha de campo)
  let fieldEnvironmentalUncertaintyMemory: FieldEnvironmentalUncertaintyMemory | undefined = undefined;
  let verifiedFieldThermalStdUncertaintyOut = 0;
  let verifiedFieldThermalLabel = '';
  let verifiedFieldThermalSource = '';
  let verifiedFieldThermalRawDeltaT = 0;
  let verifiedFieldThermalRawLimitPsiOrOut = 0;
  let verifiedFieldThermalRawUnit = 'ºC';
  let verifiedFieldThermalSensitivity = 1;

  if (fieldEnvironmentalContext?.isFieldCalibration) {
    const rac = fieldEnvironmentalContext.rac || null;
    const snap = fieldEnvironmentalContext.snapshot || (rac ? buildFieldEnvironmentalSnapshot(rac) : null);
    const fallbackTempC = parseOptionalFiniteNumber(fieldEnvironmentalContext.reportTemperatureC);
    const fallbackHumPct = parseOptionalFiniteNumber(fieldEnvironmentalContext.reportHumidityPct);

    let tAmb: number | undefined;
    let tMinObs: number | undefined;
    let tMaxObs: number | undefined;
    let hMinObs: number | undefined;
    let hMaxObs: number | undefined;

    if (snap) {
      tAmb = parseOptionalFiniteNumber(snap.averageTemperatureC ?? (snap as any).tempAvg);
      tMinObs = parseOptionalFiniteNumber(snap.temperatureMinC ?? (snap as any).tempMin);
      tMaxObs = parseOptionalFiniteNumber(snap.temperatureMaxC ?? (snap as any).tempMax);
      hMinObs = parseOptionalFiniteNumber(snap.humidityMinPct ?? (snap as any).humidityMin);
      hMaxObs = parseOptionalFiniteNumber(snap.humidityMaxPct ?? (snap as any).humidityMax);
    } else if (rac && rac.initialMeasurement) {
      const temps = [
        Number(rac.initialMeasurement.temperatureC),
        ...(rac.finalMeasurement ? [Number(rac.finalMeasurement.temperatureC)] : []),
        ...(Array.isArray(rac.additionalMeasurements)
          ? rac.additionalMeasurements.map((m) => Number(m.temperatureC))
          : []),
      ].filter((v) => Number.isFinite(v));
      const hums = [
        Number(rac.initialMeasurement.relativeHumidityPct),
        ...(rac.finalMeasurement ? [Number(rac.finalMeasurement.relativeHumidityPct)] : []),
        ...(Array.isArray(rac.additionalMeasurements)
          ? rac.additionalMeasurements.map((m) => Number(m.relativeHumidityPct))
          : []),
      ].filter((v) => Number.isFinite(v));
      if (temps.length > 0) {
        tMinObs = Math.min(...temps);
        tMaxObs = Math.max(...temps);
        tAmb = parseOptionalFiniteNumber(rac.averageTemperatureC) ?? (tMinObs + tMaxObs) / 2;
      }
      if (hums.length > 0) {
        hMinObs = Math.min(...hums);
        hMaxObs = Math.max(...hums);
      }
    }

    if (tAmb === undefined) {
      if (fallbackTempC !== undefined) {
        tAmb = fallbackTempC;
      } else if (tMinObs !== undefined && tMaxObs !== undefined) {
        tAmb = (tMinObs + tMaxObs) / 2;
      } else if (tMaxObs !== undefined) {
        tAmb = tMaxObs;
      } else if (tMinObs !== undefined) {
        tAmb = tMinObs;
      }
    }
    if (tMinObs === undefined && tAmb !== undefined) tMinObs = tAmb;
    if (tMaxObs === undefined && tAmb !== undefined) tMaxObs = tAmb;
    if (hMinObs === undefined && fallbackHumPct !== undefined) hMinObs = fallbackHumPct;
    if (hMaxObs === undefined && fallbackHumPct !== undefined) hMaxObs = fallbackHumPct;

    if (tAmb !== undefined && tMinObs !== undefined && tMaxObs !== undefined) {
      const thermalSpecsHost =
        (selectedPressureProfile?.thermalCoefficientVerified && selectedPressureProfile.thermalCoefficientPerC
          ? selectedPressureProfile
          : null) ||
        (selectedElectricalProfile?.thermalCoefficientVerified && selectedElectricalProfile.thermalCoefficientPerC
          ? selectedElectricalProfile
          : null) ||
        resolvedStandards.find((s) => s?.thermalCoefficientVerified && Number(s.thermalCoefficientPerC) > 0) ||
        null;

      const refRangeHost =
        (selectedPressureProfile &&
        (selectedPressureProfile.referenceTemperatureMin !== undefined ||
          selectedPressureProfile.referenceTemperatureMax !== undefined)
          ? selectedPressureProfile
          : null) ||
        (selectedElectricalProfile &&
        (selectedElectricalProfile.referenceTemperatureMin !== undefined ||
          selectedElectricalProfile.referenceTemperatureMax !== undefined)
          ? selectedElectricalProfile
          : null) ||
        resolvedStandards.find(
          (s) => s?.referenceTemperatureMin !== undefined || s?.referenceTemperatureMax !== undefined,
        ) ||
        null;

      const refTNominal = parseOptionalFiniteNumber((refRangeHost as any)?.referenceTemperatureNominal);
      const refTMin = parseOptionalFiniteNumber(refRangeHost?.referenceTemperatureMin);
      const refTMax = parseOptionalFiniteNumber(refRangeHost?.referenceTemperatureMax);
      const opTMin = parseOptionalFiniteNumber(refRangeHost?.operatingTemperatureMin);
      const opTMax = parseOptionalFiniteNumber(refRangeHost?.operatingTemperatureMax);

      // Verifica se a temperatura ambiente da calibração (T_amb do RAC ou da ficha) saiu da faixa de referência [refTMin, refTMax] (20 a 26 °C)
      const isBelowRefBand = refTMin !== undefined && tAmb < refTMin;
      const isAboveRefBand = refTMax !== undefined && tAmb > refTMax;

      let deltaTMax = 0;
      if (isBelowRefBand || isAboveRefBand) {
        if (refTNominal !== undefined) {
          deltaTMax = Math.abs(tAmb - refTNominal);
        } else if (isBelowRefBand && refTMin !== undefined) {
          deltaTMax = refTMin - tAmb;
        } else if (isAboveRefBand && refTMax !== undefined) {
          deltaTMax = tAmb - refTMax;
        }
      }

      let requiresTechReview = false;
      const reviewReasons: string[] = [];

      if ((opTMin !== undefined && tMinObs < opTMin) || (opTMax !== undefined && tMaxObs > opTMax)) {
        requiresTechReview = true;
        reviewReasons.push(
          `Temperatura extrema observada em campo (${tMinObs.toFixed(1)} a ${tMaxObs.toFixed(1)} ºC) excede a faixa de operação especificada do padrão (${opTMin ?? '-'} a ${opTMax ?? '-'} ºC).`,
        );
      }

      let aTInputComputed: number | undefined;
      let aTOutputComputed: number | undefined;

      if (deltaTMax > 0) {
        if (
          thermalSpecsHost &&
          thermalSpecsHost.thermalCoefficientVerified &&
          Number(thermalSpecsHost.thermalCoefficientPerC) > 0
        ) {
          const coeff = Number(thermalSpecsHost.thermalCoefficientPerC);
          const coeffUnit = thermalSpecsHost.thermalCoefficientUnit || 'percent_span_per_c';
          verifiedFieldThermalRawDeltaT = roundHalfUp(deltaTMax, 2);

          if (coeffUnit === 'percent_fs_per_c' && selectedPressureProfile) {
            const fsProfile = Math.max(
              Math.abs(Number(selectedPressureProfile.rangeMax) || 0),
              Math.abs(Number(selectedPressureProfile.rangeMin) || 0),
            );
            const profSpan = Math.abs(selectedPressureProfile.rangeMax - selectedPressureProfile.rangeMin);
            const profSpanInPvUnit = convertPressureValue(
              profSpan,
              selectedPressureProfile.unit,
              pvUnit,
            );
            const unitFactorProfToPv =
              profSpanInPvUnit !== null && profSpan > 0 ? profSpanInPvUnit / profSpan : 1;
            const cProfileToOutput = Math.abs(sensitivityCoeffPvToOutput * unitFactorProfToPv);

            // a_T,press = (coeff / 100) * FS_canal * ΔT (ex.: 0,00005 * 30 * 3,6 = 0,0054 psi)
            const aTPress = (coeff / 100) * fsProfile * deltaTMax;
            const aTOutput = aTPress * cProfileToOutput;
            aTInputComputed = roundHalfUp(aTPress, 6);
            aTOutputComputed = roundHalfUp(aTOutput, 6);
            verifiedFieldThermalStdUncertaintyOut = aTOutput / Math.sqrt(3);
            verifiedFieldThermalRawLimitPsiOrOut = roundHalfUp(aTPress, 6);
            verifiedFieldThermalRawUnit = selectedPressureProfile.unit;
            verifiedFieldThermalSensitivity = roundHalfUp(cProfileToOutput, 6);
            verifiedFieldThermalLabel = `Influência Térmica de Campo — Canal ${selectedPressureProfile.id} (ΔT = ${formatNumberPtBr(verifiedFieldThermalRawDeltaT, 1)} °C)`;
            verifiedFieldThermalSource = `Coeficiente térmico Presys PC-507 (${formatNumberPtBr(coeff, 3)}% FS/°C fora de ${refTMin ?? 20} a ${refTMax ?? 26} °C, ref. ${refTNominal ?? 23} °C; FS = ${fsProfile} ${selectedPressureProfile.unit}; a_T = ${formatNumberPtBr(aTPress, 4)} ${selectedPressureProfile.unit})`;
          } else {
            const maxShiftOut =
              coeffUnit === 'output_unit_per_c'
                ? coeff * deltaTMax
                : ((coeff * deltaTMax) / 100) * sigCfg.span;
            aTOutputComputed = roundHalfUp(maxShiftOut, 6);
            verifiedFieldThermalStdUncertaintyOut = maxShiftOut / Math.sqrt(3);
            verifiedFieldThermalRawLimitPsiOrOut = roundHalfUp(maxShiftOut, 6);
            verifiedFieldThermalRawUnit = sigCfg.unit;
            verifiedFieldThermalSensitivity = 1;
            verifiedFieldThermalLabel = `Influência Térmica de Campo (ΔT máx = ${formatNumberPtBr(verifiedFieldThermalRawDeltaT, 1)} °C)`;
            verifiedFieldThermalSource = `Especificação térmica verificada do padrão (T_amb ${tAmb.toFixed(1)} °C vs ref. ${refTMin ?? '-'} a ${refTMax ?? '-'} °C)`;
          }
        } else {
          requiresTechReview = true;
          reviewReasons.push(
            `Temperatura observada em campo (${tAmb.toFixed(1)} ºC) excedeu a faixa térmica de referência do padrão (${refTMin ?? '-'} a ${refTMax ?? '-'} ºC) sem coeficiente térmico verificado cadastrado — encaminhar para revisão técnica sem adotar coeficiente fictício.`,
          );
        }
      }

      if (snap?.environmentalEvaluationStatus === 'requires_technical_review') {
        requiresTechReview = true;
        if (snap.environmentalEvaluationNotes) {
          reviewReasons.push(snap.environmentalEvaluationNotes);
        }
      }

      fieldEnvironmentalUncertaintyMemory = {
        racId: snap?.racId || rac?.id,
        racRevision: snap?.revision || rac?.revision,
        evaluatedAt: new Date().toISOString(),
        ambientTemperatureUsedC: roundHalfUp(tAmb, 2),
        worstCaseTemperatureMinC: tMinObs,
        worstCaseTemperatureMaxC: tMaxObs,
        worstCaseHumidityMinPct: hMinObs,
        worstCaseHumidityMaxPct: hMaxObs,
        referenceTemperatureNominalC: refTNominal,
        referenceTemperatureMinC: refTMin,
        referenceTemperatureMaxC: refTMax,
        deltaTemperatureMaxC: roundHalfUp(deltaTMax, 2),
        thermalHalfWidthInputUnit: aTInputComputed,
        thermalHalfWidthOutputSignal: aTOutputComputed,
        thermalContributionAdded: verifiedFieldThermalStdUncertaintyOut > 0,
        thermalContributionOutputUnit:
          verifiedFieldThermalStdUncertaintyOut > 0
            ? roundHalfUp(verifiedFieldThermalStdUncertaintyOut, 6)
            : 0,
        thermalCoefficientSource: verifiedFieldThermalSource || undefined,
        requiresTechnicalReview: requiresTechReview,
        technicalReviewReason: reviewReasons.length > 0 ? reviewReasons.join(' ') : undefined,
      };
    }
  }

  const computeExpectedOutputForPv = (pvVal: number): number => {
    return sigCfg.zero + ((pvVal - Number(pvMin)) / pvSpan) * sigCfg.span;
  };

  const shouldRecoverNominalPv = options.recoverRoundedLinearNominalPv !== false;

  const evaluatedPoints: TransmitterCalibrationPoint[] = rawPts.map((tp: any) => {
    const nominalPv = shouldRecoverNominalPv
      ? resolveTransmitterNominalPv(tp, Number(pvMin), Number(pvMax))
      : Number(tp.nominalPv) || 0;
    const expectedMaRaw = computeExpectedOutputForPv(nominalPv);
    const expectedMa = roundHalfUp(expectedMaRaw, 4);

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
      // y* = y_medido + (E(PV_nominal) - E(PV_aplicada)) mantendo precisão total de ponto flutuante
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
        cycHyst = roundHalfUp(cycHystRaw, 4);
        cycHystPct = roundHalfUp((cycHystRaw / sigCfg.span) * 100, 3);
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

    // Mantém precisão total de ponto flutuante nos intermediários e aplica roundHalfUp determinístico
    const meanAscendingRaw =
      nAsc > 0 ? normalizedAscReadings.reduce((s, v) => s + v, 0) / nAsc : undefined;
    const meanDescendingRaw =
      nDesc > 0 ? normalizedDescReadings.reduce((s, v) => s + v, 0) / nDesc : undefined;

    const meanAscending =
      meanAscendingRaw !== undefined ? roundHalfUp(meanAscendingRaw, 4) : undefined;
    const meanDescending =
      meanDescendingRaw !== undefined ? roundHalfUp(meanDescendingRaw, 4) : undefined;

    const allNormalized = [...normalizedAscReadings, ...normalizedDescReadings];
    const meanReadingRaw =
      nTotal > 0 ? allNormalized.reduce((s, v) => s + v, 0) / nTotal : 0;
    const meanReading = nTotal > 0 ? roundHalfUp(meanReadingRaw, 4) : 0;

    const errMaRaw = nTotal > 0 ? meanReadingRaw - expectedMaRaw : 0;
    const errMa = nTotal > 0 ? roundHalfUp(errMaRaw, 4) : 0;
    const errPercentSpanRaw = nTotal > 0 ? (errMaRaw / sigCfg.span) * 100 : 0;
    const errPercentSpan = nTotal > 0 ? roundHalfUp(errPercentSpanRaw, 2) : 0;

    // Histerese máxima no ponto (diferença absoluta entre subida e descida do mesmo ciclo)
    const pointHysteresisRaw =
      cycleHysteresisRawList.length > 0 ? Math.max(...cycleHysteresisRawList) : 0;
    const pointHysteresis = roundHalfUp(pointHysteresisRaw, 4);
    const pointHysteresisPercent = roundHalfUp((pointHysteresisRaw / sigCfg.span) * 100, 3);

    // Repetibilidade por direção (comparando leituras de ciclos diferentes na mesma direção)
    const repeatabilityAscendingRaw =
      nAsc >= 2 ? Math.max(...normalizedAscReadings) - Math.min(...normalizedAscReadings) : 0;
    const repeatabilityDescendingRaw =
      nDesc >= 2 ? Math.max(...normalizedDescReadings) - Math.min(...normalizedDescReadings) : 0;
    const repeatabilityAscending = roundHalfUp(repeatabilityAscendingRaw, 4);
    const repeatabilityDescending = roundHalfUp(repeatabilityDescendingRaw, 4);
    const pointRepeatabilityRaw = Math.max(repeatabilityAscendingRaw, repeatabilityDescendingRaw);
    const pointRepeatability = roundHalfUp(pointRepeatabilityRaw, 4);
    const pointRepeatabilityPercent = roundHalfUp((pointRepeatabilityRaw / sigCfg.span) * 100, 3);

    // Incerteza Tipo A (uA) e graus de liberdade por direção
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
          ? roundHalfUp(Math.pow(uA, 4) / wsDenomTypeA, 2)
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
            sensitivityCoefficient: roundHalfUp(cProfileToOutput, 6),
            standardUncertaintyOutputUnit: uStdPressOut,
            degreesOfFreedom: interpPress.effectiveDegreesOfFreedom,
            referenceCorrection: interpPress.correction,
            usedNearestPointFallbackForNullZero: interpPress.usedNearestPointFallbackForNullZero,
            zeroPointEstimationCriterion: interpPress.zeroPointEstimationCriterion,
            zeroPointEstimationJustification: interpPress.zeroPointEstimationJustification,
          });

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
              sensitivityCoefficient: roundHalfUp(cProfileToOutput, 6),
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
              sensitivityCoefficient: roundHalfUp(cProfileToOutput, 6),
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

    if (!pointHasCertifiedPressure) {
      allPointsHaveCertifiedPressureStd = false;
    }
    if (!pointHasCertifiedElectrical) {
      allPointsHaveCertifiedElectricalStd = false;
    }

    if ((!pointHasCertifiedPressure || !pointHasCertifiedElectrical) && allowLegacy4To1Fallback) {
      const fallbackUExp = ((effectiveMpe / 100) * sigCfg.span) / 4;
      typeBComponents.push({
        id: 'std_fallback_4to1',
        label: 'Estimativa Conservadora Legada (4:1 sobre EMA)',
        source: 'Compatibilidade exclusiva para pré-visualização legada',
        rawValue: roundHalfUp(fallbackUExp, 5),
        rawUnit: sigCfg.unit,
        kFactor: 2.0,
        divisorDescription: 'k = 2,00 (Normal)',
        sensitivityCoefficient: 1,
        standardUncertaintyOutputUnit: fallbackUExp / 2.0,
        degreesOfFreedom: 50,
      });
    }

    // 4. Resolução de leitura / indicação do sinal de saída registrado (0,001 mA/V padrão quando subdivision não informada)
    const parsedSubdiv = parseOptionalFiniteNumber(subdivision);
    const effectiveOutputRes =
      parsedSubdiv !== undefined && parsedSubdiv > 0
        ? parsedSubdiv
        : 0.001;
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

    // 5. Histerese do transmissor no ponto (contabilizada uma única vez como Tipo B retangular)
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

    // Variância Tipo B metrológica base (antes do termo térmico de campo) para preservação de veff experimental
    const sumVarBBase = typeBComponents.reduce(
      (acc, comp) => acc + Math.pow(comp.standardUncertaintyOutputUnit, 2),
      0,
    );

    // 6. Influência térmica verificada em campo (somente quando há coeficiente térmico verificado e ΔT > 0)
    if (verifiedFieldThermalStdUncertaintyOut > 0) {
      typeBComponents.push({
        id: 'env_field_thermal',
        label: verifiedFieldThermalLabel,
        source: verifiedFieldThermalSource,
        rawValue: verifiedFieldThermalRawLimitPsiOrOut || verifiedFieldThermalRawDeltaT,
        rawUnit: verifiedFieldThermalRawUnit,
        divisorDescription: '√3 (Retangular — Influência térmica fora da faixa de referência)',
        sensitivityCoefficient: verifiedFieldThermalSensitivity,
        standardUncertaintyOutputUnit: verifiedFieldThermalStdUncertaintyOut,
        degreesOfFreedom: 'infinite',
      });
    }

    const sumVarB = typeBComponents.reduce(
      (acc, comp) => acc + Math.pow(comp.standardUncertaintyOutputUnit, 2),
      0,
    );
    const uB = Math.sqrt(sumVarB);
    const uc = Math.sqrt(Math.pow(uA, 2) + sumVarB);
    const ucForVeff = wsDenomTypeA > 0 ? Math.sqrt(Math.pow(uA, 2) + sumVarBBase) : uc;

    // Graus de liberdade efetivos via Welch-Satterthwaite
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
    if (ucForVeff > 0 && wsDenom > 0) {
      const rawVeff = Math.pow(ucForVeff, 4) / wsDenom;
      if (Number.isFinite(rawVeff) && rawVeff <= 1000) {
        pointVeff = roundHalfUp(Math.max(1, rawVeff), 2);
        pointK = getStudentTKFactor9545(pointVeff);
      } else {
        pointVeff = 'infinite';
        pointK = 2.0;
      }
    }

    const expandedURaw = uc * pointK;
    const expandedU = roundHalfUp(expandedURaw, 4);
    const expandedUPct = roundHalfUp((expandedURaw / sigCfg.span) * 100, 3);

    // Regra de aprovação preservada: comparação exclusiva entre |errPercentSpan| e tolerância (EMA)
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
      standardUncertaintyTypeA: roundHalfUp(uA, 6),
      degreesOfFreedomTypeA: vA > 0 ? vA : undefined,
      typeBUncertaintyComponents: typeBComponents,
      standardUncertaintyTypeB: roundHalfUp(uB, 6),
      combinedUncertainty: roundHalfUp(uc, 6),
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
    maxErrorAbsolute: roundHalfUp(maxErrorAbsolute, 4),
    maxErrorPercentSpan: roundHalfUp(maxErrorPercentSpan, 2),
    maxHysteresis: roundHalfUp(maxHysteresis, 4),
    maxHysteresisPercent: roundHalfUp(maxHysteresisPercent, 3),
    maxRepeatability: roundHalfUp(maxRepeatability, 4),
    maxRepeatabilityPercent: roundHalfUp(maxRepeatabilityPercent, 3),
    maxExpandedUncertainty: roundHalfUp(maxExpandedUncertainty, 4),
    maxExpandedUncertaintyPercentSpan: roundHalfUp(maxExpandedUncertaintyPercentSpan, 2),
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
    fieldEnvironmentalUncertaintyMemory,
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
        referenceTemperatureNominal: BPC_070_36_REFERENCE_TEMP_NOMINAL_C,
        referenceTemperatureMin: BPC_070_36_REFERENCE_TEMP_MIN_C,
        referenceTemperatureMax: BPC_070_36_REFERENCE_TEMP_MAX_C,
        operatingTemperatureMin: BPC_070_36_OPERATING_TEMP_MIN_C,
        operatingTemperatureMax: BPC_070_36_OPERATING_TEMP_MAX_C,
        thermalCoefficientPerC: BPC_070_36_THERMAL_COEFF_PERCENT_FS_PER_C,
        thermalCoefficientUnit: 'percent_fs_per_c',
        thermalCoefficientVerified: true,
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
    referenceTemperatureNominal: BPC_070_36_REFERENCE_TEMP_NOMINAL_C,
    referenceTemperatureMin: BPC_070_36_REFERENCE_TEMP_MIN_C,
    referenceTemperatureMax: BPC_070_36_REFERENCE_TEMP_MAX_C,
    operatingTemperatureMin: BPC_070_36_OPERATING_TEMP_MIN_C,
    operatingTemperatureMax: BPC_070_36_OPERATING_TEMP_MAX_C,
    thermalCoefficientPerC: BPC_070_36_THERMAL_COEFF_PERCENT_FS_PER_C,
    thermalCoefficientUnit: 'percent_fs_per_c',
    thermalCoefficientVerified: true,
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

  if (
    options.report?.fieldEnvironmentalSnapshot ||
    options.report?.fieldEnvironmentalRecordId
  ) {
    return CALIBRATION_LOCATION_FIELD;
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
  fieldRacMatch?: FieldRacMatchResult;
}

export function evaluateCertificateIssuanceEligibility(options: {
  instrument?: Partial<Instrument> | null;
  report?: Partial<CalibrationReport> | null;
  isRncIssued?: boolean;
  fieldEnvironmentalRecords?: FieldEnvironmentalRecord[];
  client?: Partial<Client> | null;
  fieldServiceRecords?: Array<{ clientId?: string; unidade?: string; dataServico?: string }>;
  mandatoryRacEffectiveDate?: string;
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
  let fieldRacMatch: FieldRacMatchResult | undefined = undefined;

  if (!modality.isFieldCalibration) {
    // Laboratório Permanente: preservação integral das regras originais
    if (envStatus === 'pending_review') {
      environmentalRequirementsSatisfied = false;
      envError =
        'Condição ambiental pendente de avaliação técnica. Regularize a ficha antes de emitir o certificado.';
    } else {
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
    }
  } else {
    // Calibração em Campo: vinculação automática ao RAC (preservando certificados históricos e exceção documentada)
    if (envStatus === 'not_required') {
      if (String(envJust || '').trim().length < 10) {
        environmentalRequirementsSatisfied = false;
        envError =
          'Dispensa ambiental de campo sem justificativa técnica documentada na ficha de calibração.';
      }
    } else if (report?.certificateIssuedAt && report?.fieldEnvironmentalSnapshot) {
      fieldRacMatch = {
        status: 'snapshot_preserved',
        snapshot: report.fieldEnvironmentalSnapshot,
        message: 'Condições ambientais preservadas no snapshot do certificado emitido.',
      };
    } else if (report?.certificateIssuedAt && !report?.fieldEnvironmentalSnapshot && envStatus !== 'pending_review') {
      // Certificado histórico já emitido antes da implantação do RAC
      fieldRacMatch = {
        status: 'historical_pre_rac',
        message: 'Certificado histórico emitido antes da vigência obrigatória do RAC.',
      };
    } else {
      fieldRacMatch = matchFieldEnvironmentalRecordForCalibration({
        instrument: inst,
        report,
        fieldEnvironmentalRecords: options.fieldEnvironmentalRecords || [],
        client: options.client,
        fieldServiceRecords: options.fieldServiceRecords,
        mandatoryEffectiveDate: options.mandatoryRacEffectiveDate,
      });

      if (
        fieldRacMatch.status === 'rac_completed' ||
        fieldRacMatch.status === 'snapshot_preserved' ||
        fieldRacMatch.status === 'historical_pre_rac'
      ) {
        if (
          report?.fieldEnvironmentalUncertaintyMemory?.requiresTechnicalReview &&
          !report?.environmentalConditionReviewedAt
        ) {
          environmentalRequirementsSatisfied = false;
          envError =
            report.fieldEnvironmentalUncertaintyMemory.technicalReviewReason ||
            'Condição térmica em campo requer revisão técnica antes da emissão do certificado.';
        } else if (envStatus === 'pending_review' && fieldRacMatch.status === 'historical_pre_rac') {
          environmentalRequirementsSatisfied = false;
          envError =
            'Condição ambiental pendente de avaliação técnica. Regularize a ficha antes de emitir o certificado.';
        }
      } else {
        environmentalRequirementsSatisfied = false;
        envError =
          fieldRacMatch.message ||
          'Registro Ambiental de Campo (RAC) concluído é obrigatório para emissão do certificado em campo.';
      }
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
    fieldRacMatch,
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
  matchedRac?: FieldEnvironmentalRecord | null;
}): FormattedCertificateEnvironmentalConditions {
  const { report, instrument, matchedRac } = options;
  const modality = getCalibrationModalityRequirements({ report, instrument });
  const isField = modality.isFieldCalibration;

  const formatCompactPtBr = (val: number): string => {
    const rounded = Math.round(val * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace('.', ',');
  };

  const reportTemp = parseOptionalFiniteNumber(report?.temperature);
  const reportHum = parseOptionalFiniteNumber(report?.humidity);

  if (isField) {
    const status = report?.environmentalConditionStatus;
    const justification = String(report?.environmentalConditionJustification || '').trim();

    if (status === 'not_required') {
      const subText = justification
        ? `Dispensado: ${justification}`
        : 'Dispensado conforme procedimento de campo';
      return {
        isFieldCalibration: true,
        calibrationLocation: modality.calibrationLocation,
        temperatureMain: 'Não aplicável (Campo)',
        temperatureSub: subText,
        humidityMain: 'Não aplicável (Campo)',
        humiditySub: subText,
        environmentalNote: justification
          ? `Condição ambiental em campo: medição não requerida (${justification}).`
          : undefined,
      };
    }

    // Prioridade 1: Snapshot imutável persistido na ficha/certificado (nunca alterado silenciosamente após emissão)
    const snap = report?.fieldEnvironmentalSnapshot;
    const snapTemp = parseOptionalFiniteNumber(snap?.averageTemperatureC);
    const snapHum = parseOptionalFiniteNumber(snap?.averageRelativeHumidityPct);

    // Prioridade 2: RAC concluído correspondente para fichas ainda não emitidas
    const racAvgTemp =
      !report?.certificateIssuedAt && matchedRac?.status === 'completed'
        ? parseOptionalFiniteNumber(matchedRac.averageTemperatureC)
        : undefined;
    const racAvgHum =
      !report?.certificateIssuedAt && matchedRac?.status === 'completed'
        ? parseOptionalFiniteNumber(matchedRac.averageRelativeHumidityPct)
        : undefined;

    const effectiveTemp =
      snapTemp !== undefined ? snapTemp : racAvgTemp !== undefined ? racAvgTemp : reportTemp;
    const effectiveHum =
      snapHum !== undefined ? snapHum : racAvgHum !== undefined ? racAvgHum : reportHum;

    const hasRacAverage =
      snapTemp !== undefined ||
      snapHum !== undefined ||
      racAvgTemp !== undefined ||
      racAvgHum !== undefined ||
      Boolean(report?.fieldEnvironmentalRecordId);

    const tempStr =
      effectiveTemp !== undefined
        ? `${formatCompactPtBr(effectiveTemp)} ºC`
        : 'Não registrada em campo';

    const humStr =
      effectiveHum !== undefined
        ? `${formatCompactPtBr(effectiveHum)}% UR`
        : 'Não registrada em campo';

    // Item 4 em campo exibe EXCLUSIVAMENTE Temperatura Ambiente e Umidade Relativa do Ar (média do controle ambiental),
    // sem horários, sem valores inicial/final separados, sem código do RAC, sem técnico, sem termohigrômetro e sem "Medida no local".
    return {
      isFieldCalibration: true,
      calibrationLocation: modality.calibrationLocation,
      temperatureMain: tempStr,
      temperatureSub:
        effectiveTemp !== undefined
          ? hasRacAverage
            ? '(Média do controle ambiental)'
            : undefined
          : undefined,
      humidityMain: humStr,
      humiditySub:
        effectiveHum !== undefined
          ? hasRacAverage
            ? '(Média do controle ambiental)'
            : undefined
          : undefined,
      environmentalNote: undefined,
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

export function normalizeCommunicationProtocolOption(raw?: string | null): string {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  if (
    trimmed.toLowerCase() === 'foundation fieldbus' ||
    trimmed.toLowerCase() === 'foundation fieldbus (ff)'
  ) {
    return 'FOUNDATION Fieldbus (FF)';
  }
  return trimmed;
}

/**
 * Resolve o Protocolo de Comunicação do instrumento, priorizando o snapshot
 * gravado na ficha de calibração (report.communicationProtocol) e utilizando
 * o cadastro do instrumento apenas quando a ficha não possuir valor registrado.
 * Jamais presume um protocolo automaticamente com base em marca ou modelo.
 */
export function resolveInstrumentCommunicationProtocol(
  report?: Partial<CalibrationReport> | null,
  instrument?: Partial<Instrument> | null,
): { protocol: string; protocolOther: string } {
  const reportProto = normalizeCommunicationProtocolOption(report?.communicationProtocol);
  if (reportProto) {
    return {
      protocol: reportProto,
      protocolOther:
        reportProto === 'Outro' ? String(report?.communicationProtocolOther || '').trim() : '',
    };
  }
  const instProto = normalizeCommunicationProtocolOption(instrument?.communicationProtocol);
  if (instProto) {
    return {
      protocol: instProto,
      protocolOther:
        instProto === 'Outro' ? String(instrument?.communicationProtocolOther || '').trim() : '',
    };
  }
  return { protocol: '', protocolOther: '' };
}

/**
 * Formata o Protocolo de Comunicação para exibição no Item 2 do Certificado de Calibração:
 * - Quando "Não aplicável", "Não informado" ou ausente em registros históricos: retorna null (omite a linha).
 * - Quando "Sem comunicação digital": apresenta em instrumentos eletrônicos/digitais/analógicos pertinentes
 *   e omite quando o instrumento for estritamente Mecânico ou Pneumático.
 * - Quando "FOUNDATION Fieldbus" / "FOUNDATION Fieldbus (FF)": exibe "FOUNDATION Fieldbus (FF)".
 * - Quando "Outro": exibe a descrição personalizada informada em communicationProtocolOther.
 */
export function formatCertificateCommunicationProtocol(
  report?: Partial<CalibrationReport> | null,
  instrument?: Partial<Instrument> | null,
): string | null {
  const { protocol, protocolOther } = resolveInstrumentCommunicationProtocol(report, instrument);
  if (!protocol || protocol === 'Não aplicável' || protocol === 'Não informado') {
    return null;
  }
  if (protocol === 'Sem comunicação digital') {
    const tech = resolveInstrumentTechnology(report, instrument);
    if (tech === 'Mecânico' || tech === 'Pneumático') {
      return null;
    }
    return 'Sem comunicação digital';
  }
  if (protocol === 'Outro') {
    return protocolOther || null;
  }
  return protocol;
}

export interface CommunicationProtocolMethodCompatibility {
  compatible: boolean;
  requiresTechnicalEvaluation: boolean;
  warningMessage: string;
  technicalEvaluationAlert?: string;
}

/**
 * Avalia se o protocolo de comunicação selecionado apresenta potencial incompatibilidade
 * com o método de calibração, tecnologia ou sinal de saída registrados na ficha,
 * encaminhando para avaliação técnica sem alterar resultados, fórmulas ou aprovação.
 */
export function evaluateCommunicationProtocolMethodCompatibility(options: {
  communicationProtocol?: string | null;
  communicationProtocolOther?: string | null;
  outputSignal?: string | null;
  calibrationMethodDescription?: string | null;
  instrumentTechnology?: string | null;
  instrumentType?: string | null;
}): CommunicationProtocolMethodCompatibility {
  const proto = normalizeCommunicationProtocolOption(options.communicationProtocol);
  if (!proto || proto === 'Não aplicável' || proto === 'Não informado' || proto === 'Sem comunicação digital') {
    return { compatible: true, requiresTechnicalEvaluation: false, warningMessage: '' };
  }

  const tech = String(options.instrumentTechnology || '').trim();
  if (tech === 'Mecânico' || tech === 'Pneumático') {
    const msg = `O protocolo digital "${proto}" foi associado a um instrumento com tecnologia "${tech}". Encaminhar para avaliação técnica (os resultados metrológicos foram preservados sem alteração automática).`;
    return {
      compatible: false,
      requiresTechnicalEvaluation: true,
      warningMessage: msg,
      technicalEvaluationAlert: msg,
    };
  }

  const purelyDigitalProtocols = new Set([
    'FOUNDATION Fieldbus (FF)',
    'PROFIBUS PA',
    'PROFIBUS DP',
    'WirelessHART',
    'Modbus RTU',
    'Modbus TCP',
    'EtherNet/IP',
    'PROFINET',
    'IO-Link',
    'ISA100.11a',
  ]);
  const signalText = `${options.outputSignal || ''} ${options.calibrationMethodDescription || ''}`.toLowerCase();
  const mentionsAnalogLoop =
    signalText.includes('4 a 20 ma') ||
    signalText.includes('4-20 ma') ||
    signalText.includes('4–20 ma') ||
    signalText.includes('4 a 20ma') ||
    signalText.includes('4-20ma');

  if (purelyDigitalProtocols.has(proto) && mentionsAnalogLoop) {
    const msg = `O protocolo "${proto}" foi selecionado em uma ficha cujo método/sinal registrado menciona saída analógica 4 a 20 mA. Encaminhar para avaliação técnica da compatibilidade documental (resultados metrológicos e aprovação mantidos inalterados).`;
    return {
      compatible: false,
      requiresTechnicalEvaluation: true,
      warningMessage: msg,
      technicalEvaluationAlert: msg,
    };
  }

  return { compatible: true, requiresTechnicalEvaluation: false, warningMessage: '' };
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
  'IEC 62828-1:2026 / IEC 62828-2:2026 / JCGM 100:2008 — GUM',
  'IEC 62828-1 / JCGM 100 (GUM)',
  'IEC 62828-1:2026 / JCGM 100:2008 — GUM',
  'IEC 62828-1:2026',
  'IEC 62828-2:2026',
  'JCGM 100:2008 — GUM',
  'ABNT NBR ISO/IEC 17025:2017',
  'Procedimento Interno COMANINS PR-MET-BRK-003',
] as const;

/**
 * Seção 2: Resolve a referência normativa aplicável para transmissores de processo,
 * removendo qualquer menção a IEC 60770-1 / OIML R 115 e aplicando IEC 62828-2
 * exclusivamente quando a variável de entrada for pressão.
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

  const upperExplicit = explicit.toUpperCase();
  const hasBannedNorm =
    upperExplicit.includes('OIML R 115') ||
    upperExplicit.includes('OIML R115') ||
    upperExplicit.includes('60770-1');
  const hasInvalidPart2ForNonPressure = !isPressure && upperExplicit.includes('62828-2');

  if (explicit && !hasBannedNorm && !hasInvalidPart2ForNonPressure) {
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
 * Determina a quantidade real de ciclos completos executados no transmissor a partir das leituras registradas.
 */
export function resolveExecutedTransmitterCycleCount(
  report?: Partial<CalibrationReport> | null,
  cycleCountOverride?: number | null,
): number {
  const pts = Array.isArray(report?.transmitterPoints) ? report!.transmitterPoints : [];
  if (pts.length > 0) {
    const hasCycle3 = pts.some(
      (tp) =>
        parseOptionalFiniteNumber(tp?.measuredMaAsc3) !== undefined ||
        parseOptionalFiniteNumber(tp?.measuredMaDesc3) !== undefined ||
        (Array.isArray(tp?.cycles) &&
          tp.cycles.some(
            (c) =>
              c?.cycleNumber === 3 &&
              (parseOptionalFiniteNumber(c?.ascending) !== undefined ||
                parseOptionalFiniteNumber(c?.descending) !== undefined),
          )),
    );
    if (hasCycle3) return 3;

    const hasCycle2 = pts.some(
      (tp) =>
        parseOptionalFiniteNumber(tp?.measuredMaAsc2) !== undefined ||
        parseOptionalFiniteNumber(tp?.measuredMaDesc2) !== undefined ||
        (Array.isArray(tp?.cycles) &&
          tp.cycles.some(
            (c) =>
              c?.cycleNumber === 2 &&
              (parseOptionalFiniteNumber(c?.ascending) !== undefined ||
                parseOptionalFiniteNumber(c?.descending) !== undefined),
          )),
    );
    if (hasCycle2) return 2;

    const hasCycle1 = pts.some(
      (tp) =>
        parseOptionalFiniteNumber(tp?.measuredMaAsc) !== undefined ||
        parseOptionalFiniteNumber(tp?.measuredMaDesc) !== undefined ||
        (Array.isArray(tp?.cycles) &&
          tp.cycles.some(
            (c) =>
              c?.cycleNumber === 1 &&
              (parseOptionalFiniteNumber(c?.ascending) !== undefined ||
                parseOptionalFiniteNumber(c?.descending) !== undefined),
          )),
    );
    if (hasCycle1) return 1;
  }

  if (cycleCountOverride !== undefined && cycleCountOverride !== null && Number(cycleCountOverride) >= 1) {
    return Number(cycleCountOverride);
  }
  if (report?.transmitterCycleCount && Number(report.transmitterCycleCount) >= 1) {
    return Number(report.transmitterCycleCount);
  }
  return 1;
}

/**
 * Seção 3: Gera descrição dinâmica e fidedigna do método de calibração executado.
 * Garante 100% de coerência entre a Descrição do Método (Página 1) e a Quantidade de ciclos executados (Página 2),
 * sanitizando textos legados que contenham OIML R 115 / IEC 60770-1 ou número divergente de ciclos.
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

  const resolvedType = String(
    instrumentType || report?.instrumentType || instrument?.typeSpec || '',
  )
    .trim()
    .toLowerCase();

  if (resolvedType === 'transmissor') {
    const rawUnit = String(instrument?.unit || '').trim();
    const pvUnitDisplay = standardizeMetrologicalUnitDisplay(rawUnit) || rawUnit;
    const isPressure = isRecognizedPressureUnit(rawUnit) || instrument?.category === 'pressure';
    const inputQuantityLabel = isPressure ? 'pressão' : 'temperatura';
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

    const resolvedCycles = resolveExecutedTransmitterCycleCount(report, cycleCount);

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
    const normCode = resolveTransmitterNormativeReferences({
      pvUnit: rawUnit,
      category: instrument?.category,
      explicitNorm: normativeRef || report?.metrologicalNorm || instrument?.metrologicalNorm,
    }).defaultNorm;

    const minStr = String(effMin).replace('.', ',');
    const maxStr = String(effMax).replace('.', ',');

    const dynamicDescription = `Calibração realizada por comparação direta entre a grandeza de entrada (${inputQuantityLabel}) aplicada na faixa de ${minStr} a ${maxStr} ${pvUnitDisplay} e a medição simultânea do ${measuredElectricalDesc}, distribuída em ${pointCount} pontos ao longo do span, com ${cycleLabel}, conforme procedimento ${procCode} e diretrizes ${normCode}.`;

    if (explicitDesc) {
      const upper = explicitDesc.toUpperCase();
      const isAutoTemplate = explicitDesc.startsWith('Calibração realizada por comparação direta');
      const hasLegacyNorm =
        upper.includes('OIML R 115') ||
        upper.includes('OIML R115') ||
        upper.includes('60770-1') ||
        (!isPressure && upper.includes('62828-2'));
      const hasCycleMismatch =
        (resolvedCycles !== 1 && /\b1\s+ciclo\s+completo/i.test(explicitDesc)) ||
        (resolvedCycles !== 2 && /\b2\s+ciclos\s+completos/i.test(explicitDesc)) ||
        (resolvedCycles !== 3 && /\b3\s+ciclos\s+completos/i.test(explicitDesc));

      if (isAutoTemplate || hasLegacyNorm || hasCycleMismatch) {
        return dynamicDescription;
      }
      return explicitDesc;
    }

    return dynamicDescription;
  }

  if (explicitDesc) {
    return explicitDesc;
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
 * Formata a Data de Recebimento no Item 3 do certificado.
 * - Se houver `report.receiptDate` explicitamente definida (ex.: via Correção Administrativa), exibe essa data.
 * - Para calibração em campo (`Calibração em campo`), utiliza automaticamente a mesma data da calibração (`Data de calibração`).
 * - Para instalação permanente do laboratório, preserva o comportamento padrão (`instrument.dataEntrada` / `dateOfIntake` / `dataDaEntrada`).
 */
export function formatCertificateReceiptDateDisplay(options: {
  report?: Partial<CalibrationReport> | null;
  instrument?: Partial<Instrument> | null;
}): string {
  const { report, instrument } = options;

  const formatRawDate = (rawVal: unknown): string => {
    const raw = String(rawVal || '').trim();
    if (!raw) return '';
    const ymd = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (ymd) return `${ymd[3]}/${ymd[2]}/${ymd[1]}`;
    const dmy = raw.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (dmy) return raw;
    return raw;
  };

  const explicitReportReceipt = formatRawDate(report?.receiptDate);
  if (explicitReportReceipt) {
    return explicitReportReceipt;
  }

  const modality = getCalibrationModalityRequirements({ report, instrument });
  if (modality.isFieldCalibration) {
    return formatCertificateCalibrationDateDisplay({ report, instrument });
  }

  const labIntake = formatRawDate(
    instrument?.dataEntrada ||
      (instrument as any)?.dateOfIntake ||
      (instrument as any)?.dataDaEntrada,
  );
  return labIntake || 'Não informada';
}

/**
 * Seção 13: Formata o Local de Calibração no Item 3 do certificado.
 * - Laboratório permanente: "Instalação Permanente do Laboratório Comanins"
 * - Calibração em campo: complementa automaticamente com cliente, unidade operacional efetiva e "In site"
 *   (ex.: "Instalações do cliente ACELEN — <Unidade> — In site" ou "Instalações do cliente BRASKEM — SAIN1 — In site").
 */
export function formatCertificateCalibrationLocationDisplay(options: {
  report?: Partial<CalibrationReport> | null;
  instrument?: Partial<Instrument> | null;
  client?: Partial<Client> | null;
  racSnapshot?: FieldEnvironmentalSnapshot | null;
}): string {
  const { report, instrument, client, racSnapshot } = options;
  const modality = getCalibrationModalityRequirements({ report, instrument });

  if (!modality.isFieldCalibration) {
    return 'Instalação Permanente do Laboratório Comanins';
  }

  const snap = racSnapshot || report?.fieldEnvironmentalSnapshot || null;
  const rawClientName = String(client?.name || snap?.clientName || '').trim();
  const rawUnitName = String(
    report?.operationalUnitName ||
      snap?.unitName ||
      instrument?.operationalUnitName ||
      '',
  ).trim();

  const genericLocationFilter = (val: string) => {
    const lower = val.toLowerCase();
    return (
      !val ||
      lower.includes('campo / in-loco') ||
      lower.includes('instalacao do cliente') ||
      lower.includes('instalação do cliente') ||
      lower.includes('instalacoes do cliente') ||
      lower.includes('instalações do cliente') ||
      lower === 'campo' ||
      lower === 'in-loco' ||
      lower === 'in situ' ||
      lower === 'in site'
    );
  };

  const fallbackInstLoc = String((instrument as any)?.location || instrument?.calibrationLocation || '').trim();
  const effectiveUnit = !genericLocationFilter(rawUnitName)
    ? rawUnitName
    : !genericLocationFilter(fallbackInstLoc) &&
        fallbackInstLoc.toUpperCase() !== rawClientName.toUpperCase()
      ? fallbackInstLoc
      : '';

  const cleanClient = rawClientName;
  const cleanUnit =
    effectiveUnit && effectiveUnit.toUpperCase() !== cleanClient.toUpperCase()
      ? effectiveUnit
      : '';

  if (cleanClient && cleanUnit) {
    return `Instalações do cliente ${cleanClient} — ${cleanUnit} — In site`;
  }
  if (cleanClient) {
    return `Instalações do cliente ${cleanClient} — In site`;
  }
  if (cleanUnit) {
    return `Instalações do cliente — ${cleanUnit} — In site`;
  }
  return 'Instalações do cliente — In site';
}

/**
 * Verifica se o relatório de calibração de um transmissor já possui os resultados
 * metrológicos calculados na versão vigente do algoritmo GUM-TX-2026.3.
 */
export function hasPersistedTransmitterCurveEvaluation(
  report?: Partial<CalibrationReport> | null,
): boolean {
  if (!report || !Array.isArray(report.transmitterPoints) || report.transmitterPoints.length === 0) {
    return false;
  }
  if (report.uncertaintyAlgorithmVersion !== TRANSMITTER_GUM_ALGORITHM_VERSION) {
    return false;
  }
  if (
    getCalibrationModalityRequirements({ report }).isFieldCalibration &&
    !report.fieldEnvironmentalUncertaintyMemory &&
    (report.fieldEnvironmentalSnapshot || report.temperature !== undefined)
  ) {
    return false;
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
 * Seção 12: Formata a exibição de um padrão de referência na Seção 7 do Certificado de Calibração.
 * Remove identificadores internos de programação (como [mA-measure]) e evita repetição redundante
 * dos números de certificados.
 */
export function formatStandardForCertificateSection7(
  std: ReferenceStandard,
  options?: {
    instrumentType?: string | null;
    report?: Partial<CalibrationReport> | null;
    instrument?: Partial<Instrument> | null;
    slotLabel?: string | null;
  },
): {
  identificationTitle: string;
  certificateLabel: string;
  labAndValidityLabel: string;
  usedChannelsSummary?: string;
  isStructuredMultifunctional?: boolean;
  tag?: string;
  equipmentTitle?: string;
  serialNumber?: string;
  usedFunctionsList?: string[];
  laboratory?: string;
  internalValidity?: string;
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

    const usedFunctionsList: string[] = [];
    const certParts: string[] = [];
    const summaryParts: string[] = [];

    if (pressProf) {
      const dom = getProfileCalibratedDomain(pressProf);
      const minVal = Number.isFinite(pressProf.rangeMin) ? pressProf.rangeMin : dom.minCalibratedRef;
      const maxVal = Number.isFinite(pressProf.rangeMax) ? pressProf.rangeMax : dom.maxCalibratedRef;
      const minText = minVal < 0 ? `−${Math.abs(minVal)}` : `${minVal}`;
      usedFunctionsList.push(`Pressão — Canal ${pressProf.id}: ${minText} a ${maxVal} ${pressProf.unit}`);
      usedFunctionsList.push(`Certificado de pressão: ${pressProf.certificateNumber}`);
      summaryParts.push(`Pressão — Canal ${pressProf.id}: ${minText} a ${maxVal} ${pressProf.unit} (Cert. ${pressProf.certificateNumber})`);
      certParts.push(pressProf.certificateNumber);
    }
    if (elecProf) {
      const dom = getProfileCalibratedDomain(elecProf);
      const minVal = Number.isFinite(elecProf.rangeMin) ? elecProf.rangeMin : dom.minCalibratedRef;
      const maxVal = Number.isFinite(elecProf.rangeMax) ? elecProf.rangeMax : dom.maxCalibratedRef;
      const modeDesc =
        elecProf.quantity === 'current'
          ? 'Medição de corrente contínua'
          : 'Medição de tensão contínua';
      usedFunctionsList.push(`${modeDesc}: ${minVal} a ${maxVal} ${elecProf.unit}`);
      usedFunctionsList.push(`Certificado elétrico: ${elecProf.certificateNumber}`);
      summaryParts.push(`${modeDesc}: ${minVal} a ${maxVal} ${elecProf.unit} (Cert. ${elecProf.certificateNumber})`);
      certParts.push(elecProf.certificateNumber);
    }

    const labName = effStd.rbcLab || 'Presys — PRYME LAB (CAL 0193)';
    const valFormatted = fmtValDate(effStd.expirationDate);
    const serialNum = effStd.serialNumber || '352.08.26';

    return {
      identificationTitle: `Calibrador Multifuncional de Processo Presys PC-507 (Número de série: ${serialNum})`,
      certificateLabel:
        certParts.length > 0
          ? certParts.join(' / ')
          : `${BPC_070_36_PRESSURE_CERT} / ${BPC_070_36_ELECTRICAL_CERT}`,
      labAndValidityLabel: `Laboratório: ${labName} | Validade interna: ${valFormatted}`,
      usedChannelsSummary:
        summaryParts.length > 0 ? `Funções utilizadas: ${summaryParts.join(' | ')}` : undefined,
      isStructuredMultifunctional: true,
      tag: BPC_070_36_TAG,
      equipmentTitle: 'Calibrador Multifuncional de Processo Presys PC-507',
      serialNumber: serialNum,
      usedFunctionsList,
      laboratory: labName,
      internalValidity: valFormatted,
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

// ============================================================================
// REGISTRO AMBIENTAL DE CAMPO (RAC) — ABNT NBR ISO/IEC 17025:2017 / PR-MET-BRK-003
// ============================================================================

export const RAC_TIMEZONE_DEFAULT = 'America/Bahia';
export const RAC_MANDATORY_EFFECTIVE_DATE = '2026-12-03';
export const RAC_DEFAULT_INITIAL_TIME = '08:00';
export const RAC_DEFAULT_FINAL_TIME = '14:00';

export const BRASKEM_OPERATIONAL_UNITS = [
  'SAIN1',
  'SAIN2',
  'SOIN1',
  'SOIN2',
  'PE-1',
  'PE-2',
  'PE-3',
  'IESE',
  'PVC',
  'Tegal',
] as const;

export interface FieldEnvironmentalMeasurement {
  time: string; // HH:mm (ex: '08:00', '14:00')
  recordedAt: string; // ISO timestamp
  temperatureC: number;
  relativeHumidityPct: number;
  locationNote?: string;
  recordedByUid?: string;
  recordedByName?: string;
}

export interface FieldEnvironmentalChecks {
  sameOperationalUnit: boolean;
  noSuddenWeatherShift: boolean;
  noDirectHeatOrSunExposure: boolean;
  noCondensationOrRain: boolean;
  representativeForAllCalibrationsInPeriod: boolean;
}

export const EMPTY_FIELD_ENVIRONMENTAL_CHECKS: FieldEnvironmentalChecks = {
  sameOperationalUnit: false,
  noSuddenWeatherShift: false,
  noDirectHeatOrSunExposure: false,
  noCondensationOrRain: false,
  representativeForAllCalibrationsInPeriod: false,
};

export type FieldEnvironmentalRecordStatus = 'open' | 'completed' | 'cancelled';
export type FieldEnvironmentalRecordScope = 'primary' | 'complementary';
export type FieldEnvironmentalEvaluationStatus =
  | 'pending_closure'
  | 'approved_field'
  | 'requires_technical_review'
  | 'cancelled';

export interface FieldEnvironmentalRecordRevisionEntry {
  revision: number;
  correctedAt: string;
  correctedByUid: string;
  correctedByName: string;
  reason: string;
  evidence: string;
  previousValues?: Record<string, unknown>;
  newValues?: Record<string, unknown>;
  affectedUnissuedReportIds?: string[];
  affectedIssuedCertificateNumbers?: string[];
}

export interface FieldEnvironmentalRecord {
  id: string;
  racCode: string; // ex: RAC-20261203-001
  clientId: string;
  clientName: string;
  unitId: string;
  unitName: string;
  serviceDate: string; // YYYY-MM-DD (data efetiva de execução em campo)
  timezone: string; // America/Bahia
  scope: FieldEnvironmentalRecordScope;
  periodStart: string; // HH:mm
  periodEnd: string; // HH:mm
  status: FieldEnvironmentalRecordStatus;
  revision: number;
  thermoHygrometerId: string;
  thermoHygrometerTag: string;
  thermoHygrometerModel?: string;
  thermoHygrometerSerialNumber?: string;
  thermoHygrometerCertificate: string;
  thermoHygrometerExpirationDate: string;
  thermoHygrometerCalibrationLab?: string;
  thermoHygrometerResolutionTemperature?: number;
  thermoHygrometerResolutionHumidity?: number;
  thermoHygrometerUncertaintyTemperature?: number;
  thermoHygrometerUncertaintyHumidity?: number;
  responsibleTechnicianUid: string;
  responsibleTechnicianName: string;
  initialMeasurement: FieldEnvironmentalMeasurement;
  finalMeasurement?: FieldEnvironmentalMeasurement | null;
  additionalMeasurements?: FieldEnvironmentalMeasurement[];
  averageTemperatureC?: number | null;
  averageRelativeHumidityPct?: number | null;
  temperatureMinC?: number | null;
  temperatureMaxC?: number | null;
  humidityMinPct?: number | null;
  humidityMaxPct?: number | null;
  checks?: FieldEnvironmentalChecks;
  representativeForAllCalibrationsInPeriod?: boolean;
  environmentalEvaluationStatus: FieldEnvironmentalEvaluationStatus;
  environmentalEvaluationNotes?: string;
  technicalReviewApprovedAt?: string;
  technicalReviewApprovedByUid?: string;
  technicalReviewApprovedByName?: string;
  technicalReviewJustification?: string;
  observations?: string;
  cancellationReason?: string;
  cancelledAt?: string;
  cancelledByUid?: string;
  cancelledByName?: string;
  createdAt: string;
  createdByUid: string;
  createdByName: string;
  updatedAt: string;
  updatedByUid?: string;
  updatedByName?: string;
  closedAt?: string;
  closedByUid?: string;
  closedByName?: string;
  revisionHistory?: FieldEnvironmentalRecordRevisionEntry[];
  isDeleted?: boolean;
}

export interface FieldEnvironmentalSnapshot {
  racId: string;
  racCode: string;
  revision: number;
  clientId: string;
  clientName: string;
  unitId: string;
  unitName: string;
  serviceDate: string;
  timezone: string;
  periodStart: string;
  periodEnd: string;
  averageTemperatureC: number;
  averageRelativeHumidityPct: number;
  temperatureMinC: number;
  temperatureMaxC: number;
  humidityMinPct: number;
  humidityMaxPct: number;
  initialTemperatureC: number;
  initialHumidityPct: number;
  initialTime: string;
  finalTemperatureC: number;
  finalHumidityPct: number;
  finalTime: string;
  additionalMeasurementsCount: number;
  thermoHygrometerId: string;
  thermoHygrometerTag: string;
  thermoHygrometerCertificate: string;
  thermoHygrometerExpirationDate: string;
  thermoHygrometerCalibrationLab?: string;
  representativeForAllCalibrationsInPeriod: boolean;
  checks: FieldEnvironmentalChecks;
  environmentalEvaluationStatus: FieldEnvironmentalEvaluationStatus;
  environmentalEvaluationNotes?: string;
  responsibleTechnicianUid: string;
  responsibleTechnicianName: string;
  capturedAt: string;
}

export interface FieldEnvironmentalUncertaintyMemory {
  racId?: string;
  racRevision?: number;
  evaluatedAt: string;
  ambientTemperatureUsedC?: number;
  worstCaseTemperatureMinC?: number;
  worstCaseTemperatureMaxC?: number;
  worstCaseHumidityMinPct?: number;
  worstCaseHumidityMaxPct?: number;
  referenceTemperatureNominalC?: number;
  referenceTemperatureMinC?: number;
  referenceTemperatureMaxC?: number;
  deltaTemperatureMaxC?: number;
  thermalHalfWidthInputUnit?: number;
  thermalHalfWidthOutputSignal?: number;
  thermalContributionAdded: boolean;
  thermalContributionOutputUnit?: number;
  thermalCoefficientSource?: string;
  requiresTechnicalReview: boolean;
  technicalReviewReason?: string;
}

export function normalizeOperationalUnitId(value?: string | null): string {
  const raw = String(value || '')
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return raw;
}

export function normalizeDateIsoOnly(value?: string | null): string {
  const s = String(value || '').trim();
  if (!s) return '';
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) {
    return s.slice(0, 10);
  }
  const brMatch = s.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  if (brMatch) {
    return `${brMatch[3]}-${brMatch[2]}-${brMatch[1]}`;
  }
  const d = new Date(s);
  if (!Number.isNaN(d.getTime())) {
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(d.getUTCDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }
  return '';
}

export function getCurrentBahiaDateIso(now: Date = new Date()): string {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: RAC_TIMEZONE_DEFAULT,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(now);
    const y = parts.find((p) => p.type === 'year')?.value;
    const m = parts.find((p) => p.type === 'month')?.value;
    const d = parts.find((p) => p.type === 'day')?.value;
    if (y && m && d) return `${y}-${m}-${d}`;
  } catch {
    // fallback abaixo
  }
  const adjusted = new Date(now.getTime() - 3 * 60 * 60 * 1000);
  return adjusted.toISOString().slice(0, 10);
}

export function getCurrentBahiaTimeHHMM(now: Date = new Date()): string {
  try {
    const parts = new Intl.DateTimeFormat('pt-BR', {
      timeZone: RAC_TIMEZONE_DEFAULT,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);
    const h = parts.find((p) => p.type === 'hour')?.value;
    const m = parts.find((p) => p.type === 'minute')?.value;
    if (h && m) return `${h}:${m}`;
  } catch {
    // fallback abaixo
  }
  const adjusted = new Date(now.getTime() - 3 * 60 * 60 * 1000);
  return `${String(adjusted.getUTCHours()).padStart(2, '0')}:${String(adjusted.getUTCMinutes()).padStart(2, '0')}`;
}

export function isValidHHMM(time?: string | null): boolean {
  const s = String(time || '').trim();
  const match = s.match(/^([01]\d|2[0-3]):([0-5]\d)$/);
  return Boolean(match);
}

export function parseTimeToMinutes(time?: string | null): number | null {
  const s = String(time || '').trim();
  const match = s.match(/^([01]\d|2[0-3]):([0-5]\d)$/);
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

export function isBraskemClient(client?: Partial<Client> | null): boolean {
  if (!client) return false;
  return /\bbraskem\b/i.test(String(client.name || ''));
}

/**
 * Retorna exclusivamente as unidades operacionais pertencentes ao cliente informado.
 * Garante isolamento total entre clientes (ex.: unidades da Braskem nunca aparecem para ACELEN).
 */
export function resolveClientOperationalUnits(
  client?: Partial<Client> | null,
  options?: {
    fieldServiceRecords?: Array<{ clientId?: string; unidade?: string }>;
    existingRacs?: Array<{ clientId?: string; unitId?: string; unitName?: string }>;
    existingInstruments?: Array<{ clientId?: string; operationalUnitId?: string; operationalUnitName?: string }>;
    includeInactive?: boolean;
  },
): ClientOperationalUnit[] {
  if (!client?.id) return [];
  const map = new Map<string, ClientOperationalUnit>();

  const registerUnit = (name: string, idOverride?: string, codeOverride?: string, active = true) => {
    const cleanName = String(name || '').trim();
    if (!cleanName) return;
    const uid = normalizeOperationalUnitId(idOverride || cleanName);
    if (!uid) return;
    if (!map.has(uid)) {
      map.set(uid, {
        id: uid,
        code: String(codeOverride || cleanName).trim(),
        name: cleanName,
        active,
      });
    }
  };

  if (Array.isArray(client.operationalUnits)) {
    for (const u of client.operationalUnits) {
      if (!u) continue;
      if (!options?.includeInactive && u.active === false) continue;
      registerUnit(u.name || u.code, u.id, u.code, u.active !== false);
    }
  }

  if (isBraskemClient(client)) {
    for (const unitCode of BRASKEM_OPERATIONAL_UNITS) {
      registerUnit(unitCode, normalizeOperationalUnitId(unitCode), unitCode, true);
    }
  }

  if (Array.isArray(options?.fieldServiceRecords)) {
    for (const rec of options.fieldServiceRecords) {
      if (rec?.clientId === client.id && rec.unidade) {
        registerUnit(rec.unidade);
      }
    }
  }

  if (Array.isArray(options?.existingRacs)) {
    for (const rac of options.existingRacs) {
      if (rac?.clientId === client.id && (rac.unitName || rac.unitId)) {
        registerUnit(rac.unitName || rac.unitId || '', rac.unitId);
      }
    }
  }

  if (Array.isArray(options?.existingInstruments)) {
    for (const inst of options.existingInstruments) {
      if (inst?.clientId === client.id && (inst.operationalUnitName || inst.operationalUnitId)) {
        registerUnit(inst.operationalUnitName || inst.operationalUnitId || '', inst.operationalUnitId);
      }
    }
  }

  return Array.from(map.values());
}

export function isThermoHygrometerStandard(std?: Partial<ReferenceStandard> | null): boolean {
  if (!std || std.isDeleted) return false;
  if (std.isThermoHygrometer === true) return true;
  const text = `${std.instrumentType || ''} ${std.identification || ''} ${std.model || ''} ${std.range || ''}`.toLowerCase();
  return (
    text.includes('termohigr') ||
    text.includes('termo-higr') ||
    text.includes('termo higr') ||
    text.includes('higrômetro') ||
    text.includes('higrometro') ||
    text.includes('hygrometer') ||
    (std.calibratedForTemperature === true && std.calibratedForHumidity === true)
  );
}

export interface ThermoHygrometerValidationResult {
  valid: boolean;
  isExpiredOnServiceDate: boolean;
  issues: string[];
}

export function validateThermoHygrometerForRac(
  std?: Partial<ReferenceStandard> | null,
  serviceDate?: string | null,
): ThermoHygrometerValidationResult {
  const issues: string[] = [];
  let isExpiredOnServiceDate = false;

  if (!std || std.isDeleted) {
    return {
      valid: false,
      isExpiredOnServiceDate: false,
      issues: ['Termohigrômetro não encontrado ou inativo no cadastro de padrões.'],
    };
  }

  if (!isThermoHygrometerStandard(std)) {
    issues.push('O padrão selecionado não está identificado como termohigrômetro.');
  }

  const tag = String(std.identification || '').trim();
  const cert = String(std.certificateNumber || '').trim();
  const expIso = normalizeDateIsoOnly(std.expirationDate);
  const svcIso = normalizeDateIsoOnly(serviceDate);

  if (!tag) {
    issues.push('Termohigrômetro sem TAG / identificação única cadastrada.');
  }
  if (!cert) {
    issues.push('Termohigrômetro sem número de certificado de calibração cadastrado.');
  }
  if (!expIso) {
    issues.push('Termohigrômetro sem data de validade de calibração cadastrada.');
  } else if (svcIso && expIso < svcIso) {
    isExpiredOnServiceDate = true;
    issues.push(
      `Termohigrômetro ${tag || std.id} vencido na data efetiva do serviço (${svcIso}): validade expirou em ${expIso}.`,
    );
  }

  if (std.calibratedForTemperature === false) {
    issues.push('Termohigrômetro marcado como não calibrado para temperatura.');
  }
  if (std.calibratedForHumidity === false) {
    issues.push('Termohigrômetro marcado como não calibrado para umidade relativa.');
  }

  return {
    valid: issues.length === 0,
    isExpiredOnServiceDate,
    issues,
  };
}

export function validateFieldEnvironmentalMeasurement(input: {
  time?: unknown;
  temperatureC?: unknown;
  relativeHumidityPct?: unknown;
}): { valid: boolean; temperatureC?: number; relativeHumidityPct?: number; time?: string; error?: string } {
  const timeStr = String(input.time || '').trim();
  if (!isValidHHMM(timeStr)) {
    return { valid: false, error: 'Informe um horário válido no formato HH:MM (ex.: 08:00 ou 14:00).' };
  }

  const tempVal = parseOptionalFiniteNumber(input.temperatureC);
  if (tempVal === undefined) {
    return { valid: false, error: 'Informe um valor numérico válido para a Temperatura Ambiente (ºC).' };
  }
  if (tempVal < -40 || tempVal > 85) {
    return {
      valid: false,
      error: `Temperatura ambiente fora da faixa física plausível (${tempVal} ºC). Verifique a leitura do termohigrômetro.`,
    };
  }

  const humVal = parseOptionalFiniteNumber(input.relativeHumidityPct);
  if (humVal === undefined) {
    return { valid: false, error: 'Informe um valor numérico válido para a Umidade Relativa (% UR).' };
  }
  if (humVal < 0 || humVal > 100) {
    return {
      valid: false,
      error: `Umidade relativa inválida (${humVal}% UR). O valor deve estar entre 0% e 100%.`,
    };
  }

  return {
    valid: true,
    time: timeStr,
    temperatureC: Math.round(tempVal * 100) / 100,
    relativeHumidityPct: Math.round(humVal * 100) / 100,
  };
}

export interface FieldEnvironmentalAveragesResult {
  averageTemperatureC: number;
  averageRelativeHumidityPct: number;
  temperatureMinC: number;
  temperatureMaxC: number;
  humidityMinPct: number;
  humidityMaxPct: number;
  temperatureAmplitudeC: number;
  humidityAmplitudePct: number;
}

export function computeFieldEnvironmentalAverages(
  initial: FieldEnvironmentalMeasurement,
  final: FieldEnvironmentalMeasurement,
  additionalMeasurements?: FieldEnvironmentalMeasurement[],
): FieldEnvironmentalAveragesResult {
  const avgTempRaw = (Number(initial.temperatureC) + Number(final.temperatureC)) / 2;
  const avgHumRaw = (Number(initial.relativeHumidityPct) + Number(final.relativeHumidityPct)) / 2;

  const allMeasurements: FieldEnvironmentalMeasurement[] = [
    initial,
    final,
    ...(Array.isArray(additionalMeasurements) ? additionalMeasurements : []),
  ].filter(
    (m) =>
      m &&
      Number.isFinite(Number(m.temperatureC)) &&
      Number.isFinite(Number(m.relativeHumidityPct)),
  );

  const temps = allMeasurements.map((m) => Number(m.temperatureC));
  const hums = allMeasurements.map((m) => Number(m.relativeHumidityPct));

  const tMin = Math.min(...temps);
  const tMax = Math.max(...temps);
  const hMin = Math.min(...hums);
  const hMax = Math.max(...hums);

  return {
    averageTemperatureC: Math.round(avgTempRaw * 100) / 100,
    averageRelativeHumidityPct: Math.round(avgHumRaw * 100) / 100,
    temperatureMinC: Math.round(tMin * 100) / 100,
    temperatureMaxC: Math.round(tMax * 100) / 100,
    humidityMinPct: Math.round(hMin * 100) / 100,
    humidityMaxPct: Math.round(hMax * 100) / 100,
    temperatureAmplitudeC: Math.round((tMax - tMin) * 100) / 100,
    humidityAmplitudePct: Math.round((hMax - hMin) * 100) / 100,
  };
}

export interface FieldEnvironmentalEvaluationResult {
  status: FieldEnvironmentalEvaluationStatus;
  representative: boolean;
  requiresTechnicalReview: boolean;
  notes: string;
}

/**
 * Avalia condições ambientais de campo sem aplicar limites artificiais do laboratório permanente (15–25 ºC / 30–70% UR).
 * Avalia representatividade e extremos reais observados (nunca mascara extremos pela média).
 */
export function evaluateFieldEnvironmentalRecordConditions(
  record: Partial<FieldEnvironmentalRecord>,
): FieldEnvironmentalEvaluationResult {
  if (record.status === 'cancelled') {
    return {
      status: 'cancelled',
      representative: false,
      requiresTechnicalReview: false,
      notes: record.cancellationReason || 'RAC cancelado.',
    };
  }

  if (record.status !== 'completed' || !record.finalMeasurement || !record.initialMeasurement) {
    return {
      status: 'pending_closure',
      representative: false,
      requiresTechnicalReview: false,
      notes: 'RAC em aberto aguardando medição final (ex.: 14:00) e fechamento.',
    };
  }

  const averages = computeFieldEnvironmentalAverages(
    record.initialMeasurement,
    record.finalMeasurement,
    record.additionalMeasurements,
  );

  const checks: FieldEnvironmentalChecks = {
    ...EMPTY_FIELD_ENVIRONMENTAL_CHECKS,
    ...(record.checks || {}),
  };

  const allChecksConfirmed =
    checks.sameOperationalUnit &&
    checks.noSuddenWeatherShift &&
    checks.noDirectHeatOrSunExposure &&
    checks.noCondensationOrRain &&
    checks.representativeForAllCalibrationsInPeriod;

  const reviewNotes: string[] = [];

  if (!allChecksConfirmed) {
    const failedChecks: string[] = [];
    if (!checks.sameOperationalUnit) failedChecks.push('mesma unidade operacional');
    if (!checks.noSuddenWeatherShift) failedChecks.push('ausência de mudança climática brusca');
    if (!checks.noDirectHeatOrSunExposure) failedChecks.push('ausência de exposição térmica/solar direta');
    if (!checks.noCondensationOrRain) failedChecks.push('ausência de condensação ou chuva');
    if (!checks.representativeForAllCalibrationsInPeriod) failedChecks.push('representatividade para todo o período');
    reviewNotes.push(`Critérios de representatividade não confirmados: ${failedChecks.join(', ')}.`);
  }

  if (averages.humidityMaxPct >= 95) {
    reviewNotes.push(
      `Umidade máxima extrema observada (${averages.humidityMaxPct}% UR) com risco potencial de condensação.`,
    );
  }
  if (averages.temperatureMaxC > 55 || averages.temperatureMinC < 0) {
    reviewNotes.push(
      `Temperatura extrema observada em campo (${averages.temperatureMinC} a ${averages.temperatureMaxC} ºC) requer análise técnica da adequação do padrão e do instrumento.`,
    );
  }
  if (averages.temperatureAmplitudeC >= 15) {
    reviewNotes.push(
      `Amplitude térmica acentuada no período (${averages.temperatureAmplitudeC} ºC entre ${averages.temperatureMinC} ºC e ${averages.temperatureMaxC} ºC).`,
    );
  }

  if (reviewNotes.length > 0 && !record.technicalReviewApprovedAt) {
    return {
      status: 'requires_technical_review',
      representative: allChecksConfirmed,
      requiresTechnicalReview: true,
      notes: reviewNotes.join(' '),
    };
  }

  return {
    status: 'approved_field',
    representative: allChecksConfirmed,
    requiresTechnicalReview: false,
    notes:
      record.technicalReviewApprovedAt && reviewNotes.length > 0
        ? `Aprovado após análise técnica (${record.technicalReviewApprovedByName || 'Responsável Técnico'}): ${record.technicalReviewJustification || ''}`
        : 'Condições ambientais de campo válidas e representativas para o período.',
  };
}

export function buildFieldEnvironmentalSnapshot(
  rac: FieldEnvironmentalRecord,
): FieldEnvironmentalSnapshot | null {
  if (rac.status !== 'completed' || !rac.initialMeasurement || !rac.finalMeasurement) {
    return null;
  }
  const averages = computeFieldEnvironmentalAverages(
    rac.initialMeasurement,
    rac.finalMeasurement,
    rac.additionalMeasurements,
  );
  const evalRes = evaluateFieldEnvironmentalRecordConditions(rac);
  const checks: FieldEnvironmentalChecks = {
    ...EMPTY_FIELD_ENVIRONMENTAL_CHECKS,
    ...(rac.checks || {}),
  };

  return {
    racId: rac.id,
    racCode: rac.racCode,
    revision: rac.revision || 1,
    clientId: rac.clientId,
    clientName: rac.clientName,
    unitId: rac.unitId,
    unitName: rac.unitName,
    serviceDate: normalizeDateIsoOnly(rac.serviceDate),
    timezone: rac.timezone || RAC_TIMEZONE_DEFAULT,
    periodStart: rac.periodStart || rac.initialMeasurement.time || RAC_DEFAULT_INITIAL_TIME,
    periodEnd: rac.periodEnd || rac.finalMeasurement.time || RAC_DEFAULT_FINAL_TIME,
    averageTemperatureC: averages.averageTemperatureC,
    averageRelativeHumidityPct: averages.averageRelativeHumidityPct,
    temperatureMinC: averages.temperatureMinC,
    temperatureMaxC: averages.temperatureMaxC,
    humidityMinPct: averages.humidityMinPct,
    humidityMaxPct: averages.humidityMaxPct,
    initialTemperatureC: rac.initialMeasurement.temperatureC,
    initialHumidityPct: rac.initialMeasurement.relativeHumidityPct,
    initialTime: rac.initialMeasurement.time,
    finalTemperatureC: rac.finalMeasurement.temperatureC,
    finalHumidityPct: rac.finalMeasurement.relativeHumidityPct,
    finalTime: rac.finalMeasurement.time,
    additionalMeasurementsCount: Array.isArray(rac.additionalMeasurements)
      ? rac.additionalMeasurements.length
      : 0,
    thermoHygrometerId: rac.thermoHygrometerId,
    thermoHygrometerTag: rac.thermoHygrometerTag,
    thermoHygrometerCertificate: rac.thermoHygrometerCertificate,
    thermoHygrometerExpirationDate: rac.thermoHygrometerExpirationDate,
    thermoHygrometerCalibrationLab: rac.thermoHygrometerCalibrationLab,
    representativeForAllCalibrationsInPeriod: evalRes.representative,
    checks,
    environmentalEvaluationStatus: evalRes.status,
    environmentalEvaluationNotes: evalRes.notes,
    responsibleTechnicianUid: rac.responsibleTechnicianUid,
    responsibleTechnicianName: rac.responsibleTechnicianName,
    capturedAt: new Date().toISOString(),
  };
}

/**
 * Resolve estritamente a data efetiva de calibração (nunca data de cadastro, digitação ou emissão).
 */
export function resolveEffectiveCalibrationServiceDate(options: {
  report?: Partial<CalibrationReport> | null;
  instrument?: Partial<Instrument> | null;
  explicitServiceDate?: string | null;
  ignoreInstrumentLastDateFallback?: boolean;
}): string {
  const fromExplicit = normalizeDateIsoOnly(options.explicitServiceDate);
  if (fromExplicit) return fromExplicit;
  if (options.ignoreInstrumentLastDateFallback) return '';
  const fromReportCalDate = normalizeDateIsoOnly((options.report as any)?.calibrationDate);
  if (fromReportCalDate) return fromReportCalDate;
  const fromReport = normalizeDateIsoOnly(options.report?.date);
  if (fromReport) return fromReport;
  const fromInstrument = normalizeDateIsoOnly(options.instrument?.lastCalibrationDate);
  if (fromInstrument) return fromInstrument;
  return '';
}

export type FieldRacMatchStatus =
  | 'not_applicable_lab'
  | 'historical_pre_rac'
  | 'snapshot_preserved'
  | 'missing_service_date'
  | 'missing_unit'
  | 'rac_not_found'
  | 'rac_open'
  | 'rac_completed'
  | 'rac_not_representative'
  | 'rac_pending_review'
  | 'out_of_coverage_window'
  | 'conflict_requires_selection';

export interface FieldRacMatchResult {
  status: FieldRacMatchStatus;
  rac?: FieldEnvironmentalRecord | null;
  snapshot?: FieldEnvironmentalSnapshot | null;
  evaluation?: FieldEnvironmentalEvaluationResult;
  candidates?: FieldEnvironmentalRecord[];
  serviceDate?: string;
  unitId?: string;
  unitName?: string;
  message: string;
}

export function matchFieldEnvironmentalRecordForCalibration(options: {
  instrument?: Partial<Instrument> | null;
  report?: Partial<CalibrationReport> | null;
  fieldEnvironmentalRecords: FieldEnvironmentalRecord[];
  client?: Partial<Client> | null;
  fieldServiceRecords?: Array<{ clientId?: string; unidade?: string; dataServico?: string }>;
  explicitServiceDate?: string | null;
  explicitUnitId?: string | null;
  explicitUnitName?: string | null;
  explicitPeriodStart?: string | null;
  explicitPeriodEnd?: string | null;
  explicitRacId?: string | null;
  explicitCalibrationLocation?: string | null;
  ignoreInstrumentLastDateFallback?: boolean;
  mandatoryEffectiveDate?: string;
}): FieldRacMatchResult {
  const { instrument, report, fieldEnvironmentalRecords } = options;
  const modality = getCalibrationModalityRequirements({
    report,
    instrument,
    explicitLocation: options.explicitCalibrationLocation,
  });

  if (!modality.isFieldCalibration) {
    return {
      status: 'not_applicable_lab',
      message: 'Instalação Permanente do Laboratório Comanins (RAC de campo não aplicável).',
    };
  }

  // Certificado já emitido com snapshot imutável: preservar sem alterar silenciosamente
  if (report?.certificateIssuedAt && report?.fieldEnvironmentalSnapshot) {
    return {
      status: 'snapshot_preserved',
      snapshot: report.fieldEnvironmentalSnapshot,
      serviceDate: report.fieldEnvironmentalSnapshot.serviceDate,
      unitId: report.fieldEnvironmentalSnapshot.unitId,
      unitName: report.fieldEnvironmentalSnapshot.unitName,
      message: `Condições ambientais preservadas pelo snapshot do RAC ${report.fieldEnvironmentalSnapshot.racCode} (Rev. ${report.fieldEnvironmentalSnapshot.revision}).`,
    };
  }

  const serviceDate = resolveEffectiveCalibrationServiceDate({
    report,
    instrument,
    explicitServiceDate: options.explicitServiceDate,
    ignoreInstrumentLastDateFallback: options.ignoreInstrumentLastDateFallback,
  });

  const cutoverDate = options.mandatoryEffectiveDate || RAC_MANDATORY_EFFECTIVE_DATE;

  const clientId = String(report?.clientId || instrument?.clientId || options.client?.id || '').trim();
  const rawUnitName = String(
    options.explicitUnitName ||
      report?.operationalUnitName ||
      instrument?.operationalUnitName ||
      '',
  ).trim();
  let unitId = normalizeOperationalUnitId(
    options.explicitUnitId ||
      report?.operationalUnitId ||
      instrument?.operationalUnitId ||
      rawUnitName,
  );
  let unitName = rawUnitName || String(options.explicitUnitId || report?.operationalUnitId || instrument?.operationalUnitId || '').trim();

  // Fallback seguro apenas dentro do MESMO clientId e MESMA data via fieldServiceRecords se houver unidade única inequívoca
  if (!unitId && clientId && serviceDate && Array.isArray(options.fieldServiceRecords)) {
    const matchingFieldSvc = options.fieldServiceRecords.filter(
      (fs) =>
        fs?.clientId === clientId &&
        normalizeDateIsoOnly(fs.dataServico) === serviceDate &&
        String(fs.unidade || '').trim(),
    );
    const distinctUnits = Array.from(
      new Set(matchingFieldSvc.map((fs) => normalizeOperationalUnitId(fs.unidade))),
    ).filter(Boolean);
    if (distinctUnits.length === 1) {
      unitId = distinctUnits[0];
      unitName = String(matchingFieldSvc[0].unidade || '').trim();
    }
  }

  // Verifica se já existem RACs compatíveis (mesmo quando data é anterior ao cutover, ex.: digitação posterior de serviço com RAC cadastrado)
  const activeRacs = (Array.isArray(fieldEnvironmentalRecords) ? fieldEnvironmentalRecords : []).filter(
    (r) => r && !r.isDeleted && r.status !== 'cancelled',
  );

  const exactCandidates =
    clientId && unitId && serviceDate
      ? activeRacs.filter(
          (r) =>
            r.clientId === clientId &&
            normalizeOperationalUnitId(r.unitId || r.unitName) === unitId &&
            normalizeDateIsoOnly(r.serviceDate) === serviceDate,
        )
      : [];

  // Compatibilidade histórica: calibrações efetivamente anteriores à data de corte sem RAC permanecem válidas
  if (serviceDate && serviceDate < cutoverDate && exactCandidates.length === 0) {
    return {
      status: 'historical_pre_rac',
      serviceDate,
      unitId: unitId || undefined,
      unitName: unitName || undefined,
      message: `Calibração histórica em campo (${serviceDate}) anterior à vigência obrigatória do RAC (${cutoverDate}).`,
    };
  }

  if (!serviceDate) {
    return {
      status: 'missing_service_date',
      unitId: unitId || undefined,
      unitName: unitName || undefined,
      message: 'Informe a data efetiva de calibração em campo para vincular ao RAC.',
    };
  }

  if (!clientId || !unitId) {
    return {
      status: 'missing_unit',
      serviceDate,
      message:
        'Selecione a Unidade Operacional do cliente nesta ficha de calibração em campo para vinculação automática ao RAC.',
    };
  }

  if (exactCandidates.length === 0) {
    return {
      status: 'rac_not_found',
      serviceDate,
      unitId,
      unitName,
      message: `Nenhum Registro Ambiental de Campo (RAC) localizado para a unidade "${unitName || unitId}" na data efetiva ${serviceDate}.`,
    };
  }

  const preferredRacId = String(
    options.explicitRacId ||
      report?.fieldEnvironmentalRecordId ||
      instrument?.fieldEnvironmentalRecordId ||
      '',
  ).trim();

  // Só aceita preferredRacId se ele pertencer estritamente ao mesmo cliente, unidade e data!
  let selectedRac: FieldEnvironmentalRecord | null = null;
  if (preferredRacId) {
    selectedRac = exactCandidates.find((r) => r.id === preferredRacId) || null;
  }

  const periodStart = String(
    options.explicitPeriodStart ||
      report?.fieldServicePeriodStart ||
      instrument?.fieldServicePeriodStart ||
      '',
  ).trim();
  const periodEnd = String(
    options.explicitPeriodEnd ||
      report?.fieldServicePeriodEnd ||
      instrument?.fieldServicePeriodEnd ||
      '',
  ).trim();

  const coversPeriod = (rac: FieldEnvironmentalRecord): boolean => {
    if (!periodStart && !periodEnd) return true;
    const racStartMin = parseTimeToMinutes(rac.periodStart || rac.initialMeasurement?.time);
    const racEndMin = parseTimeToMinutes(rac.periodEnd || rac.finalMeasurement?.time || '23:59');
    const calStartMin = parseTimeToMinutes(periodStart);
    const calEndMin = parseTimeToMinutes(periodEnd);
    if (racStartMin === null) return true;
    // Tolerância operacional de 15 minutos na fronteira da janela
    const tol = 15;
    if (calStartMin !== null && calStartMin < racStartMin - tol) return false;
    if (
      rac.status === 'completed' &&
      racEndMin !== null &&
      ((calEndMin !== null && calEndMin > racEndMin + tol) ||
        (calStartMin !== null && calStartMin > racEndMin + tol))
    ) {
      return false;
    }
    return true;
  };

  if (!selectedRac) {
    if (exactCandidates.length === 1) {
      selectedRac = exactCandidates[0];
    } else {
      const covering = exactCandidates.filter(coversPeriod);
      if (covering.length === 1) {
        selectedRac = covering[0];
      } else {
        const primaries = (covering.length > 0 ? covering : exactCandidates).filter(
          (r) => r.scope === 'primary',
        );
        if (primaries.length === 1 && covering.length === 0) {
          selectedRac = primaries[0];
        } else {
          return {
            status: 'conflict_requires_selection',
            candidates: exactCandidates,
            serviceDate,
            unitId,
            unitName,
            message: `Foram encontrados ${exactCandidates.length} RACs ativos para "${unitName || unitId}" em ${serviceDate}. Selecione explicitamente o RAC correspondente ao período desta calibração.`,
          };
        }
      }
    }
  }

  if (!selectedRac) {
    return {
      status: 'rac_not_found',
      serviceDate,
      unitId,
      unitName,
      message: `Nenhum RAC correspondente localizado para "${unitName || unitId}" em ${serviceDate}.`,
    };
  }

  if (!coversPeriod(selectedRac)) {
    return {
      status: 'out_of_coverage_window',
      rac: selectedRac,
      candidates: exactCandidates,
      serviceDate,
      unitId,
      unitName,
      message: `Período da calibração (${periodStart || '?'}–${periodEnd || '?'}) fora da janela coberta pelo RAC ${selectedRac.racCode} (${selectedRac.periodStart}–${selectedRac.periodEnd}). Registre um RAC complementar ou ajuste a janela.`,
    };
  }

  if (selectedRac.status === 'open') {
    return {
      status: 'rac_open',
      rac: selectedRac,
      candidates: exactCandidates,
      serviceDate,
      unitId,
      unitName,
      message: `RAC ${selectedRac.racCode} aberto (medição inicial ${selectedRac.initialMeasurement.time}: ${selectedRac.initialMeasurement.temperatureC} ºC / ${selectedRac.initialMeasurement.relativeHumidityPct}% UR). Leituras metrológicas podem ser salvas, mas a emissão do certificado aguarda a medição final (14:00) e fechamento do RAC.`,
    };
  }

  const evaluation = evaluateFieldEnvironmentalRecordConditions(selectedRac);
  const snapshot = buildFieldEnvironmentalSnapshot(selectedRac);

  if (!evaluation.representative && !selectedRac.technicalReviewApprovedAt) {
    return {
      status: 'rac_not_representative',
      rac: selectedRac,
      snapshot,
      evaluation,
      candidates: exactCandidates,
      serviceDate,
      unitId,
      unitName,
      message: `RAC ${selectedRac.racCode} concluído, porém marcado como não representativo para todas as calibrações do período (${evaluation.notes}). Requer avaliação técnica antes da emissão.`,
    };
  }

  if (evaluation.requiresTechnicalReview) {
    return {
      status: 'rac_pending_review',
      rac: selectedRac,
      snapshot,
      evaluation,
      candidates: exactCandidates,
      serviceDate,
      unitId,
      unitName,
      message: `RAC ${selectedRac.racCode} pendente de avaliação técnica: ${evaluation.notes}`,
    };
  }

  return {
    status: 'rac_completed',
    rac: selectedRac,
    snapshot,
    evaluation,
    candidates: exactCandidates,
    serviceDate,
    unitId,
    unitName,
    message: `Vinculado automaticamente ao RAC ${selectedRac.racCode} (${selectedRac.unitName} — ${selectedRac.serviceDate}): média ${snapshot?.averageTemperatureC} ºC / ${snapshot?.averageRelativeHumidityPct}% UR.`,
  };
}

export interface FieldRacDemandPendingGroup {
  key: string;
  clientId: string;
  clientName: string;
  unitId: string;
  unitName: string;
  serviceDate: string;
  instrumentCount: number;
  instrumentTags: string[];
  status: FieldRacMatchStatus;
  racId?: string;
  racCode?: string;
  message: string;
}

export interface FieldRacDemandIndicators {
  totalFieldCalibrationsInScope: number;
  linkedCompletedCount: number;
  openRacInstrumentCount: number;
  missingRacInstrumentCount: number;
  reviewRequiredInstrumentCount: number;
  pendingGroups: FieldRacDemandPendingGroup[];
}

/**
 * Calcula indicadores de pendência do RAC estritamente orientados à demanda real:
 * - Dias sem calibração em campo NUNCA geram pendências;
 * - Serviços cancelados ou dias apenas de manutenção sem calibrações NUNCA geram pendências;
 * - RACs cancelados sem calibrações vinculadas NUNCA geram pendências.
 */
export function computeFieldRacDemandIndicators(options: {
  instruments: Instrument[];
  reports: CalibrationReport[];
  fieldEnvironmentalRecords: FieldEnvironmentalRecord[];
  clients: Client[];
  fieldServiceRecords?: Array<{ clientId?: string; unidade?: string; dataServico?: string }>;
  mandatoryEffectiveDate?: string;
}): FieldRacDemandIndicators {
  const cutoverDate = options.mandatoryEffectiveDate || RAC_MANDATORY_EFFECTIVE_DATE;
  const activeInstruments = (options.instruments || []).filter((i) => i && !i.isDeleted);

  // O(P) single pass to find the latest active report per instrument without sorting
  const latestReportByInst = new Map<string, CalibrationReport>();
  const latestReportKeyByInst = new Map<string, string>();
  for (const r of options.reports || []) {
    if (!r || r.isDeleted || !r.instrumentId) continue;
    const key = String(r.updatedAt || r.date || '');
    const prevKey = latestReportKeyByInst.get(r.instrumentId);
    if (prevKey === undefined || key > prevKey) {
      latestReportKeyByInst.set(r.instrumentId, key);
      latestReportByInst.set(r.instrumentId, r);
    }
  }

  // O(C) client lookup map
  const clientsById = new Map<string, Client>();
  for (const c of options.clients || []) {
    if (c?.id) clientsById.set(c.id, c);
  }

  // O(R) group active RACs by clientId so matching only scans the relevant client's RACs
  const racsByClientId = new Map<string, FieldEnvironmentalRecord[]>();
  for (const rac of options.fieldEnvironmentalRecords || []) {
    if (!rac || rac.isDeleted || !rac.clientId) continue;
    let bucket = racsByClientId.get(rac.clientId);
    if (!bucket) {
      bucket = [];
      racsByClientId.set(rac.clientId, bucket);
    }
    bucket.push(rac);
  }

  // O(F) group fieldServiceRecords by clientId when present
  let fsByClientId: Map<string, Array<{ clientId?: string; unidade?: string; dataServico?: string }>> | null = null;
  if (Array.isArray(options.fieldServiceRecords) && options.fieldServiceRecords.length > 0) {
    fsByClientId = new Map();
    for (const fs of options.fieldServiceRecords) {
      if (!fs?.clientId) continue;
      let bucket = fsByClientId.get(fs.clientId);
      if (!bucket) {
        bucket = [];
        fsByClientId.set(fs.clientId, bucket);
      }
      bucket.push(fs);
    }
  }

  let totalFieldCalibrationsInScope = 0;
  let linkedCompletedCount = 0;
  let openRacInstrumentCount = 0;
  let missingRacInstrumentCount = 0;
  let reviewRequiredInstrumentCount = 0;

  const groupMap = new Map<string, FieldRacDemandPendingGroup>();

  for (const inst of activeInstruments) {
    const latestReport = latestReportByInst.get(inst.id) || null;
    const modality = getCalibrationModalityRequirements({ report: latestReport, instrument: inst });
    if (!modality.isFieldCalibration) continue;

    // Ignora instrumentos ainda em triagem/aguardando sem nenhuma calibração executada e sem data efetiva
    const serviceDate = resolveEffectiveCalibrationServiceDate({
      report: latestReport,
      instrument: inst,
    });
    if (!latestReport && !serviceDate) continue;
    if (serviceDate && serviceDate < cutoverDate) continue;
    if (latestReport?.environmentalConditionStatus === 'not_required') continue;
    if (latestReport?.certificateIssuedAt && latestReport?.fieldEnvironmentalSnapshot) {
      totalFieldCalibrationsInScope += 1;
      linkedCompletedCount += 1;
      continue;
    }

    totalFieldCalibrationsInScope += 1;
    const client = clientsById.get(inst.clientId) || null;
    const match = matchFieldEnvironmentalRecordForCalibration({
      instrument: inst,
      report: latestReport,
      fieldEnvironmentalRecords: racsByClientId.get(inst.clientId) || [],
      client,
      fieldServiceRecords: fsByClientId ? fsByClientId.get(inst.clientId) : undefined,
      mandatoryEffectiveDate: cutoverDate,
    });

    if (match.status === 'rac_completed' || match.status === 'snapshot_preserved' || match.status === 'historical_pre_rac') {
      linkedCompletedCount += 1;
      continue;
    }

    if (match.status === 'rac_open') {
      openRacInstrumentCount += 1;
    } else if (
      match.status === 'rac_not_found' ||
      match.status === 'missing_unit' ||
      match.status === 'missing_service_date'
    ) {
      missingRacInstrumentCount += 1;
    } else {
      reviewRequiredInstrumentCount += 1;
    }

    const gKey = `${inst.clientId}__${match.unitId || 'sem-unidade'}__${match.serviceDate || 'sem-data'}__${match.status}`;
    const existing = groupMap.get(gKey);
    if (existing) {
      existing.instrumentCount += 1;
      if (inst.tag && !existing.instrumentTags.includes(inst.tag)) {
        existing.instrumentTags.push(inst.tag);
      }
    } else {
      groupMap.set(gKey, {
        key: gKey,
        clientId: inst.clientId,
        clientName: client?.name || inst.clientId,
        unitId: match.unitId || '',
        unitName: match.unitName || 'Unidade não informada',
        serviceDate: match.serviceDate || 'Sem data',
        instrumentCount: 1,
        instrumentTags: inst.tag ? [inst.tag] : [inst.certificateNumber || inst.id],
        status: match.status,
        racId: match.rac?.id,
        racCode: match.rac?.racCode,
        message: match.message,
      });
    }
  }

  return {
    totalFieldCalibrationsInScope,
    linkedCompletedCount,
    openRacInstrumentCount,
    missingRacInstrumentCount,
    reviewRequiredInstrumentCount,
    pendingGroups: Array.from(groupMap.values()).sort((a, b) =>
      b.serviceDate.localeCompare(a.serviceDate),
    ),
  };
}

