function ordenarMedicoes(medicoes) {
  return [...medicoes].sort((a, b) => b.ano - a.ano || b.semestre - a.semestre)
}

export function montarComparativoAnual(indicadores, { ano, semestre } = {}) {
  const anoFiltrado = Number(ano)
  const semestreFiltrado = Number(semestre)

  return indicadores.map((indicador) => {
    const medicoes = ordenarMedicoes(indicador.medicoes).filter(
      (medicao) => !semestre || medicao.semestre === semestreFiltrado,
    )
    const atual = ano ? medicoes.find((medicao) => medicao.ano === anoFiltrado) : medicoes[0]
    if (!atual) return null

    const anterior = medicoes.find((medicao) =>
      ano ? medicao.ano === atual.ano - 1 : medicao.ano < atual.ano,
    )
    const podeComparar = anterior && anterior.valor !== 0

    return {
      id: indicador.id,
      nome: indicador.nome,
      unidade: indicador.unidade,
      anoAnterior: anterior?.ano ?? atual.ano - 1,
      anoAtual: atual.ano,
      valorAnterior: anterior?.valor ?? null,
      valorAtual: atual.valor,
      anterior: podeComparar ? 100 : null,
      atual: podeComparar ? (atual.valor / anterior.valor) * 100 : null,
    }
  }).filter(Boolean)
}
