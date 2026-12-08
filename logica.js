/* Lógica de calendário do Painel da Escola Bíblica. Funções puras; datas como 'AAAA-MM-DD' em hora local. */
(function () {
  const pad = n => String(n).padStart(2, '0');

  function isoLocal(d) {
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function paraData(iso) {
    const [a, m, d] = iso.split('-').map(Number);
    return new Date(a, m - 1, d);
  }

  function domingoAlvo(hojeISO) {
    const d = paraData(hojeISO);
    d.setDate(d.getDate() + ((7 - d.getDay()) % 7));
    return isoLocal(d);
  }

  function todasAulas(EBD) {
    return EBD.cursos2027.flatMap(curso => curso.aulas.map(aula => ({ curso, aula })));
  }

  function proximaDesde(dataISO, EBD) {
    return todasAulas(EBD).find(x => x.aula.data >= dataISO) || null;
  }

  function situacao(hojeISO, EBD) {
    const data = domingoAlvo(hojeISO);
    const aulas = todasAulas(EBD);
    const primeira = aulas[0].aula.data;
    const ultima = aulas[aulas.length - 1].aula.data;

    if (data < primeira) return { tipo: 'antes', data, proxima: aulas[0] };

    if (data <= ultima) {
      const hoje = aulas.find(x => x.aula.data === data);
      if (hoje) return { tipo: 'aula', data, curso: hoje.curso, aula: hoje.aula };
      const folga = EBD.folgas.find(f => f.data === data);
      return { tipo: 'folga', data, motivo: folga ? folga.motivo : '', proxima: proximaDesde(data, EBD) };
    }

    const d = paraData(data);
    const ano = d.getFullYear() - 2027;
    if (ano < 1 || ano > 5) return { tipo: 'fim', data };
    const trilha = 'T' + (Math.floor(d.getMonth() / 3) + 1);
    const item = EBD.grade.find(g => g.ano === ano && g.trilha === trilha);
    return { tipo: 'grade', data, item };
  }

  function progresso2027(hojeISO, EBD) {
    const aulas = todasAulas(EBD);
    return { dadas: aulas.filter(x => x.aula.data <= hojeISO).length, total: aulas.length };
  }

  const Logica = { isoLocal, paraData, domingoAlvo, situacao, progresso2027, todasAulas };
  if (typeof module !== 'undefined' && module.exports) module.exports = Logica;
  else window.Logica = Logica;
})();
