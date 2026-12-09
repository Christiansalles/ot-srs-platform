import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import CardIndicador from '../../components/CardIndicador/CardIndicador'
import FiltrosPainel from '../../components/FiltrosPainel/FiltrosPainel'
import GraficoSerieHistorica from '../../components/GraficoSerieHistorica/GraficoSerieHistorica'
import { getAtualizacao, getDestaques, getIndicadores } from '../../services/api'
import GraficoDistribuicaoSetor from '../../components/GraficoDistribuicaoSetor/GraficoDistribuicaoSetor'
import GraficoComparativoAnual from '../../components/GraficoComparativoAnual/GraficoComparativoAnual'

import {
  lerFiltros,
} from '../../components/FiltrosPainel/filtros'

import {
  montarDistribuicao,
  periodoMaisRecente,
} from '../../utils/montarDistribuicao'

import {
  montarComparativoAnual,
} from '../../utils/montarComparativoAnual'

import { formatarData } from '../../utils/formatarData'
import { montarCards } from '../../utils/montarCards'

import { useTituloDaPagina } from '../../hooks/useTituloDaPagina'
import './DashboardPage.css'

const NOTA_DISTRIBUICAO =
  'Metodologia: Mapeamento contínuo SMCELT & COMTUR Santa Rita do Sapucaí'

function seriesDosCards(cards, indicadores) {
  const indicadoresPorId = new Map(indicadores.map((indicador) => [indicador.id, indicador]))
  return cards.map((card) => indicadoresPorId.get(card.id)).filter(Boolean)
}

function combinarIndicadores(indicadores) {
  const agrupados = new Map()

  indicadores.forEach((indicador) => {
    const chave = indicador.id

    if (!agrupados.has(chave)) {
      agrupados.set(chave, {
        ...indicador,
        medicoes: [...indicador.medicoes],
      })
      return
    }

    const existente = agrupados.get(chave)

    existente.medicoes.push(...indicador.medicoes)
  })

  return [...agrupados.values()]
}

async function buscarIndicadoresComparativo({
  setor,
  ano,
  semestre,
}) {
  if (!ano) {
    return getIndicadores({
      setor,
      semestre,
    })
  }

  const anoAtual = Number(ano)

  const [indicadoresAnterior, indicadoresAtual] =
    await Promise.all([
      getIndicadores({
        setor,
        ano: String(anoAtual - 1),
        semestre,
      }),
      getIndicadores({
        setor,
        ano,
        semestre,
      }),
    ])

  return combinarIndicadores([
    ...indicadoresAnterior,
    ...indicadoresAtual,
  ])
}

function DashboardPage() {
  useTituloDaPagina('Dashboard')

  const [estado, setEstado] = useState({ status: 'loading' })
  const [params] = useSearchParams()
  const {
    setor: setorFiltro,
    ano: anoFiltro,
    semestre: semestreFiltro,
  } = lerFiltros(params)

  useEffect(() => {
    let active = true

    Promise.all([
      getDestaques({
        setor: setorFiltro,
        ano: anoFiltro,
        semestre: semestreFiltro,
      }),
      getIndicadores({
        setor: setorFiltro,
        ano: anoFiltro,
        semestre: semestreFiltro,
      }),
      buscarIndicadoresComparativo({
        setor: setorFiltro,
        ano: anoFiltro,
        semestre: semestreFiltro,
      }),
      // O texto "Atualizado em" é um complemento: se a rota falhar, só ele some.
      getAtualizacao({
        setor: setorFiltro,
        ano: anoFiltro,
        semestre: semestreFiltro,
      }).catch(() => null),
    ])
      .then(([destaques, indicadores, indicadoresComparativo, atualizacao]) => {
        if (!active) return

        const cards = montarCards(destaques)

        if (cards.length === 0) {
          setEstado({ status: 'empty' })
          return
        }

        setEstado({
          status: 'ready',
          cards,
          seriesHistoricas: seriesDosCards(cards, indicadores),
          atualizadoEm: formatarData(atualizacao?.atualizado_em),
          distribuicao: montarDistribuicao(indicadores),
          ano: periodoMaisRecente(indicadores)?.ano,
          comparativoAnual: montarComparativoAnual(seriesDosCards(cards, indicadoresComparativo), {
            ano: anoFiltro,
            semestre: semestreFiltro,
          }),
        })
      })
      .catch(() => {
        if (active) setEstado({ status: 'error' })
      })

    return () => {
      active = false
    }
  }, [setorFiltro, anoFiltro, semestreFiltro])

  const { status, cards, seriesHistoricas, atualizadoEm, distribuicao, ano, comparativoAnual } = estado

  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <h1>Dashboard</h1>

        <p>
          Observatório do Turismo de Santa Rita do Sapucaí
        </p>

        {status === 'ready' && atualizadoEm && (
          <p className="dashboard__atualizacao">
            Atualizado em {atualizadoEm}
          </p>
        )}
      </header>

      <div className="dashboard__filtros">
        <FiltrosPainel />
      </div>

      <div aria-live="polite">
        {status === 'loading' && (
          <p className="state-message dashboard__state">
            Carregando indicadores...
          </p>
        )}

        {status === 'error' && (
          <p className="state-message error dashboard__state" role="alert">
            Não foi possível carregar o dashboard agora.
          </p>
        )}

        {status === 'empty' && (
          <p className="state-message dashboard__state">
            Sem indicadores disponíveis no momento.
          </p>
        )}

        {status === 'ready' && (
          <>
            <section
              className="dashboard__indicators"
              aria-label="Indicadores turísticos"
            >
              {cards.map((destaque) => (
                <CardIndicador
                  key={destaque.id}
                  name={destaque.nome}
                  value={destaque.valor}
                  unit={destaque.unidade}
                  periodo={destaque.periodo}
                  variation={destaque.variacao_percentual}
                />
              ))}
            </section>

            <section
              className="dashboard__chart"
              aria-label="Gráfico de série histórica"
            >
              <GraficoSerieHistorica
                indicadores={seriesHistoricas}
                subtitulo="Série histórica observada no município"
              />
            </section>
            <div className="dashboard__graficos">
              <GraficoDistribuicaoSetor
                dados={distribuicao}
                ano={ano}
                nota={NOTA_DISTRIBUICAO}
              />
              <GraficoComparativoAnual
                dados={comparativoAnual}
              />
            </div>
            
          </>
        )}
      </div>
    </div>
  )
}

export default DashboardPage
