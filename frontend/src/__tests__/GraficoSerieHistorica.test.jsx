import { fireEvent, render, screen, within } from '@testing-library/react'
import { cloneElement } from 'react'
import { describe, expect, it, vi } from 'vitest'

import GraficoSerieHistorica from '../components/GraficoSerieHistorica/GraficoSerieHistorica'
import { ORDEM_DASHBOARD } from '../config/indicadores'
import { mockIndicadores } from '../mocks/dados'

// No ambiente de testes o ResponsiveContainer não tem largura e o gráfico
// não é desenhado. Aqui ele é trocado por um container de tamanho fixo.
vi.mock('recharts', async (importOriginal) => {
  const original = await importOriginal()

  return {
    ...original,
    ResponsiveContainer: ({ children }) =>
      cloneElement(children, { width: 800, height: 280 }),
  }
})

// O texto do gráfico se repete na tabela de dados para o leitor de tela; aqui interessa o desenho.
const FORA_DA_TABELA = { ignore: 'script, style, table *' }

const indicadores = ORDEM_DASHBOARD.map((nome) =>
  mockIndicadores.find((indicador) => indicador.nome === nome),
)
const [leitos, visitantes, empresas] = indicadores

describe('GraficoSerieHistorica', () => {
  it('renderiza o gráfico com visitantes selecionado por padrão', () => {
    render(
      <GraficoSerieHistorica
        indicadores={indicadores}
      />,
    )

    expect(
      screen.getByRole('region', {
        name: 'Série histórica do indicador',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Evolução do número de visitantes'),
    ).toBeInTheDocument()

    expect(
      screen.getByText(
        'Série histórica observada no município',
      ),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('combobox', {
        name: 'Indicador da série histórica',
      }),
    ).toHaveValue(String(visitantes.id))
  })

  it('mostra os períodos das medições do indicador selecionado', () => {
    render(
      <GraficoSerieHistorica
        indicadores={indicadores}
      />,
    )

    expect(screen.getByText('2020/2', FORA_DA_TABELA)).toBeInTheDocument()
    expect(screen.getByText('2021/2', FORA_DA_TABELA)).toBeInTheDocument()
    expect(screen.getByText('2022/2', FORA_DA_TABELA)).toBeInTheDocument()
    expect(screen.getByText('2023/2', FORA_DA_TABELA)).toBeInTheDocument()
    expect(screen.getByText('2024/2', FORA_DA_TABELA)).toBeInTheDocument()
    expect(screen.getByText('2025/2', FORA_DA_TABELA)).toBeInTheDocument()
  })

  it('desenha a linha e o preenchimento abaixo dela', () => {
    const { container } = render(
      <GraficoSerieHistorica
        indicadores={indicadores}
      />,
    )

    expect(
      container.querySelector('.recharts-line-curve'),
    ).toBeInTheDocument()

    expect(
      container.querySelector('.recharts-area-area'),
    ).toBeInTheDocument()
  })

  it('permite trocar o indicador pelo seletor', () => {
    render(
      <GraficoSerieHistorica
        indicadores={indicadores}
      />,
    )

    const seletor = screen.getByRole('combobox', {
      name: 'Indicador da série histórica',
    })

    fireEvent.change(seletor, {
      target: {
        value: String(leitos.id),
      },
    })

    expect(seletor).toHaveValue(String(leitos.id))

    expect(
      screen.getByText('Evolução do número de leitos'),
    ).toBeInTheDocument()
  })

  it('atualiza os dados ao trocar o indicador', () => {
    render(
      <GraficoSerieHistorica
        indicadores={indicadores}
      />,
    )

    const seletor = screen.getByRole('combobox', {
      name: 'Indicador da série histórica',
    })

    fireEvent.change(seletor, {
      target: {
        value: String(leitos.id),
      },
    })

    expect(screen.getByText('2023/2', FORA_DA_TABELA)).toBeInTheDocument()
    expect(screen.getByText('2024/2', FORA_DA_TABELA)).toBeInTheDocument()
    expect(screen.getByText('2025/2', FORA_DA_TABELA)).toBeInTheDocument()

    expect(
      screen.queryByText('2020/2'),
    ).not.toBeInTheDocument()
  })

  it('exibe apenas indicadores que possuem histórico', () => {
    const indicadoresSemHistorico = indicadores.map((indicador) =>
      indicador.id === empresas.id ? { ...indicador, medicoes: [] } : indicador,
    )

    render(
      <GraficoSerieHistorica
        indicadores={indicadoresSemHistorico}
      />,
    )

    expect(
      screen.getByRole('option', {
        name: 'Número de leitos',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('option', {
        name: 'Fluxo de visitantes',
      }),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('option', {
        name: 'Número de empresas',
      }),
    ).not.toBeInTheDocument()

    expect(
      screen.getByRole('option', {
        name: 'Empregos no setor',
      }),
    ).toBeInTheDocument()
  })

  it('mostra mensagem de sem dados quando nenhum indicador possui histórico', () => {
    const indicadoresSemHistorico = indicadores.map(
      (indicador) => ({
        ...indicador,
        medicoes: [],
      }),
    )

    render(
      <GraficoSerieHistorica
        indicadores={indicadoresSemHistorico}
      />,
    )

    expect(
      screen.getByText(
        'Não há dados disponíveis para exibir a série histórica.',
      ),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('combobox', {
        name: 'Indicador da série histórica',
      }),
    ).not.toBeInTheDocument()
  })

  it('mostra mensagem de sem dados quando indicadores não é informado', () => {
    render(
      <GraficoSerieHistorica />,
    )

    expect(
      screen.getByText(
        'Não há dados disponíveis para exibir a série histórica.',
      ),
    ).toBeInTheDocument()
  })

  it('usa ids de gradiente diferentes para cada gráfico da página', () => {
    const { container } = render(
      <>
        <GraficoSerieHistorica
          indicadores={indicadores}
        />
        <GraficoSerieHistorica
          indicadores={indicadores}
        />
      </>,
    )

    const ids = [
      ...container.querySelectorAll('linearGradient'),
    ].map(
      (gradiente) => gradiente.id,
    )

    expect(ids).toHaveLength(4)
    expect(new Set(ids).size).toBe(4)
  })

  it('mantém a linha visível quando todos os valores são iguais', () => {
    const indicadoresComValoresIguais = [
      {
        ...visitantes,
        medicoes: [
          { ano: 2024, semestre: 2, valor: 120 },
          { ano: 2025, semestre: 2, valor: 120 },
        ],
      },
    ]

    const { container } = render(
      <GraficoSerieHistorica
        indicadores={indicadoresComValoresIguais}
      />,
    )

    const linha = container.querySelector('.recharts-line-curve')

    const stroke = linha.getAttribute('stroke')
    const idGradiente = stroke.match(/url\(#(.+)\)/)?.[1]

    expect(idGradiente).toBeTruthy()

    expect(
      container.querySelector(`[id="${idGradiente}"]`),
    ).toHaveAttribute('gradientUnits', 'userSpaceOnUse')
  })

  it('dá nome ao gráfico e repete os dados numa tabela para o leitor de tela', () => {
    render(<GraficoSerieHistorica indicadores={indicadores} />)

    expect(
      screen.getByRole('application', {
        name: 'Gráfico: Evolução do número de visitantes',
      }),
    ).toBeInTheDocument()

    const tabela = screen.getByRole('table', {
      name: 'Dados do gráfico: Evolução do número de visitantes',
    })
    const linhas = within(tabela).getAllByRole('row').slice(1)
    expect(linhas.map((linha) => linha.textContent)).toEqual([
      '2020/21.100 visitantes',
      '2021/21.900 visitantes',
      '2022/22.450 visitantes',
      '2023/23.600 visitantes',
      '2024/24.400 visitantes',
      '2025/25.200 visitantes',
    ])

    fireEvent.change(
      screen.getByRole('combobox', { name: 'Indicador da série histórica' }),
      { target: { value: String(leitos.id) } },
    )

    const tabelaDeLeitos = screen.getByRole('table', {
      name: 'Dados do gráfico: Evolução do número de leitos',
    })
    expect(within(tabelaDeLeitos).getAllByRole('row')).toHaveLength(4)
    expect(within(tabelaDeLeitos).getByRole('rowheader', { name: '2025/2' }))
      .toBeInTheDocument()
    expect(within(tabelaDeLeitos).getByText('350 leitos')).toBeInTheDocument()
  })
})
