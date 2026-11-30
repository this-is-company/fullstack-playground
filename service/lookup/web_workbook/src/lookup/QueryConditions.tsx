import {Button, Col, Divider, Form, FormInstance, Input, Row, Select, Space, Typography} from "antd";
import {LayoutItem} from "./types";

export type QueryConditionsProps = {
  form: FormInstance
  /** 없으면 기본 6개 순서와 라벨, 전부 단일 셀렉트. */
  layout?: LayoutItem[]
  onSearch?: (values: Record<string, unknown>) => void
  columns?: number
}

export function QueryConditions({form,layout,onSearch,columns}:QueryConditionsProps) {
  const span = 24 / (columns ?? 3)

  return (
    <section>
      <Form
        form={form}
        onFinish={(values) => onSearch?.(values)}
      >
        {
          layout?.length ===0 ?(
            <><Typography.Text type="secondary">표시할 조회조건이 없습니다.</Typography.Text></>
            ):(
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <Row gutter={[16, 16]} style={{flex:1}}>
                {layout?.map((field) =>{
                  if(field.kind ==='popup') {
                    return (
                      <Col key={field.key} xs={24} md={span}>
                        <Form.Item
                          label={field.label}
                          name={field.key}
                          extra={field.extra}
                        >
                          <Input/>
                        </Form.Item>
                      </Col>
                    )
                  }

                  if(field.kind ==='select'){
                    return (
                      <Col key={field.key} xs={24} md={span}>
                        <Form.Item
                          label={field.label}
                          name={field.key}
                        >
                          <Select
                            id={`condition-${field.key}`}
                            placeholder={field.placeholder??'선택해주세요'}
                            options={field.options?.map((option) => ({ value: option.code, label: option.name }))}
                          />
                        </Form.Item>
                      </Col>
                    )
                  }
                })
                }
              </Row>
              <Divider type="vertical" style={{ height: 32 }} />
              <Space>
                <Button htmlType="button" onClick={() => form.resetFields()}>
                  초기화
                </Button>
                <Button type="primary" htmlType="submit">
                  검색
                </Button>
              </Space>
            </div>

          )
        }
      </Form>
    </section>
  )
}