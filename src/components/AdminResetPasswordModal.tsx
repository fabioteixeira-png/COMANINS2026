import React, { useState } from 'react';
import {
  KeyRound,
  X,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle,
  Copy,
  Check,
  Download,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { authJsonFetch } from '../utils/authApi';
import { downloadInternalAccessCredentialsPdf } from '../utils/internalAccessPdf';

export interface ResetPasswordTargetUser {
  id?: string;
  name?: string;
  username?: string;
  role?: string;
  status?: string;
}

interface AdminResetPasswordModalProps {
  targetUser: ResetPasswordTargetUser | null;
  onClose: () => void;
  onSuccess?: (result: { username: string; collaboratorName: string }) => void;
}

interface ResetResult {
  username: string;
  collaboratorName: string;
  temporaryPassword: string;
  pdfFileName?: string;
  pdfError?: string;
}

export default function AdminResetPasswordModal({
  targetUser,
  onClose,
  onSuccess,
}: AdminResetPasswordModalProps) {
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<ResetResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  if (!targetUser) return null;

  const handleClose = () => {
    if (submitting) return;
    setAdminPassword('');
    setError('');
    setResult(null);
    setCopied(false);
    onClose();
  };

  const handleConfirmReset = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!targetUser.id || submitting) return;

    if (!adminPassword.trim()) {
      setError('Informe sua senha de administrador para autorizar o reset.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const response = await authJsonFetch(
        `/api/internal/portal-users/${encodeURIComponent(targetUser.id)}/reset-password`,
        {
          method: 'POST',
          body: JSON.stringify({ adminPassword }),
        },
      );
      const data = await response.json().catch(() => ({}));
      setAdminPassword('');

      if (!response.ok || !data?.temporaryPassword) {
        setError(data?.message || 'Não foi possível resetar a senha do colaborador.');
        return;
      }

      const nextResult: ResetResult = {
        username: String(data.username || targetUser.username || '').trim().toLowerCase(),
        collaboratorName: String(data.collaboratorName || targetUser.name || 'Colaborador'),
        temporaryPassword: String(data.temporaryPassword),
      };

      try {
        const pdfFileName = await downloadInternalAccessCredentialsPdf({
          collaboratorName: nextResult.collaboratorName,
          username: nextResult.username,
          temporaryPassword: nextResult.temporaryPassword,
          siteUrl: window.location.origin,
        });
        nextResult.pdfFileName = pdfFileName;
      } catch (pdfErr) {
        console.error('Error generating reset access PDF:', pdfErr);
        nextResult.pdfError =
          'A nova senha foi gravada, mas o navegador bloqueou o download automático do PDF. Use os botões abaixo para copiar ou baixar novamente.';
      }

      setResult(nextResult);
      onSuccess?.({
        username: nextResult.username,
        collaboratorName: nextResult.collaboratorName,
      });
    } catch (err: any) {
      setAdminPassword('');
      setError(err?.message || 'Erro de comunicação ao tentar resetar a senha.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyCredentials = async () => {
    if (!result) return;
    const text = [
      `Portal Interno COMANINS`,
      `Colaborador: ${result.collaboratorName}`,
      `Usuário: ${result.username}`,
      `Senha temporária: ${result.temporaryPassword}`,
      `Acesso: ${window.location.origin}`,
      `Observação: no próximo login será solicitada a criação obrigatória de uma nova senha pessoal.`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Clipboard copy failed:', err);
      setError('Não foi possível copiar automaticamente. Selecione e copie a senha exibida acima.');
    }
  };

  const handleDownloadPdfAgain = async () => {
    if (!result || downloadingPdf) return;
    setDownloadingPdf(true);
    try {
      const pdfFileName = await downloadInternalAccessCredentialsPdf({
        collaboratorName: result.collaboratorName,
        username: result.username,
        temporaryPassword: result.temporaryPassword,
        siteUrl: window.location.origin,
      });
      setResult((prev) => (prev ? { ...prev, pdfFileName, pdfError: undefined } : prev));
    } catch (err) {
      console.error('Error downloading credentials PDF:', err);
      setError('Não foi possível gerar o PDF agora. Utilize o botão de copiar credenciais.');
    } finally {
      setDownloadingPdf(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-500/20 border border-amber-400/40 rounded-xl">
              <KeyRound className="h-5 w-5 text-amber-300" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-base">
                {result ? 'Nova Credencial Temporária Gerada' : 'Resetar Senha de Acesso'}
              </h3>
              <p className="text-xs text-slate-300">
                {targetUser.name || 'Colaborador'} (@{targetUser.username || 'sem-usuario'})
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            disabled={submitting}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors disabled:opacity-50"
            title="Fechar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {!result ? (
            <form onSubmit={handleConfirmReset} className="space-y-4">
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-950 space-y-1.5">
                <p className="font-bold flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-amber-700 shrink-0" />
                  <span>O que acontece ao confirmar:</span>
                </p>
                <p className="leading-relaxed">
                  A senha anterior de <b>{targetUser.name || targetUser.username}</b> será invalidada imediatamente,
                  a conta de autenticação será sincronizada e uma nova senha temporária fácil de digitar será gerada
                  em PDF. No próximo acesso, o sistema exigirá o cadastro de uma nova senha pessoal.
                </p>
              </div>

              {error && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800 font-semibold flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Confirme sua senha de Administrador *
                </label>
                <div className="relative">
                  <input
                    type={showAdminPassword ? 'text' : 'password'}
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Digite sua senha administrativa"
                    autoFocus
                    disabled={submitting}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-royal-blue/30 focus:border-royal-blue disabled:bg-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAdminPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    tabIndex={-1}
                  >
                    {showAdminPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={submitting}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-colors disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-colors disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Gerando nova senha...</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="h-4 w-4" />
                      <span>Resetar e Gerar Nova Senha</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-900 flex items-start gap-2.5">
                <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold">Senha redefinida com sucesso!</p>
                  <p>
                    {result.pdfFileName
                      ? `O PDF "${result.pdfFileName}" foi baixado automaticamente e já pode ser entregue ao colaborador.`
                      : 'A nova credencial temporária já está ativa para o próximo login.'}
                  </p>
                </div>
              </div>

              {result.pdfError && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
                  {result.pdfError}
                </div>
              )}

              {error && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800 font-semibold">
                  {error}
                </div>
              )}

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Usuário (Login)
                  </span>
                  <span className="font-mono text-sm font-bold text-slate-900 select-all">
                    {result.username}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Nova Senha Temporária (exibida uma única vez)
                  </span>
                  <span className="font-mono text-base font-extrabold text-royal-blue tracking-wide select-all">
                    {result.temporaryPassword}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 pt-1 border-t border-slate-200">
                  No próximo acesso ao Portal Interno, o colaborador será direcionado automaticamente para criar sua
                  nova senha pessoal (mínimo de 10 caracteres, com maiúscula, minúscula, número e caractere especial).
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopyCredentials()}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copiado!' : 'Copiar Credenciais'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDownloadPdfAgain()}
                    disabled={downloadingPdf}
                    className="px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-royal-blue text-xs font-bold flex items-center gap-1.5 transition-colors disabled:opacity-60"
                  >
                    {downloadingPdf ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Download className="h-3.5 w-3.5" />
                    )}
                    <span>Baixar PDF</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2 rounded-xl bg-royal-blue hover:bg-blue-800 text-white text-xs font-bold transition-colors"
                >
                  Concluir
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
