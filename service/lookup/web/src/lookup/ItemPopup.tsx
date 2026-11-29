import { Button, Descriptions, Input, List, Modal, Space, Typography } from 'antd'
import type { InputRef } from 'antd'
import { useEffect, useMemo, useRef, useState } from 'react'
import { itemsPath } from './api'
import { useItems } from './queries'
import { chosenCodes, formatOptions, chosenOptions } from './selection'
import type { ItemQuery, Option, Selection } from './types'

const PARENTS = ['company', 'division', 'plant', 'line', 'crew'] as const

type ItemPopupProps = {
  open: boolean
  title: string
  labels: Record<(typeof PARENTS)[number], string>
  selection: Selection
  onClose: () => void
  onPick: (option: Option) => void
}

export function ItemPopup({ open, title, labels, selection, onClose, onPick }: ItemPopupProps) {
  const inputRef = useRef<InputRef>(null)
  const [keyword, setKeyword] = useState('')
  const [activeKeyword, setActiveKeyword] = useState('')

  useEffect(() => {
    if (!open) return
    setKeyword('')
    setActiveKeyword('')
  }, [open])

  const query = useMemo<ItemQuery>(
    () => ({
      companyCode: chosenCodes(selection, 'company'),
      divisionCode: chosenCodes(selection, 'division'),
      plantCode: chosenCodes(selection, 'plant'),
      lineCode: chosenCodes(selection, 'line'),
      crewCode: chosenCodes(selection, 'crew'),
      keyword: activeKeyword,
    }),
    [selection, activeKeyword],
  )
  const items = useItems(query, open)
  const canSearch = keyword.trim().length >= 1

  function search() {
    const next = keyword.trim()
    if (next.length < 1) return
    if (next === activeKeyword) {
      void items.refetch()
      return
    }
    setActiveKeyword(next)
  }

  return (
    <Modal
      open={open}
      title={`${title} 찾기`}
      onCancel={onClose}
      footer={null}
      destroyOnClose
      afterOpenChange={(opened) => {
        if (opened) inputRef.current?.focus()
      }}
    >
      <Typography.Paragraph type="secondary">
        기본 조건은 앞에서 고른 다섯 값입니다. 비어 있으면 그 조건은 빠집니다.
      </Typography.Paragraph>
      <Descriptions size="small" column={2} style={{ marginBottom: 16 }}>
        {PARENTS.map((key) => (
          <Descriptions.Item key={key} label={labels[key]}>
            {formatOptions(chosenOptions(selection, key))}
          </Descriptions.Item>
        ))}
      </Descriptions>

      <Space.Compact style={{ width: '100%' }}>
        <Input
          ref={inputRef}
          id="item-keyword"
          data-testid="item-keyword"
          value={keyword}
          placeholder="한 글자 이상"
          onChange={(event) => setKeyword(event.target.value)}
          onPressEnter={search}
        />
        <Button data-testid="item-search" disabled={!canSearch} loading={items.isFetching} onClick={search}>
          검색
        </Button>
      </Space.Compact>
      <Typography.Text type="secondary">검색어는 1글자 이상이어야 합니다.</Typography.Text>

      {activeKeyword.trim().length >= 1 && (
        <Typography.Paragraph code style={{ marginTop: 12 }}>
          {itemsPath(query)}
        </Typography.Paragraph>
      )}

      <div aria-live="polite" style={{ marginTop: 12 }}>
        {!activeKeyword && <Typography.Text type="secondary">품목명을 입력한 뒤 검색하세요.</Typography.Text>}
        {activeKeyword && items.isError && <Typography.Text type="danger">{errorMessage(items.error)}</Typography.Text>}
        {activeKeyword && items.isSuccess && items.data.length === 0 && (
          <Typography.Text type="secondary">일치하는 항목이 없습니다.</Typography.Text>
        )}
        {activeKeyword && items.isSuccess && items.data.length > 0 && (
          <List
            dataSource={items.data}
            renderItem={(item) => (
              <List.Item style={{ padding: 0, border: 'none' }}>
                <Button
                  type="text"
                  block
                  style={{ textAlign: 'left', height: 'auto', padding: '8px 4px' }}
                  onClick={() => onPick(item)}
                >
                  <span>
                    {item.name}
                    <Typography.Text type="secondary" style={{ marginLeft: 8 }}>
                      {item.code}
                    </Typography.Text>
                  </span>
                </Button>
              </List.Item>
            )}
          />
        )}
      </div>
    </Modal>
  )
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : '조회에 실패했습니다.'
}
