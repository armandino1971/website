/**
 * OPEX Lean — Shared Standalone Diagnostic Export Utility
 * Handles Executive Vector A4 PDF generation and Clipboard Copying
 * Compatible with standalone HTML diagnostic files and iframes.
 */
(function (global) {
  function pdfSafeText(str) {
    return String(str || '')
      .replace(/→/g, '->')
      .replace(/←/g, '<-')
      .replace(/≥/g, '>=')
      .replace(/≤/g, '<=')
      .replace(/✓/g, 'OK')
      .replace(/[^\x09\x0A\x0D\x20-\xFF\u2013\u2014\u2018\u2019\u201C\u201D\u2022\u2026\u20AC]/g, '');
  }

  function formatSummaryText(data) {
    const isFr = data.lang === 'fr' || data.lang === 'fr-FR';
    const divider = '='.repeat(60);
    const subDivider = '-'.repeat(40);

    const lines = [];
    lines.push(`OPEX LEAN · ${(data.title || 'DIAGNOSTIC').toUpperCase()}`);
    lines.push(
      data.subtitle ||
        (isFr
          ? "Synthèse Exécutive & Plan d'Action Terrain"
          : 'Síntese Executiva & Plano de Ação Terreno')
    );
    lines.push(divider);
    lines.push('');

    // Résultat Global
    const scoreLabel =
      (data.globalScore && data.globalScore.label) ||
      (isFr ? 'Résultat Global' : 'Resultado Global');
    const scoreVal = (data.globalScore && data.globalScore.value) || '';
    const scoreInterp =
      (data.globalScore && data.globalScore.interpretation) || '';
    lines.push(`${scoreLabel} : ${scoreVal} (${scoreInterp})`);
    lines.push('');

    // Synthèse
    if (data.summaryText) {
      lines.push(isFr ? 'Synthèse Exécutive :' : 'Síntese Executiva:');
      lines.push(data.summaryText);
      lines.push('');
    }

    // Détail par Axe / Indicateur
    if (data.metrics && data.metrics.length > 0) {
      lines.push(
        isFr ? 'Détail par Axe / Indicateur :' : 'Detalhe por Eixo / Indicador:'
      );
      lines.push(subDivider);
      data.metrics.forEach((m) => {
        let pctStr = '';
        if (m.percentage !== undefined) {
          pctStr = ` (${Math.round(m.percentage)}%)`;
        }
        lines.push(`• ${m.label} : ${m.value}${pctStr}`);
      });
      lines.push('');
    }

    // Priorités d'Action Terrain
    if (data.recommendations && data.recommendations.length > 0) {
      lines.push(
        isFr
          ? "Priorités d'Action Terrain (Gemba-First) :"
          : 'Prioridades de Ação no Terreno (Gemba-First):'
      );
      lines.push(subDivider);
      data.recommendations.forEach((rec, idx) => {
        lines.push(`${idx + 1}. ${rec}`);
      });
      lines.push('');
    }

    lines.push(divider);
    lines.push(
      isFr
        ? 'Rapport généré sur www.opex-lean.eu'
        : 'Relatório gerado em www.opex-lean.eu'
    );
    lines.push(
      'Contact : geral@opex-lean.eu | WhatsApp / Tel : +351 912 771 681'
    );

    return lines.join('\n');
  }

  async function copySummary(data) {
    // If embedded, delegate to parent React utility when available
    try {
      if (
        window.parent &&
        window.parent !== window &&
        typeof window.parent.opexCopyDiagnosticSummary === 'function'
      ) {
        return await window.parent.opexCopyDiagnosticSummary(data);
      }
    } catch (e) {}

    const text = formatSummaryText(data);
    let success = false;

    if (
      typeof navigator !== 'undefined' &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    ) {
      try {
        await navigator.clipboard.writeText(text);
        success = true;
      } catch (e) {
        success = false;
      }
    }

    if (!success && typeof document !== 'undefined') {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        ta.style.top = '-9999px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        success = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (e) {
        success = false;
      }
    }

    return success;
  }

  function exportPdf(data) {
    // If embedded, delegate to parent React jsPDF utility when available
    try {
      if (
        window.parent &&
        window.parent !== window &&
        typeof window.parent.opexExportDiagnosticPdf === 'function'
      ) {
        window.parent.opexExportDiagnosticPdf(data);
        return true;
      }
    } catch (e) {}

    const jsPDFClass =
      (window.jspdf && window.jspdf.jsPDF) || window.jsPDF || null;
    if (!jsPDFClass) {
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage(
            { type: 'OPEX_EXPORT_DIAGNOSTIC_PDF', payload: data },
            '*'
          );
          return true;
        }
      } catch (e) {}
      console.warn('jsPDF not found in standalone scope.');
      return false;
    }

    try {
      const isFr = data.lang === 'fr' || data.lang === 'fr-FR';
      const doc = new jsPDFClass({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = 210;
      const pageHeight = 297;
      const margin = 14;
      const contentWidth = pageWidth - margin * 2; // 182 mm

      const rawTitle =
        data.title ||
        (isFr ? 'RAPPORT DE DIAGNOSTIC' : 'RELATORIO DE DIAGNOSTICO');
      const headerTitle = pdfSafeText(
        rawTitle
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toUpperCase()
      );

      const subtitle = pdfSafeText(
        data.subtitle ||
          (isFr
            ? "Synthese Executive & Plan d'Action Terrain"
            : 'Sintese Executiva & Plano de Acao Terreno')
      );

      const today = pdfSafeText(
        data.dateStr ||
          new Date().toLocaleDateString(isFr ? 'fr-FR' : 'pt-PT', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
          })
      );

      const drawHeader = () => {
        doc.setFillColor(30, 34, 41);
        doc.rect(0, 0, pageWidth, 24, 'F');

        doc.setFillColor(215, 87, 0);
        doc.rect(0, 24, pageWidth, 1.2, 'F');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10.5);
        doc.setTextColor(255, 255, 255);
        const titleLines = doc.splitTextToSize(headerTitle, contentWidth - 30);
        doc.text(titleLines[0] || headerTitle, margin, 11);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(209, 213, 219);
        const subLines = doc.splitTextToSize(subtitle, contentWidth - 30);
        doc.text(subLines[0] || subtitle, margin, 18);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(215, 87, 0);
        doc.text(today, pageWidth - margin, 14, { align: 'right' });
      };

      drawHeader();

      let curY = 32;

      const ensureSpace = (neededHeight) => {
        if (curY + neededHeight > pageHeight - 20) {
          doc.addPage();
          drawHeader();
          curY = 32;
        }
      };

      // 1. BLOC RÉSULTAT GLOBAL
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      const safeSummary = pdfSafeText(data.summaryText);
      const summaryLines = safeSummary
        ? doc.splitTextToSize(safeSummary, contentWidth - 14)
        : [];
      const summaryTextHeight = summaryLines.length * 3.8;
      const globalBoxHeight = Math.max(34, 22 + summaryTextHeight);

      ensureSpace(globalBoxHeight + 6);

      doc.setFillColor(248, 249, 250);
      doc.setDrawColor(229, 231, 235);
      doc.setLineWidth(0.3);
      doc.roundedRect(margin, curY, contentWidth, globalBoxHeight, 2, 2, 'FD');

      doc.setFillColor(215, 87, 0);
      doc.rect(margin, curY, 2.5, globalBoxHeight, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(215, 87, 0);
      const scoreKicker = pdfSafeText(
        (data.globalScore && data.globalScore.label) ||
          (isFr ? 'SCORE GLOBAL' : 'SCORE GLOBAL')
      ).toUpperCase();
      doc.text(scoreKicker, margin + 6, curY + 6.5);

      const safeScoreVal = pdfSafeText(
        (data.globalScore && data.globalScore.value) || ''
      );
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(17);
      doc.setTextColor(30, 34, 41);
      doc.text(safeScoreVal, margin + 6, curY + 14.5);

      if (data.globalScore && data.globalScore.interpretation) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(17);
        const scoreWidth = doc.getTextWidth(safeScoreVal);
        doc.setFontSize(9);
        doc.setTextColor(215, 87, 0);
        const safeInterp = pdfSafeText(`—  ${data.globalScore.interpretation}`);
        const interpLine = doc.splitTextToSize(
          safeInterp,
          Math.max(40, contentWidth - 14 - scoreWidth - 4)
        )[0];
        doc.text(
          interpLine || safeInterp,
          margin + 6 + scoreWidth + 4,
          curY + 14.5
        );
      }

      if (summaryLines.length > 0) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(55, 65, 81);
        doc.text(summaryLines, margin + 6, curY + 21);
      }

      curY += globalBoxHeight + 7;

      // 2. DÉTAIL PAR AXE / INDICATEUR (METRICS)
      if (data.metrics && data.metrics.length > 0) {
        const sectionTitle = isFr
          ? 'DÉTAIL PAR AXE & INDICATEURS CLÉS'
          : 'DETALHE POR EIXO & INDICADORES CHAVE';

        ensureSpace(14);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.setTextColor(30, 34, 41);
        doc.text(sectionTitle, margin, curY);

        doc.setDrawColor(215, 87, 0);
        doc.setLineWidth(0.5);
        doc.line(margin, curY + 1.5, margin + 30, curY + 1.5);
        curY += 6;

        const barWidth = 55;
        const barHeight = 3.2;

        data.metrics.forEach((m) => {
          ensureSpace(7.5);

          doc.setFont('helvetica', 'bold');
          doc.setFontSize(8);
          doc.setTextColor(31, 41, 55);
          const labelText = doc.splitTextToSize(
            pdfSafeText(m.label),
            contentWidth - barWidth - 36
          )[0];
          doc.text(labelText || '', margin + 2, curY + 3);

          doc.setFont('helvetica', 'bold');
          doc.setFontSize(8);
          doc.setTextColor(30, 34, 41);
          const valText = pdfSafeText(String(m.value));
          doc.text(valText, pageWidth - margin - barWidth - 4, curY + 3, {
            align: 'right',
          });

          const barX = pageWidth - margin - barWidth;
          const barY = curY + 0.5;
          doc.setFillColor(234, 234, 234);
          doc.roundedRect(barX, barY, barWidth, barHeight, 0.6, 0.6, 'F');

          let pct = m.percentage;
          if (pct === undefined && typeof m.value === 'number' && m.max) {
            pct = (m.value / m.max) * 100;
          } else if (pct === undefined) {
            const match = String(m.value).match(/([\d.,]+)\s*\/\s*([\d.,]+)/);
            if (match) {
              const num = parseFloat(match[1].replace(',', '.'));
              const den = parseFloat(match[2].replace(',', '.'));
              if (den > 0) pct = (num / den) * 100;
            }
          }
          const cleanPct = Math.max(0, Math.min(100, pct != null ? pct : 50));
          const fillW = Math.max(1, (cleanPct / 100) * barWidth);

          doc.setFillColor(215, 87, 0);
          doc.roundedRect(barX, barY, fillW, barHeight, 0.6, 0.6, 'F');

          curY += 6.5;
        });

        curY += 4;
      }

      // 3. PRIORITÉS D'ACTION TERRAIN (RECOMMENDATIONS)
      if (data.recommendations && data.recommendations.length > 0) {
        const recTitle = isFr
          ? "PRIORITÉS D'ACTION TERRAIN (GEMBA-FIRST)"
          : 'PRIORIDADES DE AÇÃO NO TERRENO (GEMBA-FIRST)';

        ensureSpace(14);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.setTextColor(30, 34, 41);
        doc.text(recTitle, margin, curY);

        doc.setDrawColor(215, 87, 0);
        doc.setLineWidth(0.5);
        doc.line(margin, curY + 1.5, margin + 30, curY + 1.5);
        curY += 6.5;

        data.recommendations.forEach((rec) => {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(8);
          const lines = doc.splitTextToSize(pdfSafeText(rec), contentWidth - 8);
          const itemH = lines.length * 3.8 + 2;

          ensureSpace(itemH);

          doc.setFillColor(215, 87, 0);
          doc.rect(margin + 1, curY + 0.8, 2.2, 2.2, 'F');

          doc.setTextColor(55, 65, 81);
          doc.text(lines, margin + 6, curY + 2.6);

          curY += itemH;
        });
      }

      // 4. FOOTER
      const totalPages = doc.getNumberOfPages();
      for (let p = 1; p <= totalPages; p++) {
        doc.setPage(p);
        const footerY = 288;

        doc.setDrawColor(229, 231, 235);
        doc.setLineWidth(0.3);
        doc.line(margin, footerY - 2, pageWidth - margin, footerY - 2);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(107, 114, 128);
        doc.text(
          'OPEX Lean — Excellence Opérationnelle & Management de Terrain | www.opex-lean.eu',
          margin,
          footerY + 2
        );

        const pageStr = isFr
          ? `Page ${p} / ${totalPages}`
          : `Página ${p} / ${totalPages}`;
        doc.text(pageStr, pageWidth - margin, footerY + 2, { align: 'right' });
      }

      const slug = (data.fileNamePrefix || data.title)
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const filename = `Rapport-OPEX-Lean-${slug || 'Diagnostic'}.pdf`;

      try {
        doc.save(filename);
      } catch (err) {
        const blob = doc.output('blob');
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        setTimeout(() => {
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }, 1000);
      }

      return true;
    } catch (e) {
      console.error('Error generating PDF:', e);
      return false;
    }
  }

  // Handle Button Click with Visual Feedback
  function triggerCopy(btnEl, data) {
    const isFr = data.lang === 'fr' || data.lang === 'fr-FR';
    if (btnEl) {
      if (!btnEl.dataset.origHtml) {
        btnEl.dataset.origHtml = btnEl.innerHTML;
      }
      if (btnEl._opexCopyTimer) {
        clearTimeout(btnEl._opexCopyTimer);
      }
      btnEl.textContent = isFr ? '✓ Résumé copié !' : '✓ Resumo copiado!';
      btnEl.classList.add('bg-emerald-700');
      btnEl._opexCopyTimer = setTimeout(() => {
        if (btnEl.dataset.origHtml) {
          btnEl.innerHTML = btnEl.dataset.origHtml;
          delete btnEl.dataset.origHtml;
        }
        btnEl.classList.remove('bg-emerald-700');
      }, 2500);
    }

    copySummary(data);
  }

  function triggerPdf(btnEl, data) {
    const isFr = data.lang === 'fr' || data.lang === 'fr-FR';
    if (btnEl) {
      if (!btnEl.dataset.origHtml) {
        btnEl.dataset.origHtml = btnEl.innerHTML;
      }
      if (btnEl._opexPdfTimer) {
        clearTimeout(btnEl._opexPdfTimer);
      }
      btnEl.textContent = isFr ? 'Génération PDF...' : 'A gerar PDF...';
      btnEl.disabled = true;
    }

    setTimeout(() => {
      exportPdf(data);
      if (btnEl) {
        btnEl._opexPdfTimer = setTimeout(() => {
          if (btnEl.dataset.origHtml) {
            btnEl.innerHTML = btnEl.dataset.origHtml;
            delete btnEl.dataset.origHtml;
          }
          btnEl.disabled = false;
        }, 600);
      }
    }, 60);
  }

  global.opexDiagnosticExport = {
    formatSummaryText,
    copySummary,
    exportPdf,
    triggerCopy,
    triggerPdf,
  };
})(typeof window !== 'undefined' ? window : this);
