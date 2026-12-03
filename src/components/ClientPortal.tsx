import React, { useState, useEffect, useMemo } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import ComaninsLogo from './ComaninsLogo';
import { 
  Building, 
  LogOut, 
  CheckCircle, 
  AlertTriangle, 
  Gauge, 
  Thermometer, 
  FileText, 
  Search, 
  Printer, 
  Download,
  Award, 
  TrendingUp, 
  ShieldCheck,
  ShieldAlert,
  X,
  Key,
  Copy,
  Check
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ReferenceLine 
} from 'recharts';
import {
  Client,
  Instrument,
  CalibrationReport,
  RncReport,
  CALIBRATION_LOCATION_LABORATORY,
  resolveEffectiveCalibrationLocation,
  formatCertificateEnvironmentalConditions,
  resolveManovacuometroUnitNegative,
  getManovacuometroVacuumDivisor,
  getManovacuometroEffectiveSpan,
  resolveCalibrationProcedure,
  calculateGumPointUncertainty,
  evaluateTransmitterCalibrationCurve,
  isBpc07036Standard,
  BPC_070_36_PRESSURE_CERT,
  BPC_070_36_ELECTRICAL_CERT,
  isFieldCalibrationModality,
  resolveInstrumentTechnology,
  formatCertificateCommunicationProtocol,
  formatCertificateToleranceMpe,
  resolveTransmitterNormativeReferences,
  buildDefaultCalibrationMethodDescription,
  formatCertificateCalibrationDateDisplay,
  formatCertificateIssuedDateDisplay,
  formatCertificateCalibrationLocationDisplay,
  hasPersistedTransmitterCurveEvaluation,
  formatStandardForCertificateSection7,
  roundHalfUp,
  formatNumberPtBr,
  standardizeMetrologicalUnitDisplay,
  resolveTransmitterNominalPv,
  getTransmitterNominalPvDecimalPlaces,
  resolveExecutedTransmitterCycleCount,
} from '../types';
import { detectInstrumentType, METROLOGICAL_NORMS_INFO } from './InternalPortal';

import type { FieldServiceRecord, SavedIntake } from '../lib/firebase';
import { PrivacyPolicyModal } from './LGPDPrivacy';
import { getReportAuthKey } from '../utils/authKey';
import { downloadCertificateDomAsPdf } from '../utils/certificateDomPdf';

type FieldServicePortalRow = {
  fsRecord: FieldServiceRecord;
  inst?: Instrument;
  report?: CalibrationReport;
};

const formatDateBR = (dateStr: string | undefined): string => {
  if (!dateStr) return '—';
  const clean = String(dateStr).trim();
  if (clean.includes('-')) {
    const parts = clean.split('-');
    if (parts.length === 3) {
      if (parts[0].length === 4) {
        // YYYY-MM-DD -> DD/MM/AAAA
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
      }
      return `${parts[0]}/${parts[1]}/${parts[2]}`;
    }
  }
  if (clean.includes('/')) {
    const parts = clean.split('/');
    if (parts.length === 3) {
      if (parts[2].length === 4) {
        // DD/MM/AAAA -> DD/MM/AAAA
        return clean;
      }
      return `${parts[1]}/${parts[0]}/${parts[2]}`;
    }
  }
  return clean;
};

interface ClientPortalProps {
  client: Client;
  instruments: Instrument[];
  reports: CalibrationReport[];
  clientIntakes: SavedIntake[];
  rncReports: RncReport[];
  fieldServiceRecords: FieldServiceRecord[];
  customLogo?: string;
  onLogout: () => void;
}

