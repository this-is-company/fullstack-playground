import { Card, Descriptions, Empty, Segmented, Space, Typography } from 'antd'
import { useState } from 'react'
import { LayoutEditor } from './demo/LayoutEditor'
import { EXAMPLE_LAYOUT } from './demo/exampleLayout'
import { QueryConditions, formatOptions, resolveLayout, type LayoutItem, type Selection } from './lookup'
import { chosenOptions } from './lookup/selection'

const ITEM_FILTERS = ['company', 'division', 'plant', 'line', 'crew'] as const

export function App() {
  const [mode, setMode] = useState<'default' | 'custom'>('default')
  const [layout, setLayout] = useState<LayoutItem[]>(EXAMPLE_LAYOUT)
  const [submitted, setSubmitted] = useState<Selection | null>(null)
  const activeLayout = mode === 'default' ? undefined : layout
  const fields = resolveLayout(activeLayout)

  function chooseMode(next: 'default' | 'custom') {
    setMode(next)
    setSubmitted(null)
  }

  return (
    <main className="page">
      <Typography.Text type="success">service / lookup</Typography.Text>
      <Typography.Title level={2} style={{ marginTop: 4 }}>
        연쇄 조회조건
      </Typography.Title>
      <Typography.Paragraph type="secondary" style={{ maxWidth: 720 }}>
        기본은 셀렉트 다섯 개와 품목 팝업입니다. 법인·사업부·공장은 화면을 열 때 받은 한 응답을 거르고, 라인·작업조·품목은
        각자 API로 가져옵니다. 앞의 다섯 셀렉트는 단일과 복수를 고를 수 있습니다. 조회를 누르면 그때의 값이 아래에
        남습니다.
      </Typography.Paragraph>
      <ol>
        <li>법인을 고르면 그 법인의 사업부만 남습니다. 복수면 고른 법인들을 합칩니다.</li>
        <li>사업부까지 고르면 그 법인·사업부의 공장만 남습니다.</li>
        <li>공장을 고를 때마다 법인과 공장으로 라인을 조회합니다.</li>
        <li>사업부를 고르거나 라인을 고를 때마다 작업조를 다시 조회합니다.</li>
        <li>품목 팝업은 앞의 다섯 값과 품목명을 받습니다. 검색어는 1글자 이상입니다.</li>
      </ol>

      <Card>
        <Segmented
          value={mode}
          onChange={(value) => chooseMode(value as 'default' | 'custom')}
          options={[
            { label: '기본', value: 'default' },
            { label: '예시 배치', value: 'custom' },
          ]}
        />
        {mode === 'default' ? (
          <Typography.Paragraph type="secondary" style={{ margin: '16px 0 0' }}>
            설정을 넘기지 않았습니다. 기본 순서, 기본 라벨, 단일 셀렉트 여섯 개만 나옵니다.
          </Typography.Paragraph>
        ) : (
          <LayoutEditor layout={layout} onChange={setLayout} onReset={() => setLayout(EXAMPLE_LAYOUT)} />
        )}
      </Card>

      <Card style={{ marginTop: 16 }} title="조회조건">
        <QueryConditions key={mode} layout={activeLayout} onSearch={setSubmitted} />
      </Card>

      <Card style={{ marginTop: 16 }} title="조회값" aria-label="조회값">
        {submitted ? (
          <Space direction="vertical" size={12} style={{ width: '100%' }}>
            <Descriptions column={{ xs: 1, sm: 2, lg: 3 }} size="small">
              {fields.map((field) => (
                <Descriptions.Item key={field.key} label={field.label}>
                  {formatOptions(chosenOptions(submitted, field.key))}
                </Descriptions.Item>
              ))}
            </Descriptions>
            <Typography.Text type="secondary">
              품목 검색에 실리는 값: {ITEM_FILTERS.map((key) => `${key}=${chosenCodesText(submitted, key)}`).join(', ')}
            </Typography.Text>
          </Space>
        ) : (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="조회 버튼을 누르면 그때의 조건이 나옵니다." />
        )}
      </Card>
    </main>
  )
}

function chosenCodesText(selection: Selection, key: (typeof ITEM_FILTERS)[number]): string {
  const codes = chosenOptions(selection, key).map((option) => option.code)
  return codes.length ? codes.join('|') : '-'
}
