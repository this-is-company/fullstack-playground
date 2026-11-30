import {Card, Form, Typography} from 'antd'
import {QueryConditions} from "./lookup/QueryConditions";
import {LayoutItem} from "./lookup/types";
import {useState} from "react";

export function App() {
  let [form] = Form.useForm();

  const [result, setResult] = useState<Record<string, unknown> | null>(null)


  const layout: LayoutItem[] = [
    { key: 'company',kind:'select'},
    { key: 'division', label: '본부', multiple: true,kind:'popup', extra:'검색어는 1글자 이상' },
    { key: 'plant',kind:'select' },
    { key: 'warehouse', label: '창고' ,kind:'select', placeholder:'선택해주세요'},
  ]


  return (
    <main className="page">
      <Typography.Text type="success">service / lookup / web_workbook</Typography.Text>
      <Typography.Title level={2} style={{ marginTop: 4 }}>
        여기서 web을 따라 만듭니다
      </Typography.Title>
      <Typography.Paragraph>
        완성본은 <Typography.Text code>../web</Typography.Text> 입니다. 이 프로젝트에는 조회조건 코드를 넣지 않았습니다.
        순서는 <Typography.Text code>README.md</Typography.Text>에 있습니다.
      </Typography.Paragraph>

      <Card title="조회조건">
        <QueryConditions form={form} layout={layout} columns={6} onSearch={setResult}/>
      </Card>
      <pre>{result ? JSON.stringify(result, null, 2) : '검색 버튼을 누르면 값이 나옵니다.'}</pre>

    </main>
  )
}