export default function ClientPortal({
  client,
  instruments,
  reports,
  clientIntakes,
  rncReports,
  fieldServiceRecords,
  customLogo,
  onLogout,
}: ClientPortalProps) {

  const getClientStatus = (inst: Instrument, allInsts: Instrument[]) => {
    if (inst.status === 'Disponível para Retirada' || inst.status === 'Entregue') {
      if (!inst.numeroDaEntrada) return inst.status;
      
      const numEntrada = inst.numeroDaEntrada.trim().toLowerCase();
      const intake = clientIntakes.find(i => (i.numEntrada || '').trim().toLowerCase() === numEntrada);
      
      let expectedCount = 0;
      if (intake && intake.rows) {
         expectedCount = intake.rows.reduce((sum, r) => sum + (Number(r.quant) || 0), 0);
      }
      
      const intakeInstruments = allInsts.filter(i => (i.numeroDaEntrada || '').trim().toLowerCase() === numEntrada);
      const readyCount = intakeInstruments.filter(i => 
        i.status === 'Disponível para Retirada' || 
        i.status === 'Entregue' || 
        i.status === 'Não Conforme'
      ).length;
      
      // Se não sabemos a quantidade esperada (sem intake salvo), baseamos apenas no que está lançado.
      const allReady = expectedCount > 0 ? (readyCount >= expectedCount) : intakeInstruments.every(i => 
        i.status === 'Disponível para Retirada' || 
        i.status === 'Entregue' || 
        i.status === 'Não Conforme'
      );
      
      if (!allReady) {
        return inst.status === 'Entregue' ? 'Entregue' : 'Aguardando Calibração'; // se já foi entregue, mantem.
      }
    }
    return inst.status;
  };

  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [selectedReport, setSelectedReport] = useState<CalibrationReport | null>(null);
  const [selectedInstrument, setSelectedInstrument] = useState<Instrument | null>(null);
  const [fsTag, setFsTag] = useState<string>("");
  const [fsEquip, setFsEquip] = useState<string>("");
  const [selectedRncReport, setSelectedRncReport] = useState<RncReport | null>(null);
  const [showRncViewModal, setShowRncViewModal] = useState<boolean>(false);

  const [copiedKey, setCopiedKey] = useState(false);
  const [isDownloadingCertificatePdf, setIsDownloadingCertificatePdf] = useState(false);

  // Read URL query string for ?chave=...
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const chaveParam = params.get('chave');
    if (chaveParam) {
      setSearchTerm(chaveParam);
    }
  }, []);

  
  const fieldServiceAvailableRows = useMemo(() => {
    if (!client.isFieldService) return [] as FieldServicePortalRow[];

    const normalizeCertificate = (value: unknown) => String(value || '').trim().toUpperCase();
    const certificateDigits = (value: unknown) => normalizeCertificate(value).replace(/\D/g, '');
    const parseCalibrationDate = (value: string | undefined): number => {
      const raw = String(value || '').trim();
      if (!raw) return 0;
      const br = raw.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
      if (br) return Date.UTC(Number(br[3]), Number(br[2]) - 1, Number(br[1]));
      const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
      if (iso) return Date.UTC(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
      const parsed = Date.parse(raw);
      return Number.isFinite(parsed) ? parsed : 0;
    };

    const instrumentByCertificate = new Map<string, Instrument>();
    const instrumentByCertificateDigits = new Map<string, Instrument>();
    for (const inst of instruments) {
      const cert = normalizeCertificate(inst.certificateNumber || inst.coma);
      if (cert) instrumentByCertificate.set(cert, inst);
      const digits = certificateDigits(cert);
      if (digits) instrumentByCertificateDigits.set(digits, inst);
    }

    const latestReportByInstrument = new Map<string, CalibrationReport>();
    for (const report of reports) {
      const instrumentId = String(report.instrumentId || '');
      if (!instrumentId) continue;
      const current = latestReportByInstrument.get(instrumentId);
      if (!current || parseCalibrationDate(report.date) > parseCalibrationDate(current.date)) {
        latestReportByInstrument.set(instrumentId, report);
      }
    }

    return fieldServiceRecords
      // Defesa adicional no navegador: Portal de Serviço de Campo só mostra
      // registros com Certificado e Data de Calibração preenchidos.
      .filter((fsRecord) => Boolean(String(fsRecord.certificate || '').trim()))
      .filter((fsRecord) => parseCalibrationDate(fsRecord.dataCalibracao) > 0)
      .map((fsRecord): FieldServicePortalRow => {
        const cert = normalizeCertificate(fsRecord.certificate);
        const inst = instrumentByCertificate.get(cert) || instrumentByCertificateDigits.get(certificateDigits(cert));
        const report = inst ? latestReportByInstrument.get(inst.id) : undefined;
        return { fsRecord, inst, report };
      })
      .sort((a, b) => parseCalibrationDate(b.fsRecord.dataCalibracao) - parseCalibrationDate(a.fsRecord.dataCalibracao));
  }, [client.isFieldService, fieldServiceRecords, instruments, reports]);

  const filteredFieldServiceRows = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return fieldServiceAvailableRows;
    return fieldServiceAvailableRows.filter(({ fsRecord }) => {
      const searchable = [
        fsRecord.certificate,
        fsRecord.dataCalibracao,
        fsRecord.tag,
        fsRecord.equipamento,
        fsRecord.localizacao,
        fsRecord.area,
        fsRecord.unidade,
        fsRecord.cliente,
      ]
        .map((value) => String(value || '').toLowerCase())
        .join(' ');
      return searchable.includes(term);
    });
  }, [fieldServiceAvailableRows, searchTerm]);

  const FIELD_SERVICE_PORTAL_PAGE_SIZE = 100;
  const [fieldServicePage, setFieldServicePage] = useState(1);
  useEffect(() => {
    setFieldServicePage(1);
  }, [searchTerm, fieldServiceAvailableRows.length]);

  const fieldServiceTotalPages = Math.max(1, Math.ceil(filteredFieldServiceRows.length / FIELD_SERVICE_PORTAL_PAGE_SIZE));
  const paginatedFieldServiceRows = useMemo(() => {
    const safePage = Math.min(fieldServicePage, fieldServiceTotalPages);
    const start = (safePage - 1) * FIELD_SERVICE_PORTAL_PAGE_SIZE;
    return filteredFieldServiceRows.slice(start, start + FIELD_SERVICE_PORTAL_PAGE_SIZE);
  }, [filteredFieldServiceRows, fieldServicePage, fieldServiceTotalPages]);

  // Filter instruments belonging to this client
  const clientInstruments = instruments.filter(inst => inst.clientId === client.id);

  const displayStatuses = new Map<string, string>();
  clientInstruments.forEach(inst => {
    displayStatuses.set(inst.id, getClientStatus(inst, clientInstruments));
  });

  // Stats calculation
  const totalInstruments = clientInstruments.length;
  const pendingInstruments = clientInstruments.filter(inst => {
    const s = displayStatuses.get(inst.id);
    return s === 'Aguardando Triagem' || s === 'Em Calibração' || s === 'Aguardando Calibração' || s === 'Aguardando Emissão de Certificado';
  }).length;
  const completedInstruments = clientInstruments.filter(inst => {
    const s = displayStatuses.get(inst.id);
    return s === 'Calibrado' || s === 'Entregue' || s === 'Disponível para Retirada' || s === 'Não Conforme';
  }).length;


  // Filter and search including authKey & certNumber
  const filteredInstruments = clientInstruments.filter(inst => {
    const query = searchTerm.trim().toLowerCase();
    
    const instReports = reports.filter(r => r.instrumentId === inst.id);
    const authKeys = instReports.map(r => getReportAuthKey(r, inst.id).toLowerCase());
    const certNumbers = instReports.map(r => (r.certNumber || '').toLowerCase());

    const matchesSearch = !query || 
                          inst.tag.toLowerCase().includes(query) || 
                          (inst.coma || "").toLowerCase().includes(query) || 
                          inst.description.toLowerCase().includes(query) || 
                          (inst.serialNumber && inst.serialNumber.toLowerCase().includes(query)) ||
                          (inst.model && inst.model.toLowerCase().includes(query)) ||
                          certNumbers.some(cn => cn.includes(query)) ||
                          authKeys.some(ak => ak.includes(query));
    
    const dStatus = displayStatuses.get(inst.id);
    if (statusFilter === 'all') return matchesSearch;
    if (statusFilter === 'pending') {
      return matchesSearch && (dStatus === 'Aguardando Triagem' || dStatus === 'Em Calibração' || dStatus === 'Aguardando Calibração' || dStatus === 'Aguardando Emissão de Certificado');
    }
    if (statusFilter === 'completed') {
      return matchesSearch && (dStatus === 'Calibrado' || dStatus === 'Entregue' || dStatus === 'Disponível para Retirada' || dStatus === 'Não Conforme');
    }
    return matchesSearch;
  }).sort((a, b) => {
    // 1. Status 'Entregue' goes to the bottom
    const isAEntregue = a.status === "Entregue";
    const isBEntregue = b.status === "Entregue";

    if (isAEntregue && !isBEntregue) return 1;
    if (!isAEntregue && isBEntregue) return -1;

    // 2. Both are Entregue or both NOT Entregue: Order by Entry Order (Ordem da Entrada)
    const numEntradaA = (a.numeroDaEntrada || "").trim();
    const numEntradaB = (b.numeroDaEntrada || "").trim();
    if (numEntradaA && numEntradaB) {
      const cmp = numEntradaA.localeCompare(numEntradaB, undefined, { numeric: true, sensitivity: "base" });
      if (cmp !== 0) return cmp;
    } else if (numEntradaA && !numEntradaB) {
      return -1;
    } else if (!numEntradaA && numEntradaB) {
      return 1;
    }

    const dateA = a.dataEntrada || "";
    const dateB = b.dataEntrada || "";
    if (dateA && dateB) {
      const normDateA = dateA.includes("/") ? dateA.split("/").reverse().join("-") : dateA;
      const normDateB = dateB.includes("/") ? dateB.split("/").reverse().join("-") : dateB;
      const cmp = normDateA.localeCompare(normDateB);
      if (cmp !== 0) return cmp;
    } else if (dateA && !dateB) {
      return -1;
    } else if (!dateA && dateB) {
      return 1;
    }

    const certA = (a.certificateNumber || a.coma || "").trim();
    const certB = (b.certificateNumber || b.coma || "").trim();
    if (certA && certB) {
      const cmp = certA.localeCompare(certB, undefined, { numeric: true, sensitivity: "base" });
      if (cmp !== 0) return cmp;
    }

    const idA = (a.id || "").trim();
    const idB = (b.id || "").trim();
    return idA.localeCompare(idB, undefined, { numeric: true, sensitivity: "base" });
  });

  const handleOpenCertificate = (instrument: Instrument) => {
    // Find the latest calibration report for this instrument
    const reportList = reports.filter(r => r.instrumentId === instrument.id);
    if (reportList.length > 0) {
      // Sort by date or pick latest
      const latestReport = reportList[reportList.length - 1];
      setSelectedReport(latestReport);
      setSelectedInstrument(instrument);
    } else {
      // Just in case no report exists but status is calibrated, let's alert gently
      alert('Certificado em processamento ou indisponível.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadCertificate = async () => {
    if (isDownloadingCertificatePdf || !selectedReport || !selectedInstrument) return;
    const printableArea = document.getElementById('client-certificate-printable-area') as HTMLElement | null;
    if (!printableArea) {
      alert('Não foi possível localizar o certificado para download.');
      return;
    }
    const safeFilePart = (value: unknown, fallback: string) =>
      String(value || fallback)
        .trim()
        .replace(/[\\/:*?"<>|]+/g, '-')
        .replace(/\s+/g, ' ');
    const certNumber = selectedReport.certNumber || selectedInstrument.certificateNumber || 'CERTIFICADO';
    const fileName = `${safeFilePart(certNumber, 'CERTIFICADO')} - ${safeFilePart(fsTag, 'SEM TAG')}.pdf`;
    setIsDownloadingCertificatePdf(true);
    try {
      await downloadCertificateDomAsPdf(printableArea, fileName);
    } catch (error: any) {
      console.error('Erro ao baixar certificado no Portal do Cliente:', error);
      alert(`Não foi possível baixar o certificado.\n\n${error?.message || 'Falha ao gerar o PDF.'}`);
    } finally {
      setIsDownloadingCertificatePdf(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-12 print:min-h-0 print:h-auto print:block print:pb-0 print:bg-white">
      {/* Navbar */}
      <header className="bg-white border-b border-slate-200 text-slate-900 shadow-sm sticky top-0 z-40 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <ComaninsLogo size={140} src={customLogo} className="max-h-10 w-auto" />
              <div>
                <span className="font-display font-extrabold text-sm tracking-wider text-slate-900 block">COMANINS Portal</span>
                <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Área do Cliente</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <span className="text-xs font-bold text-slate-900 block">{client.name}</span>
                <span className="text-[10px] text-slate-500 font-mono">CNPJ: {client.cnpj}</span>
              </div>
              <button
                onClick={onLogout}
                className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 border border-slate-200 shadow-sm"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sair</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 print:hidden">
        {client.isFieldService ? (
          <>
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Building className="w-40 h-40 text-royal-blue" />
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 bg-blue-50 text-royal-blue text-[10px] font-bold rounded uppercase tracking-wider font-mono border border-blue-100">
                    Acesso Serviço de Campo
                  </span>
                  <span className="text-xs text-slate-500 font-mono">• {client.city}</span>
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900">{client.name}</h1>
                  <p className="text-slate-600 text-xs mt-1 max-w-2xl leading-relaxed">
                    Esta é a visão de Serviço de Campo da sua empresa. São exibidos somente os registros do seu cliente que já possuem Certificado e Data de Calibração. O acesso é somente leitura; você pode visualizar, imprimir ou baixar os certificados disponíveis.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-slate-900">Serviço de Campo — Certificados Disponíveis</h3>
                  <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-[11px] font-bold font-mono">
                    {fieldServiceAvailableRows.length.toLocaleString('pt-BR')} item(ns)
                  </span>
                  {searchTerm.trim() && (
                    <span className="text-[11px] text-slate-500 font-mono">
                      exibindo {filteredFieldServiceRows.length.toLocaleString('pt-BR')}
                    </span>
                  )}
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 text-[10px] font-bold uppercase tracking-wide">
                    Somente leitura
                  </span>
                </div>
                <div className="relative w-full lg:w-auto">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Search className="h-3.5 w-3.5" />
                  </span>
                  <input
                    type="text"
                    placeholder="Buscar certificado, TAG, equipamento, localização..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-white border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-royal-blue focus:border-royal-blue w-full lg:w-96"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs whitespace-nowrap">
                  <thead>
                    <tr className="bg-slate-50 text-slate-600 border-b border-slate-200 uppercase tracking-wide text-[10px]">
                      <th className="px-3 py-3 font-bold">Certificado</th>
                      <th className="px-3 py-3 font-bold">Data Calibração</th>
                      <th className="px-3 py-3 font-bold">TAG do Cliente</th>
                      <th className="px-3 py-3 font-bold">Equipamento</th>
                      <th className="px-3 py-3 font-bold">Localização</th>
                      <th className="px-3 py-3 font-bold">Área</th>
                      <th className="px-3 py-3 font-bold">Unidade</th>
                      <th className="px-3 py-3 font-bold">Cliente</th>
                      <th className="px-3 py-3 font-bold text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {paginatedFieldServiceRows.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="p-10 text-center text-slate-500">
                          Nenhum registro com Certificado e Data de Calibração disponível para este cliente.
                        </td>
                      </tr>
                    ) : (
                      paginatedFieldServiceRows.map(({ fsRecord, inst, report }, idx) => (
                        <tr key={`${fsRecord.id || fsRecord.certificate || idx}`} className="hover:bg-slate-50/70">
                          <td className="px-3 py-3 font-mono font-semibold text-slate-900">{fsRecord.certificate || '-'}</td>
                          <td className="px-3 py-3">{formatDateBR(fsRecord.dataCalibracao)}</td>
                          <td className="px-3 py-3 font-medium">{fsRecord.tag || '-'}</td>
                          <td className="px-3 py-3">{fsRecord.equipamento || '-'}</td>
                          <td className="px-3 py-3 max-w-[260px] truncate" title={fsRecord.localizacao || ''}>{fsRecord.localizacao || '-'}</td>
                          <td className="px-3 py-3">{fsRecord.area || '-'}</td>
                          <td className="px-3 py-3">{fsRecord.unidade || '-'}</td>
                          <td className="px-3 py-3 font-medium">{fsRecord.cliente || client.name}</td>
                          <td className="px-3 py-3 text-right">
                            {inst && report ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedReport(report);
                                  setSelectedInstrument(inst);
                                  setFsTag(fsRecord.tag || '');
                                  setFsEquip(fsRecord.equipamento || '');
                                }}
                                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[11px] font-bold shadow-sm transition-colors inline-flex items-center gap-1.5"
                                title="Visualizar certificado para imprimir ou baixar em PDF"
                              >
                                <FileText className="w-3.5 h-3.5" />
                                <span>Certificado</span>
                              </button>
                            ) : (
                              <span className="text-[10px] text-amber-700 bg-amber-50 border border-amber-100 px-2 py-1 rounded font-semibold">
                                PDF indisponível
                              </span>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {filteredFieldServiceRows.length > FIELD_SERVICE_PORTAL_PAGE_SIZE && (
                <div className="px-4 py-3 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-500 font-mono">
                    Página {Math.min(fieldServicePage, fieldServiceTotalPages)} de {fieldServiceTotalPages} · até {FIELD_SERVICE_PORTAL_PAGE_SIZE} itens por página
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFieldServicePage((page) => Math.max(1, page - 1))}
                      disabled={fieldServicePage <= 1}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Anterior
                    </button>
                    <button
                      type="button"
                      onClick={() => setFieldServicePage((page) => Math.min(fieldServiceTotalPages, page + 1))}
                      disabled={fieldServicePage >= fieldServiceTotalPages}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Próxima
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <>

        {/* Welcome and client info card */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Building className="w-40 h-40 text-royal-blue" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 bg-blue-50 text-royal-blue text-[10px] font-bold rounded uppercase tracking-wider font-mono border border-blue-100">
                Planta Conectada
              </span>
              <span className="text-xs text-slate-500 font-mono">• {client.city}</span>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900">{client.name}</h1>
              <p className="text-slate-600 text-xs mt-1 max-w-2xl leading-relaxed">
                Bem-vindo ao seu painel exclusivo de metrologia. Aqui sua empresa tem acesso instantâneo a todos os instrumentos cadastrados, histórico de manutenções, status de calibração em tempo real e download de certificados oficiais com rastreabilidade metrológica. Seus dados cadastrais e de contato estão protegidos sob rígida conformidade com a{' '}
                <button 
                  onClick={() => setIsPrivacyOpen(true)}
                  className="text-royal-blue hover:text-blue-800 font-bold underline transition-colors focus:outline-none cursor-pointer"
                >
                  LGPD / Política de Privacidade
                </button>.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Panels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest block font-semibold">Instrumentos Ativos</span>
              <span className="text-3xl font-display font-extrabold text-royal-blue">{totalInstruments}</span>
            </div>
            <div className="p-3.5 bg-blue-50 text-royal-blue rounded-xl border border-blue-100">
              <Gauge className="h-6 w-6" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] text-amber-600 font-mono uppercase tracking-widest block font-semibold">Aguardando / Em Calibração</span>
              <span className="text-3xl font-display font-extrabold text-amber-600">{pendingInstruments}</span>
            </div>
            <div className="p-3.5 bg-amber-50 text-amber-600 rounded-xl border border-amber-100">
              <AlertTriangle className="h-6 w-6" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] text-emerald-600 font-mono uppercase tracking-widest block font-semibold">Calibrados & Prontos</span>
              <span className="text-3xl font-display font-extrabold text-emerald-600">{completedInstruments}</span>
            </div>
            <div className="p-3.5 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100">
              <CheckCircle className="h-6 w-6" />
            </div>
          </div>
        </div>

        {/* Instruments Panel */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden">
          {/* Header & Controls */}
          <div className="p-5 border-b border-slate-200 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-display font-bold text-base text-slate-900">Inventário de Ativos Industriais</h2>
              <p className="text-[11px] text-slate-500">Relação de todos os manômetros, termômetros e transmissores de sua empresa.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {/* Category selector */}
              <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
                <button
                  onClick={() => setStatusFilter('all')}
                  className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase transition-all ${
                    statusFilter === 'all' 
                      ? 'bg-royal-blue text-white shadow-md' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Todos
                </button>
                <button
                  onClick={() => setStatusFilter('pending')}
                  className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase transition-all ${
                    statusFilter === 'pending' 
                      ? 'bg-royal-blue text-white shadow-md' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Pendentes
                </button>
                <button
                  onClick={() => setStatusFilter('completed')}
                  className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase transition-all ${
                    statusFilter === 'completed' 
                      ? 'bg-royal-blue text-white shadow-md' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Certificados
                </button>
              </div>

              {/* Search bar */}
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                  <Search className="h-3.5 w-3.5" />
                </span>
                <input
                  type="text"
                  placeholder="Pesquisar tag, modelo..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-white border border-slate-200 rounded-lg pl-9 pr-4 py-1.5 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-royal-blue focus:border-royal-blue w-full sm:w-56"
                />
              </div>
            </div>
          </div>

          {/* Instruments Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 font-mono text-[10px] uppercase tracking-wider">
                  <th className="p-4">N. Certificado</th>
                  <th className="p-4">Descrição do Instrumento</th>
                  <th className="p-4">Tag do Cliente</th>
                  <th className="p-4">Faixa de Operação</th>
                  <th className="p-4">Status de Calibração</th>
                  <th className="p-4 text-center">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredInstruments.map(inst => {
                  const dStatus = displayStatuses.get(inst.id) || inst.status;
                  const hasCertificate = dStatus === 'Calibrado' || dStatus === 'Entregue' || dStatus === 'Disponível para Retirada';
                  const isRnc = dStatus === 'RNC' || inst.status === 'RNC' || inst.hasRnc;
                  return (
                    <tr key={inst.id} className="hover:bg-slate-55 transition-colors">
                      <td className="p-4">
                        <span className="font-mono bg-slate-100 text-slate-800 px-2.5 py-1 rounded border border-slate-200 font-bold text-xs">
                          {inst.certificateNumber || inst.coma || 'N/A'}
                        </span>
                      </td>
                      <td className="p-4">
                        <div>
                          <p className="font-bold text-slate-900 text-xs">{inst.description}</p>
                          <p className="text-[10px] text-slate-500 font-mono mt-0.5">{inst.model || 'N/A'}</p>
                        </div>
                      </td>
                      <td className="p-4 font-mono text-slate-600">
                        <span className="text-xs font-semibold">{inst.tag || 'N/A'}</span>
                      </td>
                      <td className="p-4 text-slate-600">
                        <span className="font-mono text-xs">{inst.rangeMin}/{inst.rangeMax} {inst.unit}</span>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-col space-y-1">
                          <span className={`px-2 py-0.5 rounded font-mono font-bold text-[9px] w-fit uppercase ${
                            dStatus === 'Aguardando Triagem' 
                              ? 'bg-slate-100 text-slate-600 border border-slate-200' 
                              : (dStatus === 'Em Calibração' || dStatus === 'Aguardando Calibração') 
                              ? 'bg-amber-50 text-amber-700 border border-amber-200 animate-pulse' 
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          }`}>
                            {dStatus}
                          </span>
                          {inst.lastCalibrationDate && (
                            <span className="text-[9px] text-slate-500 block font-mono">Calibração: {inst.lastCalibrationDate}</span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        {isRnc ? (
                          <button
                            onClick={() => {
                              const report = rncReports.find(r => r.instrumentId === inst.id);
                              if (report) {
                                setSelectedRncReport(report);
                                setSelectedInstrument(inst);
                                setShowRncViewModal(true);
                              } else {
                                alert("Relatório de RNC não encontrado para este instrumento.");
                              }
                            }}
                            className="inline-flex items-center justify-center px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded font-bold text-[11px] transition-all shadow-sm hover:shadow"
                          >
                            <FileText className="h-3 w-3 mr-1" />
                            Visualizar Relatório de RNC
                          </button>
                        ) : hasCertificate ? (
                          <button
                            onClick={() => handleOpenCertificate(inst)}
                            className="inline-flex items-center justify-center px-3 py-1.5 bg-royal-blue hover:bg-royal-light text-white rounded font-bold text-[11px] transition-all shadow-sm hover:shadow"
                          >
                            <FileText className="h-3 w-3 mr-1" />
                            Ver Certificado
                          </button>
                        ) : (
                          <span className="text-slate-400 text-[11px] italic font-mono font-medium">Aguardando Ensaio</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {filteredInstruments.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-12 text-center text-slate-500 font-sans text-xs">
                      Nenhum instrumento encontrado para este filtro ou pesquisa.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
                </>
        )}
      </main>

      {/* RNC Modal */}
      {showRncViewModal && selectedRncReport && selectedInstrument && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto animate-fade-in">
          <div className="bg-white w-full max-w-4xl rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-6 text-slate-900 flex flex-col max-h-[92vh] print:max-h-none print:shadow-none print:border-none print:m-0 print:w-full">
            {/* Header Modal Bar */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800 shrink-0 print:hidden">
              <div className="flex items-center space-x-3">
                <ShieldAlert className="h-5 w-5 text-rose-500 shrink-0" />
                <h3 className="font-display font-extrabold text-sm text-white">
                  Relatório de Não Conformidade (RNC) - {selectedRncReport.rncNumber}
                </h3>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3.5 py-1.5 rounded-lg font-bold text-xs shadow-sm flex items-center space-x-1.5 transition-all cursor-pointer bg-rose-600 hover:bg-rose-700 text-white"
                >
                  <Printer className="h-4 w-4" />
                  <span>Imprimir RNC</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowRncViewModal(false);
                    setSelectedRncReport(null);
                    setSelectedInstrument(null);
            setFsTag("");
            setFsEquip("");
                  }}
                  className="text-slate-400 hover:text-white p-1.5 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Printable Document Body */}
            <div className="p-8 overflow-y-auto space-y-6 text-slate-900 font-sans text-xs bg-white print:p-0 print:overflow-visible">
              {/* Document Header */}
              <div className="border-b-2 border-rose-600 pb-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {customLogo ? (
                    <img
                      src={customLogo}
                      alt="COMANINS Logo"
                      className="h-12 object-contain"
                    />
                  ) : (
                    <ComaninsLogo className="h-12 w-auto" />
                  )}
                  <div>
                    <h1 className="text-base font-extrabold text-slate-900 uppercase tracking-wide">
                      COMANINS - SERVIÇOS DE METROLOGIA E MANUTENÇÃO
                    </h1>
                    <p className="text-[10px] text-slate-600">
                      Laboratório de Calibração Industrial & Ensaios Metrológicos
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="inline-block px-3 py-1 bg-rose-100 text-rose-900 font-mono font-extrabold text-sm rounded border border-rose-300">
                    {selectedRncReport.rncNumber}
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono mt-1">
                    Data de Emissão:{" "}
                    {selectedRncReport.date
                      ? selectedRncReport.date.split("-").reverse().join("/")
                      : new Date().toLocaleDateString("pt-BR")}
                  </div>
                </div>
              </div>

              {/* Document Title Banner */}
              <div className="bg-rose-50 border-l-4 border-rose-600 p-3 rounded-r-lg">
                <h2 className="text-sm font-extrabold text-rose-900 uppercase tracking-wide flex items-center space-x-2">
                  <ShieldAlert className="h-4 w-4 text-rose-600 shrink-0" />
                  <span>RELATÓRIO DE NÃO CONFORMIDADE METROLÓGICA (RNC)</span>
                </h2>
                <p className="text-[11px] text-rose-800 mt-0.5 font-medium">
                  Status: <span className="font-extrabold underline uppercase">NÃO CONFORME / REPROVADO PARA USO</span>
                </p>
              </div>

              {/* Instrument Details */}
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 md:col-span-1 border border-slate-200 rounded p-3">
                  <h3 className="font-bold text-slate-800 mb-2 border-b border-slate-100 pb-1">
                    Dados do Equipamento
                  </h3>
                  <div className="space-y-1.5 text-[10px]">
                    <div className="grid grid-cols-3">
                      <span className="font-semibold text-slate-500">Descrição:</span>
                      <span className="col-span-2 text-slate-800">{selectedInstrument.description}</span>
                    </div>
                    <div className="grid grid-cols-3">
                      <span className="font-semibold text-slate-500">Fabricante:</span>
                      <span className="col-span-2 text-slate-800">{selectedInstrument.brand}</span>
                    </div>
                    <div className="grid grid-cols-3">
                      <span className="font-semibold text-slate-500">Modelo:</span>
                      <span className="col-span-2 text-slate-800">{selectedInstrument.model}</span>
                    </div>
                    <div className="grid grid-cols-3">
                      <span className="font-semibold text-slate-500">Nº de Série:</span>
                      <span className="col-span-2 text-slate-800">{selectedInstrument.serialNumber || "-"}</span>
                    </div>
                  </div>
                </div>
                <div className="col-span-2 md:col-span-1 border border-slate-200 rounded p-3">
                  <h3 className="font-bold text-slate-800 mb-2 border-b border-slate-100 pb-1">
                    Identificação & Controle
                  </h3>
                  <div className="space-y-1.5 text-[10px]">
                    <div className="grid grid-cols-3">
                      <span className="font-semibold text-slate-500">TAG do Cliente:</span>
                      <span className="col-span-2 font-mono text-slate-800 font-bold">{selectedInstrument.tag}</span>
                    </div>
                    <div className="grid grid-cols-3">
                      <span className="font-semibold text-slate-500">Certificado Nº:</span>
                      <span className="col-span-2 font-mono text-slate-800">{selectedInstrument.certificateNumber}</span>
                    </div>
                    <div className="grid grid-cols-3">
                      <span className="font-semibold text-slate-500">Cliente:</span>
                      <span className="col-span-2 text-slate-800 line-clamp-1">{client.name}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* RNC Details */}
              <div className="border-l-4 border-rose-500 pl-4 py-1">
                <h3 className="font-bold text-slate-900 mb-2 uppercase text-[11px] tracking-wider">
                  Descrição do Defeito / Motivo da Reprovação
                </h3>
                <div className="text-slate-800 font-mono text-sm leading-relaxed p-3 bg-slate-50 border border-slate-200 rounded-md whitespace-pre-wrap">
                  {selectedRncReport.reason}
                </div>
              </div>

              <div className="border-l-4 border-amber-500 pl-4 py-1">
                <h3 className="font-bold text-slate-900 mb-2 uppercase text-[11px] tracking-wider">
                  Análise Técnica e Impacto
                </h3>
                <div className="text-slate-800 font-sans text-[11px] leading-relaxed p-3 bg-amber-50/50 border border-amber-100 rounded-md whitespace-pre-wrap">
                  {selectedRncReport.aiAnalysis || "O instrumento não atende aos requisitos metrológicos e normativos devido à anomalia reportada acima, impossibilitando sua calibração ou uso contínuo com exatidão."}
                </div>
              </div>

              <div className="pt-8">
                <div className="grid grid-cols-2 gap-8 pt-4">
                  <div className="text-center border-t border-slate-300 pt-2">
                    <div className="font-bold text-slate-800 mb-0.5">
                      {selectedRncReport.technicianName}
                    </div>
                    <div className="text-slate-500 text-[9px]">
                      Técnico Metrologista / Responsável
                    </div>
                    <div className="text-slate-400 text-[9px]">
                      COMANINS Metrologia
                    </div>
                  </div>
                  <div className="text-center border-t border-slate-300 pt-2">
                    <div className="font-bold text-slate-800 mb-0.5">
                      Ciente / Responsável
                    </div>
                    <div className="text-slate-500 text-[9px]">
                      Aprovação do Cliente
                    </div>
                    <div className="text-slate-400 text-[9px]">
                      {client.name}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RENDER EXTREMELY HIGH QUALITY CALIBRATION REPORT OVERLAY (MODAL) */}
      {selectedReport && selectedInstrument && (
        <div 
          onClick={() => {
            setSelectedReport(null);
            setSelectedInstrument(null);
            setFsTag("");
            setFsEquip("");
          }}
          className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 overflow-y-auto p-2 sm:p-6 md:p-8 flex justify-center items-start print:static print:block print:overflow-visible print:p-0 print:bg-white print:text-black print:backdrop-blur-none"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            id="client-certificate-printable-area"
            className="printable-area bg-white text-slate-900 rounded-2xl max-w-4xl w-full my-4 p-6 sm:p-10 space-y-6 shadow-2xl relative border border-slate-200 print:rounded-none print:shadow-none print:border-none print:p-0 print:my-0"
          >
            
            {/* Modal actions - HIDDEN in printing */}
            <div data-certificate-pdf-ignore="true"
              className="sticky -top-6 sm:-top-10 -mx-6 sm:-mx-10 -mt-6 sm:-mt-10 p-3 sm:p-4 px-6 bg-slate-900/90 text-white backdrop-blur-md flex items-center justify-between print:hidden z-30 mb-4 rounded-t-2xl">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold font-mono tracking-wider text-slate-200 uppercase">Certificado de Calibração Nº {selectedReport.certNumber || selectedInstrument.certificateNumber || 'OFICIAL'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handlePrint}
                  className="p-2 px-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all flex items-center text-xs font-bold gap-1.5 shadow-sm cursor-pointer"
                  title="Imprimir Certificado de Calibração"
                >
                  <Printer className="h-4 w-4" />
                  <span>Imprimir</span>
                </button>
                <button
                  onClick={() => {
                    setSelectedReport(null);
                    setSelectedInstrument(null);
            setFsTag("");
            setFsEquip("");
                  }}
                  className="p-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-all flex items-center text-xs font-bold gap-1 shadow-sm border border-slate-700 cursor-pointer"
                  title="Fechar Certificado"
                >
                  <X className="h-4 w-4" />
                  <span>Fechar</span>
                </button>
              </div>
            </div>

            {/* Certificate content */}
            {(() => {
              const inst = selectedInstrument;
              const certNumber = selectedReport?.certNumber || (inst?.certificateNumber ? inst.certificateNumber : `COMA-${inst?.id.substring(0,4).toUpperCase()}`);
              const certAuthKey = getReportAuthKey(selectedReport, inst?.id + certNumber);
              const points = selectedReport?.points || (inst as any)?.calibrationPoints || [];
              const clientInstrumentType =
                selectedReport?.instrumentType ||
                (inst ? detectInstrumentType(inst) : undefined);
              const isPsvCertificate = clientInstrumentType === 'psv';
              const isPcvCertificate = clientInstrumentType === 'pcv';
              const clientNormInfo = clientInstrumentType
                ? METROLOGICAL_NORMS_INFO[clientInstrumentType]
                : undefined;
              const calibrationReference =
                isPsvCertificate && selectedReport?.acceptanceCriterion
                  ? selectedReport.acceptanceCriterion
                  : selectedReport?.metrologicalNorm ||
                    clientNormInfo?.code ||
                    (isPsvCertificate
                      ? 'NR-13 / ISO 4126-1:2013+Amd 1:2016 / API RP 576 (5ª ed. + A1) / API Std 527 (5ª ed.) / ASME BPVC XIII:2025 (quando aplicável)'
                      : isPcvCertificate
                        ? 'IEC 60534-1:2023 / IEC 60534-4:2021 / IOGP S-739 (revisão contratual aplicável)'
                        : 'ABNT NBR 14105-1 / NBR 14105-2');
              const calibrationProcedure = resolveCalibrationProcedure({
                instrumentType: clientInstrumentType,
                instrument: inst,
                client,
                explicitProcedure:
                  selectedReport?.calibrationProcedure ||
                  (inst as any)?.calibrationProcedure,
              });
              const calibrationLocation = resolveEffectiveCalibrationLocation({
                report: selectedReport,
                instrument: inst,
              });
              
              let maxHysteresis = 0;
              let maxRepeatability = 0;
              let maxAbsError = 0;
              const isClientManovacuometro =
                clientInstrumentType === 'manovacuometro' ||
                inst?.typeSpec === 'manovacuometro' ||
                (inst?.description || '').toLowerCase().includes('manovacu');
              const certRangeMin =
                selectedReport?.calibrationRangeMin !== undefined &&
                selectedReport?.calibrationRangeMin !== null &&
                !isNaN(Number(selectedReport.calibrationRangeMin))
                  ? Number(selectedReport.calibrationRangeMin)
                  : Number(inst?.rangeMin) || 0;
              const certRangeMax =
                selectedReport?.calibrationRangeMax !== undefined &&
                selectedReport?.calibrationRangeMax !== null &&
                !isNaN(Number(selectedReport.calibrationRangeMax))
                  ? Number(selectedReport.calibrationRangeMax)
                  : Number(inst?.rangeMax) || 0;
              const certUnitNegative = resolveManovacuometroUnitNegative(
                selectedReport?.unitNegative ||
                  inst?.unitNegative ||
                  (inst as any)?.registrationSnapshot?.data?.unitNegative,
                inst?.unit,
                certRangeMin,
              );
              const certVacuumDivisor = isClientManovacuometro
                ? getManovacuometroVacuumDivisor(certUnitNegative, inst?.unit, certRangeMin)
                : 1;
              let span = getManovacuometroEffectiveSpan(
                certRangeMin,
                certRangeMax,
                certUnitNegative,
                inst?.unit,
                isClientManovacuometro,
              );
              const mpeVal = ((selectedReport as any)?.mpe !== undefined && (selectedReport as any)?.mpe !== null && (selectedReport as any)?.mpe !== '') 
                ? Number((selectedReport as any).mpe) 
                : (inst?.mpe !== undefined && inst?.mpe !== null && (inst?.mpe as any) !== '') 
                  ? Number(inst.mpe) 
                  : 0;

                             const rawSubdivVal = inst?.subdivision ?? selectedReport?.subdivision;
               const parsedSubdiv = Number(
                 String(rawSubdivVal ?? '').replace(',', '.')
               );
               const hasSubdivision =
                 rawSubdivVal !== undefined &&
                 rawSubdivVal !== null &&
                 String(rawSubdivVal).trim() !== '' &&
                 Number.isFinite(parsedSubdiv) &&
                 parsedSubdiv > 0;

               const formattedPoints = points.map((p: any) => {
                 const nominal = p.nominal !== undefined ? p.nominal : p.nominalValue;
                 const rawA1 = p.refAsc1 !== undefined ? p.refAsc1 : (p.instrumentAscending !== undefined ? p.instrumentAscending : p.instrumentValue);
                 const rawD1 = p.refDesc1 !== undefined ? p.refDesc1 : (p.instrumentDescending !== undefined ? p.instrumentDescending : (p.standardValue !== undefined ? p.standardValue : p.instrumentValue));
                 const rawA2 = p.refAsc2;
                 const rawD2 = p.refDesc2;
                 const rawA3 = p.refAsc3;
                 const rawD3 = p.refDesc3;

                 const a1 = (rawA1 !== '' && rawA1 !== undefined && rawA1 !== null) ? Number(rawA1) : null;
                 const d1 = (rawD1 !== '' && rawD1 !== undefined && rawD1 !== null) ? Number(rawD1) : null;
                 const a2 = (rawA2 !== '' && rawA2 !== undefined && rawA2 !== null) ? Number(rawA2) : null;
                 const d2 = (rawD2 !== '' && rawD2 !== undefined && rawD2 !== null) ? Number(rawD2) : null;
                 const a3 = (rawA3 !== '' && rawA3 !== undefined && rawA3 !== null) ? Number(rawA3) : null;
                 const d3 = (rawD3 !== '' && rawD3 !== undefined && rawD3 !== null) ? Number(rawD3) : null;

                 const validVals = [a1, d1, a2, d2, a3, d3].filter((v): v is number => v !== null && !isNaN(v));
                 const count = validVals.length;
                 const sum = validVals.reduce((acc, curr) => acc + curr, 0);
                 const avg = count > 0 ? sum / count : 0;
                 const absErr = count > 0 ? Math.abs(nominal - avg) : (p.error !== undefined ? Math.abs(p.error) : 0);
                 let normalizedAbsErr = absErr;
                 if (isClientManovacuometro && nominal < 0) {
                    normalizedAbsErr = certVacuumDivisor > 0 ? absErr / certVacuumDivisor : absErr;
                 }
                 if (count > 0 && normalizedAbsErr > maxAbsError) {
                    maxAbsError = normalizedAbsErr;
                 }
                 const err = count > 0 ? Number((nominal - avg).toFixed(2)) : (p.error !== undefined ? p.error : 0);
                 
                 // Histerese Metrológica (Diferença entre descida e subida no mesmo ciclo)
                 let localHyst = 0;
                 if (a1 !== null && d1 !== null) {
                    let hyst1 = Math.abs(d1 - a1);
                    let normalizedHyst1 = hyst1;
                    if (isClientManovacuometro && nominal < 0) {
                       normalizedHyst1 = certVacuumDivisor > 0 ? hyst1 / certVacuumDivisor : hyst1;
                    }
                    if (normalizedHyst1 > maxHysteresis) maxHysteresis = normalizedHyst1;
                    localHyst = Math.max(localHyst, hyst1);
                 } else if (p.hysteresis !== undefined) {
                    localHyst = p.hysteresis;
                    if (p.hysteresis > maxHysteresis) maxHysteresis = p.hysteresis;
                 }
                 if (a2 !== null && d2 !== null) {
                    let hyst2 = Math.abs(d2 - a2);
                    let normalizedHyst2 = hyst2;
                    if (isClientManovacuometro && nominal < 0) {
                       normalizedHyst2 = certVacuumDivisor > 0 ? hyst2 / certVacuumDivisor : hyst2;
                    }
                    if (normalizedHyst2 > maxHysteresis) maxHysteresis = normalizedHyst2;
                    localHyst = Math.max(localHyst, hyst2);
                 }
                 if (a3 !== null && d3 !== null) {
                    let hyst3 = Math.abs(d3 - a3);
                    let normalizedHyst3 = hyst3;
                    if (isClientManovacuometro && nominal < 0) {
                       normalizedHyst3 = certVacuumDivisor > 0 ? hyst3 / certVacuumDivisor : hyst3;
                    }
                    if (normalizedHyst3 > maxHysteresis) maxHysteresis = normalizedHyst3;
                    localHyst = Math.max(localHyst, hyst3);
                 }

                 // Repetitividade Metrológica (Amplitude máxima entre medições no mesmo sentido entre ciclos)
                 const ascVals = [a1, a2, a3].filter((v): v is number => v !== null && !isNaN(v));
                 if (ascVals.length >= 2) {
                    let repAsc = Math.max(...ascVals) - Math.min(...ascVals);
                    if (isClientManovacuometro && nominal < 0) {
                       repAsc = certVacuumDivisor > 0 ? repAsc / certVacuumDivisor : repAsc;
                    }
                    if (repAsc > maxRepeatability) maxRepeatability = repAsc;
                 }
                 const descVals = [d1, d2, d3].filter((v): v is number => v !== null && !isNaN(v));
                 if (descVals.length >= 2) {
                    let repDesc = Math.max(...descVals) - Math.min(...descVals);
                    if (isClientManovacuometro && nominal < 0) {
                       repDesc = certVacuumDivisor > 0 ? repDesc / certVacuumDivisor : repDesc;
                    }
                    if (repDesc > maxRepeatability) maxRepeatability = repDesc;
                 }

                 // Incerteza Expandida
                 let uA = 0;
                 if (count > 1) {
                   const variance = validVals.reduce((acc, val) => acc + Math.pow(val - avg, 2), 0) / (count - 1);
                   uA = Math.sqrt(variance) / Math.sqrt(count);
                 }

                 let normalizedUA = uA;
                 let normalizedLocalHyst = localHyst;
                 if (isClientManovacuometro && nominal < 0) {
                   normalizedUA = certVacuumDivisor > 0 ? uA / certVacuumDivisor : uA;
                   normalizedLocalHyst = certVacuumDivisor > 0 ? localHyst / certVacuumDivisor : localHyst;
                 }

                 // --- CÁLCULO DA INCERTEZA EXPANDIDA (ABNT NBR ISO/IEC 17025 & GUM / NIT-DICLA-021) ---
                  let expandedUncertainty = 0;
                  let pointKFactor = 2.0;
                  if (hasSubdivision && count > 0) {
                     const gumResult = calculateGumPointUncertainty({
                       uA: normalizedUA,
                       count,
                       subdivision: parsedSubdiv,
                       localHysteresis: normalizedLocalHyst,
                       span,
                       mpePercent: mpeVal,
                       standards: selectedReport?.referenceStandards || [],
                     });
                     expandedUncertainty = gumResult.expandedUncertainty;
                     pointKFactor = gumResult.kFactor;
                  }

                 return {
                   nominal,
                   avg,
                   err,
                   a1: a1 ?? 0,
                   d1: d1 ?? 0,
                   a2: a2 ?? 0,
                   d2: d2 ?? 0,
                   a3,
                   d3,
                   count,
                   expandedUncertainty,
                   pointKFactor,
                   refAsc1: p.refAsc1,
                   refDesc1: p.refDesc1,
                   refAsc2: p.refAsc2,
                   refDesc2: p.refDesc2,
                   refAsc3: p.refAsc3,
                   refDesc3: p.refDesc3,
                 };
              });

              const hasThirdCycle =
                (clientInstrumentType === 'manometro' || clientInstrumentType === 'manovacuometro') &&
                formattedPoints.some(
                  (fp: any) =>
                    (fp.refAsc3 !== undefined && fp.refAsc3 !== null && fp.refAsc3 !== '') ||
                    (fp.refDesc3 !== undefined && fp.refDesc3 !== null && fp.refDesc3 !== '')
                );
              
              const classPct = span > 0 ? (maxAbsError / span) * 100 : 0;
              const hysteresisPct = span > 0 ? (maxHysteresis / span) * 100 : 0;
              const repPct = span > 0 ? (maxRepeatability / span) * 100 : 0;
              let dominantClientPoint: any = null;
              for (const fp of formattedPoints) {
                if (!dominantClientPoint || (Number(fp.expandedUncertainty) || 0) > (Number(dominantClientPoint.expandedUncertainty) || 0)) {
                  dominantClientPoint = fp;
                }
              }
              const maxExpandedUncertainty = hasSubdivision && dominantClientPoint
                ? Number(dominantClientPoint.expandedUncertainty) || 0
                : 0;
              const coverageFactorK = hasSubdivision && dominantClientPoint
                ? Number(dominantClientPoint.pointKFactor) || Number(selectedReport?.coverageFactorK) || 2.0
                : Number(selectedReport?.coverageFactorK) || 2.0;
              const uncertaintyPct = hasSubdivision && span > 0 ? (maxExpandedUncertainty / span) * 100 : 0;

              const renderCertificateHeader = (pageLabel: "1/2" | "2/2") => (
                <div className="border-b border-slate-300 pb-2">
                  <div className="flex items-start justify-between gap-4">
                    {customLogo ? (
                      <img src={customLogo} alt="Logo" className="h-16 object-contain" />
                    ) : (
                      <ComaninsLogo size={180} />
                    )}
                    <div className="flex-1 text-center mt-2">
                      <h1 className="font-bold text-sm text-slate-900 leading-tight">
                        Laboratório de Calibração Rastreada de acordo com a ABNT NBR ISO/ IEC 17025
                      </h1>
                      <h2 className="font-bold text-lg text-slate-900 mt-1 uppercase">
                        CERTIFICADO DE CALIBRAÇÃO Nº {certNumber}
                      </h2>
                      <p className="text-[10px] font-bold mt-1 font-mono text-slate-800">
                        Chave de Autenticidade (QRCode): <span className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-300 font-extrabold text-blue-900 tracking-wider select-all">{certAuthKey}</span>
                      </p>
                    </div>
                    <div className="text-right flex flex-col items-end">
                      <div className="p-1 bg-white border border-slate-300 rounded shadow-xs inline-block">
                        <QRCodeSVG value={`https://www.comanins.com.br?chave=${certAuthKey}`} size={56} level="M" />
                      </div>
                      <p className="text-[8px] font-mono font-bold text-slate-700 mt-0.5">www.comanins.com.br</p>
                      <p className="text-[10px] text-slate-600 mt-0.5 font-semibold">Pág. {pageLabel}</p>
                    </div>
                  </div>
                  <div className="text-center mt-2 text-[8px] text-slate-500">
                    Rua A3, N° 09, Poloplast, Camaçari-BA - CEP: 42801-581 - Fone: (71) 3621-0311 - comercial@comanins.com.br
                  </div>
                </div>
              );

              return (
                <div className="space-y-6">
                  {/* Header Page 1 */}
                  {renderCertificateHeader("1/2")}

                  <div className="space-y-4 text-[11px] leading-relaxed">
                    <div>
                      <p className="font-bold text-sm uppercase mb-1">1. Cliente:</p>
                      <div className="pl-4">
                        <p><span className="font-bold">Nome:</span> {client?.name || 'Cliente Padrão'}</p>
                        <p><span className="font-bold">Endereço:</span> {client?.city || 'Endereço não informado'}</p>
                        <p><span className="font-bold">Contato:</span> {client?.phone || 'Não informado'} / {client?.email}</p>
                      </div>
                    </div>

                    <div>
                      <p className="font-bold text-sm uppercase mb-1">2. Instrumento Calibrado:</p>
                      <div className="pl-4 grid grid-cols-2 gap-1">
                        <p><span className="font-bold">Descrição:</span> {inst?.description}</p>
                        <p><span className="font-bold">TAG do Cliente:</span> {client.isFieldService ? fsTag : (inst?.tag || '—')}</p>
                        {client.isFieldService ? (
                          <p><span className="font-bold">Equipamento:</span> {fsEquip}</p>
                        ) : (
                          fsEquip && <p><span className="font-bold">Equipamento:</span> {fsEquip}</p>
                        )}
                        <p><span className="font-bold">Marca:</span> {inst?.brand || 'Não Consta'}</p>
                        <p><span className="font-bold">Modelo:</span> {inst?.model || 'Não Consta'}</p>
                        <p><span className="font-bold">Nº Série:</span> {inst?.serialNumber || 'NAO CONSTA'}</p>
                        <p><span className="font-bold">Tipo:</span> {resolveInstrumentTechnology(selectedReport, inst)}</p>
                        {(() => {
                          const protocolDisplay = formatCertificateCommunicationProtocol(selectedReport, inst);
                          return protocolDisplay ? (
                            <p><span className="font-bold">Protocolo de Comunicação:</span> {protocolDisplay}</p>
                          ) : null;
                        })()}
                        <p><span className="font-bold">Faixa Nominal:</span> {isClientManovacuometro ? certRangeMin : inst?.rangeMin} {isClientManovacuometro ? certUnitNegative : ''} a {isClientManovacuometro ? certRangeMax : inst?.rangeMax} {inst?.unit}</p>
                        {!isClientManovacuometro &&
                          ((selectedReport?.calibrationRangeMin !== undefined && selectedReport?.calibrationRangeMax !== undefined && (selectedReport.calibrationRangeMin !== inst?.rangeMin || selectedReport.calibrationRangeMax !== inst?.rangeMax)) ||
                          ((inst as any)?.calibrationRangeMin !== undefined && (inst as any)?.calibrationRangeMax !== undefined && ((inst as any).calibrationRangeMin !== inst?.rangeMin || (inst as any).calibrationRangeMax !== inst?.rangeMax))) && (
                          <p className="font-bold text-slate-900 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 inline-block">
                            <span className="font-bold text-amber-900">Faixa Calibrada:</span> {selectedReport?.calibrationRangeMin ?? (inst as any)?.calibrationRangeMin} a {selectedReport?.calibrationRangeMax ?? (inst as any)?.calibrationRangeMax} {inst?.unit}
                          </p>
                        )}
                        <p>
                          <span className="font-bold">Tolerância (MPE):</span>{' '}
                          {formatCertificateToleranceMpe({
                            report: selectedReport,
                            instrument: inst,
                            instrumentType: clientInstrumentType,
                          })}
                        </p>
                        {hasSubdivision && (
                          <p>
                            <span className="font-bold">Subdivisão:</span>{' '}
                            {rawSubdivVal} {inst?.unit}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <p className="font-bold text-sm uppercase mb-1">3. Identificação da Calibração:</p>
                      <div className="pl-4 grid grid-cols-3 gap-1">
                        <p><span className="font-bold">Data de recebimento:</span> {(() => {
                          const raw = inst?.dataEntrada || (inst as any)?.dateOfIntake || (inst as any)?.dataDaEntrada;
                          if (!raw) {
                            return isFieldCalibrationModality(calibrationLocation)
                              ? 'Não aplicável (Calibração em campo)'
                              : 'Não informada';
                          }
                          if (raw.includes('-')) {
                            const p = raw.split('-');
                            if (p.length === 3 && p[0].length === 4) return `${p[2]}/${p[1]}/${p[0]}`;
                          }
                          return raw;
                        })()}</p>
                        <p><span className="font-bold">Data de calibração:</span> {formatCertificateCalibrationDateDisplay({ report: selectedReport, instrument: inst })}</p>
                        <p><span className="font-bold">Data de emissão:</span> {formatCertificateIssuedDateDisplay({ report: selectedReport, instrument: inst }).dateText}</p>
                      </div>
                      <p className="pl-4 mt-1">
                        <span className="font-bold">Local de calibração:</span>{' '}
                        {formatCertificateCalibrationLocationDisplay({
                          report: selectedReport,
                          instrument: inst,
                          client,
                          racSnapshot: selectedReport?.fieldEnvironmentalSnapshot || null,
                        })}
                      </p>
                    </div>

                    {(() => {
                      const formattedEnv = formatCertificateEnvironmentalConditions({
                        report: selectedReport,
                        instrument: inst,
                      });
                      return (
                        <div>
                          <p className="font-bold text-sm uppercase mb-1">4. Condições Ambientais:</p>
                          <div className="pl-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="font-bold text-center">Temperatura Ambiente</p>
                                <p className="text-center">
                                  {formattedEnv.temperatureMain}
                                  {formattedEnv.temperatureSub ? ` ${formattedEnv.temperatureSub}` : ''}
                                </p>
                              </div>
                              <div>
                                <p className="font-bold text-center">Umidade Relativa do Ar</p>
                                <p className="text-center">
                                  {formattedEnv.humidityMain}
                                  {formattedEnv.humiditySub ? ` ${formattedEnv.humiditySub}` : ''}
                                </p>
                              </div>
                            </div>
                            {formattedEnv.environmentalNote && (
                              <p className="text-[9px] text-slate-600 text-center mt-1 italic">
                                {formattedEnv.environmentalNote}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })()}

                    <div>
                      <p className="font-bold text-sm uppercase mb-1">5. Resumo do Método de Calibração:</p>
                      {(() => {
                        const effectiveClientNorm =
                          clientInstrumentType === 'transmissor'
                            ? resolveTransmitterNormativeReferences({
                                pvUnit: inst?.unit,
                                category: inst?.category,
                                explicitNorm: calibrationReference,
                              }).defaultNorm
                            : calibrationReference;
                        const effectiveClientMethodDesc = buildDefaultCalibrationMethodDescription({
                          instrumentType: clientInstrumentType,
                          report: selectedReport,
                          instrument: inst,
                          procedure: calibrationProcedure,
                          normativeRef: effectiveClientNorm,
                          fallbackMethodology: clientNormInfo?.methodology,
                        });
                        const procRev =
                          selectedReport?.calibrationProcedureRevision ||
                          (inst as any)?.calibrationProcedureRevision;
                        return (
                          <div className="pl-4">
                            <p>
                              <span className="font-bold">Método de Calibração:</span> procedimento {calibrationProcedure}
                              {procRev ? ` (${procRev})` : ''}, com referência técnica {effectiveClientNorm}
                            </p>
                            <p>
                              <span className="font-bold">Descrição do Método:</span> {effectiveClientMethodDesc}
                            </p>
                          </div>
                        );
                      })()}
                    </div>

                    <div>
                      <p className="font-bold text-sm uppercase mb-1">6. Comentários:</p>
                      <p className="pl-4 text-justify">
                        {selectedReport?.observations || (inst as any)?.calibrationObs || 'A reprodução deste documento somente poderá ser feita integralmente. Os resultados apresentados referem-se exclusivamente ao equipamento em questão.'}
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-bold text-sm uppercase mb-1">7. Equipamentos Auxiliares e Padrões:</p>
                      <div className="pl-4 space-y-1 font-mono text-[10px]">
                        {selectedReport?.referenceStandards && selectedReport.referenceStandards.length > 0 ? (
                          selectedReport.referenceStandards.map((std: any, idx: number) => {
                            const slot = String.fromCharCode(65 + idx);
                            const fmtStd = formatStandardForCertificateSection7(std, {
                              instrumentType: clientInstrumentType,
                              report: selectedReport,
                              instrument: inst,
                              slotLabel: slot,
                            });
                            if (fmtStd.isStructuredMultifunctional) {
                              return (
                                <div key={std.id || idx} className="space-y-0.5">
                                  <p className="font-bold">
                                    Padrão {slot} — {fmtStd.tag}
                                  </p>
                                  <p>
                                    {fmtStd.equipmentTitle} | Número de série: {fmtStd.serialNumber}
                                  </p>
                                  {fmtStd.usedFunctionsList && fmtStd.usedFunctionsList.length > 0 && (
                                    <div>
                                      <p className="font-bold">Funções utilizadas:</p>
                                      <ul className="list-disc pl-4">
                                        {fmtStd.usedFunctionsList.map((fn, fIdx) => (
                                          <li key={fIdx}>{fn}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                  <p>
                                    Laboratório: {fmtStd.laboratory} | Validade interna: {fmtStd.internalValidity}
                                  </p>
                                </div>
                              );
                            }
                            return (
                              <p key={std.id || idx}>
                                <span className="font-bold">Padrão {slot}:</span>{' '}
                                {fmtStd.identificationTitle} — Cert.: {fmtStd.certificateLabel} — {fmtStd.labAndValidityLabel}
                                {fmtStd.usedChannelsSummary ? ` (${fmtStd.usedChannelsSummary})` : ''}
                              </p>
                            );
                          })
                        ) : (
                          <p className="text-slate-500 italic">Padrões de referência rastreados RBC/Inmetro utilizados conforme {calibrationProcedure}.</p>
                        )}
                      </div>
                    </div>

                    {/* PAGE 2: Official Header Pág. 2/2 + 8. Valores Encontrados + Metrological Summary + Signatures */}
                    <div
                      data-certificate-page-2="true"
                      className="pt-6 print:pt-0 space-y-5"
                      style={{ breakBefore: "page", pageBreakBefore: "always" }}
                    >
                      {renderCertificateHeader("2/2")}

                      <div className="pt-2">
                        <p className="font-bold text-sm uppercase mb-2">8. Valores Encontrados:</p>
                        {isPsvCertificate ? (
                          <div className="space-y-3 text-[10px]">
                            <div className="grid grid-cols-2 gap-x-6 gap-y-1 border border-slate-300 p-2">
                              <p><span className="font-bold">Set Pressure:</span> {selectedReport?.setPoint ?? '—'} {inst?.unit}</p>
                              <p><span className="font-bold">Tolerância de abertura:</span> ±{selectedReport?.mpe ?? inst?.mpe ?? '—'} {inst?.unit}</p>
                              <p><span className="font-bold">Serviço:</span> {selectedReport?.valveService || '—'}</p>
                              <p><span className="font-bold">Meio de ensaio:</span> {selectedReport?.valveTestMedium || '—'}</p>
                              <p><span className="font-bold">Tipo de sede:</span> {selectedReport?.valveSeatType || '—'}</p>
                              <p><span className="font-bold">Critério:</span> {selectedReport?.acceptanceCriterion || 'Código/fabricante aplicável'}</p>
                            </div>
                            <table className="w-full text-center border-collapse text-[10px]">
                              <thead><tr className="bg-slate-100 font-bold">
                                <th className="p-1 border border-slate-300">Ensaio</th>
                                <th className="p-1 border border-slate-300">Abertura</th>
                                <th className="p-1 border border-slate-300">Reassentamento</th>
                                <th className="p-1 border border-slate-300">Erro</th>
                                <th className="p-1 border border-slate-300">Blowdown</th>
                                <th className="p-1 border border-slate-300">Resultado</th>
                              </tr></thead>
                              <tbody>
                                {(selectedReport?.safetyValvePoints || []).map((point: any, idx: number) => (
                                  <tr key={idx}>
                                    <td className="p-1 border border-slate-300">{point.repeat || idx + 1}</td>
                                    <td className="p-1 border border-slate-300">{point.openingPressure} {inst?.unit}</td>
                                    <td className="p-1 border border-slate-300">{point.reseatingPressure} {inst?.unit}</td>
                                    <td className="p-1 border border-slate-300">{point.setError !== undefined ? `${Number(point.setError) > 0 ? '+' : ''}${point.setError}` : '—'} {inst?.unit}</td>
                                    <td className="p-1 border border-slate-300">{point.blowdownPercent !== undefined ? `${point.blowdownPercent}%` : '—'}</td>
                                    <td className="p-1 border border-slate-300 font-bold">{point.pass === false ? 'NÃO CONFORME' : 'CONFORME'}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                            <div className="border border-slate-300 p-2 grid grid-cols-2 gap-x-6 gap-y-1">
                              <p><span className="font-bold">Estanqueidade da sede:</span> {selectedReport?.seatLeakageResult || '—'}</p>
                              <p><span className="font-bold">Pressão de teste:</span> {selectedReport?.seatLeakageTestPressure ?? '—'} {inst?.unit}</p>
                              <p><span className="font-bold">Vazamento medido:</span> {selectedReport?.seatLeakageMeasured ?? '—'} {selectedReport?.seatLeakageUnit || ''}</p>
                              <p><span className="font-bold">Limite:</span> {selectedReport?.seatLeakageLimit ?? '—'} {selectedReport?.seatLeakageUnit || ''}</p>
                              <p><span className="font-bold">Blowdown máximo registrado:</span> {selectedReport?.measuredMaxBlowdownPercent !== undefined ? `${selectedReport.measuredMaxBlowdownPercent}%` : '—'}</p>
                              <p><span className="font-bold">Limite de blowdown:</span> {selectedReport?.maxBlowdownPercent !== undefined ? `${selectedReport.maxBlowdownPercent}%` : 'Não definido'}</p>
                              <p><span className="font-bold">Resultado geral:</span> {selectedReport?.approved ? 'APROVADO' : 'NÃO APROVADO'}</p>
                            </div>
                          </div>
                        ) : isPcvCertificate ? (
                          <div className="space-y-3 text-[10px]">
                            <div className="grid grid-cols-2 gap-x-6 gap-y-1 border border-slate-300 p-2">
                              <p><span className="font-bold">Set Point:</span> {selectedReport?.setPoint ?? '—'} {inst?.unit}</p>
                              <p><span className="font-bold">Tolerância:</span> ±{selectedReport?.mpe ?? inst?.mpe ?? '—'} {inst?.unit}</p>
                              <p><span className="font-bold">Função:</span> {selectedReport?.regulatorMode || '—'}</p>
                              <p><span className="font-bold">Atuação:</span> {selectedReport?.regulatorActuation || '—'}</p>
                              <p><span className="font-bold">Meio de ensaio:</span> {selectedReport?.valveTestMedium || '—'}</p>
                              <p><span className="font-bold">Estanqueidade:</span> {selectedReport?.seatLeakageResult || 'Não avaliado'}</p>
                            </div>
                            <table className="w-full text-center border-collapse text-[10px]">
                              <thead><tr className="bg-slate-100 font-bold">
                                <th className="p-1 border border-slate-300">Ensaio</th>
                                <th className="p-1 border border-slate-300">Aprox. por Baixo</th>
                                <th className="p-1 border border-slate-300">Aprox. por Cima</th>
                                <th className="p-1 border border-slate-300">Média</th>
                                <th className="p-1 border border-slate-300">Erro</th>
                                <th className="p-1 border border-slate-300">Histerese</th>
                                <th className="p-1 border border-slate-300">Resultado</th>
                              </tr></thead>
                              <tbody>
                                {(selectedReport?.pressureRegulatorPoints || []).map((point: any, idx: number) => (
                                  <tr key={idx}>
                                    <td className="p-1 border border-slate-300">{point.repeat || idx + 1}</td>
                                    <td className="p-1 border border-slate-300">{point.measuredFromBelow} {inst?.unit}</td>
                                    <td className="p-1 border border-slate-300">{point.measuredFromAbove} {inst?.unit}</td>
                                    <td className="p-1 border border-slate-300">{point.average ?? '—'} {inst?.unit}</td>
                                    <td className="p-1 border border-slate-300">{point.error !== undefined ? `${Number(point.error) > 0 ? '+' : ''}${point.error}` : '—'} {inst?.unit}</td>
                                    <td className="p-1 border border-slate-300">{point.hysteresis ?? '—'} {inst?.unit}</td>
                                    <td className="p-1 border border-slate-300 font-bold">{point.pass === false ? 'NÃO CONFORME' : 'CONFORME'}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                            <div className="border border-slate-300 p-2 grid grid-cols-2 gap-x-6 gap-y-1">
                              <p><span className="font-bold">Estanqueidade da sede:</span> {selectedReport?.seatLeakageResult || 'Não avaliado'}</p>
                              <p><span className="font-bold">Pressão do ensaio de estanqueidade:</span> {selectedReport?.seatLeakageTestPressure ?? '—'} {inst?.unit}</p>
                              <p><span className="font-bold">Vazamento medido:</span> {selectedReport?.seatLeakageMeasured ?? '—'} {selectedReport?.seatLeakageUnit || ''}</p>
                              <p><span className="font-bold">Limite de vazamento:</span> {selectedReport?.seatLeakageLimit ?? '—'} {selectedReport?.seatLeakageUnit || ''}</p>
                              <p><span className="font-bold">Ensaio de vazão/droop:</span> {selectedReport?.flowPerformanceTested ? 'Executado' : 'Não executado'}</p>
                              <p><span className="font-bold">Droop:</span> {selectedReport?.flowPerformanceTested ? `${selectedReport?.droopPercent ?? '—'}% (limite ${selectedReport?.droopLimitPercent ?? '—'}%)` : 'Não avaliado'}</p>
                              <p><span className="font-bold">Resultado do droop:</span> {selectedReport?.flowPerformanceTested ? (selectedReport?.droopPass === false ? 'NÃO CONFORME' : 'CONFORME') : 'Não aplicável ao ensaio estático'}</p>
                              <p><span className="font-bold">Resultado geral:</span> {selectedReport?.approved ? 'APROVADO' : 'NÃO APROVADO'}</p>
                            </div>
                          </div>
                        ) : clientInstrumentType === 'transmissor' ? (
                          (() => {
                            const sigStr = String(selectedReport?.outputSignal || inst?.outputSignal || '4 a 20 mA DC (HART)');
                            const sigUnit = sigStr.includes('0 a 10') || sigStr.includes('1 a 5') ? 'V' : 'mA';
                            const sigSpan = sigStr.includes('0 a 10') ? 10 : sigStr.includes('1 a 5') ? 4 : 16;
                            const sigLabel = sigStr.includes('0 a 10')
                              ? 'LRV = 0,000 V | URV = 10,000 V | Span = 10,000 V'
                              : sigStr.includes('1 a 5')
                                ? 'LRV = 1,000 V | URV = 5,000 V | Span = 4,000 V'
                                : 'LRV = 4,000 mA | URV = 20,000 mA | Span = 16,000 mA';
                            const rawTxPoints = Array.isArray(selectedReport?.transmitterPoints) ? selectedReport.transmitterPoints : [];
                            const hasPersistedTx = hasPersistedTransmitterCurveEvaluation(selectedReport);
                            const minPvCert =
                              selectedReport?.calibrationRangeMin !== undefined && !isNaN(Number(selectedReport.calibrationRangeMin))
                                ? Number(selectedReport.calibrationRangeMin)
                                : Number(inst?.rangeMin ?? 0);
                            const maxPvCert =
                              selectedReport?.calibrationRangeMax !== undefined && !isNaN(Number(selectedReport.calibrationRangeMax))
                                ? Number(selectedReport.calibrationRangeMax)
                                : Number(inst?.rangeMax ?? 10);
                            const isFieldClientTx = isFieldCalibrationModality(calibrationLocation);
                            const certTxEval = hasPersistedTx
                              ? null
                              : evaluateTransmitterCalibrationCurve({
                                  points: rawTxPoints,
                                  outputSignal: sigStr,
                                  mpePercent: Number(selectedReport?.mpe ?? inst?.mpe ?? 0.5),
                                  subdivision: selectedReport?.subdivision ?? inst?.subdivision,
                                  configuredCycleCount: resolveExecutedTransmitterCycleCount(selectedReport),
                                  enforceConfiguredCycles: false,
                                  pvUnit: String(inst?.unit || 'bar'),
                                  pvMin: minPvCert,
                                  pvMax: maxPvCert,
                                  standards: Array.isArray(selectedReport?.referenceStandards) ? selectedReport.referenceStandards : [],
                                  selectedPressureProfileId: selectedReport?.selectedPressureProfileId,
                                  selectedElectricalProfileId: selectedReport?.selectedElectricalProfileId,
                                  fieldEnvironmentalContext: {
                                    isFieldCalibration: isFieldClientTx,
                                    snapshot: selectedReport?.fieldEnvironmentalSnapshot || null,
                                    reportTemperatureC: selectedReport?.temperature,
                                    reportHumidityPct: selectedReport?.humidity,
                                  },
                                });
                            const txPoints = hasPersistedTx ? rawTxPoints : (certTxEval?.points || rawTxPoints);
                            const executedCycles = resolveExecutedTransmitterCycleCount(
                              selectedReport,
                              certTxEval?.executedCycleCount,
                            );
                            const maxHyst =
                              hasPersistedTx && selectedReport?.maxHysteresis !== undefined
                                ? Number(selectedReport.maxHysteresis)
                                : certTxEval?.maxHysteresis ?? Number(selectedReport?.maxHysteresis || 0);
                            const maxHystPct =
                              hasPersistedTx && selectedReport?.maxHysteresisPercent !== undefined
                                ? Number(selectedReport.maxHysteresisPercent)
                                : certTxEval?.maxHysteresisPercent ?? Number(selectedReport?.maxHysteresisPercent || 0);
                            const maxRep =
                              hasPersistedTx && selectedReport?.maxRepeatability !== undefined
                                ? Number(selectedReport.maxRepeatability)
                                : certTxEval?.maxRepeatability ?? Number(selectedReport?.maxRepeatability || 0);
                            const maxRepPct =
                              hasPersistedTx && selectedReport?.maxRepeatabilityPercent !== undefined
                                ? Number(selectedReport.maxRepeatabilityPercent)
                                : certTxEval?.maxRepeatabilityPercent ?? Number(selectedReport?.maxRepeatabilityPercent || 0);
                            const maxK =
                              hasPersistedTx &&
                              selectedReport?.coverageFactorK !== undefined &&
                              Number(selectedReport.coverageFactorK) > 0
                                ? Number(selectedReport.coverageFactorK)
                                : certTxEval?.dominantCoverageFactorK ?? Number(selectedReport?.coverageFactorK || 2.0);
                            const confProb = selectedReport?.coverageProbabilityPercent
                              ? `${String(selectedReport.coverageProbabilityPercent).replace('.', ',')}%`
                              : '95,45%';
                            const mpeVal = Number(selectedReport?.mpe ?? inst?.mpe ?? 0.5);
                            const mpeAbsMa = formatNumberPtBr((mpeVal / 100) * sigSpan, 3);
                            const mfrClass =
                              selectedReport?.manufacturerAccuracyClass ||
                              (inst as any)?.manufacturerAccuracyClass;
                            const stdPvUnit = standardizeMetrologicalUnitDisplay(inst?.unit) || inst?.unit || '';
                            const resolvedNominalPvs = txPoints.map((tp: any) =>
                              resolveTransmitterNominalPv(tp, minPvCert, maxPvCert),
                            );
                            const pvDecimals = getTransmitterNominalPvDecimalPlaces(
                              resolvedNominalPvs,
                              selectedReport?.subdivision ?? inst?.subdivision,
                            );
                            return (
                              <div className="space-y-2.5 text-[10px]">
                                <div className="grid grid-cols-2 gap-x-6 gap-y-1 border border-slate-300 p-2">
                                  <p><span className="font-bold">Sinal de Saída:</span> {sigStr}</p>
                                  <p><span className="font-bold">Limites e Span Elétrico:</span> {sigLabel}</p>
                                  <p>
                                    <span className="font-bold">Critério de aceitação adotado:</span>{' '}
                                    ±{String(mpeVal).replace('.', ',')}% do span
                                    {mfrClass ? ` (Classe fabricante: ${mfrClass})` : ''}
                                  </p>
                                  <p>
                                    <span className="font-bold">Erro Máximo Admissível (EMA):</span>{' '}
                                    ±{String(mpeVal).replace('.', ',')}% do span (±{mpeAbsMa} {sigUnit})
                                  </p>
                                </div>
                                <table className="w-full text-center border-collapse text-[9.5px]">
                                  <thead>
                                    <tr className="bg-slate-100 font-bold border border-slate-300">
                                      <th className="p-1 border border-slate-300">% Faixa</th>
                                      <th className="p-1 border border-slate-300">Variável de Processo ({stdPvUnit})</th>
                                      <th className="p-1 border border-slate-300">Saída Esperada ({sigUnit})</th>
                                      <th className="p-1 border border-slate-300">Média Ascendente ({sigUnit})</th>
                                      <th className="p-1 border border-slate-300">Média Descendente ({sigUnit})</th>
                                      <th className="p-1 border border-slate-300">Média Geral ({sigUnit})</th>
                                      <th className="p-1 border border-slate-300">Erro ({sigUnit})</th>
                                      <th className="p-1 border border-slate-300">Erro (% Span)</th>
                                      <th className="p-1 border border-slate-300">Incerteza Expandida U ({sigUnit})</th>
                                      <th className="p-1 border border-slate-300">Resultado</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {txPoints.map((tp: any, idx: number) => {
                                      const nomPv = resolvedNominalPvs[idx];
                                      const expMa = Number(tp.expectedMa ?? 0);
                                      const meanAsc =
                                        tp.meanAscending !== undefined
                                          ? Number(tp.meanAscending)
                                          : tp.measuredMaAsc !== '' && tp.measuredMaAsc !== undefined
                                            ? Number(tp.measuredMaAsc)
                                            : NaN;
                                      const meanDesc =
                                        tp.meanDescending !== undefined
                                          ? Number(tp.meanDescending)
                                          : tp.measuredMaDesc !== '' && tp.measuredMaDesc !== undefined
                                            ? Number(tp.measuredMaDesc)
                                            : NaN;
                                      const hasA = Number.isFinite(meanAsc);
                                      const hasD = Number.isFinite(meanDesc);
                                      const meanGeneral =
                                        tp.meanReading !== undefined && Number.isFinite(Number(tp.meanReading))
                                          ? Number(tp.meanReading)
                                          : hasA && hasD
                                            ? roundHalfUp((meanAsc + meanDesc) / 2, 4)
                                            : hasA
                                              ? meanAsc
                                              : hasD
                                                ? meanDesc
                                                : NaN;
                                      const hasM = Number.isFinite(meanGeneral);
                                      const err =
                                        tp.errMa !== undefined && Number.isFinite(Number(tp.errMa))
                                          ? Number(tp.errMa)
                                          : hasM
                                            ? roundHalfUp(meanGeneral - expMa, 4)
                                            : 0;
                                      const errPct =
                                        tp.errPercentSpan !== undefined && Number.isFinite(Number(tp.errPercentSpan))
                                          ? Number(tp.errPercentSpan)
                                          : hasM
                                            ? roundHalfUp((err / sigSpan) * 100, 2)
                                            : 0;
                                      const expU = tp.expandedUncertainty !== undefined ? Number(tp.expandedUncertainty) : 0;
                                      const rawPointK = tp.coverageFactor ?? tp.coverageFactorK;
                                      const pointK =
                                        rawPointK !== undefined &&
                                        Number.isFinite(Number(rawPointK)) &&
                                        Number(rawPointK) > 0
                                          ? Number(rawPointK)
                                          : Number(maxK || 2.0);
                                      const pass = tp.pass !== undefined ? tp.pass : Math.abs(errPct) <= mpeVal;
                                      return (
                                        <tr key={idx}>
                                          <td className="p-1 border border-slate-300 font-bold">{tp.percent}%</td>
                                          <td className="p-1 border border-slate-300 font-bold">{formatNumberPtBr(nomPv, pvDecimals)} {stdPvUnit}</td>
                                          <td className="p-1 border border-slate-300">{formatNumberPtBr(expMa, 3)}</td>
                                          <td className="p-1 border border-slate-300">{hasA ? formatNumberPtBr(meanAsc, 3) : '—'}</td>
                                          <td className="p-1 border border-slate-300">{hasD ? formatNumberPtBr(meanDesc, 3) : '—'}</td>
                                          <td className="p-1 border border-slate-300 font-bold">{hasM ? formatNumberPtBr(meanGeneral, 3) : '—'}</td>
                                          <td className="p-1 border border-slate-300">{hasM ? formatNumberPtBr(err, 3, { signed: true }) : '—'}</td>
                                          <td className="p-1 border border-slate-300 font-bold">{hasM ? `${formatNumberPtBr(errPct, 2, { signed: true })}%` : '—'}</td>
                                          <td className="p-1 border border-slate-300 font-bold">
                                            {hasM && expU > 0 ? `±${formatNumberPtBr(expU, 3)} (k=${formatNumberPtBr(pointK, 2)})` : '—'}
                                          </td>
                                          <td className="p-1 border border-slate-300 font-bold">{pass === false ? 'NÃO CONFORME' : 'CONFORME'}</td>
                                        </tr>
                                      );
                                    })}
                                  </tbody>
                                </table>
                                <div className="border border-slate-300 p-2 bg-slate-50/60 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-1 text-[9.5px]">
                                  <p><span className="font-bold">Quantidade de ciclos executados:</span> {executedCycles} {executedCycles === 1 ? 'ciclo completo (Ascendente e Descendente)' : 'ciclos completos (Ascendente e Descendente)'}</p>
                                  <p><span className="font-bold">Histerese máxima:</span> {formatNumberPtBr(maxHyst, 3)} {sigUnit} ({formatNumberPtBr(maxHystPct, 2)}% Span)</p>
                                  <p><span className="font-bold">Repetibilidade máxima:</span> {executedCycles >= 2 ? `${formatNumberPtBr(maxRep, 3)} ${sigUnit} (${formatNumberPtBr(maxRepPct, 2)}% Span)` : '0,000 mA (1 ciclo)'}</p>
                                  <p><span className="font-bold">Fator de abrangência:</span> k = {formatNumberPtBr(maxK, 2)} ({confProb})</p>
                                </div>
                              </div>
                            );
                          })()
                        ) : (clientInstrumentType === 'pressostato' || clientInstrumentType === 'termostato') ? (
                          <div className="space-y-3 text-[10px]">
                            <div className="grid grid-cols-2 gap-x-6 gap-y-1 border border-slate-300 p-2">
                              <p><span className="font-bold">Set Point Nominal:</span> {selectedReport?.setPoint ?? inst?.setPoint ?? '—'} {inst?.unit}</p>
                              <p><span className="font-bold">Tolerância de Disparo (EMA):</span> ±{selectedReport?.mpe ?? inst?.mpe ?? '—'} {inst?.unit}</p>
                              <p><span className="font-bold">Tipo de Contato:</span> {selectedReport?.contactType || inst?.contactType || 'SPDT'}</p>
                              <p><span className="font-bold">Classe / Norma:</span> {selectedReport?.accuracyClass || inst?.accuracyClass || 'ABNT NBR IEC 60947-5-1'}</p>
                            </div>
                            <table className="w-full text-center border-collapse text-[10px]">
                              <thead>
                                <tr className="bg-slate-100 font-bold border border-slate-300">
                                  <th className="p-1 border border-slate-300">Ensaio Nº</th>
                                  <th className="p-1 border border-slate-300">Set Point ({inst?.unit})</th>
                                  <th className="p-1 border border-slate-300">Disparo / Atuação ({inst?.unit})</th>
                                  <th className="p-1 border border-slate-300">Desarme / Retorno ({inst?.unit})</th>
                                  <th className="p-1 border border-slate-300">Banda Morta / Diferencial ({inst?.unit})</th>
                                  <th className="p-1 border border-slate-300">Erro de Disparo ({inst?.unit})</th>
                                  <th className="p-1 border border-slate-300">Resultado</th>
                                </tr>
                              </thead>
                              <tbody>
                                {(selectedReport?.switchPoints || []).map((sp: any, idx: number) => {
                                  const spNom = Number(selectedReport?.setPoint ?? inst?.setPoint ?? 0);
                                  const trip = Number(sp.pSetAsc);
                                  const reset = Number(sp.pResetDesc);
                                  const deadband = sp.deadband !== undefined ? Number(sp.deadband) : Math.abs(Number((trip - reset).toFixed(2)));
                                  const tripErr = sp.tripError !== undefined ? Number(sp.tripError) : Number((trip - spNom).toFixed(2));
                                  const pass = sp.pass !== undefined ? sp.pass : Math.abs(tripErr) <= Number(selectedReport?.mpe ?? inst?.mpe ?? 1.0);
                                  return (
                                    <tr key={idx}>
                                      <td className="p-1 border border-slate-300 font-bold">{sp.repeat || idx + 1}º Ciclo</td>
                                      <td className="p-1 border border-slate-300">{spNom} {inst?.unit}</td>
                                      <td className="p-1 border border-slate-300 font-bold">{sp.pSetAsc} {inst?.unit}</td>
                                      <td className="p-1 border border-slate-300">{sp.pResetDesc} {inst?.unit}</td>
                                      <td className="p-1 border border-slate-300">{deadband.toFixed(2)} {inst?.unit}</td>
                                      <td className="p-1 border border-slate-300 font-bold">{tripErr > 0 ? `+${tripErr.toFixed(2)}` : tripErr.toFixed(2)} {inst?.unit}</td>
                                      <td className="p-1 border border-slate-300 font-bold">{pass === false ? 'NÃO CONFORME' : 'CONFORME'}</td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        ) : (
                          <>
                            <table className="w-full text-center border-collapse text-[10px]">
                              <thead>
                                <tr className="bg-slate-100 font-bold border border-slate-300">
                                  <th className="p-1 border border-slate-300" rowSpan={2}>VI<br/>(Nominal)</th>
                                  <th className="p-1 border border-slate-300" colSpan={2}>VRef Primeiro Ciclo</th>
                                  <th className="p-1 border border-slate-300" colSpan={2}>VRef Segundo Ciclo</th>
                                  {hasThirdCycle && (
                                    <th className="p-1 border border-slate-300" colSpan={2}>VRef Terceiro Ciclo</th>
                                  )}
                                  <th className="p-1 border border-slate-300" rowSpan={2}>VRef Média<br/>de Leituras</th>
                                  <th className="p-1 border border-slate-300" rowSpan={2}>Erro</th>
                                  <th className="p-1 border border-slate-300" rowSpan={2}>Unidade<br/>de Medida</th>
                                </tr>
                                <tr className="bg-slate-100 font-bold border border-slate-300">
                                  <th className="p-1 border border-slate-300">Crescente</th>
                                  <th className="p-1 border border-slate-300">Decrescente</th>
                                  <th className="p-1 border border-slate-300">Crescente</th>
                                  <th className="p-1 border border-slate-300">Decrescente</th>
                                  {hasThirdCycle && (
                                    <>
                                      <th className="p-1 border border-slate-300">Crescente</th>
                                      <th className="p-1 border border-slate-300">Decrescente</th>
                                    </>
                                  )}
                                </tr>
                              </thead>
                              <tbody>
                                {formattedPoints.map((point: any, idx: number) => (
                                  <tr key={idx}>
                                    <td className="p-1 border border-slate-300 font-bold">{point.nominal}</td>
                                    <td className="p-1 border border-slate-300">{point.refAsc1 !== undefined && point.refAsc1 !== '' ? point.refAsc1 : (point.a1 !== 0 ? point.a1 : '-')}</td>
                                    <td className="p-1 border border-slate-300">{point.refDesc1 !== undefined && point.refDesc1 !== '' ? point.refDesc1 : (point.d1 !== 0 ? point.d1 : '-')}</td>
                                    <td className="p-1 border border-slate-300">{point.refAsc2 !== undefined && point.refAsc2 !== '' ? point.refAsc2 : (point.a2 !== 0 ? point.a2 : '-')}</td>
                                    <td className="p-1 border border-slate-300">{point.refDesc2 !== undefined && point.refDesc2 !== '' ? point.refDesc2 : (point.d2 !== 0 ? point.d2 : '-')}</td>
                                    {hasThirdCycle && (
                                      <>
                                        <td className="p-1 border border-slate-300">{point.refAsc3 !== undefined && point.refAsc3 !== '' ? point.refAsc3 : '-'}</td>
                                        <td className="p-1 border border-slate-300">{point.refDesc3 !== undefined && point.refDesc3 !== '' ? point.refDesc3 : '-'}</td>
                                      </>
                                    )}
                                    <td className="p-1 border border-slate-300">{point.count > 0 ? point.avg.toFixed(2) : '-'}</td>
                                    <td className="p-1 border border-slate-300">{point.count > 0 ? (point.err > 0 ? `+${point.err}` : point.err) : '-'}</td>
                                    <td className="p-1 border border-slate-300">
                                      {isClientManovacuometro && point.nominal < 0
                                        ? certUnitNegative
                                        : inst?.unit}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>

                            <div className="mt-4 font-bold text-[10px] space-y-0.5">
                              <p>Erro (% sobre fim da escala): {classPct.toFixed(2)}</p>
                              <p>Repetitividade (%): {repPct.toFixed(3)}</p>
                              <p>Histerese (%): {hysteresisPct.toFixed(2)}</p>
                              {hasSubdivision && (
                                <p>Incerteza de Medição (U): ± {maxExpandedUncertainty.toFixed(2)} {inst?.unit} ({uncertaintyPct.toFixed(2)} %) (k = {coverageFactorK.toFixed(2).replace('.', ',')}; 95,45%)</p>
                              )}
                            </div>
                          </>
                        )}
                      </div>

                      <div className="mt-12 grid grid-cols-2 gap-8 px-12">
                        <div className="flex flex-col items-center justify-end text-center pt-2">
                          {selectedReport?.signaturePath ? (
                            <img src={selectedReport.signaturePath} alt="Assinatura do Técnico" className="h-16 object-contain mb-2 mix-blend-multiply" />
                          ) : (
                            <div className="h-16 w-full flex items-center justify-center text-xs text-slate-400 italic mb-2">Assinatura Pendente</div>
                          )}
                          <div className="w-full border-t border-slate-400 pt-2">
                            <p className="font-bold">{selectedReport?.technicianName || 'Técnico Executante'}</p>
                            <p className="text-xs text-slate-600">Executante</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-center justify-end text-center pt-2">
                          <img src="/assinatura_rt.png" alt="Assinatura do Responsável Técnico" className="h-16 object-contain mb-2 mix-blend-multiply" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                          <div className="w-full border-t border-slate-400 pt-2">
                            <p className="font-bold">Fabio Henrique de Sena Teixeira</p>
                            <p className="text-xs text-slate-600">Responsável Técnico</p>
                            <p className="text-xs text-slate-600">CFT-80333478568/BA</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-center text-[8px] text-slate-400 mt-6">
                        Este documento foi produzido e assinado eletronicamente no Portal COMANINS.
                      </div>
                    </div>

                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      <PrivacyPolicyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
    </div>
  );
}
