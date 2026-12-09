import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { formatarValor } from '../../utils/formatarValor'

import './GraficoComparativoAnual.css'

const LARGURA_ROTULO = 88
const ALTURA_EIXO = 88

function RotuloComparativo({ x, y, item }) {
  return (
    <foreignObject
      x={x - LARGURA_ROTULO / 2}
      y={y}
      width={LARGURA_ROTULO}
      height={ALTURA_EIXO}
    >
      <div className="grafico-comparativo__rotulo">
        <span>{item.nome}</span>
        {item.atual === null && (
          <small>{formatarValor(item.valorAtual, item.unidade)} · Sem comparação</small>
        )}
      </div>
    </foreignObject>
  )
}

function valorDoPeriodo(valor, unidade) {
  return valor === null ? 'Sem medição' : formatarValor(valor, unidade)
}

function TooltipComparativo({ active, payload }) {
  if (!active || !payload?.length) return null

  const item = payload[0].payload
  const periodos = [
    { tipo: 'anterior', ano: item.anoAnterior, valor: item.valorAnterior, indice: item.anterior },
    { tipo: 'atual', ano: item.anoAtual, valor: item.valorAtual, indice: item.atual },
  ]

  return (
    <div className="grafico-comparativo__tooltip">
      <p className="grafico-comparativo__tooltip-titulo">{item.nome}</p>

      {periodos.map(({ tipo, ano, valor, indice }) => (
        <div className="grafico-comparativo__tooltip-item" key={tipo}>
          <span className={`grafico-comparativo__tooltip-indicador grafico-comparativo__tooltip-indicador--${tipo}`} />
          <div>
            <span className="grafico-comparativo__tooltip-ano">{ano}</span>
            <span className="grafico-comparativo__tooltip-valor">{valorDoPeriodo(valor, item.unidade)}</span>
            {indice !== null && (
              <span className="grafico-comparativo__tooltip-percentual">({indice.toFixed(1)}%)</span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

function GraficoComparativoAnual({ dados = [] }) {
  const [primeiro] = dados
  const mesmosAnos = dados.every((item) =>
    item.anoAnterior === primeiro.anoAnterior && item.anoAtual === primeiro.anoAtual,
  )
  const anoAnterior = mesmosAnos ? primeiro?.anoAnterior : 'Ano-base'
  const anoAtual = mesmosAnos ? primeiro?.anoAtual : 'Ano comparado'
  const dadosPorId = new Map(dados.map((item) => [item.id, item]))

  return (
    <section
      className="grafico-comparativo"
      aria-label="Comparativo anual"
    >
      <header className="grafico-comparativo__header">
        <div>
          <h2 className="grafico-comparativo__title">
            Comparativo anual
          </h2>

          <p className="grafico-comparativo__subtitle">
            Variação dos indicadores turísticos
          </p>
        </div>

        <div className="grafico-comparativo__legenda">
          <span>
            <i className="grafico-comparativo__legenda-cor grafico-comparativo__legenda-cor--anterior" />
            {anoAnterior}
          </span>

          <span>
            <i className="grafico-comparativo__legenda-cor grafico-comparativo__legenda-cor--atual" />
            {anoAtual}
          </span>
        </div>
      </header>

      {dados.length === 0 ? (
        <div className="grafico-comparativo__empty">
          Não há dados suficientes para comparar os anos.
        </div>
      ) : (
        <>
          <div className="grafico-comparativo__rolagem" role="region" aria-label="Área de rolagem do comparativo anual" tabIndex={0}>
            <div
              className="grafico-comparativo__chart"
              style={{ minWidth: dados.length * LARGURA_ROTULO + 50 }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={dados}
                  title="Gráfico: comparativo anual"
                  desc="Role dentro do gráfico para ver todos os indicadores. Use as setas para percorrer os indicadores. Os valores estão na tabela a seguir."
                  margin={{
                    top: 20,
                    right: 10,
                    left: 0,
                    bottom: 0,
                  }}
                >
                  <CartesianGrid
                    stroke="var(--color-border)"
                    strokeOpacity={0.55}
                    vertical={false}
                  />

                  <XAxis
                    dataKey="id"
                    interval={0}
                    axisLine={false}
                    tickLine={false}
                    height={ALTURA_EIXO}
                    tick={({ x, y, payload }) => (
                      <RotuloComparativo x={x} y={y} item={dadosPorId.get(payload.value)} />
                    )}
                  />

                  <YAxis
                    width={40}
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: 'var(--color-text-muted)',
                      fontSize: 11,
                    }}
                    tickFormatter={(valor) => `${valor}%`}
                  />

                  <Tooltip
                    content={<TooltipComparativo />}
                    filterNull={false}
                    cursor={{
                      fill: 'var(--color-text)',
                      fillOpacity: 0.04,
                    }}
                  />

                  <Bar
                    dataKey="anterior"
                    name={String(anoAnterior)}
                    fill="var(--chart-cyan)"
                    barSize={24}
                    radius={[4, 4, 0, 0]}
                  />

                  <Bar
                    dataKey="atual"
                    name={String(anoAtual)}
                    fill="var(--chart-violet)"
                    barSize={24}
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Dados para leitor de tela (WCAG 1.1.1). O contêiner recorta a largura mínima da tabela. */}
          <div className="sr-only">
            <table>
              <caption>Dados do comparativo anual</caption>
              <thead>
                <tr>
                  <th scope="col">Indicador</th>
                  <th scope="col">{anoAnterior}</th>
                  <th scope="col">{anoAtual}</th>
                </tr>
              </thead>
              <tbody>
                {dados.map((item) => (
                  <tr key={item.id}>
                    <th scope="row">{item.nome}</th>
                    <td>{!mesmosAnos && `${item.anoAnterior}: `}{valorDoPeriodo(item.valorAnterior, item.unidade)}</td>
                    <td>{!mesmosAnos && `${item.anoAtual}: `}{valorDoPeriodo(item.valorAtual, item.unidade)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  )
}

export default GraficoComparativoAnual
